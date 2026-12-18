import { spawn } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { chromium } from 'playwright';

const baseURL = 'http://127.0.0.1:4179';
const outputDir = path.join(os.tmpdir(), 'portfolio-visual-qa');
const routes = [
  ['home', '/'], ['about', '/about/'], ['projects', '/project/index.html'],
  ['experience', '/experience/field-notes.html'], ['skills', '/skills/index.html'],
  ['contact', '/contact/index.html'],
];
const viewports = [
  ['desktop', { width: 1440, height: 1000 }],
  ['tablet', { width: 820, height: 1180 }],
  ['mobile', { width: 390, height: 844 }],
];
const npmCommand = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const server = spawn(npmCommand, ['run', 'dev', '--', '--host', '127.0.0.1', '--port', '4179', '--strictPort'], {
  stdio: 'ignore', windowsHide: true, shell: process.platform === 'win32',
});
let browser;
const results = [];

try {
  await mkdir(outputDir, { recursive: true });
  let ready = false;
  for (let attempt = 0; attempt < 60; attempt++) {
    try {
      const response = await fetch(baseURL);
      if (response.ok) { ready = true; break; }
    } catch {}
    await new Promise(resolve => setTimeout(resolve, 500));
  }
  if (!ready) throw new Error('Vite did not become ready on port 4179.');
  browser = await chromium.launch({ headless: true, args: ['--enable-webgl', '--ignore-gpu-blocklist', '--use-gl=angle', '--use-angle=swiftshader'] });

  for (const [routeName, route] of routes) {
    for (const [sizeName, viewport] of viewports) {
      const page = await browser.newPage({ viewport, deviceScaleFactor: 1 });
      const consoleErrors = [];
      const pageErrors = [];
      const failedRequests = [];
      page.on('console', message => { if (message.type() === 'error') consoleErrors.push(message.text()); });
      page.on('pageerror', error => pageErrors.push(error.message));
      page.on('requestfailed', request => failedRequests.push(`${request.method()} ${request.url()} :: ${request.failure()?.errorText}`));
      const response = await page.goto(`${baseURL}${route}`, { waitUntil: 'domcontentloaded', timeout: 45000 });
      await page.waitForTimeout(800);
      await page.evaluate(async () => {
        const originalBehavior = document.documentElement.style.scrollBehavior;
        document.documentElement.style.scrollBehavior = 'auto';
        const step = Math.max(400, Math.floor(innerHeight * 0.8));
        for (let top = 0; top < document.documentElement.scrollHeight; top += step) {
          window.scrollTo({ top, behavior: 'instant' });
          await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        }
        window.scrollTo({ top: 0, behavior: 'instant' });
        document.documentElement.style.scrollBehavior = originalBehavior;
        await Promise.all([...document.images].map(image => image.decode().catch(() => undefined)));
      });
      await page.waitForTimeout(250);
      await page.screenshot({ path: path.join(outputDir, `${routeName}-${sizeName}.png`), fullPage: true });
      const layout = await page.evaluate(() => ({
        title: document.title,
        viewportWidth: innerWidth,
        documentWidth: document.documentElement.scrollWidth,
        bodyWidth: document.body.scrollWidth,
        pageHeight: document.documentElement.scrollHeight,
        h1: document.querySelector('h1')?.innerText ?? null,
        images: [...document.images].filter(image => !image.complete || image.naturalWidth === 0).map(image => image.currentSrc || image.src),
      }));

      if (routeName === 'projects') {
        const firstProject = page.locator('.directory button').first();
        if (await firstProject.count()) { await firstProject.click(); await page.waitForTimeout(100); }
      } else if (routeName === 'skills') {
        const node = page.locator('.node').first();
        if (await node.count()) { await node.click(); await page.locator('.technology-detail.is-open').waitFor(); }
        const recipe = page.locator('.recipe').first();
        if (await recipe.count()) { await recipe.click(); await page.locator('.recipe.is-selected').waitFor(); }
      } else if (routeName === 'experience') {
        const toggle = page.locator('.puck[data-message]').first();
        if (await toggle.isVisible()) await toggle.click();
      } else if (routeName === 'about') {
        const disclosure = page.locator('.hole > button').first();
        if (await disclosure.count()) await disclosure.click();
        const forbiddenNote = page.locator('.dont').first();
        if (await forbiddenNote.count()) await forbiddenNote.click();
      } else if (routeName === 'contact') {
        const mascot = page.locator('.companion');
        if (await mascot.count()) await mascot.click();
      } else if (routeName === 'home') {
        await page.keyboard.press('Tab');
        const focusedLabel = await page.evaluate(() => document.activeElement?.textContent?.trim());
        if (!focusedLabel) throw new Error('Home keyboard navigation did not focus a book control.');
      }

      results.push({ route: routeName, viewport: sizeName, httpStatus: response?.status(), ...layout,
        horizontalOverflow: layout.documentWidth > viewport.width || layout.bodyWidth > viewport.width,
        consoleErrors, pageErrors, failedRequests, brokenImages: layout.images,
      });
      await page.close();
    }
  }
} finally {
  await browser?.close();
  server.kill();
}

console.log(JSON.stringify({ screenshots: outputDir, results }, null, 2));
