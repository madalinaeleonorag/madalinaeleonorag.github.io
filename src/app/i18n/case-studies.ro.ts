// Headings and labels of the case study pages, in Romanian; replaces case-studies.ts in the
// Romanian build. The app's own words (luată, sărită, cură, sertar…) follow DoseMemo's ro.ts.

export const CASE_STUDY = {
  tabsLabel: 'Secțiunile studiului de caz',
  placeholder: 'Loc pentru captură de ecran',
  placeholderAlt: (alt: string) => `${alt} (imagine în lucru)`,
  zoomHint: 'Atinge orice ecran ca să îl vezi la dimensiune completă.',
  moreScreens: 'Mai multe ecrane',
  previousScreens: 'Ecranele anterioare',
  nextScreens: 'Ecranele următoare',
  galleryLabel: (title: string) => `Mai multe ecrane ${title}, derulează lateral`,
  overview: 'Pe scurt',
  problem: 'Problema',
  whatItDoes: 'Ce face',
  principles: 'Principii',
  tradeOff: 'Compromis',
  systemOverview: 'Privire de ansamblu asupra sistemului',
  layers: 'Straturi',
  accessibility: 'Verificarea accesibilității',
  learned: 'Ce am învățat',
};

export const DOSEMEMO_PAGE = {
  tabs: [
    { id: 'app', label: 'Aplicația' },
    { id: 'product', label: 'Produs' },
    { id: 'architecture', label: 'Arhitectură și dezvoltare' },
  ],
  store: { getItOn: 'Descarcă din', soon: 'În curând pe', soonLabel: 'În curând pe Google Play', tryDemo: 'Încearcă demo-ul web', android: 'Descarcă pentru Android', androidNote: 'fișier APK', ios: 'iPhone: mai târziu', install: 'Cum instalezi sau actualizezi', downloads: '{count}+ descărcări', site: 'Deschide site-ul DoseMemo' },
  formerly: 'Numele vechi:',
  comingNext: 'Ce urmează',
  rightForYou: 'Ți se potrivește DoseMemo?',
  goodFit: 'Ți se potrivește dacă',
  notYet: 'Încă nu e pentru tine dacă',
  howItWorks: 'Cum funcționează',
  yourData: 'Datele tale rămân ale tale',
  questions: 'Întrebări',
  get: 'Instalează DoseMemo',
  getText: 'Gratuit pe Android, fără cont și fără reclame.',
  disclaimer:
    'DoseMemo este un instrument pentru mementouri și evidența dozelor. Nu pune diagnostice, nu recomandă doze și nu înlocuiește sfatul medicului sau al farmacistului.',
  privacyPolicy: 'Politica de confidențialitate',
  terms: 'Termeni de utilizare',

  productEyebrow: 'Studiu de caz de produs',
  problemIntro:
    'Majoritatea aplicațiilor de medicație sunt gândite pentru una sau două pastile pe zi, la ore fixe. Când tratamentul devine neregulat, nu mai fac față.',
  users: 'Pentru cine este',
  stressTest: 'Testul de rezistență: un tratament real',
  stressTestIntro:
    'Fiecare rând trebuie să poată fi exprimat fără cazuri speciale în interfață sau în codul notificărilor. Numele sunt fictive.',
  medication: 'Medicament',
  pattern: 'Program',
  blocks: 'Din ce se compune regula',
  research: 'Cercetare',
  researchIntro:
    'Ce am analizat înainte și în timpul dezvoltării și ce a schimbat fiecare sursă în aplicație.',
  market: 'Analiza pieței',
  marketIntro:
    'Am analizat multe aplicații existente. Se împart în trei grupe, fiecare cu altă lipsă.',
  doesWell: 'Ce face bine',
  gap: 'Ce lipsește',
  willNotDo: 'Ce nu va face DoseMemo',
  decisions: 'Deciziile și motivele lor',
  decisionsIntro: 'Alegerile care au dat formă aplicației, motivul fiecăreia și ce costă.',
  why: 'De ce',
  keyScreens: 'Ecrane principale',
  goingLive: 'Lansarea',
  goingLiveIntro: 'Drumul până pe Google Play și stadiul fiecărui pas.',
  statusNext: 'Urmează',
  statusInProgress: 'În lucru',
  roadmap: 'Plan de dezvoltare',

  diagramLabel: 'Diagramă de containere: toate datele rămân pe dispozitiv',
  patient: { title: 'Pacient', text: 'Își gestionează și urmează tratamentul' },
  device: 'Aplicația mobilă DoseMemo · toate datele pe dispozitiv',
  spa: {
    title: 'SPA Angular 22 + Ionic',
    text: 'Ecranul Azi, formulare, stare cu Signals. Motorul de reguli rulează aici, complet offline.',
  },
  callsPlugins: 'apelează pluginuri',
  bridge: { title: 'Puntea nativă Capacitor', text: 'Notificări, stocare, biometrie' },
  readsWrites: 'citește și scrie',
  database: {
    title: 'SQLite criptat',
    text: 'Medicamente, scheme de tratament, istoricul dozelor, setări. Sursa de adevăr.',
  },
  osNotifications: {
    title: 'Notificările sistemului',
    text: 'Afișează mementouri și întorc răspunsul: Am luat / Amână / Sari peste',
  },
  ema: {
    title: 'API-ul EMA (mai târziu)',
    text: 'Căutare opțională; se trimite doar termenul căutat',
  },
  layersIntro:
    'Tot ce decide aplicația se află în stratul de domeniu, deci poate fi testat fără un telefon.',
  ruleEngine: 'Motorul de reguli',
  ruleEngineIntro:
    'Motorul separă <strong>ce</strong> se ia (medicamentul) de <strong>când</strong> se poate sau trebuie luat (schema de tratament). O schemă se compune din părți care se combină, nu dintr-un tip de regulă pentru fiecare caz.',
  lifecycle: 'Ciclul de viață al unei doze',
  lifecycleText:
    'O doză devine ratată automat după intervalul de toleranță. O doză luată poate fi anulată, iar stocul se reface. Înainte de a înregistra o doză la nevoie, motorul verifică maximul zilnic și intervalul minim și avertizează, în loc să permită pe tăcute o supradoză.',
  replan: 'Evenimente care cer replanificare',
  notifications: 'Când notificările nu sunt garantate',
  notificationsIntro:
    'Alarmele sistemului sunt mult mai sigure decât JavaScript în fundal, dar nu sunt garantate pe orice dispozitiv. Aplicația pornește de la ce poate merge prost și testează acele situații.',
  privacy: 'Confidențialitate și securitate',
  codeToday: 'Stadiul actual al codului',
  release: 'Lansare și validare',
  playPath: 'Drumul către Google Play',
  validated: 'Cum este validată',
  risks: 'Riscuri și cum mă pregătesc pentru ele',
  risk: 'Risc',
  plan: 'Plan',
};

export const KNOWNSTATE_PAGE = {
  upToDate: 'Cum rămâne la zi',
  whoItHelps: 'Pe cine ajută',
  personalVersion: 'Versiunea personală',
  decisions: 'Decizii',
  howItIsBuilt: 'Cum este construit',
  today: 'Stadiul actual',
  part: 'Parte',
  state: 'Stadiu',
};

export const HANDFUL_PAGE = {
  screens: 'Ecrane',
  decisions: 'Decizii',
  howItIsBuilt: 'Cum este construit',
  today: 'Stadiul actual',
  part: 'Parte',
  state: 'Stadiu',
};

export const HEALTHAPP_PAGE = {
  whereDataLives: 'Unde stau datele',
  screens: 'Ecrane',
  decisions: 'Decizii',
  howItIsBuilt: 'Cum este construit',
  today: 'Stadiul actual',
  part: 'Parte',
  state: 'Stadiu',
};

export const THESIS_PAGE = {
  tabs: { product: 'Produs', architecture: 'Arhitectură și dezvoltare', thesis: 'Lucrarea' },
  idea: 'Ideea',
  whoUsesIt: 'Cine o folosește',
  readsWrites: 'citește, scrie și ascultă',
  fromBrowser: 'Apelate din browser',
  dataModel: 'Modelul de date',
  collection: 'Colecție',
  holds: 'Ce conține',
  flows: 'Fluxuri principale',
  lookingBack: 'Privind înapoi',
  lookingBackIntro:
    'Construită ca proiect de facultate, a funcționat și a fost notată, dar nu a fost niciodată pregătită pentru utilizatori reali. Iată ce aș schimba astăzi.',
  then: 'Atunci',
  today: 'Astăzi',
};
