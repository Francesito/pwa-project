import { Injectable } from '@angular/core';

@Injectable()
export class PreferencesService {
  compactView = false;
  reducedMotion = false;
  private loaded = false;

  load(): void {
    if (this.loaded) { return; }
    this.loaded = true;
    if (typeof window === 'undefined') { return; }
    try {
      this.compactView = window.localStorage.getItem('luma.compactView') === 'true';
      this.reducedMotion = window.localStorage.getItem('luma.reducedMotion') === 'true';
    } catch (_) {
      // Preferences remain usable for the current session if storage is blocked.
    }
  }

  setCompactView(value: boolean): void {
    this.compactView = value;
    this.persist('luma.compactView', value);
  }

  setReducedMotion(value: boolean): void {
    this.reducedMotion = value;
    this.persist('luma.reducedMotion', value);
  }

  private persist(key: string, value: boolean): void {
    if (typeof window !== 'undefined') {
      try { window.localStorage.setItem(key, value ? 'true' : 'false'); } catch (_) { /* Keep the in-memory preference. */ }
    }
  }
}
