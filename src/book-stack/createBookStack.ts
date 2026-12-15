import * as THREE from 'three';
import { gsap } from 'gsap';
import type { BookId } from './data/books';
import { Book, createBooks } from './three/createBooks';
import { addEnvironment } from './three/environment';
import { createRenderer, disposeScene, renderFocus } from './three/renderers';
import { font } from './three/textures';
import { applyPose, createAnimations } from './interaction/animations';
import { bindPointer } from './interaction/pointer';

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,700&display=swap';

async function loadFonts() {
  if (!document.querySelector(`link[href="${FONT_URL}"]`)) {
    const link = Object.assign(document.createElement('link'), { rel: 'stylesheet', href: FONT_URL });
    await new Promise(done => { link.onload = link.onerror = done; document.head.append(link); setTimeout(done, 1500); });
  }
  await Promise.race([
    Promise.all([document.fonts.load(font(40)), document.fonts.load(font(40, 400))]),
    new Promise(r => setTimeout(r, 1500)),
  ]).catch(() => {});
}

export interface StackEvents { onSelectionChange: (id: BookId | null) => void }

export function createBookStack(host: HTMLElement, events: StackEvents) {
  const back = createRenderer('book-stack__canvas'), front = createRenderer('book-stack__focus');
  host.append(back.domElement, front.domElement);
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(35, 1, .1, 100);
  addEnvironment(scene, back);
  const anim = createAnimations();
  let books: Book[] = [], selected: Book | null = null, hovered: Book | null = null;
  let frameId = 0, disposed = false, unbind = () => {};

  function select(book: Book) {
    const next = book === selected ? null : book;
    if (selected) anim.close(selected);
    selected = next;
    if (next) {
      anim.open(next);
      react(next);
    }
    events.onSelectionChange(next?.id ?? null);
  }
  function react(book: Book) {
    const index = books.indexOf(book);
    books.forEach((neighbor, i) => {
      const distance = Math.abs(i - index);
      if (distance === 1) anim.settle(neighbor, i < index ? -1 : 1);
    });
  }
  const ray = new THREE.Raycaster(), pt = new THREE.Vector2();
  function pick(e: PointerEvent) {
    const r = back.domElement.getBoundingClientRect();
    pt.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
    ray.setFromCamera(pt, camera);
    const hit = ray.intersectObjects(books.map(b => b.g), true)[0];
    return hit ? hit.object.userData.book as Book : null;
  }
  function hover(book: Book | null) {
    if (book === hovered) return;
    if (hovered) anim.hover(hovered, false);
    hovered = book;
    if (book && book !== selected) anim.hover(book, true);
    back.domElement.style.cursor = book ? 'pointer' : '';
  }
  const turn = () => { if (selected) anim.turn(selected); };

  function resize() {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    back.setSize(w, h); front.setSize(w, h); camera.aspect = w / h;
    const dist = Math.max(13, 2.7 / (.315 * camera.aspect));
    camera.position.set(0, 1.4 + dist * .45, dist * .893); camera.lookAt(0, 1.6, 0);
    camera.updateProjectionMatrix();
  }
  const observer = new ResizeObserver(resize);
  function frame() {
    books.forEach(applyPose);
    renderFocus(back, front, scene, camera, books);
    frameId = requestAnimationFrame(frame);
  }

  loadFonts().then(() => {
    if (disposed) return;
    books = createBooks(scene, back);
    unbind = bindPointer(back.domElement, {
      pick, hover, select, turn, selected: () => selected, react,
      drag: (book, dx, dy) => anim.drag(book, dx, dy),
      release: (book, isSelected) => { if (!isSelected) anim.release(book); },
      zoom: f => { if (selected) anim.zoom(selected, f); },
    });
    observer.observe(host); resize(); frame();
  });

  return {
    selectById: (id: BookId) => { const b = books.find(x => x.id === id); if (b) select(b); },
    close: () => { if (selected) select(selected); },
    turn,
    dispose() {
      disposed = true; cancelAnimationFrame(frameId); observer.disconnect(); unbind();
      books.forEach(b => gsap.killTweensOf(b.state));
      disposeScene(scene);
      [back, front].forEach(r => { r.dispose(); r.forceContextLoss(); r.domElement.remove(); });
    },
  };
}
export type BookStackController = ReturnType<typeof createBookStack>;
