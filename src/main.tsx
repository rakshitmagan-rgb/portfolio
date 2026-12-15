import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BookStackPage } from './book-stack';
createRoot(document.getElementById('root')!).render(<StrictMode><BookStackPage /></StrictMode>);
