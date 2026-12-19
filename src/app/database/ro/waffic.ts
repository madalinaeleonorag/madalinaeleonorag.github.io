// Romanian version of ../waffic.ts; replaces it in the Romanian build. Keep both in step.

import { CaseStudy } from '../../interfaces/case-study';

export const WAFFIC: CaseStudy = {
  title: 'Waffic',
  eyebrow: 'Lucrare de licență · Informatică Economică · 2018',
  slogan: 'Vremea și traficul pentru drumul care urmează, pe un singur ecran.',
  tagline: 'Vue.js · Firebase · Google Maps · AccuWeather',
  links: [
    { label: 'Cod sursă', url: 'https://github.com/madalinaeleonorag/Waffic' },
  ],
  hero: {
    image: 'waffic/map.webp',
    alt: 'Harta Waffic: un traseu cu mașina de la București la Brașov, cu vremea de la plecare și de la destinație în bara de sus',
    caption: 'Traseul și vremea la ambele capete ale drumului',
  },
  techStack: ['Vue 2', 'Vuex', 'Vue Router', 'Vuetify', 'Firebase', 'Google Maps API', 'AccuWeather API', 'Google Charts'],

  summary: [
    'Waffic (weather + traffic) este aplicația web pe care am construit-o pentru lucrarea de licență în Informatică Economică, la Universitatea Româno-Americană. Înainte de drum, utilizatorul alege o destinație și vede traseul pe hartă, cu vremea actuală de la plecare și de la destinație. Fiecare căutare rămâne în istoricul călătoriilor.',
    'Are și o parte pentru firme. Companiile pot cumpăra un plan de colaborare care le pune locația pe hartă și îi anunță pe șoferii care trec prin apropiere. Administratorii răspund la mesajele de contact și urmăresc utilizarea prin statistici și rapoarte.',
  ],
  idea: {
    intro: 'Să aducă informațiile despre trafic și vreme într-o singură interfață, ca șoferii să evite întârzierile cauzate de faptul că nu știu cum e vremea la destinație.',
    points: [
      'Vremea de la plecare spune puțin despre vremea de la sosire, câteva ore mai târziu.',
      'Să verifici pe rând o aplicație de navigație și una de vreme, în timpul drumului, durează și distrage atenția.',
      'Firmele locale de pe traseu nu aveau o cale simplă de a ajunge la șoferii care trec pe acolo.',
    ],
  },
  roles: [
    {
      title: 'Vizitator',
      text: 'Oricine deschide site-ul.',
      can: ['Vede planurile de colaborare', 'Citește tutorialul', 'Trimite un mesaj de contact', 'Își creează un cont'],
    },
    {
      title: 'Șofer',
      text: 'Un utilizator autentificat.',
      can: ['Planifică un drum, cu traseu și vreme', 'Păstrează, marchează și șterge călătoriile trecute', 'Își modifică datele personale', 'Cumpără un plan de colaborare pentru o firmă'],
    },
    {
      title: 'Administrator',
      text: 'Un utilizator marcat ca administrator în baza de date.',
      can: ['Răspunde la mesajele de contact și le arhivează', 'Urmărește statistici și rapoarte', 'Caută utilizatori, colaborări și destinații'],
    },
  ],
  featureGroups: [
    {
      title: 'Traseul și vremea pe un singur ecran',
      text: 'Scrii o destinație în bara de sus. Harta desenează traseul din locul în care te afli, iar bara de sus arată vremea la ambele capete.',
      shots: [{ image: 'waffic/map.webp', alt: 'Hartă cu un traseu cu mașina de la București la Brașov, marcaje de firme și vremea din ambele orașe', caption: 'Traseu, marcaje și vreme' }],
      features: [
        { title: 'Căutarea destinației', text: 'Completare automată Google Places în bara de sus.' },
        { title: 'Traseu din locul în care te afli', text: 'Locația din browser este punctul de plecare; Google Directions desenează traseul.' },
        { title: 'Vremea la ambele capete', text: 'Condițiile actuale de la AccuWeather, cu pictogramă și temperatură pentru plecare și destinație.' },
        { title: 'Mereu la zi', text: 'Traseul și vremea se actualizează la fiecare 10 minute cât timp harta e deschisă.' },
      ],
    },
    {
      title: 'Istoricul călătoriilor',
      text: 'Fiecare drum căutat se salvează, deci traseele frecvente sunt la o atingere distanță.',
      shots: [{ image: 'waffic/travel-history.webp', alt: 'Tabelul cu istoricul călătoriilor: plecare, destinație, dată, ștergere și steluță de favorit pentru fiecare drum', caption: 'Istoricul călătoriilor, cu favorite' }],
      features: [
        { title: 'Salvare automată', text: 'Orașul de plecare, destinația și data fiecărei căutări.' },
        { title: 'Favorite', text: 'Marchezi drumurile pe care le repeți și le ștergi pe cele de care nu ai nevoie.' },
      ],
    },
    {
      title: 'Colaborări pentru firme',
      text: 'Companiile cumpără un plan și apar pe harta fiecărui șofer.',
      shots: [{ image: 'waffic/collaborations.webp', alt: 'Cinci planuri de colaborare, de la 7 zile cu 5 lei la 365 de zile cu 75 de lei, cu avertismentul că un plan nou îl înlocuiește pe cel activ', caption: 'Planuri de colaborare' }],
      features: [
        { title: 'Cinci planuri', text: 'De la 7 zile cu 5 lei la un an cu 75 de lei. Un plan nou îl înlocuiește pe cel activ, iar pagina spune asta înainte de cumpărare.' },
        { title: 'Marcaje de firme', text: 'Fiecare firmă activă este un marcaj pe hartă, cu numele afișat la clic.' },
        { title: 'Alertă în apropiere', text: 'Când un șofer e la mai puțin de aproximativ 500 m de o firmă, Waffic îi arată numele și descrierea.' },
      ],
    },
    {
      title: 'Administrare',
      text: 'O secțiune separată în meniu, vizibilă doar administratorilor.',
      shots: [
        { image: 'waffic/admin-account.webp', alt: 'Meniu lateral cu Administrare: mesaje, statistici și rapoarte, căutare', caption: 'Meniul de administrare' },
        { image: 'waffic/statistics.webp', alt: 'Statistici: diagrame circulare pentru utilizatorii cu și fără colaborări și istoric, localități, planuri și vârste, o histogramă a vârstelor și toate destinațiile căutate', caption: 'Statistici și rapoarte' },
      ],
      features: [
        { title: 'Mesaje', text: 'Mesajele de contact într-un tabel; pot fi marcate ca rezolvate sau șterse.' },
        { title: 'Statistici și rapoarte', text: 'Utilizatori cu și fără colaborări sau călătorii, distribuția pe vârste, cele mai frecvente localități, planuri și destinații, desenate cu Google Charts.' },
        { title: 'Căutare', text: 'Utilizatori după nume, colaborări după interval de date și de câte ori a fost căutată fiecare destinație.' },
      ],
    },
    {
      title: 'Conturi și consimțământ',
      text: 'Conturi cu email și parolă, cu tot ce e esențial în jurul lor.',
      shots: [{ image: 'waffic/signup.webp', alt: 'Fereastra de înregistrare: email, nume, prenume, localitate, data nașterii, parolă și confirmare', caption: 'Înregistrare' }],
      features: [
        { title: 'Înregistrare și resetarea parolei', text: 'Firebase Authentication, cu email de resetare pentru parolele uitate.' },
        { title: 'Consimțământ GDPR', text: 'O fereastră de consimțământ după autentificare, până când utilizatorul acceptă.' },
        { title: 'Tutorial', text: 'O pagină de ajutor care explică fiecare ecran, în română, ca restul interfeței.' },
      ],
    },
  ],
  gallery: [
    { image: 'waffic/homepage.webp', alt: 'Pagina principală, cu sigla Waffic și butoane pentru autentificare sau cont nou', caption: 'Pagina principală' },
    { image: 'waffic/signup.webp', alt: 'Fereastra de înregistrare', caption: 'Înregistrare' },
    { image: 'waffic/map.webp', alt: 'Harta cu traseu și vreme', caption: 'Harta' },
    { image: 'waffic/travel-history.webp', alt: 'Istoricul călătoriilor', caption: 'Istoricul călătoriilor' },
    { image: 'waffic/collaborations.webp', alt: 'Planuri de colaborare', caption: 'Colaborări' },
    { image: 'waffic/admin-account.webp', alt: 'Meniul administratorului', caption: 'Meniul de administrare' },
    { image: 'waffic/statistics.webp', alt: 'Diagrame cu statistici', caption: 'Statistici' },
    { image: 'waffic/tutorial.webp', alt: 'Pagina de tutorial, în română', caption: 'Tutorial' },
  ],

  architectureIntro:
    'O aplicație single-page, fără cod propriu pe server. Componentele Vue comunică direct cu Firebase (Authentication și Realtime Database) și apelează Google Maps și AccuWeather din browser. Versiunea de producție se construiește cu webpack, include un web app manifest și un service worker și a fost găzduită pe Firebase Hosting.',
  diagram: {
    label: 'Diagramă de containere: o aplicație single-page în Vue pe Firebase, care apelează din browser API-uri de hărți și vreme',
    actors: [
      { title: 'Șofer', text: 'Planifică drumuri, păstrează un istoric' },
      { title: 'Firmă', text: 'Cumpără un plan ca să apară pe hartă' },
      { title: 'Administrator', text: 'Mesaje, statistici, căutare' },
    ],
    client: {
      label: 'Browser · aplicație single-page în Vue 2',
      boxes: [
        { title: 'Ecrane Vuetify + Vue Router', text: '12 rute; un guard îi trimite pe cei neautentificați la pagina principală.' },
        { title: 'Store Vuex', text: 'Utilizator, rol, locație, destinație și vreme. Aici ajung schimbările din Firebase.' },
      ],
    },
    backend: {
      label: 'Firebase',
      boxes: [
        { title: 'Realtime Database', text: 'Utilizatori, călătorii, colaborări, planuri, mesaje' },
        { title: 'Authentication · Hosting', text: 'Email și parolă; fișierele statice' },
      ],
    },
    external: [
      { title: 'Google Maps JavaScript API', text: 'Hartă, Directions, Geocoder, Places' },
      { title: 'AccuWeather API', text: 'Cheia locației, apoi condițiile actuale' },
      { title: 'Google Charts', text: 'Statisticile din administrare' },
    ],
  },
  layers: [
    { name: 'Ecrane', text: 'Câte o componentă Vuetify pentru fiecare ecran: hartă, istoric, colaborări, statistici, căutare, mesaje.' },
    { name: 'Rutare', text: 'Vue Router, cu un guard de autentificare pe fiecare pagină care cere cont.' },
    {
      name: 'Stare',
      text: 'Vuex. Acțiunile deschid listeneri Firebase în timp real și aplică mutații; getterii alimentează ecranele, deci harta, bara de sus și istoricul rămân sincronizate.',
      highlight: true,
    },
    { name: 'Date', text: 'Căi din Firebase Realtime Database, citite cu listeneri „value” în timp real și scrise cu set, push și update.' },
    { name: 'Integrări', text: 'Google Maps, AccuWeather (XMLHttpRequest) și Google Charts, încărcate în browser.' },
  ],
  dataModel: {
    intro: 'Realtime Database este un singur arbore JSON. Datele fiecărui utilizator stau sub id-ul lui din Firebase, deci un listener pe o cale urmărește exact un utilizator.',
    rows: [
      { name: 'UserDetails/{uid}', holds: 'Nume, localitate, data nașterii, email, telefon, marcaj de administrator, consimțământ GDPR, planuri cumpărate' },
      { name: 'userDestinationsHistory/{uid}/{id}', holds: 'Plecare, destinație, dată, favorit' },
      { name: 'Collaborations/{uid}', holds: 'Numele firmei, descriere, coordonate, data de început, plan. Un singur plan activ per cont.' },
      { name: 'TypesOfCollaborations', holds: 'Numele planului, durata în zile, preț, descriere' },
      { name: 'ContactMessages', holds: 'Email, nume, mesaj, marcaj de răspuns trimis' },
    ],
    image: { image: 'waffic/database.webp', alt: 'Arborele din consola Firebase: Collaborations, ContactMessages, TypesOfCollaborations, TypesOfPayment, UserDetails, userDestinationsHistory', caption: 'Arborele bazei de date în consola Firebase' },
  },
  flows: [
    {
      title: 'Planificarea unui drum',
      steps: [
        'La autentificare, store-ul deschide listeneri în timp real pe profilul, rolul și consimțământul utilizatorului.',
        'Locația din browser devine punctul de plecare.',
        'Utilizatorul alege o destinație din completarea automată, iar store-ul o păstrează.',
        'Harta urmărește destinația și cere un traseu cu mașina de la Google Directions.',
        'Pentru fiecare capăt, AccuWeather este apelat de două ori: o dată pentru cheia locației, apoi pentru condițiile actuale. Pictograma și temperatura ajung în store și în bara de sus.',
        'Drumul se salvează în istoricul utilizatorului, iar traseul și vremea se actualizează la fiecare 10 minute.',
      ],
    },
    {
      title: 'Marcaje de firme și alerte în apropiere',
      steps: [
        'O firmă cumpără un plan; detaliile și coordonatele ei se scriu în Collaborations și înlocuiesc planul activ, dacă există.',
        'Harta ascultă Collaborations și desenează câte un marcaj pentru fiecare firmă.',
        'Pentru fiecare firmă, aplicația estimează distanța față de șofer. Sub aproximativ 500 m, îi arată numele și descrierea.',
      ],
    },
  ],
  codeSample: {
    title: 'Date în timp real prin store',
    intro: 'Fiecare listă din Waffic urmează același tipar: o acțiune Vuex deschide o singură dată un listener Firebase, iar mutațiile țin starea în pas cu baza de date, inclusiv ștergerile făcute în alt tab. Simplificat:',
    code: `// Acțiune Vuex: ține istoricul călătoriilor sincronizat cu baza de date
getData({ commit }) {
  return firebase.database()
    .ref('userDestinationsHistory/' + this.state.user.uid)
    .on('value', snap => {
      const trips = snap.val() || {};
      const keys = Object.keys(trips);
      keys.forEach(key => commit('gotuserHistory', { key, ...trips[key] }));
      commit('getKeys', keys); // elimină drumurile șterse în altă parte
    });
}`,
  },
  lookingBack: [
    {
      then: 'Cheile API pentru Google Maps și AccuWeather sunt în codul din browser și în repository.',
      today: 'Chei restricționate pe domeniu și apeluri pentru vreme printr-o mică funcție de server, care păstrează și rezultatele în cache.',
    },
    {
      then: 'Guard-ul de rută verifică doar dacă cineva este autentificat. Paginile de administrare sunt ascunse din meniu, nu protejate.',
      today: 'Roluri ca Firebase custom claims, verificate de guard-uri și impuse prin regulile de securitate ale bazei de date.',
    },
    {
      then: 'Vremea se citește prin HTTP simplu, cu XMLHttpRequest-uri imbricate, iar un temporizator de 3 secunde așteaptă ambele răspunsuri.',
      today: 'Apeluri HTTPS cu fetch și async/await, așteptând ambele capete cu Promise.all.',
    },
    {
      then: 'Distanța până la o firmă este o formulă în linie dreaptă pe latitudine și longitudine, care se deformează în funcție de direcție.',
      today: 'Biblioteca de geometrie din Maps (sau formula haversine), pentru distanțe reale în metri.',
    },
    {
      then: 'Statisticile se calculează în browser, descărcând toți utilizatorii și toate călătoriile.',
      today: 'Totaluri ținute la zi de funcții de server, astfel încât panoul citește câteva documente mici.',
    },
    {
      then: 'JavaScript simplu și niciun test automat.',
      today: 'TypeScript și teste unitare pentru store și pentru planificarea drumului.',
    },
  ],

  thesis: {
    title: 'Waffic: aplicație integrată pentru urmărirea traficului și a condițiilor meteo',
    sections: [
      {
        heading: 'Despre lucrare',
        paragraphs: [
          'Lucrare de licență la Facultatea de Informatică Managerială, Universitatea Româno-Americană, București, promoția 2018. Coordonator: Alexandru Tăbușcă.',
          'Scop: aducerea informațiilor despre trafic și vreme într-o singură interfață. Utilitate: evitarea întârzierilor cauzate de lipsa informațiilor meteo de la destinație și de trecerea între aplicații specializate în timpul drumului.',
        ],
      },
      {
        heading: 'Cercetare și analiză',
        paragraphs: [
          'Lucrarea începe cu un scurt istoric al domeniului și cu o trecere în revistă a aplicațiilor folosite deja de șoferi. Descrie fluxul informațional al sistemului existent și cum poate fi îmbunătățit și include un chestionar despre cât de utilă ar fi o astfel de aplicație pentru potențialii utilizatori.',
        ],
      },
      {
        heading: 'Proiectare',
        paragraphs: [
          'Proiectarea de ansamblu definește obiectivele aplicației, rapoartele pe care le produce, sistemul de codificare, modelele de date și de prelucrare și diagrama entitate-relație. Acoperă și alegerea tehnologiei, resursele și planificarea în timp.',
          'Proiectarea de detaliu acoperă proiectarea logică și fizică a intrărilor și ieșirilor, baza de date, diagrama sistemului și interfața.',
        ],
      },
      {
        heading: 'Monetizarea aplicațiilor web',
        paragraphs: [
          'Un capitol separat compară modelele de business freemium și premium pe categorii de aplicații, de la navigație și productivitate la jocuri și rețele sociale. În aplicație, veniturile vin din planurile de colaborare plătite de firme, iar șoferii o folosesc gratuit.',
        ],
      },
      {
        heading: 'Concluzii',
        paragraphs: [
          'Waffic scurtează timpul pe care șoferii îl petrec verificând informații și îi ajută să evite întârzierile din trafic sau de la destinație cauzate de vreme. Este ușor de folosit pentru oricine vrea informații în timp real pentru un drum mai sigur.',
        ],
      },
    ],
  },
};
