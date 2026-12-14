import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { PANTONE_COLORS, SIGNATURE_COLOR, ThemeColor } from '../database/pantone';
import { buildTheme } from './palette';

/** localStorage keys. THEME_CSS_KEY is also read by the inline script in index.html. */
const THEME_ID_KEY = 'theme-id';
const THEME_CSS_KEY = 'theme-css';

/** The Pantone Color of the Year for `now`'s year, or the newest one before it; the signature colour if none. */
export function activeYearColor(now: Date = new Date()): ThemeColor {
  const year = now.getFullYear();
  return PANTONE_COLORS.find((color) => Number(color.year) <= year) ?? SIGNATURE_COLOR;
}

/**
 * The visitor's theme colour. Without a choice it is the Pantone colour of the current year, so it changes
 * by itself each January. The signature colour is the stylesheet default (styles.scss);
 * any other colour is applied as custom properties on <html>, and remembered. index.html
 * re-applies the remembered properties before the first paint, so there is no flash.
 */
@Injectable({ providedIn: 'root' })
export class Theme {
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly colors: ThemeColor[] = [SIGNATURE_COLOR, ...PANTONE_COLORS];
  readonly selectedId = signal(activeYearColor().id);
  readonly selected = computed(
    () => this.colors.find((color) => color.id === this.selectedId()) ?? SIGNATURE_COLOR,
  );

  constructor() {
    if (this.isBrowser) {
      const saved = this.read(THEME_ID_KEY);
      // Rebuild instead of trusting the saved CSS: it may come from an older palette.ts
      // (missing or outdated tokens) or an earlier year, which index.html has just applied.
      if (saved && this.colors.some((color) => color.id === saved)) {
        this.apply(saved, true);
      } else {
        this.apply(activeYearColor().id, false);
      }
    }
  }

  /** The visitor's own choice, remembered (the signature colour too, so it is not replaced by the year's colour). */
  select(id: string) {
    this.apply(id, true);
  }

  /** `remember`: a choice made by the visitor. Otherwise only the CSS is kept, so the next visit paints it at once. */
  private apply(id: string, remember: boolean) {
    const color = this.colors.find((item) => item.id === id);
    if (!color || !this.isBrowser) {
      return;
    }
    this.selectedId.set(id);
    const root = this.document.documentElement;
    if (color.id === SIGNATURE_COLOR.id) {
      root.removeAttribute('style');
      this.write(THEME_ID_KEY, remember ? color.id : null);
      this.write(THEME_CSS_KEY, null);
    } else {
      const css = Object.entries(buildTheme(color.hex, color.secondHex))
        .map(([property, value]) => `${property}:${value}`)
        .join(';');
      root.setAttribute('style', css);
      this.write(THEME_ID_KEY, remember ? color.id : null);
      this.write(THEME_CSS_KEY, css);
    }
    const background = getComputedStyle(root).getPropertyValue('--md-sys-color-background').trim();
    this.document.querySelector('meta[name="theme-color"]')?.setAttribute('content', background);
  }

  // Storage can be blocked (private mode, site data off); the theme then just isn't remembered.
  private read(key: string): string | null {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  private write(key: string, value: string | null) {
    try {
      if (value === null) {
        localStorage.removeItem(key);
      } else {
        localStorage.setItem(key, value);
      }
    } catch {
      // Not remembered; the choice still applies to this visit.
    }
  }
}
