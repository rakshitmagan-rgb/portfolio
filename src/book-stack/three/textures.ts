import * as THREE from 'three';

export const font = (s: number, b = 700) => `${b} ${s}px "Bricolage Grotesque",sans-serif`;
type Draw = (g: CanvasRenderingContext2D, w: number, h: number) => void;

export function canvasTexture(renderer: THREE.WebGLRenderer, w: number, h: number, draw: Draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d')!, c.width, c.height);
  const t = new THREE.CanvasTexture(c);
  t.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return t;
}
export function printedPlane(renderer: THREE.WebGLRenderer, w: number, h: number, draw: Draw) {
  const map = canvasTexture(renderer, 1024, Math.round(1024 * h / w), draw);
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map, transparent: true, roughness: .8 }));
}
export function paperMaterial() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d')!;
  g.fillStyle = '#f3eee0'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#cfc6ad';
  for (let y = 0; y < 128; y += 6) g.fillRect(0, y, 128, 1);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, 4);
  return new THREE.MeshStandardMaterial({ map: t, roughness: 1 });
}
/** One emblem per book: envelope, dot grid, sunburst, blocks, mountains */
export function motif(c: CanvasRenderingContext2D, i: number, x: number, y: number) {
  c.save(); c.translate(x, y); c.lineWidth = 8; c.lineJoin = 'round';
  const line = (p: number[][]) => { c.beginPath(); p.forEach(([a, b], k) => k ? c.lineTo(a, b) : c.moveTo(a, b)); c.stroke(); };
  if (i === 0) { c.strokeRect(-140, -90, 280, 180); line([[-140, -90], [0, 20], [140, -90]]); }
  if (i === 1) for (let a = 0; a < 5; a++) for (let b = 0; b < 5; b++) { c.beginPath(); c.arc(a * 56 - 112, b * 56 - 112, 6 + (a + b) % 4 * 5, 0, 7); c.fill(); }
  if (i === 2) {
    for (let k = 0; k < 24; k++) { const t = k * Math.PI / 12, r = k % 2 ? 125 : 160; line([[Math.cos(t) * 70, Math.sin(t) * 70], [Math.cos(t) * r, Math.sin(t) * r]]); }
    c.beginPath(); c.arc(0, 0, 48, 0, 7); c.fill();
  }
  if (i === 3) { c.strokeRect(-130, -130, 170, 170); c.fillRect(-40, -40, 110, 110); c.beginPath(); c.arc(70, 70, 85, 0, 7); c.stroke(); }
  if (i === 4) { line([[-170, 90], [-60, -80], [10, 30], [60, -40], [170, 90], [-170, 90]]); c.beginPath(); c.arc(90, -115, 34, 0, 7); c.fill(); }
  c.restore();
}
