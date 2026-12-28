export const HANDFUL = {
  eyebrow: 'Produs personal · Obiective și concentrare',
  title: 'Handful',
  slogan: 'Câteva obiective pe rând.',
  tagline:
    'O aplicație pentru obiectivele anului, care păstrează toate ideile, dar te lasă să lucrezi la cel mult trei până la cinci deodată. Începe simplu, iar nivelurile, misiunile și harta anului se pot porni la alegere. Este o aplicație web pentru calculator, care se instalează și pe telefon. Fără șiruri care se rup, fără cont, și merge fără internet. Handful este un nume de lucru.',
  demo: {
    url: 'https://handful-demo.madalinaeleonora-gheorghe.workers.dev/',
    label: 'Deschide pagina Handful',
    note: 'Pagina de prezentare, cu un demo plin de obiective inventate la un clic distanță. Nimic de instalat.',
    direct: { url: 'https://handful-demo.madalinaeleonora-gheorghe.workers.dev/demo/', label: 'Direct la demo' },
  },
  app: {
    url: 'https://handful.madalinaeleonora-gheorghe.workers.dev/',
    label: 'Folosește aplicația',
    note: 'Pe calculator se deschide în browser, iar pe telefon se poate adăuga pe ecranul principal.',
  },
  problem: [
    'A pornit de la o listă cu 60 de obiective mici pentru noul an și sfatul de a alege trei. Cele mai multe aplicații sar peste partea a doua: primesc 25 de obiceiuri din prima zi și apoi trimit 25 de notificări.',
    'Multe numără și zilele la rând. O zi cu febră duce un șir de 20 de zile înapoi la zero, iar aplicația îi arată un eșec cuiva care a reușit de 20 de ori din 21.',
    'Iar o listă pentru un an amestecă lucruri diferite: o plimbare în fiecare zi, gătit de trei ori pe săptămână, douăsprezece cărți pe an, un set de analize. Înghesuite în aceeași bifă zilnică, cele mai multe nu se potrivesc.',
  ],
  pages: [
    {
      title: 'Acum',
      text: 'Doar obiectivele care ocupă un loc, fiecare cu un singur buton mare. Pe calculator, planul de azi și săptămâna stau alături. Sus este o roată cu opt părți din viață, mai colorate acolo unde s-a făcut mai mult în ultima vreme, cu cuvântul anului în mijloc. Versiunea simplă arată în schimb o mână cu câte un deget pentru fiecare loc.',
    },
    {
      title: 'Calendar',
      text: 'O lună cu ce s-a făcut și ce este planificat în fiecare zi și un an cu douăsprezece luni mici. Un clic pe o zi o deschide: bifezi un obiectiv uitat, adaugi un plan sau o faci zi de pauză. Merge și din săgeți.',
    },
    {
      title: 'Pași și planul de azi',
      text: 'Opțional. Un obiectiv mare poate avea pași mici, cu sau fără o zi anume. Cei de azi se adună într-o listă scurtă pe ecranul Acum, lângă lucruri care nu țin de niciun obiectiv.',
    },
    {
      title: 'Idei',
      text: 'Restul așteaptă aici, începând cu 60 de idei gata scrise, în opt categorii. Când toate locurile sunt ocupate, un obiectiv nou întreabă care îi face loc: pus pe pauză, terminat sau devenit deja rutină.',
    },
    {
      title: 'Pe luni',
      text: 'O idee poate aștepta o anumită lună, de exemplu un picnic în iunie. Când vine luna, apare pe ecranul Acum.',
    },
    {
      title: 'Harta anului',
      text: 'Opțional. Anul în mijloc, opt părți din viață în jur și câte opt idei mici în fiecare, după tabelul cu 64 de căsuțe al antrenorului japonez Takashi Harada.',
    },
    {
      title: 'Nivel',
      text: 'Opțional. Puncte pentru ce s-a făcut, trei misiuni mici pe săptămână, douăsprezece insigne și un grafic al părților din viață din care vin.',
    },
    {
      title: 'Reușite',
      text: 'Anul în cifre, apoi lună cu lună: ce s-a făcut, ce s-a terminat, ce a devenit rutină și reușitele notate de mână. Pătrățele mici arată anul săptămână cu săptămână. Arată ce s-a întâmplat, nu ce s-a ratat.',
    },
    {
      title: 'Zece întrebări',
      text: 'Opțional. O pagină liniștită pentru trecerea dintre ani: zece întrebări, pe rând, peste care se poate sări oricând. Ultimul ecran cere un singur lucru mic de început mâine, care poate deveni o idee.',
    },
  ],
  hero: {
    image: 'handful/now.webp',
    alt: 'Ecranul Acum pe laptop: data lângă o roată cu opt părți din viață, cardurile obiectivelor dedesubt și o coloană cu planul de azi și săptămâna',
    caption: 'Acum, cu obiectivele inventate din demo',
  },
  screens: [
    {
      image: 'handful/calendar.webp',
      alt: 'Calendar: luna decembrie cu etichete colorate pe zile, iar alături ziua aleasă, cu obiectivele și planurile ei',
      caption: 'Luna: etichetele pline sunt făcute, cele cu contur sunt planificate.',
    },
    {
      image: 'handful/year.webp',
      alt: 'Anul în calendar: douăsprezece luni mici, mai închise la culoare în zilele în care s-a făcut mai mult',
      caption: 'Anul, mai colorat acolo unde s-a făcut mai mult.',
    },
    {
      image: 'handful/ideas.webp',
      alt: 'Idei pe două coloane, cu file pentru așteptare, pe luni, pauză și gata, o căutare și filtre pe categorii',
      caption: 'Ideile așteaptă aici până se eliberează un loc.',
    },
    {
      image: 'handful/goal.webp',
      alt: 'Un obiectiv: gătit acasă de trei ori pe săptămână, procentul lui, pașii mici și luna cu zilele bifate',
      caption: 'Un obiectiv cu pașii lui. O zi uitată se poate corecta.',
    },
    {
      image: 'handful/map.webp',
      alt: 'Harta anului: 2027 în mijloc și opt blocuri cu câte opt idei în jur',
      caption: 'Anul pe o pagină: opt părți din viață, câte opt idei în fiecare.',
    },
    {
      image: 'handful/level.webp',
      alt: 'Nivelul 7 cu un inel de progres, trei misiuni pentru săptămâna aceasta și un grafic al părților din viață',
      caption: 'Partea de joc: niveluri, misiuni, insigne și părți din viață.',
    },
    {
      image: 'handful/wins.webp',
      alt: 'Reușite: totalurile anului, câte un pătrățel pentru fiecare săptămână, apoi obiectivele terminate și reușitele notate',
      caption: 'Anul de până acum, ca listă de reușite.',
    },
    {
      image: 'handful/customize.webp',
      alt: 'Personalizare: alegerea între simplu și complet și câte un comutator pentru fiecare parte a aplicației',
      caption: 'Simplu sau complet, apoi fiecare parte pornită sau oprită.',
    },
  ],
  phones: [
    {
      image: 'handful/phone-now.webp',
      alt: 'Acum pe telefon: data, roata anului și plimbarea zilnică deja bifată',
      caption: 'Aceeași aplicație, instalată pe telefon.',
    },
    {
      image: 'handful/phone-calendar.webp',
      alt: 'Calendarul pe telefon: câte un punct pentru fiecare lucru făcut sau planificat, iar dedesubt ziua aleasă',
      caption: 'Pe telefon, etichetele devin puncte.',
    },
    {
      image: 'handful/phone-questions.webp',
      alt: 'Prima dintre cele zece întrebări, cu litere mari cu serife și cuvintele importante marcate, deasupra unei casete goale de text',
      caption: 'Zece întrebări pentru încheierea anului.',
    },
    {
      image: 'handful/phone-dark.webp',
      alt: 'Ecranul Acum în tema întunecată, cu violetul setului Lavandă',
      caption: 'Tema întunecată, într-unul dintre cele opt seturi de culori.',
    },
  ],
  site: {
    title: 'Pagina de prezentare',
    text: 'O singură pagină, pentru cei care ar putea folosi aplicația. Roata anului prinde culoare pe măsură ce derulezi, singura mișcare mare din pagină, iar cu animațiile reduse este plină de la început. Urmează ecrane reale cu obiective inventate, un clip scurt și ce rămâne pe dispozitiv. Se deschide în română sau engleză, după limba browserului.',
    shot: {
      image: 'handful/site.webp',
      alt: 'Pagina Handful în engleză: titlul Your year, a few goals at a time, butoane pentru demo și aplicație, rândul No account. Your goals stay on your device și roata anului cu toate culorile',
      caption: 'Pagina de dat mai departe, cu demo-ul la un clic distanță',
    },
  },
  principles: [
    { title: 'Puține deodată', text: 'Trei locuri la început, cel mult cinci. Limita este funcția principală, nu o setare de ocolit.' },
    { title: 'Fără vinovăție', text: 'Fără roșu, fără șiruri rupte, fără lista lucrurilor ratate și fără notificări.' },
    { title: 'Ale tale, pe dispozitivul tău', text: 'Contul nu este obligatoriu, iar aplicația nu adună statistici de utilizare. Obiectivele rămân în browser, un fișier de siguranță le mută, iar sincronizarea este o alegere, oprită la început.' },
  ],
  decisions: [
    {
      title: 'Un procent în loc de zile la rând',
      why: 'Ultimele 30 de zile, 5 săptămâni sau 3 luni spun mai mult decât un șir neîntrerupt, iar o zi ratată mișcă procentul cu câteva puncte.',
      tradeOff: 'Este mai puțin palpitant decât un șir care crește, așa că motivația trebuie să vină din reușite și, pentru cine le vrea, din niveluri.',
    },
    {
      title: 'Ce se mai poate face nu este ratat',
      why: 'Luni, un obiectiv de trei ori pe săptămână este la zero. Scade procentul abia când au rămas prea puține zile ca să fie atins.',
      tradeOff: 'Calculul este mai greu de explicat, așa că fiecare caz are un test.',
    },
    {
      title: '„Nu azi” este un răspuns normal',
      why: 'Boală, drum sau pur și simplu oboseală: ziua se lasă deoparte pentru un obiectiv sau pentru toate. Dacă obiectivul se face totuși, se pune.',
      tradeOff: 'Poate fi folosit ca să înfrumusețeze procentul. Este în regulă: nu îl vede nimeni altcineva.',
    },
    {
      title: 'O rutină iese din listă',
      why: 'După două luni constante, aplicația întreabă dacă obiectivul vine deja de la sine. Dacă da, locul trece la ideea următoare.',
      tradeOff: 'Aplicația este folosită mai puțin tocmai pentru obiectivele care merg cel mai bine.',
    },
    {
      title: 'Întâi simplu, complet la alegere',
      why: 'Unii vor o listă scurtă, alții vor un joc. Primul ecran întreabă, iar apoi fiecare parte are comutatorul ei. O parte ascunsă nu șterge nimic.',
      tradeOff: 'Fiecare ecran trebuie să meargă cu orice combinație de părți pornite sau oprite.',
    },
    {
      title: 'Un joc care nu ia nimic înapoi',
      why: 'Punctele vin doar din ce se face. Zilele ratate nu costă nimic, misiunile neterminate se schimbă luni și există o insignă pentru revenirea după o pauză.',
      tradeOff: 'Când nu ai ce pierde, jocul te cheamă înapoi mai puțin decât un șir de zile. Asta este și intenția.',
    },
    {
      title: 'Întâi web, fără aplicație din magazin',
      why: 'Primele versiuni aveau și o aplicație Android, care aducea în plus doar o notificare zilnică. Un an se planifică mai ușor pe un ecran mare, așa că munca a mers acolo. O singură aplicație web acoperă acum calculatorul și orice telefon, inclusiv iPhone.',
      tradeOff: 'Nu există notificări. Mutarea între calculator și telefon cere un fișier de siguranță sau sincronizarea.',
    },
    {
      title: 'O sincronizare care adună, nu suprascrie',
      why: 'Cu sincronizarea pornită, fiecare dispozitiv ține minte ce avea ultima dată în comun cu cloudul. Așa, schimbările făcute fără internet pe două dispozitive se pun împreună, obiectiv cu obiectiv și zi cu zi, în loc să câștige ultima.',
      tradeOff: 'Înseamnă un cont Google și o copie a obiectivelor într-o bază de date Firebase, iar obiectivele pot spune multe despre un om. De aceea este opțională, se poate șterge oricând din aplicație și deocamdată este deschisă doar conturilor invitate.',
    },
    {
      title: 'Un calendar fără zile roșii',
      why: 'Calendarul arată ce s-a făcut și ce este planificat. O zi fără nimic este pur și simplu goală, iar un plan rămas din urmă așteaptă la „De dinainte”.',
      tradeOff: 'Zilele ratate se observă mai greu. Pentru asta există procentul fiecărui obiectiv.',
    },
  ],
  architecture: {
    intro: 'O singură aplicație Ionic și Angular, construită în două feluri din același cod: aplicația web care merge fără internet și demo-ul public cu obiective inventate.',
    techStack: ['Angular 22', 'Signals', 'Ionic 9', 'PWA', 'Firebase', 'TypeScript', 'Vitest', 'axe-core', 'Cloudflare'],
    layers: [
      { name: 'Domeniu', text: 'TypeScript simplu, cu teste: perioade, procente, locuri, luni, calendarul, harta anului, niveluri și fișierul de siguranță. Punctele se calculează mereu din istoric și nu se salvează, așa că Anulează și zilele corectate rămân corecte.' },
      { name: 'Schimbări', text: 'Fiecare schimbare întoarce date noi și le lasă pe cele vechi neatinse, așa că Anulează doar le pune la loc.' },
      { name: 'Stocare', text: 'Obiectivele și istoricul stau în memorie ca semnale și se scriu în memoria browserului după fiecare schimbare. O a doua filă cu aplicația deschisă ține pasul, așa că niciuna nu o suprascrie pe cealaltă.' },
      { name: 'Fără internet', text: 'Un service worker păstrează aplicația web pe dispozitiv, așa că se deschide și fără conexiune.' },
      { name: 'Sincronizare', text: 'Opțională. Conectare cu Google și câte un document de persoană în Firestore, în UE, cu reguli care lasă fiecare cont să ajungă doar la al lui. Codul Firebase se încarcă doar pentru cine o folosește.' },
    ],
  },
  accessibility: [
    'Un script parcurge aplicația ca un om, apoi verifică fiecare ecran cu axe-core, la lățime de telefon și de calculator, după WCAG 2.2 AA și regulile lui de bune practici, în tema luminoasă și în cea întunecată, iar ecranele principale în toate cele opt seturi de culori. Prima rulare a găsit repere de pagină puse unul în altul și un meniu ilizibil în tema întunecată. Ambele sunt rezolvate, iar acum nu mai găsește nimic. axe-core nu poate măsura textul pus pe un gradient, așa că scriptul verifică și contrastul față de fiecare culoare din gradiente.',
    'Culorile categoriilor nu poartă singure un sens: fiecare vine cu o pictogramă și un nume. În calendar, săgețile trec de la o zi la alta, iar Page Up și Page Down de la o lună la alta. Cititoarele de ecran reale rămân de încercat.',
  ],
  roadmap: [
    { part: 'Locuri, idei, procente, „nu azi” și zile de pauză', state: 'Gata' },
    { part: 'Calendar pe lună și pe an, pași și planul de azi', state: 'Gata' },
    { part: 'Idei pe luni, reușite și anul în cifre', state: 'Gata' },
    { part: 'Roata anului și harta cu 64 de locuri', state: 'Gata' },
    { part: 'Zece întrebări pentru trecerea dintre ani', state: 'Gata' },
    { part: 'Versiune simplă și completă, niveluri, misiuni și insigne', state: 'Gata' },
    { part: 'Engleză și română, opt seturi de culori, temă luminoasă și întunecată', state: 'Gata' },
    { part: 'Aplicație web pentru calculator și telefon, instalabilă și fără internet', state: 'Gata, online din decembrie 2026' },
    { part: 'Pagină de prezentare în română și engleză, cu demo-ul la un clic distanță', state: 'Gata, publicată' },
    { part: 'Schimbări din folosirea zilnică în 2027', state: 'Urmează' },
    { part: 'Aplicație Android cu notificare zilnică', state: 'A existat, pusă deoparte; doar dacă o cere cineva' },
    { part: 'Sincronizare opțională între dispozitive, cu cont Google', state: 'Gata, pe bază de invitație' },
    { part: 'Sincronizare pentru toată lumea', state: 'Mai târziu; cere întâi o politică de confidențialitate' },
  ],
};
