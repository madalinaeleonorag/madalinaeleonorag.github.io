// Interface texts in Romanian; replaces ui.ts in the Romanian build. Keep the same keys as ui.ts.

import { registerLocaleData } from '@angular/common';
import localeRo from '@angular/common/locales/ro';

registerLocaleData(localeRo);

export type Language = 'en' | 'ro';

export const LANGUAGE = 'ro' as Language;
export const LOCALE: string = 'ro';
export const PRESENT = 'prezent';

/** 1 proiect, 2 proiecte, 20 de proiecte, 101 proiecte, 120 de proiecte. */
export const plural = (count: number, one: string, many: string) => {
  const rest = count % 100;
  return count === 1
    ? `1 ${one}`
    : `${count} ${count === 0 || (rest > 0 && rest < 20) ? '' : 'de '}${many}`;
};

export const UI = {
  shell: {
    skip: 'Sari la conținut',
    breadcrumb: 'Navigare ierarhică',
    home: 'Acasă',
  },
  language: {
    title: 'Limbă',
    button: 'Limba: română. Schimbă',
    tooltip: 'Limba: română',
  },
  theme: {
    button: (name: string) => `Culoarea temei: ${name}. Schimbă`,
    tooltip: (name: string) => `Temă: ${name}`,
    title: 'Culoarea temei',
    subtitle: 'Culoarea Pantone a anului',
    signatureName: 'Burgundy, culoarea portofoliului',
    signatureCode: 'Culoarea implicită',
  },
  viewer: {
    label: 'Vizualizare imagine',
    close: 'Închide imaginea',
    previous: 'Imaginea anterioară',
    next: 'Imaginea următoare',
    open: (alt: string) => `Deschide imaginea: ${alt}`,
  },
  tabs: { label: 'Secțiuni' },
  home: {
    navLabel: 'Secțiunile paginii',
    sections: [
      { id: 'hero', label: 'Acasă', short: 'Acasă', icon: 'home' },
      { id: 'expertise', label: 'Competențe', short: 'Abilități', icon: 'build' },
      { id: 'experience', label: 'Experiență profesională', short: 'Muncă', icon: 'work' },
      { id: 'projects', label: 'Proiecte și studii de caz', short: 'Proiecte', icon: 'folder' },
      { id: 'reviews', label: 'Recomandări', short: 'Recenzii', icon: 'star' },
      {
        id: 'credentials',
        label: 'Studii și certificări',
        short: 'Studii',
        icon: 'certificate',
      },
    ],
    eyebrow: 'Inginerie frontend, cu ownership pe produs și livrare',
    greeting: 'Salut, sunt',
    name: 'Mădălina-Eleonora',
    role: 'UI Engineer · Produs și livrare',
    intro:
      'Construiesc aplicații web enterprise complexe în Angular și TypeScript și mă asigur că ajung livrate: înțeleg exact de ce e nevoie, dau formă felului în care trebuie să funcționeze pentru cel care le folosește și țin munca în mișcare între echipe. Mă concentrez pe sisteme de design, cerințe clare și pregătirea versiunilor pe mai multe produse.',
    focusLabel: 'Direcții principale',
    focus: ['Sisteme de design', 'Gândire de produs', 'Pregătirea versiunilor', 'UX și accesibilitate'],
    caseStudies: 'Vezi studiile de caz',
    downloadCv: 'Descarcă CV-ul',
    alsoAvailable: 'Disponibile și:',
    fullCv: 'CV-ul complet',
    recommendations: 'recomandările',
    fileNote: '(PDF, în engleză)',
    scroll: 'Derulează la Domenii de competență',
    expertiseTitle: 'Domenii de competență',
    skills: (title: string) => `Abilități: ${title}`,
    experienceTitle: 'Experiență profesională',
    experienceIntro: 'Pe scurt, parcursul meu profesional.',
    projectsTitle: 'Proiecte și studii de caz',
    projectsIntro:
      'Proiecte de produs recente și lucrarea mea de disertație. Lista completă e la un clic distanță.',
    reviewsTitle: 'Recomandări și recenzii',
    reviewsIntro: 'Ce spun colegii și clienții despre colaborarea cu mine. Traduse din engleză.',
    credentialsTitle: 'Studii și certificări',
    credentialsIntro: 'Formarea academică și certificările tehnice.',
    allExperience: 'Vezi toată experiența și recenziile',
    allProjects: 'Vezi toate proiectele și studiile de caz',
    allReviews: 'Citește toate recenziile',
    logo: (issuer: string) => `Sigla ${issuer}`,
    grade: 'Media:',
    verify: 'Verifică',
    verifyWhat: (title: string) => `certificatul ${title}`,
  },
  experience: {
    title: 'Experiență profesională',
    intro: (roles: number) =>
      `${plural(roles, 'rol', 'roluri')}, începând cu cel mai recent. Deschide unul ca să vezi proiectele, tehnologiile și recomandările.`,
    current: 'În prezent',
    projects: (count: number) => plural(count, 'proiect', 'proiecte'),
    reviews: (count: number) => plural(count, 'recenzie', 'recenzii'),
    role: (index: number, total: number) => `Rolul ${index} din ${total}`,
    assignment: (index: number) => `Proiectul ${index}`,
    technologies: 'Tehnologii',
    impact: 'Impact',
    allReviews: 'Vezi toate recenziile',
    featured: 'Recomandări selectate (traduse din engleză)',
    otherRoles: 'Alte roluri',
    previous: 'Jobul anterior',
    next: 'Jobul următor',
    allRoles: 'Toate rolurile',
  },
  reviews: {
    title: 'Recomandări și recenzii',
    translated: 'Recenziile au fost scrise în engleză și sunt traduse aici.',
    showingFor: 'Recenzii pentru',
    showAll: 'Arată toate recenziile',
    filterLabel: 'Filtrează recenziile',
    search: 'Caută',
    searchHint: 'Un nume sau cuvinte din recenzie',
    domain: 'Domeniu',
    allDomains: 'Toate domeniile',
    company: 'Companie',
    allCompanies: 'Toate companiile',
    from: 'Din',
    to: 'Până în',
    anyYear: 'Orice an',
    count: (shown: number, total: number) =>
      `${shown} din ${plural(total, 'recenzie', 'recenzii')}`,
    clear: 'Șterge filtrele',
    empty: 'Nicio recenzie nu corespunde filtrelor.',
  },
  projects: {
    title: 'Proiecte și studii de caz',
    intro:
      'Proiecte de produs, cele două lucrări de absolvire și prototipuri de la hackathoane. Studiile de caz prezintă problema, deciziile și arhitectura.',
    github: 'Explorează proiectele de pe GitHub (peste 30)',
    preview: (title: string) => `Previzualizare ${title}`,
    technologies: (title: string) => `Tehnologii ${title}`,
    caseStudy: 'Citește studiul de caz',
    repository: 'Vezi codul sursă',
    demo: 'Vezi demo-ul',
    site: 'Site-ul aplicației',
  },
  notFound: {
    title: 'Pagina nu există',
    text: 'Linkul poate fi vechi sau adresa poate conține o greșeală.',
    home: 'Mergi la pagina principală',
    caseStudy: 'Vezi studiul de caz DoseMemo',
  },
  legal: {
    terms: 'Termeni de utilizare',
    privacy: 'Politica de confidențialitate',
    caseStudy: 'Studiul de caz DoseMemo',
  },
  routes: {
    previewAlt: 'Previzualizarea portofoliului Mădălinei-Eleonora Gheorghe',
    home: {
      title: 'Mădălina-Eleonora Gheorghe | UI Engineer · Produs și livrare',
      description:
        'Portofoliul Mădălinei-Eleonora Gheorghe, UI engineer cu peste 7 ani de Angular enterprise, între sisteme de design, gândire de produs și livrare.',
    },
    experience: {
      title: 'Experiență profesională | Mădălina-Eleonora Gheorghe',
      breadcrumb: 'Experiență profesională',
      description:
        'Roluri și proiecte la SS&C Technologies, Cognizant, Deloitte Digital, IBM și Renault Group: ce am construit, tehnologiile și impactul.',
    },
    job: {
      title: (role: string, company: string) => `${role} la ${company} | Mădălina-Eleonora Gheorghe`,
      description: (
        role: string,
        company: string,
        start: string,
        end: string,
        projects: number,
        tech: string,
      ) =>
        `${role} la ${company}, ${start} – ${end}: ${plural(projects, 'proiect', 'proiecte')}, cu ${tech}.`,
    },
    reviews: {
      title: 'Recenzii | Mădălina-Eleonora Gheorghe',
      breadcrumb: 'Recenzii',
      description:
        'Recomandări de la tech leads, manageri și clienți, cu căutare după companie, domeniu și an.',
    },
    projects: {
      title: 'Proiecte și studii de caz | Mădălina-Eleonora Gheorghe',
      breadcrumb: 'Proiecte',
      description:
        'Studii de caz de produs, lucrări de absolvire și prototipuri de hackathon de Mădălina-Eleonora Gheorghe: problemele, deciziile și arhitectura.',
    },
    dosememo: {
      title: 'DoseMemo: programarea medicației pentru tratamente complexe',
      description:
        'DoseMemo este o aplicație de medicație care funcționează offline și păstrează datele private, pentru tratamente care nu încap într-un simplu memento zilnic. Studiu de caz și arhitectură.',
    },
    knownstate: {
      title: 'Knownstate: un singur loc pentru a urmări multe proiecte',
      description:
        'Knownstate este un panou de stare pentru mai multe proiecte deodată: versiuni, tichete, pull requests, medii și blocaje, într-un singur loc.',
    },
    handful: {
      title: 'Handful: câteva obiective pe rând',
      description:
        'Handful este o aplicație web pentru obiectivele anului, instalabilă pe telefon: multe idei, trei până la cinci obiective active, calendar, fără șiruri de zile, fără cont, și fără internet. Studiu de caz și demo.',
    },
    healthapp: {
      title: 'HealthApp: un dosar medical personal, de la toate clinicile',
      description:
        'HealthApp este un dosar medical personal care păstrează datele local: consultații, analize în timp și documente medicale de la toate clinicile, într-un singur loc. Studiu de caz și demo.',
    },
    waffic: {
      title: 'Waffic: vremea și traficul într-o aplicație web | Lucrare de licență',
      description:
        'Waffic, lucrarea mea de licență (2018): o aplicație web în Vue.js care arată traseul cu mașina și vremea în timp real la plecare și la destinație.',
    },
    universityRating: {
      title: 'UniversityRating: recenzii de universități cu moderare AI | Lucrare de disertație',
      description:
        'UniversityRating, lucrarea mea de disertație (2020): o platformă Angular pentru compararea universităților din România, cu recenzii moderate prin analiza sentimentelor.',
    },
    privacy: {
      title: 'Politica de confidențialitate DoseMemo',
      description: 'Politica de confidențialitate a aplicației de medicație DoseMemo.',
    },
    terms: {
      title: 'Termenii de utilizare DoseMemo',
      description: 'Termenii de utilizare ai aplicației de medicație DoseMemo.',
    },
    notFound: {
      title: 'Pagina nu a fost găsită | Mădălina-Eleonora Gheorghe',
      breadcrumb: 'Pagina nu a fost găsită',
    },
  },
};
