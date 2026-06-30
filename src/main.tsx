import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Register service worker for offline viewing safely
try {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      try {
        navigator.serviceWorker.register('/sw.js')
          .then((registration) => {
            console.log('[Service Worker] Registered successfully with scope:', registration.scope);
          })
          .catch((error) => {
            console.error('[Service Worker] Registration failed:', error);
          });
      } catch (innerError) {
        console.warn('[Service Worker] Sync registration error:', innerError);
      }
    });
  }
} catch (outerError) {
  console.warn('[Service Worker] Blocked by environment/sandbox:', outerError);
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

