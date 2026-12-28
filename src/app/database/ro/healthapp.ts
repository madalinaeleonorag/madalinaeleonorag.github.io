// Studiul de caz scurt pentru HealthApp, în română. Aceeași structură și aceleași numere ca
// database/healthapp.ts (translations.spec.ts le compară).

export const HEALTHAPP = {
  eyebrow: 'Produs personal · Dosar medical',
  title: 'HealthApp',
  slogan: 'Toate clinicile, un singur dosar.',
  tagline:
    'Un dosar medical personal care adună consultațiile, analizele și documentele medicale de la toate clinicile într-un singur loc, cu căutare și cu evoluția în timp. L-am construit întâi pentru mine. HealthApp este un nume de lucru.',
  demo: {
    url: 'https://healthapp-demo.madalinaeleonora-gheorghe.workers.dev/',
    label: 'Deschide HealthApp',
    note: 'Pagina ei de prezentare, cu demo-ul la un clic distanță. O persoană, clinici și valori inventate. Nu trebuie instalat nimic.',
    direct: { url: 'https://healthapp-demo.madalinaeleonora-gheorghe.workers.dev/demo/', label: 'Direct la demo' },
  },
  problem: [
    'În România, îngrijirea medicală este împărțită între sistemul de stat și mai multe rețele private. Fiecare are portalul, contul și formatul de PDF propriu, și niciuna nu are imaginea completă.',
    'Ca să compari aceeași analiză de-a lungul anilor, deschizi multe fișiere. Aceeași analiză are nume diferite la laboratoare diferite, uneori și unități diferite, iar intervalul de referință depinde de laborator și de an, deci „normal” ține de buletin, nu de analiză.',
    'Scrisorile medicale, biletele de externare și rezultatele de imagistică ajung în e-mailuri, în folderul de descărcări și pe hârtie. Când medicul cere un control peste șase luni, nimic nu îți amintește, iar „când am făcut ultima dată analiza asta și cât a ieșit?” nu are un răspuns rapid.',
  ],
  pages: [
    {
      title: 'Acasă',
      text: 'Ultima consultație, dacă ultimul buletin are valori în afara intervalului, controalele restante și câte înregistrări are dosarul din fiecare fel.',
    },
    {
      title: 'Analizele în timp',
      text: 'Fiecare analiză cu istoricul ei: un grafic cu banda intervalului de referință, un tabel cu schimbarea față de rezultatul anterior și buletinul din care vine fiecare valoare. Tabelele se ordonează și se exportă în CSV.',
    },
    {
      title: 'Consultații și internări',
      text: 'Diagnosticele, constatările, recomandările și tratamentul așa cum le-a scris medicul, cu documentele fiecărei vizite alături. Listele se filtrează după specialitate, medic, clinică și perioadă.',
    },
    {
      title: 'Documente',
      text: 'PDF-urile și fotografiile se deschid în aplicație. Textul lor se poate căuta, iar fiecare poate fi atașat la o consultație sau la un buletin.',
    },
    {
      title: 'Recomandări și controale',
      text: 'Ce au recomandat medicii, controalele care urmează sau sunt restante și tratamentul curent, fiecare legat de vizita din care vine.',
    },
    {
      title: 'Istoric și căutare',
      text: 'Totul în ordinea datelor și o singură căutare, cu sugestii, care ajunge la analize, documente, medici și diagnostice.',
    },
    {
      title: 'Adaugă',
      text: 'Un buletin de analize dintr-un PDF sau o poză: aplicația îl citește în browser și propune rezultatele, pe care le confirm pe rând. Sau un document, o consultație ori un rezultat, în formulare cu întrebări simple. Un rezultat arată cum va apărea, cu statusul lui, înainte de salvare. Ce adaug pot edita și șterge.',
    },
    {
      title: 'Rezumat clinic',
      text: 'O pagină cu profilul, diagnosticele, tratamentul și ultimele valori, gata de tipărit sau de arătat unui medic nou.',
    },
  ],
  privacy: [
    'Datele medicale sunt cele mai private date, așa că rămân la mine. Versiunea personală citește dosarul dintr-un folder de pe calculatorul meu și păstrează în browser ce adaug. Nu se trimite nimic nicăieri: fără cont, fără statistici de vizită, și niciun serviciu din afară nu citește documentele.',
    'Versiunea online nu păstrează nimic. Deschid fișierul HealthApp, dosarul stă doar în memoria acelei file, iar la final îl descarc din nou, cu data și ora în nume. Dacă încerc să închid fila cu modificări nedescărcate, browserul mă întreabă întâi. Pagina nu are voie să contacteze niciun alt site.',
  ],
  hero: {
    image: 'healthapp/home.webp',
    alt: 'Pagina Acasă din demo: ultima consultație, ultimul buletin, un control restant, numărul de consultații, buletine, investigații și documente, și ultimele vizite și buletine',
    caption: 'Acasă, cu dosarul inventat al demo-ului',
  },
  screens: [
    {
      image: 'healthapp/landing.webp',
      alt: 'Pagina de prezentare: titlul Your health record, in one place, on your own device, rândul Nothing leaves your browser, butoanele pentru demo și pentru propriul dosar, și pagina de start a demo-ului',
      caption: 'Pagina de prezentare de la adresa demo-ului, în engleză și română: la ce folosește HealthApp și de ce nimic nu pleacă din browser, cu demo-ul la un clic distanță. Este linkul pe care îl dau.',
    },
    {
      image: 'healthapp/evolution.webp',
      alt: 'Istoricul unei analize: un grafic pe doi ani cu intervalul de referință al fiecărui buletin ca bandă, prima valoare sub el, în roșu, și restul în interval',
      caption: 'O analiză pe doi ani. În spatele fiecărui punct, banda este intervalul tipărit pe acel buletin.',
    },
    {
      image: 'healthapp/labs.webp',
      alt: 'Analize: filtre, apoi câte un card pentru fiecare analiză, cu categoria, ultima valoare, statusul în cuvinte, numărul de rezultate și schimbarea față de rezultatul anterior',
      caption: 'Fiecare analiză cu ultima valoare. Statusul este scris în cuvinte, nu doar arătat prin culoare.',
    },
    {
      image: 'healthapp/visit.webp',
      alt: 'O consultație: specialitatea, data, medicul și clinica, apoi diagnosticul, constatările și recomandările, și documentul ei în dreapta',
      caption: 'O consultație cu documentul ei, așa cum a scris-o medicul.',
    },
    {
      image: 'healthapp/viewer.webp',
      alt: 'Un buletin de analize PDF deschis într-o fereastră în aplicație, cu butoane pentru a-i arăta textul, a-l descărca sau a-l închide',
      caption: 'Documentele se deschid în aplicație, din memorie.',
    },
    {
      image: 'healthapp/recommendations.webp',
      alt: 'Pagina Recomandări, cu file pentru recomandări, controale și tratament, filtre și o recomandare legată de consultația ei',
      caption: 'Recomandări, controale și tratament, fiecare legat de vizita lui.',
    },
    {
      image: 'healthapp/add-result.webp',
      alt: 'Formular pentru un rezultat de analiză: analiza, data, clinica, valoarea, unitatea și intervalul de referință, cu o previzualizare care arată valoarea și statusul În interval',
      caption: 'Când adaug un rezultat, văd cum va apărea înainte să-l salvez.',
    },
    {
      image: 'healthapp/timeline.webp',
      alt: 'Istoric: filtre după tip, cu numărul fiecăruia, apoi buletine și consultații în ordinea datelor, grupate pe ani',
      caption: 'Totul în ordinea datelor.',
    },
    {
      image: 'healthapp/data.webp',
      alt: 'Pagina de date a versiunii online: dosarul stă doar în această filă, iar un buton descarcă fișierul HealthApp, cu data și ora în nume',
      caption: 'În versiunea online, datele ies din filă doar ca fișier descărcat de mine.',
    },
    {
      image: 'healthapp/home-dark.webp',
      alt: 'Pagina Acasă în tema întunecată',
      caption: 'Tema întunecată, care urmează sistemul sau se alege din bara de sus.',
    },
  ],
  principles: [
    {
      title: 'Totul se găsește',
      text: 'O singură căutare ajunge la analize, documente, medici și diagnostice, iar fiecare rezultat trimite înapoi la documentul din care vine.',
    },
    {
      title: 'Calm și factual',
      text: 'Fiecare semnal este explicat („în afara intervalului acestui laborator”), culorile vin mereu împreună cu un cuvânt, iar aplicația nu pune diagnostice și nu dă sfaturi.',
    },
    {
      title: 'Datele sunt ale celui care le are',
      text: 'Local în mod implicit, nimic trimis nicăieri, iar tot dosarul, cu documente cu tot, poate ieși oricând ca un singur fișier.',
    },
  ],
  decisions: [
    {
      title: 'Fiecare rezultat păstrează intervalul tipărit pe buletinul lui',
      why: 'Laboratoarele folosesc intervale diferite, care se schimbă de-a lungul anilor. Dacă aș judeca fiecare valoare după un singur interval general, unele ar apărea greșite deși laboratorul le-a considerat normale.',
      tradeOff: 'Un grafic poate arăta o singură bandă, așa că arată intervalul ultimului buletin și spune asta.',
    },
    {
      title: 'Dosarul vine din documente',
      why: 'Un script de import citește PDF-urile și fotografiile pe calculatorul meu, cu recunoaștere de text locală pentru scanări, potrivește numele analizelor între laboratoare și păstrează legătura cu sursa fiecărei valori.',
      tradeOff: 'Valorile citite din scanări sunt marcate, iar unele trebuie verificate de mână.',
    },
    {
      title: 'Ce adaug stă peste dosarul importat',
      why: 'Un import nou înlocuiește dosarul, așa că ce adaug în aplicație este păstrat separat și pus peste el. Un import nou nu îl șterge.',
      tradeOff: 'Două straturi de ținut în pas: când șterg ceva, trebuie să plece și ce depinde de el.',
    },
    {
      title: 'Online, fără să păstreze nimic',
      why: 'Am vrut să ajung la dosar de pe orice calculator fără să pun date medicale pe un server sau să le las într-un browser.',
      tradeOff: 'Trebuie să descarc fișierul înainte să închid fila. Aplicația îmi amintește, iar browserul întreabă.',
    },
    {
      title: 'Un ZIP în loc de un singur fișier JSON',
      why: 'Documentele unui dosar real adună sute de megaocteți. Ca text în JSON ar crește cu o treime și s-ar apropia de cât poate citi un browser deodată.',
      tradeOff: 'Fișierul nu se poate citi ca text simplu, dar înăuntru sunt un fișier JSON și documentele așa cum erau.',
    },
    {
      title: 'Niciun serviciu din afară nu citește documentele',
      why: 'Dacă aș trimite documentele medicale unui serviciu de AI sau de OCR, ele ar pleca de pe calculatorul meu.',
      tradeOff: 'Textul unui buletin se citește în tabul browserului. O scanare durează câteva secunde, iar fiecare valoare apare spre verificare înainte de salvare.',
    },
    {
      title: 'Formulare accesibile',
      why: 'Când lipsește ceva, un rezumat de sus are linkuri spre fiecare câmp, mesajul stă sub câmp, iar focusul merge la primul câmp de completat. Un script verifică fiecare pereche de culori după WCAG AA, în ambele teme.',
      tradeOff: 'Fiecare formular are nevoie de mai mult cod și de mai multe teste decât unul simplu.',
    },
  ],
  architecture: {
    intro:
      'O singură aplicație Angular cu rute încărcate la cerere, construită în trei versiuni din același cod: cea personală, cea online care nu păstrează nimic și demo-ul public, cu un dosar inventat.',
    techStack: ['Angular 22', 'Signals', 'TypeScript', 'IndexedDB (Dexie)', 'pdf.js', 'Tesseract', 'Node.js', 'Vitest', 'Cloudflare'],
    layers: [
      { name: 'Import', text: 'Un script care transformă un folder de documente într-un singur fișier de dosar: textul din PDF-uri, OCR local pentru scanări, numele analizelor potrivite între laboratoare.' },
      { name: 'Dosar', text: 'Dosarul importat, doar pentru citire, cu o cheie de stocare pentru fiecare document, ca fișierele să poată fi mutate mai târziu într-un spațiu de stocare în cloud.' },
      { name: 'Adăugiri', text: 'Tot ce se adaugă în aplicație, pus peste dosar, cu ce pleacă împreună când se șterge ceva.' },
      { name: 'Domeniu', text: 'TypeScript simplu, cu teste unitare: intervale de referință, nume de analize și unități, controale, căutare.' },
      { name: 'Store', text: 'Dosarul în memorie, ca signals, ca fiecare ecran să se actualizeze când se adaugă ceva.' },
      { name: 'Fișier', text: 'Exportul și restaurarea întregului dosar ca un singur ZIP, cu o previzualizare înainte să se înlocuiască ceva.' },
      { name: 'Versiuni', text: 'Versiunea personală păstrează datele în IndexedDB; versiunea online și demo-ul le țin doar în memorie, în spatele unei politici de securitate stricte (Content Security Policy).' },
    ],
  },
  accessibility: [
    'Am verificat demo-ul public cu axe-core 4.14, după WCAG 2.2 AA și regulile lui de bune practici: 21 de pagini, în engleză și în română, în tema întunecată și în cea luminoasă. Prima rulare a găsit cinci feluri de probleme: nume de butoane care nu conțineau textul vizibil, o etichetă pe un element care nu o poate purta, două repere cu același nume, un nivel de titlu sărit și text gri la 3,5:1 în tema luminoasă. Toate sunt reparate, iar acum rularea nu mai găsește nimic.',
    'De mână: paginile principale merg doar cu tastatura, cu link de sărit la conținut și focus vizibil, iar la 320 de pixeli lățime nimic nu se derulează în lateral. Un cititor de ecran real urmează să-l încerc.',
  ],
  learned: [
    'Documentele reale sunt mai încâlcite decât orice exemplu. Același test are alt nume la fiecare laborator, iar un interval poate fi scris în multe feluri. Parserul a devenit de încredere abia când am comparat tot ce scoate din dosarul meu înainte și după fiecare schimbare, ca o reparație într-un loc să nu strice altceva pe tăcute.',
    'Confidențialitatea a modelat arhitectura mai mult decât orice bibliotecă. Ca datele de sănătate să nu ajungă pe niciun server, am ajuns la o versiune online care nu păstrează nimic, la recunoașterea textului direct în tab și la o politică de securitate care nu lasă pagina să contacteze alt site.',
    'Verificările automate găsesc ce se poate măsura, nu tot. Axe a găsit în câteva minute problemele de contrast și de nume; ordinea de la tastatură și formulările au cerut tot un om care să treacă prin fiecare ecran.',
    'Faptul că o construiesc întâi pentru mine ține scopul cinstit: fiecare ecran trebuie să răspundă la o întrebare pe care chiar mi-o pun.',
  ],
  roadmap: [
    { part: 'Acasă, consultații, internări, investigații, documente', state: 'Construite, folosite cu dosarul meu' },
    { part: 'Analizele în timp, tabel și CSV', state: 'Construite' },
    { part: 'Căutare, istoric, recomandări și controale, clinici, rezumat clinic', state: 'Construite' },
    { part: 'Adăugarea, editarea și ștergerea documentelor, consultațiilor și rezultatelor', state: 'Construite' },
    { part: 'Fișier de backup și restaurare; versiunea online fără stocare', state: 'Construite, online din decembrie 2026' },
    { part: 'Import din documente, cu OCR local', state: 'Construit, rulat pe dosarul meu' },
    { part: 'Un buletin întreg dintr-un PDF sau o poză, citit în browser', state: 'Construit' },
    { part: 'Mai multe analize pe același grafic', state: 'Construit' },
    { part: 'Engleză și română, cu buton de limbă', state: 'Construite' },
    { part: 'Parolă pentru fișierul de backup, salvat înapoi în același fișier', state: 'Construit' },
    { part: 'Teste cu un cititor de ecran și cu oameni reali', state: 'Urmează' },
    { part: 'Aplicație instalabilă (PWA) care se deschide fără internet', state: 'Construită, publicată în demo' },
    { part: 'Pagina de prezentare de la adresa demo-ului, în engleză și română', state: 'Construită și publicată' },
    { part: 'Design luminos în auriul-caisă al iconiței, și pe pagina de prezentare', state: 'Construit și publicat' },
    { part: 'Profiluri de familie: câte un dosar pentru fiecare persoană', state: 'Construite' },
    { part: 'Informații generale pentru cele mai comune 40 de analize, cu sursa lor; printare sau salvare ca PDF', state: 'Construite' },
    { part: 'Cont și sincronizare între dispozitive, după o analiză de confidențialitate', state: 'Mai târziu' },
  ],
};
