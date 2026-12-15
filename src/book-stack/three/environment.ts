import * as THREE from 'three';
import { canvasTexture } from './textures';

export function addEnvironment(scene: THREE.Scene, renderer: THREE.WebGLRenderer) {
  scene.add(new THREE.HemisphereLight(0xffffff, 0x756454, .82));
  const sun = new THREE.DirectionalLight(0xfff4e2, .55);
  sun.position.set(-5, 10, 6); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 4;
  Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7 });
  scene.add(sun);
  const spot = new THREE.SpotLight(0xffdfb5, 1.05, 20, Math.PI / 5, .82, 2);
  spot.position.set(0, 8, 1.5); spot.target.position.set(0, .6, 0); spot.castShadow = true;
  spot.shadow.mapSize.set(1024, 1024); spot.shadow.radius = 6; spot.shadow.bias = -.00015;
  scene.add(spot, spot.target);
  const fill = new THREE.PointLight(0x9bb7c8, .18, 18, 2);
  fill.position.set(4, 4, 3); scene.add(fill);

  const wood = canvasTexture(renderer, 1024, 1024, (g, W, H) => {
    for (let x = 0; x < W; x += 128) {
      g.fillStyle = ['#7a4e2f', '#835636', '#714628', '#7f5232'][(x / 128) % 4]; g.fillRect(x, 0, 128, H);
      g.fillStyle = '#3d2414'; g.fillRect(x, 0, 3, H);
      for (let k = 0; k < 45; k++) {
        g.strokeStyle = `rgba(40,20,8,${.06 + Math.random() * .15})`; g.lineWidth = 1 + Math.random() * 2;
        const px = x + Math.random() * 128;
        g.beginPath(); g.moveTo(px, 0); g.bezierCurveTo(px + 14, H * .3, px - 14, H * .7, px, H); g.stroke();
      }
    }
  });
  wood.wrapS = wood.wrapT = THREE.RepeatWrapping; wood.repeat.set(5, 2);

  const add = (geo: THREE.BufferGeometry, color: number, x: number, y: number, z: number, o: THREE.MeshStandardMaterialParameters = {}) => {
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color, roughness: .72, ...o }));
    m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; scene.add(m); return m;
  };
  add(new THREE.BoxGeometry(50, .5, 22), 0xffffff, 0, -.26, 5, { map: wood, roughness: .82 });
  // Mug and pencil
  add(new THREE.CylinderGeometry(.55, .5, 1.1, 40), 0xd9573f, -3.7, .55, -2.2, { roughness: .24, metalness: .02 });
  add(new THREE.CircleGeometry(.46, 40), 0x3a2012, -3.7, 1.103, -2.2).rotation.x = -Math.PI / 2;
  add(new THREE.TorusGeometry(.32, .09, 12, 32), 0xd9573f, -4.3, .55, -2.2, { roughness: .24, metalness: .02 });
  add(new THREE.CylinderGeometry(.08, .08, 2.6, 6), 0xe7b53c, 3.6, .08, .8, { roughness: .48 }).rotation.set(Math.PI / 2, 0, .5);
}
