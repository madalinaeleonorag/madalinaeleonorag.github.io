import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { COPYRIGHT, LEGAL_DOCUMENTS, LEGAL_UPDATED, Language, LegalDocumentId } from '../../database/dosememo-legal';

const UPDATED_LABEL: Record<Language, string> = { en: 'Last updated', ro: 'Ultima actualizare' };

/** Public copies of the DoseMemo privacy policy and terms of use, linked from Google Play. English first, Romanian on request. */
@Component({
  selector: 'app-dosememo-legal',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  templateUrl: './dosememo-legal.html',
  styleUrl: './dosememo-legal.scss',
})
export class DoseMemoLegal {
  private readonly id = inject(ActivatedRoute).snapshot.data['document'] as LegalDocumentId;
  readonly language = signal<Language>('en');
  readonly document = computed(() => LEGAL_DOCUMENTS[this.id][this.language()]);
  readonly updated = computed(() => `${UPDATED_LABEL[this.language()]}: ${LEGAL_UPDATED}`);
  readonly otherDocument = this.id === 'privacy' ? { path: '/projects/dosememo/terms', label: 'Terms of use' } : { path: '/projects/dosememo/privacy', label: 'Privacy policy' };
  readonly copyright = COPYRIGHT;
}
