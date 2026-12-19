import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Chip } from '../../../components/chip/chip';
import { ReviewCard } from '../../../components/review-card/review-card';
import { SvgIcon } from '../../../components/svg-icon/svg-icon';
import { UI } from '../../../i18n/ui';
import { JOBS } from '../jobs';

/**
 * One role at `/work-experience/:company`, with links to the previous and next job
 * in time: left goes back to the older role, right goes on to the newer one. (The overview and
 * JOBS list the newest first, so "next" is the one before it in JOBS.) The route resolver has already checked
 * that the company exists.
 */
@Component({
  selector: 'app-job',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SvgIcon, Chip, ReviewCard, RouterLink],
  templateUrl: './job.html',
  styleUrl: './job.scss',
})
export class Job {
  /** Route parameter (component input binding). */
  readonly company = input.required<string>();

  protected readonly t = UI.experience;

  private readonly index = computed(() =>
    Math.max(
      0,
      JOBS.findIndex((job) => job.slug === this.company()),
    ),
  );
  readonly job = computed(() => JOBS[this.index()]);
  readonly position = computed(() => this.t.role(JOBS.length - this.index(), JOBS.length));
  readonly previous = computed(() => JOBS[this.index() + 1]);
  readonly next = computed(() => JOBS[this.index() - 1]);
}
