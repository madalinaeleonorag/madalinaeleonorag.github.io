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
    techStack: ['Angular 22', 'Signals', 'Ionic', 'Capacitor', 'Product discovery'],
    imageUrl: 'dosememo/preview.webp',
    caseStudyUrl: '/projects/dosememo',
    liveUrl: 'https://dosememo-demo.madalinaeleonora-gheorghe.workers.dev/',
    liveIsSite: true,
  },
  {
    id: 'knownstate',
    title: 'Knownstate',
    type: 'Idee de produs · panou de stare',
    group: 'product',
    description:
      'Un singur loc în care vezi stadiul a 18 proiecte paralele: versiuni, tichete, pull requests, medii și blocaje. A înlocuit un seif Obsidian și rezumatele pe care le scriam de fiecare dată când cineva întreba de un proiect, iar liderii și managerii pot urmări aceeași muncă.',
    techStack: [
      'Gândire de produs',
      'Angular 22',
      'Signals',
      'Node.js',
      'API-urile GitHub și Jira',
    ],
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
    techStack: ['Angular 22', 'Signals', 'IndexedDB', 'Local-first', 'Accesibilitate'],
    imageUrl: 'healthapp/home.webp',
    caseStudyUrl: '/projects/healthapp',
    liveUrl: 'https://healthapp-demo.madalinaeleonora-gheorghe.workers.dev/',
  },
  {
    id: 'handful',
    title: 'Handful',
    type: 'Produs personal · Aplicație web',
    group: 'product',
    description:
      'O aplicație pentru obiectivele anului, care păstrează toate ideile, dar te lasă să lucrezi la cel mult trei până la cinci deodată. Un calendar al lunii și al anului, plus niveluri și misiuni pentru cine le vrea. Fără șiruri de zile de pierdut. Merge pe calculator, se instalează pe telefon, funcționează fără internet și nu cere cont.',
    techStack: ['Angular 22', 'Signals', 'Ionic', 'PWA', 'Firebase'],
    imageUrl: 'handful/preview.webp',
    caseStudyUrl: '/projects/handful',
    liveUrl: 'https://handful-demo.madalinaeleonora-gheorghe.workers.dev/',
  },
  {
    id: 'university-rating',
    title: 'UniversityRating',
    type: 'Lucrare de disertație · 2020',
    group: 'thesis',
    description:
      'O platformă pentru compararea universităților, facultăților și programelor de studiu din România, cu trei roluri: studenți, reprezentanți verificați ai universităților și administratori. Fiecare recenzie trece prin analiza sentimentelor din Azure Text Analytics înainte de publicare, iar cele negative așteaptă un administrator.',
    techStack: [
      'Angular',
      'TypeScript',
      'Azure Text Analytics (AI)',
      'Firestore',
      'Google Maps API',
    ],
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
    id: 'rapjobs',
    title: 'RapJobs',
    type: 'Hackathon · DevHacks 2018 · locul 1',
    group: 'hackathon',
    description:
      'O aplicație de căutat joburi care potrivește candidații cu angajatorii printr-un test de personalitate. Cauți joburi și firme după oraș, domeniu, beneficii și tipul jobului, citești pagina fiecărui angajator, iar profilul tău e chiar CV-ul, așa că aplici dintr-un pas.',
    techStack: ['Vue.js', 'Vuex', 'Vuetify', 'Firebase'],
    imageUrl: 'hackathons/rapjobs.webp',
    githubUrl: 'https://github.com/madalinaeleonorag/RapJobs-Hipo-DevHack-Hackathon',
  },
  {
    id: 'photobooking',
    title: 'PhotoBooking',
    type: 'Hackathon · RAU-DevHack 2019 · locul 2',
    group: 'hackathon',
    description:
      'Recomandă un fotograf pentru un eveniment după preferințele vizuale, bugetul și datele clientului, printr-un test scurt. Clienții și fotografii au fiecare contul, profilul și lista lor de cereri, cu stadiul fiecăreia.',
    techStack: ['Vue.js', 'Vuex', 'Vuetify', 'Firebase'],
    imageUrl: 'hackathons/photobooking.webp',
    githubUrl: 'https://github.com/madalinaeleonorag/PhotoBooking-URA-RauDevHack-Hackathon',
  },
  {
    id: 'learningleague',
    title: 'LearningLeague',
    type: 'Hackathon · DevHacks, ediția 2020',
    group: 'hackathon',
    description:
      'O platformă de învățare pentru profesori și elevi: resurse comune cu setări de confidențialitate, clase cu chat, apeluri audio și video și partajarea ecranului, cursuri și teste. Elevii văd doar ce le arată profesorul.',
    techStack: ['Vue.js', 'Vuex', 'Vuetify', 'Firebase', 'CometChat'],
    imageUrl: 'hackathons/learningleague.webp',
    githubUrl: 'https://github.com/madalinaeleonorag/LearningLeague-Hipo-DevHack-Hackathon',
  },
  {
    id: 'smilesharing',
    title: 'SmileSharing',
    type: 'Hackathon · Do IT Girls!, cu Microsoft',
    group: 'hackathon',
    description:
      'O aplicație de ridesharing: vezi cursele filtrate după plecare, destinație sau mașină, traseul recomandat pe hartă, rezervi un loc sau oferi tu o cursă. Fiecare profil arată cursele ca șofer și ca pasager.',
    techStack: ['Vue.js', 'Vuetify', 'Google Maps API', 'Firebase'],
    imageUrl: 'hackathons/smilesharing.webp',
    githubUrl: 'https://github.com/madalinaeleonorag/SmileSharingApp-Microsoft-DoITGirls-Hackathon',
  },
];
