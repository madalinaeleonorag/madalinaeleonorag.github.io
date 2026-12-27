import { Project, ProjectGroup } from '../../interfaces/project';

/** Sections of /projects, in display order. */
export const PROJECT_GROUPS: { id: ProjectGroup; label: string }[] = [
  { id: 'product', label: 'Studii de caz de produs' },
  { id: 'thesis', label: 'Lucrări de licență și disertație' },
  { id: 'hackathon', label: 'Prototipuri de hackathon' },
];

/** In display order: the first three are also on the home page. */
export const PROJECTS: Project[] = [
  {
    id: 'dosememo',
    title: 'DoseMemo',
    type: 'Studiu de caz de produs · în lucru',
    group: 'product',
    description:
      'O aplicație de medicație care funcționează offline și păstrează datele private, pentru tratamente care nu încap într-un simplu memento zilnic. De la descoperirea problemei și analiza pieței până la un motor de reguli cu părți combinabile și mementouri native; folosită zilnic pe Android, cu un demo web până apare pe Google Play.',
    techStack: ['Angular 21', 'Signals', 'Ionic', 'Capacitor', 'Product discovery'],
    imageUrl: 'dosememo/preview.webp',
    caseStudyUrl: '/projects/dosememo',
    liveUrl: 'https://dosememo-demo.madalinaeleonora-gheorghe.workers.dev',
  },
  {
    id: 'knownstate',
    title: 'Knownstate',
    type: 'Idee de produs · panou de stare',
    group: 'product',
    description:
      'Un singur loc în care vezi stadiul a 18 proiecte paralele: versiuni, tichete, pull requests, medii și blocaje. A înlocuit un seif Obsidian și rezumatele pe care le scriam de fiecare dată când cineva întreba de un proiect, iar liderii și managerii pot urmări aceeași muncă.',
    techStack: ['Gândire de produs', 'Angular 21', 'Signals', 'Node.js', 'API-urile GitHub și Jira'],
    imageUrl: 'knownstate/home.webp',
    caseStudyUrl: '/projects/knownstate',
    liveUrl: 'https://knownstate-demo.madalinaeleonora-gheorghe.workers.dev/',
  },
  {
    id: 'healthapp',
    title: 'HealthApp',
    type: 'Produs personal · Dosar medical',
    group: 'product',
    description:
      'Un dosar medical personal care adună consultațiile, analizele și documentele medicale de la toate clinicile într-un singur loc: fiecare valoare în timp, cu intervalul laboratorului ei, o singură căutare și controalele care urmează. Datele rămân local: online, stau în fila browserului și ies doar ca fișier descărcat de mine.',
    techStack: ['Angular 21', 'Signals', 'IndexedDB', 'Local-first', 'Accesibilitate'],
    imageUrl: 'healthapp/home.webp',
    caseStudyUrl: '/projects/healthapp',
    liveUrl: 'https://healthapp-demo.madalinaeleonora-gheorghe.workers.dev/',
  },
  {
    id: 'university-rating',
    title: 'UniversityRating',
    type: 'Lucrare de disertație · 2020',
    group: 'thesis',
    description:
      'O platformă pentru compararea universităților, facultăților și programelor de studiu din România, cu trei roluri: studenți, reprezentanți verificați ai universităților și administratori. Fiecare recenzie trece prin analiza sentimentelor din Azure Text Analytics înainte de publicare, iar cele negative așteaptă un administrator.',
    techStack: ['Angular', 'TypeScript', 'Azure Text Analytics (AI)', 'Firestore', 'Google Maps API'],
    imageUrl: 'university-rating.webp',
    githubUrl: 'https://github.com/madalinaeleonorag/UniversityRating',
    caseStudyUrl: '/projects/university-rating',
  },
  {
    id: 'waffic',
    title: 'Waffic',
    type: 'Lucrare de licență · 2018',
    group: 'thesis',
    description:
      'Vremea și traficul într-o singură aplicație web: traseul cu mașina pe hartă, vremea în timp real la plecare și la destinație, istoricul călătoriilor, marcaje plătite pentru firme, cu alerte în apropiere, și o zonă de administrare cu statistici. Starea se sincronizează în timp real cu Firebase.',
    techStack: ['Vue.js', 'Vuex', 'Firebase', 'Google Maps API', 'AccuWeather API'],
    imageUrl: 'waffic-preview.webp',
    githubUrl: 'https://github.com/madalinaeleonorag/Waffic',
    caseStudyUrl: '/projects/waffic',
  },
  {
    id: 'hackathons',
    title: 'Prototipuri premiate',
    type: 'DevHacks și Rau-DevHack (locurile 1 și 2)',
    group: 'hackathon',
    description:
      'Prototipuri performante, construite contra cronometru. Proiecte ca RapJobs, PhotoBooking și SmileSharing arată că pot porni repede o arhitectură UI solidă, pot integra servicii externe și pot livra un UX/UI îngrijit în 24–48 de ore.',
    techStack: ['Angular', 'Prototipare rapidă', 'Arhitectură UX/UI', 'API-uri externe'],
    imageUrl: 'hackathons.webp',
    githubUrl:
      'https://github.com/madalinaeleonorag?tab=repositories&q=hackathon&type=&language=&sort=',
  },
];
