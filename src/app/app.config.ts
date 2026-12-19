import { ApplicationConfig, LOCALE_ID, provideBrowserGlobalErrorListeners } from '@angular/core';
import {
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
  withNavigationErrorHandler,
  withViewTransitions,
} from '@angular/router';
import {
  provideClientHydration,
  withEventReplay,
  withIncrementalHydration,
} from '@angular/platform-browser';
import { routes } from './app.routes';
import { LOCALE } from './i18n/ui';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    { provide: LOCALE_ID, useValue: LOCALE },
    provideRouter(
      routes,
      withViewTransitions({ skipInitialTransition: true }),
      // Query params bind to component inputs of the same name (used by the Reviews filters).
      withComponentInputBinding(),
      // New pages open at the top; Back restores the previous position.
      // Anchor scrolling keeps fragment-only changes (case study tabs) from jumping to the top.
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' }),
      // Each deploy renames the code files and removes the old ones, so a tab opened before it cannot load a page's
      // code. Load the address fresh instead of showing an error.
      withNavigationErrorHandler(({ error, url }) => {
        const message = error instanceof Error ? error.message : String(error);
        if (typeof window !== 'undefined' && /dynamically imported module|Importing a module script failed|Loading chunk/i.test(message)) {
          // `url` is relative to <base href>, which is /ro/ in the Romanian build.
          window.location.assign(document.baseURI.replace(/\/$/, '') + url);
        }
      }),
    ),
    // Prerendered HTML is reused; `@defer (hydrate on ...)` blocks load their JavaScript only when needed.
    provideClientHydration(withEventReplay(), withIncrementalHydration()),
  ],
};
