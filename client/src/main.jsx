import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { LangProvider } from './i18n.jsx';
import './styles.css';

const rootEl = document.getElementById('root');

function showError(err) {
  const msg = (err && (err.stack || err.message || String(err))) || 'Unknown error';
  if (window.__showAppError) window.__showAppError(msg);
  else if (rootEl) rootEl.innerHTML = '<pre style="padding:16px;white-space:pre-wrap">' + msg + '</pre>';
}

window.addEventListener('error', (e) => showError(e.error || e.message));
window.addEventListener('unhandledrejection', (e) => showError(e.reason));

try {
  if (!rootEl) throw new Error('Root element not found');
  createRoot(rootEl).render(
    <React.StrictMode>
      <BrowserRouter>
        <LangProvider>
          <App />
        </LangProvider>
      </BrowserRouter>
    </React.StrictMode>
  );
} catch (err) {
  showError(err);
}
