import { resolve } from 'node:path';
import { defineConfig } from 'vite';

const root = process.cwd();

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        home: resolve(root, 'index.html'),
        about: resolve(root, 'about/index.html'),
        projects: resolve(root, 'project/index.html'),
        experience: resolve(root, 'experience/field-notes.html'),
        skills: resolve(root, 'skills/index.html'),
        contact: resolve(root, 'contact/index.html'),
      },
    },
  },
});
