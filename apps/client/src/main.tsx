import * as React from 'react';
import { createRoot } from 'react-dom/client';

import './index.css';
import App from './App.js';

const rootElement: HTMLElement | null = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element with ID "root" not found in the DOM.');
}

createRoot(rootElement as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
