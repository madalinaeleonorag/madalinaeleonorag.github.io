// Romanian version of ../knownstate.ts; replaces it in the Romanian build. Same rules: never add
// company, product, client, colleague or environment names.

export const KNOWNSTATE = {
  eyebrow: 'Idee de produs · Panou de stare',
  title: 'Knownstate',
  slogan: '18 proiecte, un singur loc în care vezi stadiul fiecăruia.',
  tagline:
    'Un panou de stare pentru oricine se ocupă de multe proiecte cu lansări care se suprapun. Folosesc ideea pentru proiectele mele personale și a devenit și un instrument intern de companie.',
  demo: {
    url: 'https://knownstate-demo.madalinaeleonora-gheorghe.workers.dev/',
    label: 'Deschide Knownstate',
    note: 'Pagina lui de prezentare, cu demo-ul la un clic distanță. Proiecte inventate și tichetele mele de test, doar de citit. Îl poți încerca și pe un repository public de-al tău de pe GitHub. Nu trebuie instalat nimic. Al treilea link e același hub pe un server mic, care citește Jira și GitHub în timp real; poate dura aproximativ un minut până pornește.',
    direct: { url: 'https://knownstate-demo.madalinaeleonora-gheorghe.workers.dev/week', label: 'Direct la demo' },
    live: { url: 'https://knownstate-showcase.onrender.com/', label: 'Cu date în timp real' },
  },
  problem: [
    'Ideea a apărut când lucram la 18 proiecte în același timp, fiecare cu mediile, panoul Jira și dezvoltatorii lui, și toate cu versiuni de pregătit. Unele erau deja live, altele se migrau din alte surse, iar altele porneau de la zero, fără măcar un mediu.',
    'Țineam totul într-un seif Obsidian. De fiecare dată când cineva întreba cum merge un proiect, trebuia să trec prin notițe și să scriu un rezumat. Să țin pasul cu ce s-a întâmplat în fiecare zi și cu ce a rămas de făcut dura prea mult, chiar și cu AI.',
    'Munca venise toată odată, cu termene, iar imaginea completă exista doar în notițele mele. Aveam nevoie de un loc în care oricine să găsească răspunsul fără să mă întrebe.',
  ],
  pages: [
    {
      title: 'Acasă',
      text: 'Începe cu ce s-a schimbat de la ultima ta vizită, apoi proiectele care au nevoie de cineva, cele mai grave primele, cu motivul și persoana care se ocupă. Blocajele și notele vechi întreabă „mai e adevărat?”, iar un clic răspunde. Alături sunt etapa în care se află azi fiecare versiune, zilele libere din săptămâna asta și datele apropiate. Proiectele fără probleme ocupă câte un rând.',
    },
    {
      title: 'Săptămâna aceasta',
      text: 'Ce are nevoie de ajutor, ce s-a schimbat și ce urmează, gata de copiat, de salvat ca PDF cu logo-ul companiei sau de trimis pe un canal Slack sau Teams. Se compune din schimbările înregistrate, deci fiecare rând poate fi verificat. Fiecare săptămână e păstrată, comparată cu cea dinainte și adunată pe luni.',
    },
    {
      title: 'Proiecte',
      text: 'Toate proiectele într-un tabel: responsabil, tichete de făcut, în lucru și în testare, starea fiecărui mediu și stadiul proiectului. Un rând deschis își arată blocajele. Testarea are coloana ei, pentru că acolo se adună tichetele când sunt puțini testeri.',
    },
    {
      title: 'Echipe',
      text: 'Cine are ce proiecte, cine face parte din fiecare echipă și ce rol are, și cum pot fi contactați. Fiecare proiect își arată echipa, iar tabelul de proiecte se poate filtra după ea.',
    },
    {
      title: 'Detaliile proiectului',
      text: 'Tot ce ține de un proiect. Tab-ul Start here adună ce îi trebuie cuiva nou în prima jumătate de oră: pe cine întreabă, ce e deschis, unde rulează, codul și documentele lui. Apoi stadiu și blocaje, pull requests și build-uri, ultimul tag, ce a intrat într-un branch și încă așteaptă să treacă în următorul, cine a lucrat la cod în ultimele 90 de zile (și un avertisment, fără nume, când un singur om a făcut toate review-urile), README-ul și folderul docs din repository, linkurile fiecărui mediu, tichete cu filtre și ce a rămas pentru fiecare versiune, note de lansare, note pentru echipă și istoricul modificărilor, cu numele celui care le-a făcut.',
    },
    {
      title: 'Medii',
      text: 'Ce funcționează, ce e lent sau căzut în fiecare mediu, ce versiune rulează acolo, când expiră certificatul HTTPS, linkuri directe și un buton pentru o nouă verificare. Când un mediu cade la scurt timp după un deploy, spune asta, cu versiunea. Un filtru lasă doar problemele.',
    },
    {
      title: 'Versiuni',
      text: 'Versiunile trecute, cea actuală și cele viitoare. Fiecare răspunde la „gata de lansare?” pentru fiecare proiect, din blocaje, tichetele versiunii, build-uri, schimbările care încă așteaptă și medii. Apoi note pentru fiecare proiect și tichetele fiecărei versiuni, cu lucrul nou separat de reparații. Un calendar arată etapele și zilele libere din fiecare țară, iar datele pot fi adăugate în Outlook, Google sau Apple Calendar. Un singur buton face din toate acestea un raport de pregătire a lansării: build-ul de pe fiecare mediu, unde mediile nu mai rulează același lucru, blocajele și deciziile pe care le cer, fiecare cu persoana care răspunde de ea, cine aprobă lansarea, cum se revine dacă ceva nu merge și cât de proaspătă e fiecare sursă, gata de copiat sau de salvat ca PDF. O agenție poate trimite și unui client un link către o pagină doar cu proiectele lui, fără partea internă.',
    },
    {
      title: 'Ghiduri',
      text: 'Cum lucrează echipa: scris o singură dată, ușor de găsit, lângă proiectele la care se referă.',
    },
    {
      title: 'Formulare și import',
      text: 'Proiectele, versiunile, zilele libere și ghidurile se modifică în formulare cu întrebări simple. Se pot adăuga multe proiecte odată, din proiectele Jira și repository-urile la care au acces conturile conectate. Fiecare client poate avea propriul cont Jira și GitHub, iar o primă configurare scurtă de pe Home se bifează singură.',
    },
    {
      title: 'Personalizare',
      text: 'Fiecare companie își adaptează panoul: siglă și culoare, cum se numesc proiectele și versiunile, stări, câmpuri proprii, cum ar fi sfârșitul unui contract, ordinea paginilor și ce trebuie să ceară atenție. Schimbările se văd imediat, dar ajung la ceilalți abia după salvare.',
    },
    {
      title: 'Setări',
      text: 'Conectează GitHub și Jira, testează fiecare cont înainte de a-l salva și stabilește ce înseamnă fiecare status din Jira. Tot aici sunt rezumatul săptămânal, adresele care pot fi verificate și rolul fiecărei persoane.',
    },
    {
      title: 'Căutare și aspect',
      text: 'O singură căutare acoperă proiecte, echipe, tichete, versiuni, ghiduri și documentele fiecărui repository. Designul se inspiră din terminale și editoare de cod, cu o temă închisă și una deschisă.',
    },
  ],
  freshness:
    'Mediile, codul și tichetele se verifică periodic, iar un mediu poate fi verificat din nou cu un clic. Notele de stadiu, versiunile și ghidurile sunt scrise de oameni, iar fiecare notă își arată data, deci una veche se observă ușor.',
  audience: [
    {
      title: 'Cine are grijă de proiecte',
      text: 'Ține la zi câte o notă scurtă pentru fiecare proiect, în loc să scrie un rezumat de fiecare dată când întreabă cineva.',
    },
    {
      title: 'Lideri și manageri',
      text: 'Pot verifica singuri progresul, blocajele și versiunile tuturor proiectelor.',
    },
    {
      title: 'DevOps și backend',
      text: 'Văd starea mediilor, fără restul detaliilor despre proiect.',
    },
  ],
  personal: [
    'Versiunea personală este o aplicație nouă, construită de la zero. Păstrează esența ideii: proiecte, medii, cod, tichete, versiuni și ghiduri. Rulează pe calculatorul meu și o pregătesc astfel încât o companie să își poată instala propria copie. Primele companii la care mă gândesc sunt agențiile de software, care duc multe proiecte de client în același timp.',
    'Capturile de ecran sunt din modul demo, cu proiecte inventate și verificări simulate. Interfața este în engleză. Același demo e online, doar de citit, la linkul din partea de sus a paginii. Adresa deschide o pagină de prezentare pentru tech leads și delivery managers, în engleză sau română; demo-ul propriu-zis începe pe This week, iar acolo poți scrie un repository public de-al tău de pe GitHub ca să-l vezi ca proiect.',
  ],
  hero: {
    image: 'knownstate/home.webp',
    alt: 'Pagina principală: câte proiecte sunt blocate și câte medii sunt căzute, la ce proiecte să te uiți întâi, de ce și cine se ocupă de ele, și următoarele date ale fiecărei versiuni',
    caption: 'Pagina principală din versiunea personală, cu proiecte inventate',
  },
  screens: [
    {
      image: 'knownstate/landing.webp',
      alt: 'Pagina de prezentare: titlul Know where every project stands, without asking anyone, butoane pentru demo și pentru încercarea pe un repository, și raportul de pregătire al unei versiuni',
      caption: 'Pagina de prezentare de la adresa demo-ului: ce face Knownstate și pentru cine, clipul de 60 de secunde și demo-ul la un clic distanță, în engleză sau română.',
    },
    {
      image: 'knownstate/week.webp',
      alt: 'Săptămâna aceasta: ce are nevoie de ajutor, probleme cunoscute, ce s-a rezolvat, probleme noi, schimbări de stadiu, tichete terminate și următoarele date',
      caption: 'Săptămâna aceasta: raportul pe care îl cer managerii, construit din ce s-a înregistrat și comparat cu săptămâna dinainte.',
    },
    {
      image: 'knownstate/projects.webp',
      alt: 'Tabel cu câte un rând pentru fiecare proiect: responsabil, tichete, medii și stadiu, cu un rând deschis care își arată blocajele',
      caption: 'Proiecte: toate într-un tabel. Rândul deschis arată ce îl blochează.',
    },
    {
      image: 'knownstate/ready.webp',
      alt: 'Gata de lansare? pentru o versiune: pe fiecare proiect, blocaje, tichetele versiunii, build-uri și schimbări care încă așteaptă, fiecare cu bifă, x sau semn de întrebare',
      caption: 'Gata de lansare? Fiecare rând e un fapt, iar ce nu poate fi citit e „necunoscut”, niciodată un da.',
    },
    {
      image: 'knownstate/start.webp',
      alt: 'Tab-ul Start here al unui proiect: pe cine întrebi, ce e deschis acum, unde rulează și linkurile, repository-ul cu documentele lui, notele și ghidurile de citit întâi',
      caption: 'Start here: ce îi trebuie cuiva nou în prima jumătate de oră, din ce știe deja hub-ul.',
    },
    {
      image: 'knownstate/teams.webp',
      alt: 'Pagina de echipe: trei echipe, fiecare cu oamenii și rolurile lor, cum pot fi contactați și proiectele lor, cu starea și mediile fiecăruia',
      caption: 'Echipe: cine are ce, cine face parte și cum îi găsești.',
    },
    {
      image: 'knownstate/code.webp',
      alt: 'Codul unui proiect: ultimul commit, ultima versiune și ultimul tag, verificări, pull requests deschise, schimbări care așteaptă să treacă din develop în main și oamenii activi în ultimele 90 de zile',
      caption: 'Codul unui proiect, cu ce mai așteaptă să treacă din develop în main.',
    },
    {
      image: 'knownstate/environments.webp',
      alt: 'Medii filtrate ca să arate doar problemele: un mediu de test cu un API lent, cu versiunea instalată și verificările recente ale fiecărui link',
      caption: 'Medii, doar cele cu probleme. Fiecare link își arată verificările recente.',
    },
    {
      image: 'knownstate/tickets.webp',
      alt: 'Ce a rămas în fiecare versiune a unui proiect, apoi tichetele pe coloane: de făcut, în lucru și în testare; cele blocate sunt primele și sunt marcate',
      caption: 'Tichetele unui proiect: ce a rămas pentru fiecare versiune și ce este blocat.',
    },
    {
      image: 'knownstate/releases.webp',
      alt: 'Calendar lunar cu etapele versiunilor ca bare și zilele libere marcate',
      caption: 'Calendarul versiunilor, cu zilele libere.',
    },
    {
      image: 'knownstate/edit-status.webp',
      alt: 'Formular pentru modificarea unui proiect: nume, stare, responsabil, contact tehnic și un stadiu scurt',
      caption: 'Modificarea unui proiect. Întrebările sunt simple, deci nu e nevoie de un dezvoltator.',
    },
    {
      image: 'knownstate/edit-environments.webp',
      alt: 'Formular cu mediile unui proiect și adresa aplicației, a API-ului, a documentației și a verificării de stare din fiecare',
      caption: 'Mediile se adaugă, se redenumesc și se șterg în același formular.',
    },
    {
      image: 'knownstate/customize.webp',
      alt: 'Pagina de personalizare: trei exemple de la care poți porni, apoi numele și sigla, și o culoare aleasă din șase sau scrisă',
      caption: 'Personalizare: pornești de la un exemplu, apoi schimbi ce nu se potrivește.',
    },
    {
      image: 'knownstate/customized.webp',
      alt: 'Aceeași pagină principală, în violet, în care proiectele se numesc servicii',
      caption: 'Aceeași aplicație, configurată pentru un departament IT: altă culoare și servicii în loc de proiecte.',
    },
    {
      image: 'knownstate/search.webp',
      alt: 'Fereastra de căutare peste pagină, cu versiuni, ghiduri și proiecte în rezultate',
      caption: 'Căutarea acoperă proiecte, echipe, tichete, versiuni, ghiduri și documentele din repository, direct de la tastatură.',
    },
    {
      image: 'knownstate/home-light.webp',
      alt: 'Pagina principală în tema deschisă',
      caption: 'Tema deschisă.',
    },
  ],
  principles: [
    {
      title: 'Date în timp real, unde se poate',
      text: 'Disponibilitatea, tichetele și codul vin direct de la sursă. Doar notele de stadiu, blocajele și ghidurile sunt scrise de mână, iar fiecare își arată data.',
    },
    {
      title: 'Spune când ceva nu se știe',
      text: 'Un token lipsă, o cerere eșuată sau un mediu care nu există încă apar exact așa, niciodată ca zero sau ca „totul e în regulă”.',
    },
    {
      title: 'Privat',
      text: 'Rulează acolo unde sunt deja datele: pe un calculator sau pe serverul companiei. Fără autentificare, răspunde doar calculatorului pe care rulează. Accesul la Jira și GitHub este doar pentru citire, iar token-urile se păstrează criptate.',
    },
  ],
  decisions: [
    {
      title: 'Pagina principală începe cu problemele, nu cu o listă',
      why: 'Oamenii deschid o pagină de stare ca să afle ce nu merge. Văd întâi ce proiect are nevoie de ajutor, de ce și cine se ocupă. O problemă așteptată poate fi pusă deoparte până la o dată.',
      tradeOff: 'Într-o zi liniștită, partea de sus a paginii are puține de spus.',
    },
    {
      title: 'Necunoscut nu înseamnă zero',
      why: 'Dacă Jira nu răspunde, „0 tichete” ar părea o veste bună. Panoul spune că Jira nu este conectată sau arată eroarea.',
      tradeOff: 'Unele carduri arată un mesaj în loc de cifre ordonate.',
    },
    {
      title: 'Un mediu care nu există încă nu este o eroare',
      why: 'Proiectele noi pornesc fără medii. Dacă ar fi roșii, le-ar ascunde pe cele care chiar sunt căzute.',
      tradeOff: 'Încă o stare de explicat, așa că fiecare stare are un semn și un cuvânt, nu doar o culoare.',
    },
    {
      title: 'Notele de stadiu sunt scrise de mână și își arată vechimea',
      why: 'Cifrele nu spun de ce întârzie ceva. După 14 zile, o notă este marcată ca veche, ca să nu se bazeze nimeni pe ea din greșeală.',
      tradeOff: 'Cineva trebuie totuși să scrie o propoziție pentru fiecare proiect.',
    },
    {
      title: 'Două persoane nu își pot suprascrie modificările',
      why: 'Un manager și un dezvoltator pot modifica același proiect în același timp. Cine salvează al doilea află că proiectul s-a schimbat.',
      tradeOff: 'A doua persoană trebuie să se uite la versiunea nouă și să refacă modificarea.',
    },
    {
      title: 'Formulare și o bază de date mică, în loc de fișiere',
      why: 'La început, proiectele se adăugau modificând un fișier. Cei care știu cel mai bine stadiul nu sunt de obicei dezvoltatori, iar mai mulți pot modifica în același timp.',
      tradeOff: 'Fiecare câmp are nevoie de propria verificare și de o explicație pe înțelesul oricui, iar modificările nu mai pot fi revizuite în git. Aplicația își ține în schimb propriul istoric.',
    },
    {
      title: 'Numele sunt libere, semnificațiile sunt fixe',
      why: 'Fiecare companie are cuvintele ei pentru stări și tichete. Le poate redenumi, recolora și completa, dar fiecare stare înseamnă în continuare live, în lucru, blocat sau în așteptare, deci cifrele și avertismentele rămân corecte.',
      tradeOff: 'Nimeni nu poate adăuga o a cincea semnificație și nu poate ascunde ceva căzut.',
    },
    {
      title: 'O copie pentru fiecare companie, nu un serviciu comun',
      why: 'Companiile nu vor da datele proiectelor și token-urile de acces unui producător mic. Cu propria copie, nimic nu iese din rețeaua lor.',
      tradeOff: 'Fiecare companie are nevoie de cineva tehnic care să o instaleze și să o actualizeze.',
    },
    {
      title: 'Rezumatul săptămânal este construit din fapte, fără AI',
      why: 'Un manager trebuie să poată avea încredere în fiecare rând și să vadă de unde vine.',
      tradeOff: 'Spune ce s-a întâmplat, nu și de ce. Motivul rămâne în nota de stadiu.',
    },
    {
      title: 'Un mod demo care folosește aceeași aplicație',
      why: 'Pot să arăt și să testez panoul fără proiecte reale, conturi sau conexiune la rețea.',
      tradeOff: 'Datele demo trebuie ținute în pas cu aplicația.',
    },
  ],
  architecture: {
    intro:
      'Un server mic verifică fiecare sursă la intervalul ei și trimite fiecare schimbare către pagină, astfel încât o sursă lentă sau defectă să nu le țină pe loc pe celelalte.',
    techStack: ['Angular 22', 'Signals', 'TypeScript', 'Node.js', 'SQLite', 'OpenID Connect', 'Server-Sent Events', 'GitHub GraphQL API', 'Jira REST API'],
    layers: [
      { name: 'Stocare', text: 'Un singur fișier SQLite cu proiectele, versiunile, ghidurile, istoricul, persoanele și token-urile criptate. Se copiază în fiecare zi.' },
      { name: 'Surse', text: 'Verificări HTTP, GitHub și Jira. Modul demo implementează aceeași interfață, cu date inventate.' },
      { name: 'Editor', text: 'Verifică ce se scrie în formulare, explică greșelile lângă câmp, salvează și notează cine ce a schimbat.' },
      { name: 'Hub', text: 'Păstrează starea actuală a fiecărui proiect și poate verifica din nou un singur mediu.' },
      { name: 'Autentificare', text: 'Folosește contul de companie prin OpenID Connect, cu trei roluri: vizitator, editor și administrator. Serverul verifică rolul la fiecare cerere.' },
      { name: 'Verificarea linkurilor', text: 'Serverul deschide adrese scrise de oameni, așa că le refuză pe cele interne dacă un administrator nu le permite, inclusiv după o redirecționare.' },
      { name: 'API', text: 'Trimite actualizări în timp real. Până la configurarea autentificării, răspunde doar paginilor deschise pe același calculator.' },
      { name: 'Aplicația web', text: 'Arată cea mai recentă stare. Se conectează doar cât timp tabul este vizibil, pentru că un browser permite șase conexiuni la o adresă, iar mai multe taburi deschise ar bloca-o.' },
    ],
  },
  accessibility: [
    'Am verificat demo-ul public cu axe-core 4.14, după WCAG 2.2 AA și regulile lui de bune practici: 20 de pagini, în tema întunecată și în cea luminoasă. A găsit o singură problemă: în calendarul de lansări, zilele lunii următoare erau estompate cu totul, așa că numele fazelor scădeau la circa 2.2:1. Acum doar data și bara sunt mai șterse, textul își păstrează contrastul, iar rularea nu mai găsește nimic.',
    'Fiecare stare are un semn și un cuvânt, nu doar o culoare. O trecere completă cu tastatura și cu un cititor de ecran urmează.',
  ],
  learned: [
    'Necunoscut nu înseamnă zero. Cel mai greu de ținut peste tot a fost să arăt „nu am putut verifica” în loc de un verde, pentru că un verde greșit e mai rău decât un gol.',
    'Numele libere au nevoie de sensuri fixe. O firmă poate redenumi orice stare, dar regulile se uită doar la ce înseamnă starea, așa că personalizarea nu schimbă niciodată ce cere atenție.',
    'Un demo care implementează aceeași interfață ca sursele reale ține aplicația cinstită: capturile și înregistrarea vin din codul pe care l-ar rula oamenii.',
    'Rezumatul săptămânal e un produs în sine: aceleași fapte, scrise ca ce s-a schimbat, ce are nevoie de cineva și cine se ocupă.',
  ],
  roadmap: [
    { part: 'Acasă, Săptămâna aceasta, Proiecte, paginile proiectelor și Medii', state: 'Gata' },
    { part: 'Versiuni, calendar și Ghiduri', state: 'Gata' },
    { part: 'Căutare, două teme, aspect pentru telefon, câte un card pentru fiecare proiect pe telefon', state: 'Gata' },
    { part: 'Formulare pentru proiecte, versiuni, zile libere, ghiduri și note', state: 'Gata, încercate cu proiecte demo' },
    { part: 'Verificarea linkurilor', state: 'Gata, încercată pe proiectele mele' },
    { part: 'GitHub', state: 'Gata, încercat pe repository-urile mele' },
    { part: 'Jira', state: 'Gata, încercată pe propriul meu site Jira, cu tichete de test' },
    { part: 'Importul de proiecte', state: 'Gata, încercat cu conturi inventate' },
    { part: 'Autentificare, roluri și istoric', state: 'Gata, autentificarea încercată doar cu un furnizor de test' },
    { part: 'Rezumat săptămânal pe Slack sau Teams', state: 'Gata, încă netrimis pe un canal real' },
    { part: 'Personalizare: aspect, nume, stări, câmpuri proprii și așezare', state: 'Gata; se poate încerca în demo-ul online' },
    { part: 'Echipe, documentele din repository, schimbări care așteaptă între branch-uri, tichete pe versiune', state: 'Gata, partea de GitHub încercată pe repository-urile mele' },
    { part: 'Mai e adevărat?, gata de lansare, de la ultima vizită, certificate, fișier de calendar, raport PDF, săptămâni pe luni, Start here', state: 'Gata, încercat cu proiecte demo' },
    { part: 'Raportul de pregătire a unei versiuni; în demo-ul online, încercarea pe propriul repository', state: 'Gata, publicat în demo' },
    { part: 'Pagina de prezentare de la adresa demo-ului, în engleză și română', state: 'Gata și publicată' },
    { part: 'Același hub pe un server mic, care citește Jira și GitHub în timp real', state: 'Publicat' },
    { part: 'Container pe care o companie îl poate instala', state: 'Construit automat la fiecare schimbare, încă neinstalat' },
    { part: 'Mai multe conturi Jira și GitHub, câte unul pentru fiecare client; linkuri pentru clienți; prima configurare', state: 'Gata, încercate cu un server de test' },
  ],
};
