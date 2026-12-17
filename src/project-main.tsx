import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import ProjectsDepartment from './ProjectsDepartment';

createRoot(document.getElementById('root')!).render(
  <StrictMode><ProjectsDepartment /></StrictMode>,
);
