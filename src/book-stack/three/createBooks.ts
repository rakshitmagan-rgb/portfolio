import * as THREE from 'three';
import { BOOKS, BookConfig } from '../data/books';
import { font, motif, paperMaterial, printedPlane } from './textures';

export interface BookState { hover: number; open: number; yaw: number; pitch: number; zoom: number; settle: number }
export interface Book extends BookConfig { g: THREE.Group; home: { x: number; y: number; ry: number }; state: BookState }

function slab(w: number, h: number, d: number, r: number, mat: THREE.Material) {
  const s = new THREE.Shape(), x = w / 2 - r, y = d / 2 - r;
  s.absarc(x, y, r, 0, Math.PI / 2, false); s.absarc(-x, y, r, Math.PI / 2, Math.PI, false);
  s.absarc(-x, -y, r, Math.PI, Math.PI * 1.5, false); s.absarc(x, -y, r, Math.PI * 1.5, Math.PI * 2, false);
  const g = new THREE.ExtrudeGeometry(s, { depth: h - .03, bevelThickness: .015, bevelSize: .015, bevelOffset: -.015, bevelSegments: 2 });
  g.rotateX(-Math.PI / 2); g.translate(0, -(h - .03) / 2, 0);
  const m = new THREE.Mesh(g, mat); m.castShadow = m.receiveShadow = true; return m;
}

export function createBooks(scene: THREE.Scene, renderer: THREE.WebGLRenderer): Book[] {
  const paper = paperMaterial();
  let y = 0;
  return BOOKS.map((b, i) => {
    const g = new THREE.Group(), mat = new THREE.MeshStandardMaterial({ color: b.color, roughness: .62, metalness: .015 }), t = .075;
    [b.h / 2 - t / 2, t / 2 - b.h / 2].forEach(o => { const c = slab(b.w, t, b.d, .06, mat); c.position.y = o; g.add(c); });
    const spine = slab(b.w, b.h - .02, .14, .065, mat); spine.position.z = b.d / 2 - .07; g.add(spine);
    const pages = new THREE.Mesh(new THREE.BoxGeometry(b.w - .12, b.h - t * 2, b.d - .22), paper);
    pages.position.z = -.03; pages.castShadow = true; g.add(pages);

    const sp = printedPlane(renderer, b.w - .3, b.h - .1, (c, W, H) => {
      c.fillStyle = b.ink; c.textBaseline = 'middle';
      [0, 18, W - 26, W - 8].forEach(x => c.fillRect(x, 0, 8, H));
      c.font = font(H * .52); c.fillText(b.label, 60, H / 2);
      c.font = font(H * .3, 400); c.textAlign = 'right'; c.fillText('Rakshit Magan', W - 60, H / 2);
    });
    sp.position.z = b.d / 2 + .002; g.add(sp);

    const face = (back: boolean) => printedPlane(renderer, b.w - .1, b.d - .1, (c, W, H) => {
      c.fillStyle = b.color; c.fillRect(0, 0, W, H);
      for (let k = 0; k < 5000; k++) { c.fillStyle = k % 2 ? '#ffffff12' : '#00000014'; c.fillRect(Math.random() * W, Math.random() * H, k % 4 ? 9 : 2, k % 4 ? 2 : 9); }
      c.fillStyle = c.strokeStyle = b.ink;
      c.lineWidth = 7; c.strokeRect(30, 30, W - 60, H - 60); c.lineWidth = 2; c.strokeRect(46, 46, W - 92, H - 92);
      if (back) {
        c.textAlign = 'center'; c.font = font(44, 400); b.blurb.forEach((s, k) => c.fillText(s, W / 2, H / 2 - 40 + k * 64));
        c.font = font(34); c.fillText('Rakshit Magan', W / 2, H - 90); return;
      }
      c.font = font(118); c.fillText(b.label, 80, 190); c.font = font(44, 400); c.fillText('Rakshit Magan', 84, H - 86);
      motif(c, i, W - 250, H / 2 + 70);
    });
    const cover = face(false); cover.rotation.x = -Math.PI / 2; cover.position.y = b.h / 2 + .002; g.add(cover);
    const rear = face(true); rear.rotation.set(Math.PI / 2, 0, Math.PI); rear.position.y = -b.h / 2 - .002; g.add(rear);
    if (i % 2) {
      const rib = new THREE.Mesh(new THREE.BoxGeometry(.55, .02, .18), new THREE.MeshStandardMaterial({ color: '#c4392f' }));
      rib.position.set(b.w / 2, 0, -.3); g.add(rib);
    }

    const book: Book = { ...b, g, home: { x: b.x, y: y + b.h / 2, ry: b.ry }, state: { hover: 0, open: 0, yaw: 0, pitch: 0, zoom: 1, settle: 0 } };
    y += b.h + .004;
    g.traverse(o => { o.userData.book = book; });
    scene.add(g);
    return book;
  });
}
