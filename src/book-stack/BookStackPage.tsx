import { useEffect, useRef, useState } from 'react';
import { BookControls } from './components/BookControls';
import { BookNav } from './components/BookNav';
import { BookStackController, createBookStack } from './createBookStack';
import type { BookId } from './data/books';
import './BookStackPage.css';

export interface BookStackPageProps { onBookSelect?: (bookId: BookId) => void }

export function BookStackPage({ onBookSelect }: BookStackPageProps) {
  const host = useRef<HTMLDivElement>(null);
  const stack = useRef<BookStackController | null>(null);
  const callback = useRef(onBookSelect);
  callback.current = onBookSelect; // a new callback never rebuilds the scene
  const [selected, setSelected] = useState<BookId | null>(null);

  useEffect(() => {
    const s = createBookStack(host.current!, {
      onSelectionChange: id => { setSelected(id); if (id) callback.current?.(id); },
    });
    stack.current = s;
    return () => { s.dispose(); stack.current = null; setSelected(null); };
  }, []);

  return (
    <main className="book-stack">
      <BookNav onPick={id => stack.current?.selectById(id)} />
      <div className="book-stack__stage" ref={host} />
      {selected && <BookControls
        onTurn={() => stack.current?.turn()}
        onClose={() => stack.current?.close()}
        onReadAbout={selected === 'about' ? () => { window.location.href = './about/The_Curiosity_Department__3_ (1).html'; } : undefined}
      />}
      <p className="book-stack__msg" aria-live="polite">
        {selected === 'about' ? 'Explore the back-cover note; tap Read About when ready' : selected ? 'Drag to turn, scroll or pinch to zoom' : 'Pick a book'}
      </p>
    </main>
  );
}
