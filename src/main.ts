import {enableProdMode} from '@angular/core';
import {platformBrowserDynamic} from '@angular/platform-browser-dynamic';

import {AppModule} from './app/app.module';
import {environment} from './environments/environment';

if (environment.production) {
  enableProdMode();
}

// Capture Chrome's install event before Angular starts bootstrapping.
window.addEventListener('beforeinstallprompt', (event: any) => {
  event.preventDefault();
  (window as any).__lumaInstallPrompt = event;
  window.dispatchEvent(new Event('luma-install-ready'));
});

window.addEventListener('appinstalled', () => {
  (window as any).__lumaInstallPrompt = null;
  window.dispatchEvent(new Event('luma-app-installed'));
});

document.addEventListener('DOMContentLoaded', () => {
  platformBrowserDynamic().bootstrapModule(AppModule);
  // Register only on the deployed production build. The worker is served from
  // the site root so it can control the whole application.
  if (environment.production && 'serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/service-worker.js').catch(error => {
        console.error('Service worker registration failed:', error);
      });
    });
  }
});
