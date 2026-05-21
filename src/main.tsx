import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';

// ─── Validate environment before React mounts ────────────────────────────────
function validateEnvironment(): void {
  const apiKey = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;

  if (!apiKey) {
    const message =
      'Environment variable VITE_UNSPLASH_ACCESS_KEY is not set.\n' +
      'Please create a .env file in the project root:\n\n' +
      'VITE_UNSPLASH_ACCESS_KEY=your_key_here\n\n' +
      'Get a free key at: https://unsplash.com/developers';

    console.error(message);

    const root = document.getElementById('root');
    if (root) {
      root.innerHTML = `
        <div style="
          padding: 2rem;
          background: #1a0a10;
          color: #f0f4f8;
          font-family: system-ui;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
        ">
          <div style="max-width: 500px;">
            <h1>Configuration Error</h1>
            <p>Vibe Atlas is missing the Unsplash API key.</p>
            <p>Please check your .env file and restart the app.</p>
          </div>
        </div>
      `;
    }

    throw new Error(message);
  }

  if (import.meta.env.DEV) {
    console.log('[Vibe Atlas] API key loaded (length: ' + apiKey.length + ')');
  }
}

validateEnvironment();

// ─── Dev-only performance monitoring ─────────────────────────────────────────
if (import.meta.env.DEV) {
  const startTime = performance.now();

  const rootElement = document.getElementById('root');

  if (!rootElement) {
    throw new Error('[Vibe Atlas] Root element #root not found in the DOM.');
  }

  createRoot(rootElement).render(
    <StrictMode>
      <App />
    </StrictMode>
  );

  setTimeout(() => {
    const endTime = performance.now();
    console.log(`[Vibe Atlas] Initial render took ${(endTime - startTime).toFixed(2)}ms`);

    try {
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          console.log(`[Vibe Atlas] LCP: ${(entry as any).renderTime || (entry as any).loadTime}ms`);
        }
      });
      observer.observe({ entryTypes: ['largest-contentful-paint'] });
    } catch {
      // PerformanceObserver not available
    }
  }, 0);
} else {
  const rootElement = document.getElementById('root');

  if (!rootElement) {
    throw new Error('[Vibe Atlas] Root element #root not found in the DOM.');
  }

  createRoot(rootElement).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}
