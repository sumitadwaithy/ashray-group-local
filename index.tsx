import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import "./index.css";

// OPTIONAL: If BlogManager is top-level instead of App,
// import CMSBlogEditor from './editor/CMSBlogEditor';

const container = document.getElementById('root');

if (!container) {
  throw new Error('Root container missing in index.html');
}

const root = createRoot(container);

root.render(
  <React.StrictMode>
    <App />
    {/* If you want BlogManager as root instead:
        <CMSBlogEditor />
    */}
  </React.StrictMode>
);