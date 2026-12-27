import { ChangeDetectionStrategy, Component, afterNextRender, inject, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { Tab, TabBar } from '../../components/tab-bar/tab-bar';
import { Chip } from '../../components/chip/chip';
import { Zoomable } from '../../components/image-viewer/zoomable';
import { CASE_STUDY, DOSEMEMO_PAGE } from '../../i18n/case-studies';
import { AssetPathPipe } from '../../pipes/asset-path-pipe';
import { DOSEMEMO } from '../../database/dosememo';

/**
 * The Android download count, rounded down so a growing number reads well ("20+"): nothing below 10, then tens,
 * fifties from 100 and hundreds from 1000.
 */
export function roundedDownloads(count: number): string | null {
  if (!Number.isFinite(count) || count < 10) return null;
  const step = count < 100 ? 10 : count < 1000 ? 50 : 100;
  return String(Math.floor(count / step) * step);
}

// Fragments let each tab be shared directly, e.g. /projects/dosememo#architecture
const TABS: Tab[] = DOSEMEMO_PAGE.tabs;
const TAB_FRAGMENTS = TABS.map((tab) => tab.id);

@Component({
  selector: 'app-dosememo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TabBar, NgTemplateOutlet, Chip, AssetPathPipe, Zoomable, RouterLink],
  templateUrl: './dosememo.html',
  styleUrl: './dosememo.scss',
})
export class DoseMemo {
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  protected readonly t = DOSEMEMO_PAGE;
  protected readonly common = CASE_STUDY;
  readonly project = DOSEMEMO;
  readonly tabs = TABS;
  /** Read in the browser from the demo's counter (one number, nothing about visitors); stays empty if it fails. */
  readonly downloads = signal<string | null>(null);

  constructor() {
    afterNextRender(() => {
      fetch(this.project.app.tryIt.countUrl)
        .then((response) => response.json())
        .then(({ downloads }: { downloads: number }) => this.downloads.set(roundedDownloads(downloads)))
        .catch(() => undefined);
    });
  }

  selectedTab = toSignal(
    this.route.fragment.pipe(map((fragment) => Math.max(TAB_FRAGMENTS.indexOf(fragment ?? ''), 0))),
    { initialValue: 0 },
  );

  /** Moves the "More screens" carousel by most of its visible width. */
  scrollGallery(track: HTMLElement, direction: 1 | -1) {
    track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: 'smooth' });
  }

  selectTab(index: number) {
    this.router.navigate([], {
      fragment: TAB_FRAGMENTS[index],
      replaceUrl: true,
    });
  }
}
