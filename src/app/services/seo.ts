import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { localizedPath } from '../components/language-picker/language-picker';
import { LANGUAGE, Language, UI } from '../i18n/ui';

export const SITE_URL = 'https://madalinaeleonorag.github.io';
const DEFAULT_IMAGE = `${SITE_URL}/assets/portfolio-preview.png?v=2026-12-26`;
// Bump when a preview image changes, so LinkedIn and others fetch it again.
const PREVIEW_VERSION = '2026-12-28b';
const LOCALES: Record<Language, string> = { en: 'en_US', ro: 'ro_RO' };

/**
 * Per-page description, canonical URL, language and social preview tags.
 * Runs during prerendering too, so every static page ships with its own tags.
 * Pages set `data: { description }` in app.routes.ts; the title comes from the route `title`.
 * A page can set `data.previewImage` (a 1200 x 630 PNG under public/assets/) for its own link preview.
 */
@Injectable({ providedIn: 'root' })
export class Seo {
  private readonly router = inject(Router);
  private readonly meta = inject(Meta);
  private readonly title = inject(Title);
  private readonly document = inject(DOCUMENT);

  init() {
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(() => this.update());
  }

  private update() {
    let route: ActivatedRouteSnapshot = this.router.routerState.snapshot.root;
    while (route.firstChild) {
      route = route.firstChild;
    }

    const description: string = route.data['description'] ?? UI.routes.home.description;
    const path = this.router.url.split(/[?#]/)[0];
    const url = SITE_URL + localizedPath(path, LANGUAGE);
    const title = route.title ?? this.title.getTitle();

    // index.html is shared by both builds and says lang="en".
    this.document.documentElement.lang = LANGUAGE;
    this.meta.updateTag({ property: 'og:locale', content: LOCALES[LANGUAGE] });
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({
      name: 'robots',
      content: route.data['noindex'] ? 'noindex' : 'index, follow',
    });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: url });
    const previewImage: string | undefined = route.data['previewImage'];
    const image = previewImage
      ? `${SITE_URL}/assets/${previewImage}?v=${PREVIEW_VERSION}`
      : DEFAULT_IMAGE;
    const imageAlt = previewImage ? title : UI.routes.previewAlt;
    this.meta.updateTag({ property: 'og:image', content: image });
    this.meta.updateTag({ name: 'twitter:image', content: image });
    this.meta.updateTag({ property: 'og:image:alt', content: imageAlt });
    this.meta.updateTag({ name: 'twitter:image:alt', content: imageAlt });
    this.meta.updateTag({ name: 'twitter:title', content: title });
    this.meta.updateTag({ name: 'twitter:description', content: description });
    // The not-found page is served at any URL, so it gets no canonical.
    this.setCanonical(route.data['noindex'] ? null : url);
    this.setAlternates(route.data['noindex'] ? null : path);

    // The structured data in index.html names the current employer. A page that must not be
    // tied to a company sets `data: { noEmployer: true }` and is served without it.
    if (route.data['noEmployer']) {
      this.document.head.querySelector('script[type="application/ld+json"]')?.remove();
    }
  }

  /** Tells search engines that the English and Romanian pages are translations of each other. */
  private setAlternates(path: string | null) {
    this.document.head
      .querySelectorAll('link[rel="alternate"][hreflang]')
      .forEach((link) => link.remove());
    if (path === null) {
      return;
    }
    const languages: [string, Language][] = [
      ['en', 'en'],
      ['ro', 'ro'],
      ['x-default', 'en'],
    ];
    for (const [hreflang, language] of languages) {
      const link = this.document.createElement('link');
      link.rel = 'alternate';
      link.setAttribute('hreflang', hreflang);
      link.href = SITE_URL + localizedPath(path, language);
      this.document.head.appendChild(link);
    }
  }

  private setCanonical(url: string | null) {
    let link = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!url) {
      link?.remove();
      return;
    }
    if (!link) {
      link = this.document.createElement('link');
      link.rel = 'canonical';
      this.document.head.appendChild(link);
    }
    link.href = url;
  }
}
