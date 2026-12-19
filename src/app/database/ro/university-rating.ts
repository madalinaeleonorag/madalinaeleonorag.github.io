// Romanian version of ../university-rating.ts; replaces it in the Romanian build. Keep both in step.

import { CaseStudy } from '../../interfaces/case-study';

export const UNIVERSITY_RATING: CaseStudy = {
  title: 'UniversityRating',
  eyebrow: 'Lucrare de disertație · Informatică Economică · 2020',
  slogan: 'Compară universități și programe de studiu din România, cu recenzii verificate de AI înainte de publicare.',
  tagline: 'Angular · Firestore · Azure Text Analytics · Google Maps',
  links: [
    { label: 'Cod sursă', url: 'https://github.com/madalinaeleonorag/UniversityRating' },
  ],
  hero: {
    image: 'university-rating/search.webp',
    alt: 'Căutarea din UniView: filtre pentru nivelul de studii, nume, descriere, locație, facilități, rating și tipul instituției, deasupra cardurilor a șapte universități',
    caption: 'Căutare cu filtre, ratinguri și favorite',
  },
  techStack: ['Angular 8', 'TypeScript', 'RxJS', 'Angular Material', 'Cloud Firestore', 'Azure Text Analytics', 'Google Maps API', 'Google Charts'],

  summary: [
    'UniversityRating, publicată ca UniView, este aplicația web pe care am construit-o pentru lucrarea de disertație în Informatică Economică, la Universitatea Româno-Americană. Viitorii studenți caută universități, facultăți și programe de licență, master și doctorat și văd cursurile, facilitățile, locația și recenziile fiecăreia.',
    'Conținutul vine din două părți. Universitățile își administrează paginile prin conturi de reprezentant, verificate de un administrator. Studenții dau stele și lasă comentarii, iar fiecare comentariu trece prin analiza sentimentelor din Azure Text Analytics: cele neutre și pozitive se publică imediat, cele negative așteaptă un administrator.',
  ],
  idea: {
    intro: 'Să aducă informațiile despre universități într-un singur loc, ținut la zi de un reprezentant al fiecărei instituții, cu recenzii filtrate astfel încât să nu îi inducă în eroare pe viitorii studenți.',
    points: [
      'Viitorii studenți trebuiau să caute fără îndrumare pe site-ul fiecărei universități, iar acele site-uri nu ofereau unei persoane autorizate o cale de a ține informațiile la zi.',
      'Părerile despre universități erau pe rețele sociale și forumuri, fără niciun control, ceea ce crea confuzie.',
      'Dintre cele trei platforme similare comparate (UniApply, Optiuni.ro și Study in Romania), niciuna nu le permitea studenților să scrie recenzii sau să dea note.',
    ],
  },
  roles: [
    {
      title: 'Student',
      text: 'Oricine caută o universitate; pentru recenzii este nevoie de cont.',
      can: ['Caută și filtrează la orice nivel de studii', 'Salvează favorite', 'Evaluează și comentează universități și facultăți'],
    },
    {
      title: 'Reprezentant al universității',
      text: 'Un cont de student promovat după ce un administrator aprobă cererea.',
      can: ['Cere adăugarea sau preluarea unei universități', 'Modifică pagina universității direct pe loc', 'Adaugă facultăți, programe și cursuri'],
    },
    {
      title: 'Administrator',
      text: 'Are grijă ca informațiile să fie de încredere.',
      can: ['Aprobă sau respinge cererile de reprezentant, cu un motiv', 'Aprobă sau respinge recenziile semnalate', 'Urmărește statistici și rapoarte'],
    },
  ],
  featureGroups: [
    {
      title: 'Căutare și comparare',
      text: 'O singură căutare pentru toate nivelurile de studii, cu filtrele de care un viitor student chiar are nevoie.',
      shots: [
        { image: 'university-rating/search.webp', alt: 'Rezultatele căutării: șapte carduri de universități cu ratinguri, număr de recenzii și inimioare pentru favorite', caption: 'Căutare și filtre' },
        { image: 'university-rating/university.webp', alt: 'Pagina unei universități: descriere, facultăți, viziune, valori, programe strategice, facilități, contact cu hartă și recenzii', caption: 'Pagina universității' },
      ],
      features: [
        { title: 'Cinci niveluri', text: 'Universități, facultăți și programe de licență, master și doctorat.' },
        { title: 'Filtre', text: 'Nume, descriere, locație, facilități și tip public sau privat, cu sortare după rating.' },
        { title: 'Favorite', text: 'O inimioară pe fiecare card, păstrată pe niveluri în profilul studentului.' },
        { title: 'Pagini de universitate', text: 'Misiune, viziune, valori, programe strategice, 15 tipuri de facilități, date de contact și o hartă.' },
      ],
    },
    {
      title: 'Facultăți, programe și cursuri',
      text: 'Detaliile de care are nevoie un student ca să aleagă un program, nu doar o universitate.',
      shots: [
        { image: 'university-rating/faculty.webp', alt: 'Pagina unei facultăți, cu taburi pentru programe de licență, master și doctorat; un program arată anii, semestrele, competențele, carierele și cursurile', caption: 'Facultate și programe' },
        { image: 'university-rating/course.webp', alt: 'Detaliile unui curs: credite, evaluare, ore, semestru și obiective', caption: 'Detaliile cursului' },
      ],
      features: [
        { title: 'Programe pe niveluri', text: 'Taburi pentru licență, master și doctorat pe pagina fiecărei facultăți.' },
        { title: 'Detaliile programului', text: 'Ani, semestre, competențe generale, cariere posibile și lista cursurilor.' },
        { title: 'Detaliile cursului', text: 'Credite, evaluare, ore, semestru și obiective.' },
      ],
    },
    {
      title: 'Recenzii moderate cu AI',
      text: 'Studenții dau note și comentează; o analiză a sentimentelor decide ce se publică imediat.',
      shots: [],
      features: [
        { title: 'Stele și comentarii', text: 'Pentru universități și facultăți.' },
        { title: 'Analiza sentimentelor', text: 'Fiecare comentariu este analizat de Azure Text Analytics înainte de salvare.' },
        { title: 'Comentariile negative așteaptă', text: 'Sunt reținute pentru un administrator, iar autorul vede un mesaj că recenzia este în verificare.' },
        { title: 'Recenziile respinse nu se numără', text: 'Sunt ascunse și nu intră în calculul ratingului.' },
      ],
    },
    {
      title: 'Conturi verificate pentru universități',
      text: 'Universitățile își țin singure paginile la zi, după ce un administrator verifică cine face cererea.',
      shots: [
        { image: 'university-rating/user-details.webp', alt: 'Pagina de profil cu o cerere aprobată și un buton pentru a vedea și modifica universitatea', caption: 'Cerere aprobată, în profil' },
        { image: 'university-rating/university-edit.webp', alt: 'Pagina universității în modul de editare: tip, nume, site, descriere, tabelul facultăților, viziune, valori, facilități și contact', caption: 'Modificarea unei universități direct pe loc' },
      ],
      features: [
        { title: 'Cerere', text: 'Nume, tip, descriere, contact, locație, facilități, siglă și fotografii.' },
        { title: 'Aprobare', text: 'Administratorul aprobă, ceea ce creează pagina universității și o leagă de cont, sau respinge cu un motiv pe care utilizatorul îl vede.' },
        { title: 'Modificare pe loc', text: 'Reprezentanții modifică aceleași pagini pe care le văd studenții, secțiune cu secțiune.' },
      ],
    },
    {
      title: 'Administrare și rapoarte',
      text: 'O privire de ansamblu asupra utilizatorilor și conținutului, plus cozi pentru ce are nevoie de o decizie.',
      shots: [
        { image: 'university-rating/piecharts.webp', alt: 'Panou cu diagrame circulare: nivel de educație, tipuri de universități, utilizatori după sex, consimțământ, stadiul cererilor, facultăți, fotografii și programe per universitate', caption: 'Statistici' },
        { image: 'university-rating/raports.webp', alt: 'Tabel-raport cu programele de licență: cursuri, ani, semestre, competențe și facultate', caption: 'Rapoarte' },
      ],
      features: [
        { title: 'Statistici', text: 'În jur de douăzeci de diagrame despre utilizatori, instituții, programe, facilități și cereri.' },
        { title: 'Rapoarte', text: 'Tabele pentru universități, facultăți, programe și utilizatori.' },
        { title: 'Cozi', text: 'Cereri de reprezentant și recenzii semnalate, fiecare împărțite în așteptare, aprobate și respinse.' },
      ],
    },
    {
      title: 'Altele',
      text: '',
      shots: [],
      features: [
        { title: 'Română și engleză', text: 'Textele interfeței vin din fișiere de traducere.' },
        { title: 'Pagini legale și consimțământ', text: 'Termeni, politică de confidențialitate, drepturi de autor și consimțământ GDPR în profil.' },
        { title: 'Indicații de drum', text: 'Un traseu pe hartă de la student la universitate.' },
      ],
    },
  ],
  gallery: [
    { image: 'university-rating/homepage.webp', alt: 'Pagina principală: descoperă universitățile din România, cu explicații despre căutare, recenzii și preluarea unei pagini', caption: 'Pagina principală' },
    { image: 'university-rating/search.webp', alt: 'Rezultatele căutării', caption: 'Căutare' },
    { image: 'university-rating/university.webp', alt: 'Pagina universității', caption: 'Universitate' },
    { image: 'university-rating/faculty.webp', alt: 'Pagina facultății', caption: 'Facultate' },
    { image: 'university-rating/course.webp', alt: 'Detaliile cursului', caption: 'Curs' },
    { image: 'university-rating/user-details.webp', alt: 'Profil cu stadiul cererii', caption: 'Profil' },
    { image: 'university-rating/university-edit.webp', alt: 'Universitate în modul de editare', caption: 'Modul de editare' },
    { image: 'university-rating/requests.webp', alt: 'O cerere de reprezentant în așteptare, cu butoane de aprobare și respingere', caption: 'Coada de cereri' },
    { image: 'university-rating/piecharts.webp', alt: 'Statistici în diagrame circulare', caption: 'Statistici' },
    { image: 'university-rating/barcharts.webp', alt: 'Statistici în diagrame cu bare: vârstele utilizatorilor, folosirea facilităților, clasa și nivelul școlar, locații', caption: 'Alte statistici' },
    { image: 'university-rating/raports.webp', alt: 'Tabel-raport', caption: 'Rapoarte' },
  ],

  architectureIntro:
    'O aplicație single-page în Angular, pe Firebase, fără cod propriu pe server. Paginile citesc și scriu în Cloud Firestore prin AngularFire, autentifică utilizatorii cu Firebase Authentication, păstrează sigle și fotografii în Firebase Storage și apelează Azure Text Analytics și Google Maps din browser.',
  diagram: {
    label: 'Diagramă de containere: o aplicație single-page în Angular pe Firebase, cu Azure AI pentru moderarea recenziilor',
    actors: [
      { title: 'Student', text: 'Caută, salvează, scrie recenzii' },
      { title: 'Reprezentant', text: 'Modifică o universitate verificată' },
      { title: 'Administrator', text: 'Aprobă cereri și recenzii' },
    ],
    client: {
      label: 'Browser · aplicație single-page în Angular 8',
      boxes: [
        { title: 'Pagini + componente Material', text: '13 rute; 20 de componente comune, majoritatea cu mod de vizualizare și mod de editare.' },
        { title: 'Servicii (RxJS)', text: 'Servicii pentru date, autentificare, panou și analiza textului, care întorc Observables.' },
      ],
    },
    backend: {
      label: 'Firebase',
      boxes: [
        { title: 'Cloud Firestore', text: 'Universități, facultăți, programe, cursuri, recenzii, cereri, utilizatori' },
        { title: 'Auth · Storage · Hosting', text: 'Conturi; sigle și fotografii; fișierele statice' },
      ],
    },
    external: [
      { title: 'Azure Text Analytics', text: 'Sentimentul fiecărui comentariu' },
      { title: 'Google Maps API', text: 'Hărți, locuri, geocodare, indicații de drum' },
      { title: 'Google Charts', text: 'Statisticile din administrare' },
    ],
  },
  layers: [
    { name: 'Pagini', text: 'Căutare, detalii de universitate și facultate, favorite, profil, cereri, coada de recenzii, panou, pagini legale.' },
    { name: 'Componente', text: 'Blocuri „editabile” reutilizabile (liste, etichete, facilități, stele, comentarii), care arată conținutul studenților și îl fac modificabil pentru reprezentanți.' },
    {
      name: 'Servicii',
      text: 'Tot accesul la date și toate apelurile externe. Paginile se abonează la colecțiile Firestore ca Observables, deci schimbările făcute de alt utilizator apar fără reîncărcare.',
      highlight: true,
    },
    { name: 'Modele', text: 'Clase tipizate pentru fiecare document (University, Faculty, Review, Request, User), cu valori implicite sigure pentru câmpurile lipsă.' },
    { name: 'Integrări', text: 'AngularFire, SDK-ul Azure Text Analytics, Google Maps (AGM) și Google Charts.' },
  ],
  dataModel: {
    intro: 'Colecțiile Firestore urmează ierarhia pe care o parcurge un student: universitate, facultate, program, curs. Recenziile și cererile trimit la ele prin id.',
    rows: [
      { name: 'University', holds: 'Nume, tip, descriere, misiune, viziune, valori, programe strategice, facilități, contact, locație, siglă, fotografii, rating' },
      { name: 'Faculties', holds: 'Nume, descriere, locație, siglă, ghid de studii, id-ul universității, id-urile programelor' },
      { name: 'Bachelors · Masters · Doctorals', holds: 'Nume, ani, semestre, competențe generale, cariere posibile, cursuri, id-ul facultății' },
      { name: 'Courses', holds: 'Nume, credite, evaluare, ore, semestru, obiective, nivel de studii' },
      { name: 'Reviews', holds: 'Stele, comentariu, dată, stadiu (aprobată, în așteptare, respinsă), autor, id-ul universității sau al facultății' },
      { name: 'Requests', holds: 'Detaliile universității trimise de reprezentant, stadiu, răspunsul administratorului, autor' },
      { name: 'Users', holds: 'Profil, rol, consimțământ, favorite pe niveluri, id-urile cererilor și universităților' },
    ],
    image: { image: 'university-rating/database.webp', alt: 'Diagrama entitate-relație: utilizator, cerere, universitate, recenzie, facultate, programe de licență, master și doctorat, curs', caption: 'Diagrama entitate-relație din lucrare' },
  },
  flows: [
    {
      title: 'Publicarea unei recenzii',
      steps: [
        'Un student autentificat alege un număr de stele și scrie un comentariu.',
        'Comentariul este trimis la Azure Text Analytics pentru analiza sentimentelor.',
        'Pozitiv, neutru sau mixt: recenzia se salvează ca aprobată și apare imediat.',
        'Negativ: se salvează în așteptare, iar studentul vede că un administrator o va verifica.',
        'Administratorul o aprobă sau o respinge din coada de recenzii. Cele respinse sunt ascunse și nu intră în rating.',
      ],
    },
    {
      title: 'Cum devii reprezentantul unei universități',
      steps: [
        'Un cont de student trimite o cerere cu detaliile universității, siglă, fotografii, facilități și locație. Se salvează în așteptare și se leagă de profil.',
        'Un administrator o verifică în coada de cereri.',
        'Aprobare: pagina universității se creează din cerere, iar contul este legat de ea și devine reprezentant.',
        'Respingere: cererea se închide cu un motiv, afișat în profilul utilizatorului.',
        'Reprezentantul modifică apoi pagina și adaugă facultăți, programe și cursuri.',
      ],
    },
  ],
  codeSample: {
    title: 'Moderarea, în câteva rânduri',
    intro: 'Decizia este o singură regulă aplicată etichetei de sentiment întoarse de Azure. Tot ce nu este clar negativ este considerat de încredere; restul așteaptă o persoană.',
    code: `addComment() {
  this.review.comment = this.commentText;
  this.azureService.sentimentAnalysis(this.review.comment).then((res) => {
    const data = new TextAnalyticData(res[0]);
    if (data.sentiment !== 'negative') {
      this.review.status = 'approved';
    } else {
      this.review.status = 'pending';
      this.negativeSentimentWarning = true;
    }
    this.firebaseService.addComment(this.review);
  });
}`,
  },
  lookingBack: [
    {
      then: 'Regulile de securitate Firestore permit oricui să citească și să scrie orice document.',
      today: 'Reguli pe fiecare colecție: doar autorul creează o recenzie, doar un administrator îi schimbă stadiul, doar reprezentantul legat de universitate o modifică.',
    },
    {
      then: 'Analiza sentimentelor rulează în browser, cu cheia Azure în codul clientului, deci un client modificat și-ar putea marca singur recenzia ca aprobată.',
      today: 'O funcție de server, declanșată de fiecare recenzie nouă, apelează Azure și stabilește stadiul, iar cheia rămâne pe server.',
    },
    {
      then: 'Rolurile sunt verificate doar în interfață: linkurile de administrare sunt ascunse, dar rutele sunt deschise.',
      today: 'Roluri ca Firebase custom claims, impuse de guard-uri de rută și de regulile de securitate.',
    },
    {
      then: 'Statisticile încarcă în browser colecții întregi.',
      today: 'Contoare ținute la zi de funcții de server, citite ca documente mici.',
    },
    {
      then: 'Un singur serviciu de date, de aproximativ 800 de linii, servește toate paginile, iar testele generate nu au fost niciodată completate.',
      today: 'Câte un serviciu pentru fiecare funcționalitate și teste, începând cu moderarea și aprobarea.',
    },
  ],

  thesis: {
    title: 'University Rating: aplicație pentru prezentarea informațiilor despre universități și recenzarea acestora',
    sections: [
      {
        heading: 'Despre lucrare',
        paragraphs: [
          'Lucrare de disertație la Facultatea de Informatică Managerială, Universitatea Româno-Americană, București, 2020. Coordonator: Alexandru Tăbușcă.',
          'Analizează sistemele existente și nevoile utilizatorilor, apoi proiectează și construiește aplicația: identificarea lipsurilor din aplicațiile existente, definirea intrărilor și ieșirilor, alegerea tehnologiei, planificarea muncii, alegerea unei metode de monetizare și evaluarea utilității și eficienței rezultatului.',
        ],
      },
      {
        heading: 'Platforme existente',
        paragraphs: [
          'Au fost comparate trei platforme similare. UniApply le permite studenților să se înscrie la programe din toată Europa, dar oferă doar informații scurte despre instituții. Optiuni.ro filtrează universitățile și compară programele, în română și engleză, și trimite la admiterea online. Study in Romania prezintă oferta universităților din România.',
          'Niciuna nu le permitea studenților să scrie recenzii sau să dea note, iar UniApply și Optiuni.ro nu le ofereau universităților o cale de a-și administra informațiile. Aceste două lipsuri definesc UniversityRating.',
        ],
      },
      {
        heading: 'Alegerea tehnologiilor',
        paragraphs: [
          'O aplicație web, pentru că majoritatea oamenilor caută informații pe telefon, iar o aplicație web funcționează pe telefoane și calculatoare, indiferent de sistemul de operare.',
          'Angular 8 pentru aplicația single-page și Cloud Firestore ca bază de date de documente: colecții asemănătoare JSON cu mai puțină denormalizare, suport offline pe dispozitiv și actualizări în timp real. Găzduire Firebase pentru livrarea rapidă a unei aplicații cu multă grafică, fiabilitate și SSL.',
        ],
      },
      {
        heading: 'Date, rapoarte și interfață',
        paragraphs: [
          'Nouă entități (utilizatori, universități, facultăți, programe de licență, master și doctorat, cursuri, cereri și recenzii), fiecare specificată câmp cu câmp, cu o diagramă entitate-relație.',
          'Paisprezece rapoarte, de la listele de universități, facultăți și programe la statistici despre vârsta și educația utilizatorilor, folosirea facilităților și locațiile universităților.',
          'Interfața folosește nuanțe de albastru clasic, culoarea anului la acel moment, într-un stil modern, destinat utilizatorilor tineri, cu o culoare principală ușor de înlocuit ulterior.',
        ],
      },
      {
        heading: 'Planificare și monetizare',
        paragraphs: [
          'Planul estimează o echipă formată din manager de proiect, dezvoltator senior de baze de date, dezvoltator web senior și dezvoltator web junior: aproximativ 1.100 de ore și în jur de 52.800 de lei.',
          'Capitolul despre monetizare constată că publicitatea din aplicații era încă cea mai mare sursă de venituri și compară formele ei: bannere, interstițiale, reclame native, parteneriate între aplicații și reclame cu recompensă.',
        ],
      },
      {
        heading: 'Concluzii',
        paragraphs: [
          'Aplicația scurtează timpul necesar pentru a găsi informații corecte și actuale despre universități și îi ajută pe viitorii studenți să aleagă o universitate sau un program. Are nevoie doar de un browser și de o conexiune la internet, fără pregătire specială.',
        ],
      },
    ],
  },
};
