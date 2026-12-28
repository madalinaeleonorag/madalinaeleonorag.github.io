import { localizedPath } from '../components/language-picker/language-picker';
import * as caseStudies from './case-studies';
import * as caseStudiesRo from './case-studies.ro';
import * as ui from './ui';
import * as uiRo from './ui.ro';
import * as certifications from '../database/certifications';
import * as certificationsRo from '../database/ro/certifications';
import * as dosememo from '../database/dosememo';
import * as dosememoRo from '../database/ro/dosememo';
import * as education from '../database/education';
import * as educationRo from '../database/ro/education';
import * as experience from '../database/experience';
import * as experienceRo from '../database/ro/experience';
import * as expertise from '../database/expertise';
import * as expertiseRo from '../database/ro/expertise';
import * as handful from '../database/handful';
import * as handfulRo from '../database/ro/handful';
import * as healthapp from '../database/healthapp';
import * as healthappRo from '../database/ro/healthapp';
import * as knownstate from '../database/knownstate';
import * as knownstateRo from '../database/ro/knownstate';
import * as projects from '../database/projects';
import * as projectsRo from '../database/ro/projects';
import * as reviews from '../database/reviews';
import * as reviewsRo from '../database/ro/reviews';
import * as universityRating from '../database/university-rating';
import * as universityRatingRo from '../database/ro/university-rating';
import * as waffic from '../database/waffic';
import * as wafficRo from '../database/ro/waffic';

/** Keys whose value is not text, so it must be the same in both languages. */
const SAME = new Set([
  'id', 'image', 'imageUrl', 'url', 'githubUrl', 'caseStudyUrl', 'liveUrl', 'logo', 'icon',
  'group', 'company', 'reviewIds', 'live', 'liveIsSite', 'highlight', 'featuredOnHomepage', 'isTop',
]);
/** Names and code that stay as they are, even though they look like sentences. */
const UNTRANSLATED = new Set(['code', 'regimenModel', 'techStack', 'name', 'tagline', 'position', 'title']);

const numbers = (text: string) =>
  [...new Set(text.match(/\d+(?:[.,]\d+)*/g) ?? [])].map((n) => n.replace(/[.,]/g, '')).sort();

/** Lists what is missing, extra, out of date or left in English in the Romanian version. */
function compare(en: unknown, ro: unknown, path: string, key = '', inName = false): string[] {
  // In the page texts (`ui`) these keys hold labels, such as the "Company" filter.
  if (!path.startsWith('ui.') && SAME.has(key) && (typeof en !== 'object' || Array.isArray(en))) {
    return JSON.stringify(en) === JSON.stringify(ro) ? [] : [`${path}: must be the same`];
  }
  if (typeof en !== typeof ro) {
    return [`${path}: ${typeof en} in English, ${typeof ro} in Romanian`];
  }
  if (typeof en === 'string' && typeof ro === 'string') {
    const problems: string[] = [];
    if (String(numbers(en)) !== String(numbers(ro))) {
      problems.push(`${path}: numbers differ (${numbers(en)} / ${numbers(ro)})`);
    }
    if (!inName && en === ro && en.split(' ').length > 3) {
      problems.push(`${path}: not translated`);
    }
    return problems;
  }
  if (en instanceof Date) {
    return en.getTime() === (ro as Date).getTime() ? [] : [`${path}: dates differ`];
  }
  if (en && ro && typeof en === 'object') {
    const a = en as Record<string, unknown>;
    const b = ro as Record<string, unknown>;
    return [...new Set([...Object.keys(a), ...Object.keys(b)])].flatMap((k) =>
      k in a && k in b
        ? compare(a[k], b[k], `${path}.${k}`, k, inName || UNTRANSLATED.has(k))
        : [`${path}.${k}: only in ${k in a ? 'English' : 'Romanian'}`],
    );
  }
  return [];
}

describe('Romanian version', () => {
  const files: [string, object, object][] = [
    ['ui', ui, { ...uiRo, plural: undefined }],
    ['case-studies', caseStudies, caseStudiesRo],
    ['certifications', certifications, certificationsRo],
    ['dosememo', dosememo, dosememoRo],
    ['education', education, educationRo],
    ['experience', experience, experienceRo],
    ['expertise', expertise, expertiseRo],
    ['handful', handful, handfulRo],
    ['healthapp', healthapp, healthappRo],
    ['knownstate', knownstate, knownstateRo],
    ['projects', projects, projectsRo],
    ['reviews', reviews, reviewsRo],
    ['university-rating', universityRating, universityRatingRo],
    ['waffic', waffic, wafficRo],
  ];

  for (const [name, en, ro] of files) {
    it(`${name} matches the English version`, () => {
      const problems = compare(en, ro, name).filter((p) => !p.startsWith('ui.plural'));
      expect(problems).toEqual([]);
    });
  }

  it('marks current work and highlighted steps with the words the pages look for', () => {
    expect(experienceRo.WORK_EXPERIENCE[0].endDate).toBe(uiRo.PRESENT);
    expect(experience.WORK_EXPERIENCE[0].endDate).toBe(ui.PRESENT);
    const highlighted = (data: typeof dosememo, page: typeof caseStudies) =>
      data.DOSEMEMO.launch.map((step) => step.status === page.DOSEMEMO_PAGE.statusNext);
    expect(highlighted(dosememoRo, caseStudiesRo)).toEqual(highlighted(dosememo, caseStudies));
  });

  it('counts the Romanian way', () => {
    expect([1, 2, 19, 20, 101, 120].map((n) => uiRo.plural(n, 'proiect', 'proiecte'))).toEqual([
      '1 proiect', '2 proiecte', '19 proiecte', '20 de proiecte', '101 proiecte', '120 de proiecte',
    ]);
  });
});

describe('localizedPath', () => {
  it('keeps the page, query and fragment when the language changes', () => {
    expect(localizedPath('/', 'ro')).toBe('/ro/');
    expect(localizedPath('/projects/dosememo#product', 'ro')).toBe('/ro/projects/dosememo/#product');
    expect(localizedPath('/reviews?company=IBM', 'en')).toBe('/reviews/?company=IBM');
  });
});
