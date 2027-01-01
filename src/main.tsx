import React from 'react';
import ReactDOM from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App';
import './index.css';

const isProd = Boolean((import.meta as { env?: { PROD?: boolean } }).env?.PROD);

if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  if (isProd) {
    registerSW({ immediate: true });
  } else {
    navigator.serviceWorker
      .getRegistrations()
      .then((regs) => Promise.all(regs.map((r) => r.unregister())))
      .then(() => {
        if ('caches' in window) {
          return caches
            .keys()
            .then((keys) => Promise.all(keys.map((k) => caches.delete(k))));
        }
        return undefined;
      })
      .catch(() => {
        // Ignore cleanup errors in restricted browser contexts
      });
  }
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
