import { BOOKS, BookId } from '../data/books';

/** Keyboard access: buttons appear only when focused. */
export function BookNav({ onPick }: { onPick: (id: BookId) => void }) {
  return (
    <nav className="book-stack__nav" aria-label="Books">
      {[...BOOKS].reverse().map(b => <button type="button" key={b.id} onClick={() => onPick(b.id)}>{b.label}</button>)}
    </nav>
  );
}
