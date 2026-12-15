import * as THREE from 'three';
import type { Book } from './createBooks';

export function createRenderer(className: string) {
  const r = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  r.setPixelRatio(Math.min(devicePixelRatio, 2));
  r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
  r.domElement.className = className;
  return r;
}
/** Blurred scene on `back`; the inspected book alone and sharp on `front`. */
export function renderFocus(back: THREE.WebGLRenderer, front: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera, books: Book[]) {
  // A book joins the sharp layer only once it has cleared the pile
  let focus: Book | null = null, amount = 0;
  for (const b of books) { const u = b.state.open * 2 - 1; if (u > amount) { amount = u; focus = b; } }
  back.domElement.style.filter = focus ? `blur(${9 * amount}px) brightness(${1 - .3 * amount})` : '';
  if (focus) focus.g.visible = false;
  back.render(scene, camera);
  front.domElement.style.display = focus ? 'block' : 'none';
  if (!focus) return;
  const g = focus.g, shown = scene.children.map(o => o.visible);
  scene.children.forEach(o => { if (!(o as THREE.Light).isLight) o.visible = o === g; });
  front.render(scene, camera);
  scene.children.forEach((o, k) => { o.visible = shown[k]; });
  g.visible = true;
}
export function disposeScene(scene: THREE.Scene) {
  scene.traverse(o => {
    const m = o as THREE.Mesh;
    m.geometry?.dispose();
    const mat = m.material as THREE.MeshStandardMaterial | undefined;
    mat?.map?.dispose(); mat?.dispose();
  });
}
