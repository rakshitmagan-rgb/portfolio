import * as THREE from 'three';
import { gsap } from 'gsap';
import type { Book, BookState } from '../three/createBooks';

export function createAnimations() {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tween = (o: BookState, v: Partial<BookState>, d: number) =>
    gsap.to(o, { ...v, duration: still ? 0 : d, ease: 'power2.inOut', overwrite: 'auto' });
  return {
    hover: (b: Book, on: boolean) => tween(b.state, { hover: on ? 1 : 0 }, .4),
    open: (b: Book) => tween(b.state, { open: 1, hover: 0 }, 1.2),
    close: (b: Book) => {
      const s = b.state; s.yaw = Math.atan2(Math.sin(s.yaw), Math.cos(s.yaw));
      tween(s, { open: 0, yaw: 0, pitch: 0, zoom: 1 }, 1);
    },
    turn: (b: Book) => tween(b.state, { yaw: (Math.round(b.state.yaw / Math.PI) + 1) * Math.PI }, .8),
    release: (b: Book) => tween(b.state, { yaw: 0, pitch: 0 }, .65),
    settle: (b: Book, direction: number) => {
      gsap.fromTo(b.state, { settle: 0 }, {
        settle: direction * .035, duration: still ? 0 : .18, ease: 'power2.out',
        yoyo: true, repeat: still ? 0 : 1, onComplete: () => { b.state.settle = 0; },
      });
    },
    drag: (b: Book, dx: number, dy: number) => {
      const s = b.state; gsap.killTweensOf(s, 'yaw,pitch');
      const pitchLimit = s.open > 0 ? 1 : .12;
      s.yaw += dx * .01; s.pitch = THREE.MathUtils.clamp(s.pitch + dy * .008, -pitchLimit, pitchLimit);
    },
    zoom: (b: Book, f: number) => {
      gsap.killTweensOf(b.state, 'zoom'); b.state.zoom = THREE.MathUtils.clamp(b.state.zoom * f, .75, 1.4);
    },
  };
}

const q = new THREE.Quaternion(), axis = new THREE.Vector3(0, 1, 0), side = new THREE.Vector3(1, 0, 0);
const mix = THREE.MathUtils.lerp;
/** Turns animation state into each book's transform, once per frame. */
export function applyPose({ g, home, state: { hover, open, yaw, pitch, zoom, settle } }: Book) {
  const out = Math.min(1, open * 2), up = Math.max(0, open * 2 - 1);
  // Slide clear of the pile first, then rise and face the viewer
  g.position.set(mix(home.x + settle, 0, up), mix(home.y + hover * .055 + Math.abs(settle) * .2, 3.1, up), mix(hover * .24 + settle * .5, 3.3, out));
  g.rotation.set(mix(0, 1.1, up) + hover * .035, mix(home.ry, 0, out), hover * .025 + settle * .025);
  // Turn around the book's own upright axis, then tip it
  g.quaternion.premultiply(q.setFromAxisAngle(axis, yaw));
  g.quaternion.premultiply(q.setFromAxisAngle(side, pitch));
  g.scale.setScalar(mix(1, zoom, up));
}
