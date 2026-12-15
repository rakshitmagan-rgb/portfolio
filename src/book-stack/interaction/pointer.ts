import type { Book } from '../three/createBooks';

interface Handlers {
  pick: (e: PointerEvent) => Book | null;
  selected: () => Book | null;
  hover: (b: Book | null) => void;
  select: (b: Book) => void;
  turn: () => void;
  drag: (b: Book, dx: number, dy: number) => void;
  release: (b: Book, selected: boolean) => void;
  react: (b: Book) => void;
  zoom: (f: number) => void;
}
/** Mouse, touch, pinch, wheel and Escape. Returns a cleanup function. */
export function bindPointer(el: HTMLElement, h: Handlers) {
  const down = new Map<number, { x: number; y: number; startX: number; startY: number; book: Book | null }>();
  let activeBook: Book | null = null, moved = false, pinching = false;
  const gap = () => {
    const [a, b] = [...down.values()];
    return a && b ? Math.hypot(a.x - b.x, a.y - b.y) : 0;
  };
  const finish = () => {
    if (activeBook && moved) h.release(activeBook, activeBook === h.selected());
    activeBook = null; moved = false; pinching = false;
  };
  const abort = new AbortController(), o = { signal: abort.signal };
  el.addEventListener('pointerdown', e => {
    const book = h.pick(e);
    down.set(e.pointerId, { x: e.clientX, y: e.clientY, startX: e.clientX, startY: e.clientY, book });
    if (down.size === 1) activeBook = book;
    else pinching = true;
    el.setPointerCapture(e.pointerId);
  }, o);
  el.addEventListener('pointermove', e => {
    const p = down.get(e.pointerId);
    if (!p) { if (e.pointerType === 'mouse') h.hover(h.pick(e)); return; }
    const dx = e.clientX - p.x, dy = e.clientY - p.y;
    const before = down.size === 2 ? gap() : 0;
    p.x = e.clientX; p.y = e.clientY;
    if (before) {
      pinching = true;
      h.zoom(gap() / before);
    } else if (activeBook && Math.hypot(e.clientX - p.startX, e.clientY - p.startY) > 8) {
      if (!moved) {
        h.react(activeBook);
      }
      moved = true;
      h.drag(activeBook, dx, dy);
    }
  }, o);
  el.addEventListener('pointerup', e => {
    const p = down.get(e.pointerId);
    down.delete(e.pointerId);
    if (down.size) return;
    if (!moved && !pinching && p) {
      const b = p.book, s = h.selected();
      if (b && b === s) h.turn(); else if (b) h.select(b); else if (s) h.select(s);
    }
    finish();
  }, o);
  el.addEventListener('pointercancel', e => {
    down.delete(e.pointerId);
    if (!down.size) finish();
  }, o);
  el.addEventListener('pointerleave', () => h.hover(null), o);
  el.addEventListener('wheel', e => { e.preventDefault(); h.zoom(Math.exp(-e.deltaY * .001)); }, { passive: false, signal: abort.signal });
  addEventListener('keydown', e => { const s = h.selected(); if (e.key === 'Escape' && s) h.select(s); }, o);
  return () => { abort.abort(); finish(); };
}
