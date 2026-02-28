// Polyfill: sockjs-client uses `global` in some bundles.
// Guard it so startup never fails if the property is already defined/read-only.
if (typeof window !== 'undefined' && typeof window.global === 'undefined') {
  try {
    window.global = window;
  } catch (err) {
    // no-op: app can still run without forcing this assignment
  }
}

import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';

const rootEl = document.getElementById('root');

if (!rootEl) {
  throw new Error('Missing #root element in index.html');
}

const root = ReactDOM.createRoot(rootEl);

function renderBootError(message) {
  root.render(
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-6">
      <div className="max-w-2xl w-full bg-white border border-red-200 rounded-xl shadow-sm p-6">
        <h1 className="text-xl font-semibold text-red-700 mb-2">Frontend startup error</h1>
        <p className="text-slate-600 mb-4">The app could not initialize. Error details:</p>
        <pre className="text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded p-3 overflow-auto">
          {message}
        </pre>
      </div>
    </div>
  );
}

async function bootstrap() {
  try {
    const [{ default: App }, { default: AppErrorBoundary }] = await Promise.all([
      import('./App'),
      import('./components/common/AppErrorBoundary'),
    ]);

    root.render(
      <React.StrictMode>
        <AppErrorBoundary>
          <App />
        </AppErrorBoundary>
      </React.StrictMode>
    );
  } catch (err) {
    console.error('Bootstrap error:', err);
    renderBootError(err?.message || String(err));
  }
}

bootstrap();
