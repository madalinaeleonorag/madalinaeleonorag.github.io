import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map, startWith } from 'rxjs';
import { LANGUAGE, Language, UI } from '../../i18n/ui';

/** Address of the same page in a language: English at `/`, Romanian under `/ro/`. */
export function localizedPath(routerUrl: string, language: Language): string {
  const [, path, rest] = routerUrl.match(/^([^?#]*)(.*)$/s)!;
  // GitHub Pages serves each page as a folder, so end with '/' and save a redirect.
  return (language === 'ro' ? '/ro' : '') + path.replace(/\/?$/, '/') + rest;
}

/**
 * Round button beside the theme button that opens the list of languages (native Popover API, like
 * the theme picker). Each language is its own build, so the options are plain links that load the
 * same page in the other language (no routerLink).
 */
@Component({
  selector: 'app-language-picker',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      type="button"
      class="trigger"
      popovertarget="language-panel"
      [attr.aria-label]="current.toUpperCase() + ', ' + t.button"
      [title]="t.tooltip"
    >
      {{ current.toUpperCase() }}
    </button>

    <nav id="language-panel" class="panel" popover [attr.aria-label]="t.title">
      <p class="panel__title">{{ t.title }}</p>
      <div class="options">
        @for (option of options; track option.id) {
          <a
            class="option"
            [href]="links()[option.id]"
            [attr.hreflang]="option.id"
            [attr.lang]="option.id"
            [attr.aria-current]="option.id === current ? 'true' : null"
          >
            <span class="option__code" aria-hidden="true">{{ option.id.toUpperCase() }}</span>
            <span class="option__name">{{ option.name }}</span>
          </a>
        }
      </div>
    </nav>
  `,
  styleUrl: './language-picker.scss',
})
export class LanguagePicker {
  protected readonly t = UI.language;
  protected readonly current = LANGUAGE;
  protected readonly options: { id: Language; name: string }[] = [
    { id: 'en', name: 'English' },
    { id: 'ro', name: 'Română' },
  ];

  private readonly router = inject(Router);
  private readonly url = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map(() => this.router.url),
      startWith(this.router.url),
    ),
    { initialValue: '/' },
  );
  protected readonly links = computed<Record<Language, string>>(() => ({
    en: localizedPath(this.url(), 'en'),
    ro: localizedPath(this.url(), 'ro'),
  }));
}
