import { useEffect, useRef, useState } from 'react';
import { BookControls } from './components/BookControls';
import { BookNav } from './components/BookNav';
import type { BookStackController } from './createBookStack';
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
    let scene: BookStackController | null = null;
    let cancelled = false;

    void import('./createBookStack').then(({ createBookStack }) => {
      if (cancelled) return;
      scene = createBookStack(host.current!, {
        onSelectionChange: id => { setSelected(id); if (id) callback.current?.(id); },
      });
      stack.current = scene;
    });

    return () => {
      cancelled = true;
      scene?.dispose();
      stack.current = null;
      setSelected(null);
    };
  }, []);

  return (
    <main className="book-stack">
      <header className="book-stack__intro">
        <p className="book-stack__eyebrow">Rakshit Magan <span>/</span> field notes</p>
        <h1>A desk for<br /><span>what-ifs.</span></h1>
      </header>
      <div className="book-stack__stamp" aria-hidden="true">
        <span>VOL. 01</span>
        <strong>Side quest</strong>
        <span>IN PROGRESS</span>
      </div>
      <p className="book-stack__note" aria-hidden="true">
        currently figuring it out <span>↗</span>
      </p>
      <span className="book-stack__star" aria-hidden="true" />
      <BookNav onPick={id => stack.current?.selectById(id)} />
      <div className="book-stack__stage" ref={host} />
      {selected && <BookControls
        onTurn={() => stack.current?.turn()}
        onClose={() => stack.current?.close()}
        onReadProjects={selected === 'projects' ? () => { window.location.href = './project/index.html'; } : undefined}
        onReadExperience={selected === 'experience' ? () => { window.location.href = './experience/field-notes.html'; } : undefined}
        onReadAbout={selected === 'about' ? () => { window.location.href = './about/'; } : undefined}
        onReadSkills={selected === 'skills' ? () => { window.location.href = './skills/index.html'; } : undefined}
        onReadContact={selected === 'contact' ? () => { window.location.href = './contact/index.html'; } : undefined}
      />}
      <p className="book-stack__msg" aria-live="polite">
        {selected === 'about' ? 'Explore the back-cover note; tap Read About when ready' : selected === 'projects' ? 'Explore the project file; tap Read Projects when ready' : selected ? 'Drag to turn, scroll or pinch to zoom' : 'Pick a book'}
      </p>
    </main>
  );
}
