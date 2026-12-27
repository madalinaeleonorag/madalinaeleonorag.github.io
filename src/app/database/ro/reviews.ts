// Romanian translation of ../reviews.ts; replaces it in the Romanian build. The reviews were written
// in English: translate closely, never improve or add to what the person said. The pages say that
// these are translations (UI.reviews.translated).

import { IReview } from '../../interfaces/review';

export const STAKEHOLDER_REVIEWS: IReview[] = [
  // Recenzia anuală, decembrie 2026: fragmente exacte din feedbackul scris al unui coleg, traduse
  // fidel. Răspunsul despre chatbotul AI din platforma de permisiuni e exclus: nu a fost munca ei.
  {
    id: 'ssnc-annual-review-2026',
    company: 'SS&C Technologies',
    date: new Date('2026-12-16'),
    isTop: true,
    position: 'Evaluarea anuală 2026',
    category: 'Conducere',
    reviewer: 'Coleg',
    preview: `...are un <strong>ochi excelent pentru UI</strong>... astfel încât produsele diferite par parte din același ecosistem... <strong>Documentarea și împărtășirea cunoștințelor</strong> sunt printre cele mai puternice calități ale ei.`,
    review: `<ul><li>Codul ei este curat, bine structurat și ușor de urmărit.</li>
      <li>Are și un ochi excelent pentru
      UI și este foarte atentă la consecvența dintre aplicații, astfel încât produsele diferite par parte
      din același ecosistem.</li>
      <li>Experiența utilizatorului este clar una dintre prioritățile ei. Gândește dincolo de a face pur și
      simplu o funcționalitate să meargă și se gândește la cum vor interacționa utilizatorii cu ea.</li>
      <li>Pune întrebări fără reținere și contestă cerințele când ceva nu se leagă. Nu acceptă pur și
      simplu presupunerile, ci se asigură că lucrurile sunt înțelese corect înainte să devină probleme de
      implementare.</li>
      <li>Documentarea și împărtășirea cunoștințelor sunt printre cele mai puternice calități ale ei.</li>
      <li>Hub-ul de status al platformei este un exemplu excelent al inițiativei ei și al capacității de a
      identifica îmbunătățiri practice. A observat că informațiile despre proiecte erau împrăștiate în
      locuri diferite și a creat un hub central care adună proiecte, statusuri, medii, tichete și versiuni,
      cu actualizări automate.</li>
      <li>Tratează critic rezultatele generate de AI și le verifică față de aplicația reală și de cerințe.</li>
      <li>Contribuția ei depășește aplicațiile pe care le deține direct.</li></ul>
      Are o fundație foarte bună pe care să construiască și cred că are mult loc să ne surprindă în
      continuare cu ce poate livra.`,
  },
  {
    id: 'ssnc-senior-frontend-developer',
    company: 'SS&C Technologies',
    date: new Date('2026-02-01'),
    position: 'Senior Frontend Developer',
    category: 'Dezvoltare',
    reviewer: 'Tech Lead',
    review: `Mădălina a dovedit o foarte bună cunoaștere a Angular și a tehnologiilor front-end, pe care a
      aplicat-o cu succes în proiectul nostru. Deși complexitatea proiectului este mare, Mădălina s-a
      integrat bine în echipă și a început să livreze la scurt timp după ce s-a alăturat proiectului. A
      dovedit că este un foarte bun coleg de echipă.`,
  },
  {
    id: 'ssnc-tech-lead',
    company: 'SS&C Technologies',
    date: new Date('2026-02-01'),
    isTop: true,
    position: 'Tech Lead',
    category: 'Conducere',
    reviewer: 'Tech Lead',
    preview: `...poate <strong>prelua și livra independent funcționalități complexe</strong>... este mereu atentă la detalii...`,
    review: `Mădălina s-a dovedit a fi un front-end developer foarte de încredere și priceput. Poate prelua
      și livra independent funcționalități complexe; este mereu atentă la detalii și se asigură întotdeauna
      că toate criteriile de acceptanță sunt îndeplinite. Atitudinea ei pozitivă și abilitățile excelente de
      comunicare au făcut din ea un câștig important pentru echipă.`,
  },
  {
    id: 'ssnc-tech-lead-teamwork',
    company: 'SS&C Technologies',
    date: new Date('2026-02-01'),
    position: 'Tech Lead',
    category: 'Conducere',
    reviewer: 'Tech Lead',
    review: `Mădălina este o persoană muncitoare, foarte motivată și organizată. Are abilități tehnice foarte
      bune și este dornică să învețe și să încerce lucruri noi. Din punctul de vedere al abilităților
      interpersonale, comunică foarte bine și s-a dovedit a fi un foarte bun coleg de echipă.`,
  },
  {
    id: 'ssnc-frontend-developer-estimation',
    company: 'SS&C Technologies',
    date: new Date('2026-02-01'),
    isTop: true,
    position: 'Frontend Developer',
    category: 'Dezvoltare',
    reviewer: 'Coleg de echipă',
    preview: `...un stil bun de a scrie cod... se integrează repede... <strong>estimează excelent</strong> cât va dura ceva...`,
    review: `Din perioada scurtă în care am lucrat cu ea, este foarte bună din punct de vedere tehnic.
      Proactivă, cu un stil bun de a scrie cod, înțelege repede logica codului și își poate duce taskurile
      mai departe fără mult ajutor. De asemenea, comunică bine cu echipa, aduce o energie grozavă în
      echipele în care lucrează și se integrează repede. Știe exact când să ceară ajutor ca să grăbească
      livrarea și estimează excelent cât va dura ceva, ceea ce face ca planificarea taskurilor ei să fie
      simplă și lină. Per total, este o plăcere să lucrez cu ea.`,
  },
  {
    id: 'ssnc-frontend-developer-unblocking',
    company: 'SS&C Technologies',
    date: new Date('2026-02-01'),
    isTop: true,
    position: 'Frontend Developer',
    category: 'Dezvoltare',
    reviewer: 'Coleg de echipă',
    preview: `...un partener de încredere... cod curat... Te poți baza pe ea să rezolve probleme și <strong>să îi deblocheze pe ceilalți</strong>.`,
    review: `Păstrează-ți dorința și curajul de a încerca tehnologii noi și voința de a învăța lucruri noi. Cod
      curat. Ochi bun pentru cerințe. Învață repede chiar și când trece de la un proiect la altul. Este un
      partener de încredere în proiectele la care lucrăm împreună. Oferă și primește feedback. Pune
      întrebări când ceva nu este clar. Te poți baza pe ea să rezolve probleme și să îi deblocheze pe
      ceilalți.`,
  },
  {
    id: 'cognizant-process-manager',
    company: 'Cognizant',
    date: new Date('2024-11-01'),
    isTop: true,
    featuredOnHomepage: true,
    position: 'Process Manager',
    category: 'Management',
    reviewer: 'Kathleen Renard',
    preview: `Nu doar că ne ajuți cu designul și dezvoltarea ecranelor pentru utilizatorul final, ci și <strong>gândești alături de noi</strong> ca să găsim cea mai potrivită soluție, una <strong>inteligentă și ușor de folosit</strong>.`,
    review: `Ți-am promis că îți trimit feedback despre munca pe care am făcut-o împreună. Nu pot decât să
      adun lucruri pozitive despre cum te-am perceput în rolul tău de frontend developer și designer
      neoficial de ecrane:
      <ul><li>Dornică să înveți: prinzi aspecte noi ale jobului și aduni informațiile necesare. Poate fi un
      standard internațional sau o funcționalitate anume a unui instrument, informații pe care le-ai
      adunat ca să putem alege între mai multe soluții pentru o problemă de design sau dezvoltare
      front-end.</li>
      <li>Concentrată: atenția ta este mereu 100% la job.</li>
      <li>Cauți soluții inteligente: nu doar că ne ajuți cu designul și dezvoltarea ecranelor pentru
      utilizatorul final, ci și gândești alături de noi ca să găsim cea mai potrivită soluție, una
      inteligentă și ușor de folosit, și chiar propui soluții la care noi nu ne-am gândit și care respectă
      cerințele de business. Este mai mult decât ne-am aștepta de la un front-end developer.</li>
      <li>Determinare: ai o determinare mare de a-ți face treaba profesionist, la standarde înalte de
      calitate, și de a găsi soluții pentru utilizatorii finali.</li>
      <li>Muncitoare: nu ai un job de la 9 la 5; preiei taskuri în continuu și ne ajuți să realizăm un set
      mare de cerințe, versiune după versiune. Te concentrezi mereu să livrezi cât mai mult posibil, chiar
      dacă venim cu cerințe suplimentare chiar înainte de lansare.</li>
      <li>Abilități puternice de comunicare: comunici foarte transparent, direct și la obiect. Asta face
      colaborarea ușoară și nu pierdem mult timp în discuții, așa cum am mai spus.</li></ul>
      A fost o plăcere să lucrez cu tine. Îți doresc toate cele bune.`,
  },
  {
    id: 'cognizant-application-manager',
    company: 'Cognizant',
    date: new Date('2024-11-14'),
    isTop: true,
    position: 'Application Manager',
    category: 'Management',
    reviewer: 'Iris Vanstraelen',
    preview: `Ești developerul meu preferat... pui întrebări bune, așa că noi, ca application manageri, putem <strong>completa golurile</strong>... te gândești mereu la <strong>soluții bune pentru client</strong>.`,
    review: `Ești developerul meu preferat. Nu cred că mai ai ce îmbunătăți, nu glumesc: preiei foarte repede
      story-uri noi și pui întrebări bune, așa că noi, ca application manageri, putem completa golurile la
      care nu ne-am gândit. Și munca este excelentă. Este un subiect foarte dificil la care să lucrezi; am
      creat o aplicație complet nouă. Ai avut multă inițiativă. Nu sunt multe buguri, iar cele pe care le
      avem se rezolvă repede. Te gândești mereu la soluții bune pentru client, așa că mă bucur foarte mult
      că te avem. Nu văd nimic ce ai putea îmbunătăți. Suntem atât de mulțumiți de felul în care sunt gestionate
      lucrurile.`,
  },
  {
    id: 'cognizant-manager',
    company: 'Cognizant',
    date: new Date('2024-11-15'),
    isTop: true,
    featuredOnHomepage: true,
    position: 'Manager',
    category: 'Management',
    reviewer: 'Etienne De Paepe',
    preview: `Apreciem: <strong>asumarea responsabilității</strong>, implicarea, <strong>viziunea de ansamblu (E2E)</strong>... felul în care ai preluat o poziție-cheie după înlocuirea fostului Tech Lead...`,
    review: `Iată câteva gânduri despre implicarea ta în echipa noastră. Per total, suntem foarte mulțumiți de
      contribuția ta la proiect și de rolul tău în echipă. Nu am găsit puncte reale de îmbunătățit, ceea ce
      este foarte bine. Apreciem: asumarea responsabilității, implicarea, viziunea de ansamblu (E2E), testarea
      modificărilor tale, taskurile suplimentare pe care le-ai preluat în afara rolului: design UX, folosirea
      noii componente de tabel Kendo, deschiderea la feedback și îmbunătățiri, felul în care ai inițiativă,
      modul tău eficient și rapid de lucru, faptul că înveți repede, felul în care ai preluat o poziție-cheie
      după înlocuirea fostului Tech Lead, faptul că gândești alături de business despre probleme și soluții,
      spiritul de echipă.`,
  },
  {
    id: 'deloitte-senior-consultant',
    company: 'Deloitte Digital',
    date: new Date('2022-11-07'),
    position: 'Senior Consultant',
    category: 'Business/Analiză',
    reviewer: 'Cristina-Mihaela Antohe',
    review: `Își dovedește marea expertiză tehnică și abilitățile de colaborare la fiecare task care îi este
      atribuit și sprijină echipele de proiect cu informații de business și tehnice pentru integrări
      reușite.`,
  },
  {
    id: 'deloitte-project-manager-scrum-master',
    company: 'Deloitte Digital',
    date: new Date('2022-11-10'),
    position: 'Project Manager / Scrum Master',
    category: 'Management',
    reviewer: 'Pavol Tomek',
    review: `Mădălina este un membru cu adevărat valoros; mai multă inițiativă proprie în zonele care vizibil nu
      sunt bine acoperite în proiect o va ajuta să se prezinte la un nivel de senioritate mai mare. În prezent
      lucrează deja la nivelul următor.`,
  },
  {
    id: 'deloitte-team-lead-october',
    company: 'Deloitte Digital',
    date: new Date('2022-10-19'),
    position: 'Team Lead',
    category: 'Conducere',
    reviewer: 'Andrei-Ioan Popescu',
    review: `A abordat funcționalități noi cu ușurință, mereu la timp și la cea mai înaltă calitate posibilă. Își
      exprimă deschis părerea în echipă și se implică mereu profund în descoperirea tuturor cerințelor pentru
      ceea ce are de implementat. Angajamentul puternic al Mădălinei de a avea toate detaliile a ajutat echipa
      să înțeleagă mai bine taskurile. Am încredere că le poate oferi oamenilor sprijinul necesar ca treaba să
      fie dusă la capăt.`,
  },
  {
    id: 'deloitte-senior-manager',
    company: 'Deloitte Digital',
    date: new Date('2022-05-02'),
    position: 'Senior Manager',
    category: 'Management',
    reviewer: 'Silvana-Roberta Helal',
    review: `Feedbackul atât din partea echipei, cât și a liderului tehnic local este pozitiv: Mădălina a început
      să lucreze la proiect aproape de faza de stabilizare, dar a reușit să se familiarizeze într-un timp scurt
      cu complexitatea lui.`,
  },
  {
    id: 'deloitte-solution-lead',
    company: 'Deloitte Digital',
    date: new Date('2022-04-20'),
    position: 'Solution Lead',
    category: 'Conducere',
    reviewer: 'Diego Frison Aladren',
    review: `Mădălina a putut prelua repede taskurile care i-au fost atribuite și le-a putut livra la o calitate
      foarte bună, la termenul convenit. Mădălina are și spirit de echipă și știe când trebuie să ridice mâna
      atunci când apare o problemă. Îi sugerez Mădălinei să continue să lucreze în acest fel și să nu se
      oprească din învățat, nu doar lucruri tehnice de frontend, ci și instrumente de Cloud și DevOps, ca să
      crească valoarea profilului ei.`,
  },
  {
    id: 'deloitte-business-analyst',
    company: 'Deloitte Digital',
    date: new Date('2022-04-20'),
    isTop: true,
    position: 'Business Analyst',
    category: 'Business/Analiză',
    reviewer: 'Kavitha Padmanabham',
    preview: `<strong>Peste noapte a devenit expertă</strong> și persoană de contact pentru aplicațiile front-end. Și-a livrat toate taskurile cu <strong>mare viteză</strong>...`,
    review: `Peste noapte a devenit expertă și persoană de contact pentru aplicațiile front-end. Și-a livrat toate
      taskurile cu mare viteză și a preluat imediat mai multe subiecte. Întregul proiect se bucură să o aibă în
      echipă.`,
  },
  {
    id: 'deloitte-manager',
    company: 'Deloitte Digital',
    date: new Date('2022-04-06'),
    position: 'Manager',
    category: 'Management',
    reviewer: 'Jack Taylor',
    review: `Mădălina a colaborat imediat cu echipa și, important, ne-a înțeles repede obiectivele. Feedbackul
      repetat al liderului de dezvoltare a fost cât de repede ne-a crescut producția, datorită Mădălinei. Mădălina
      are în mod clar un set puternic de abilități, de care echipa noastră de FE a beneficiat semnificativ.
      Mădălina a muncit mult ca să își dezvolte colegii și s-a asigurat că aplică cele mai bune practici.`,
  },
  {
    id: 'deloitte-team-lead-april',
    company: 'Deloitte Digital',
    date: new Date('2022-04-20'),
    isTop: true,
    featuredOnHomepage: true,
    position: 'Team Lead',
    category: 'Conducere',
    reviewer: 'Andrei-Ioan Popescu',
    preview: `...a reușit să <strong>depășească așteptările tuturor</strong>. Apreciez faptul că, în ședințele de refinement și clarificare, <strong>pune sub semnul întrebării abordarea</strong> și datele de intrare.`,
    review: `Încă de la început a fost complet independentă din punct de vedere tehnic, având nevoie de ajutor doar
      ca să înțeleagă funcționalitățile pe care trebuia să le implementeze. Deși are mai puțină experiență ca
      front-end developer decât persoana dinainte, văzându-i munca, pot confirma că a reușit să depășească
      așteptările tuturor. Comunică clar blocajele și problemele; a dezvoltat funcționalități complexe mai repede
      și la o calitate mai bună decât înainte. S-a ocupat cu ușurință de configurarea în cloud și a instalat
      aplicațiile pe care le-a dezvoltat, deși acest lucru este în afara domeniului ei de expertiză. Cere
      informații de la oricine atunci când are nevoie, își comunică eficient îngrijorările și, astfel, fiecare
      story pe care l-a implementat a fost integrat ușor cu componentele de backend și cu platforma. În plus,
      apreciez faptul că, în ședințele de refinement și clarificare, pune sub semnul întrebării abordarea și
      datele de intrare, iar astfel am reușit să creștem calitatea descrierii funcționalităților, cu story-uri și
      criterii de acceptanță mai bine structurate. Mă bucur că am avut ocazia să lucrez cu ea și mi-aș dori cu
      siguranță să continui și în viitor.`,
  },
  {
    id: 'deloitte-project-manager-february',
    company: 'Deloitte Digital',
    date: new Date('2022-02-07'),
    position: 'Project Manager',
    category: 'Management',
    reviewer: 'Isabela Pecete',
    review: `În timpul petrecut în spațiul Alpha, Mădălina a dat dovadă de multă flexibilitate și maturitate. Deși a
      trebuit să schimbe echipa și industria, din banking în asigurări, experiența ei a fost extrem de apreciată de
      principalii noștri stakeholderi și au existat mai multe cereri ca ea să rămână în Alpha. Din punct de vedere
      tehnic, livrează extrem de repede și la o calitate înaltă. De exemplu, a reușit să aducă îmbunătățiri
      vizibile aplicației web în doar câteva săptămâni și să îndrume membri mai juniori ai echipei. Dacă i se oferă
      ocazia de a-și potrivi expertiza cu rolul dorit, are capacitatea de a face o diferență uriașă; are abilitățile
      și determinarea necesare.`,
  },
  {
    id: 'deloitte-technical-lead',
    company: 'Deloitte Digital',
    date: new Date('2022-01-28'),
    isTop: true,
    position: 'Technical Lead',
    category: 'Conducere',
    reviewer: 'Dragos-Vasile Lungu',
    preview: `A dat un <strong>impuls uriaș dezvoltării aplicației noastre web</strong>... Calitatea codului pe care îl scrie și calitatea generală a muncii au fost <strong>impresionante</strong>.`,
    review: `A dat un impuls uriaș dezvoltării aplicației noastre web; a venit cu o listă foarte lungă de
      îmbunătățiri pentru aplicația existentă și a reușit să implementeze multe dintre ele în doar câteva
      săptămâni. Calitatea codului pe care îl scrie și calitatea generală a muncii au fost impresionante. Aș vrea-o
      oricând în echipa mea, dacă aș avea ocazia.`,
  },
  {
    id: 'ibm-project-manager-2021',
    company: 'IBM',
    date: new Date('2021-09-13'),
    isTop: true,
    position: 'Project Manager',
    category: 'Management',
    reviewer: 'Raluca Rusu',
    preview: `...este mereu de încredere și își ajută colegii de echipă... <strong>o recomand cu căldură</strong> pentru orice nouă oportunitate și provocare.`,
    review: `Mădălina este mereu de încredere și își ajută colegii de echipă, este capabilă să înțeleagă cerințele și
      să vină cu o soluție. A fost o bucurie și am avut mereu încredere lucrând cu ea. O recomand cu căldură pentru
      orice nouă oportunitate și provocare.`,
  },
  {
    id: 'ibm-frontend-developer-mentor',
    company: 'IBM',
    date: new Date('2021-09-02'),
    isTop: true,
    position: 'Frontend Developer',
    category: 'Dezvoltare',
    reviewer: 'Madalin Tuca',
    preview: `Mădălina <strong>mi-a fost mentor</strong>... era mereu dornică să îmi arate trucuri și particularități noi de front-end. <strong>Proactivitatea</strong> ei m-a inspirat mult...`,
    review: `Mădălina mi-a fost mentor în perioada de internship la IBM iX. A fost prietenoasă și deschisă de la
      început și a creat rapid un plan de învățare pentru mine. Am avut o relație excelentă mentor–discipol în acea
      perioadă și era mereu dornică să îmi arate trucuri și particularități noi de front-end. Proactivitatea ei m-a
      inspirat mult pe parcursul internshipului.`,
  },
  {
    id: 'ibm-project-manager-2021-june',
    company: 'IBM',
    date: new Date('2021-08-06'),
    isTop: true,
    position: 'Project Manager',
    category: 'Management',
    reviewer: 'Alexandra-Luminita Tanef',
    preview: `Apreciez îndrumarea ta și ajutorul în a aduce talente noi în echipa noastră extinsă IBM iX... <strong>contribuție puternică</strong> la livrarea proiectului.`,
    review: `Apreciez îndrumarea ta și ajutorul în a aduce talente noi în echipa noastră extinsă IBM iX, precum și
      contribuția puternică și constantă la livrarea proiectului nostru. Ține-o tot așa!`,
  },
  {
    id: 'ibm-frontend-developer-june',
    company: 'IBM',
    date: new Date('2021-06-22'),
    isTop: true,
    position: 'Frontend Developer',
    category: 'Dezvoltare',
    reviewer: 'Theodor Palamaru',
    preview: `Determinarea ei de a <strong>nu renunța niciodată</strong> și de a învăța și a se perfecționa mereu este ceea ce <strong>o diferențiază</strong> de mulți alți developeri.`,
    review: `A reușit repede să învețe și să acumuleze un set destul de vast de abilități. Determinarea ei de a nu
      renunța niciodată și de a învăța și a se perfecționa mereu este ceea ce o diferențiază de mulți alți
      developeri. A fost o plăcere să lucrez cu ea. În prezent este pe val, cum se spune, și am convingerea că va
      realiza lucruri mari în viitor. O recomand cu căldură oricui vrea să își extindă echipa.`,
  },
  {
    id: 'ibm-people-manager',
    company: 'IBM',
    date: new Date('2020-12-16'),
    isTop: true,
    position: 'People Manager',
    category: 'Management',
    reviewer: 'Sorina Radulescu',
    preview: `Foarte bună treabă la proiect... <strong>determinare și atitudine puternice</strong>... continuă să investești în abilitățile tale.`,
    review: `Foarte bună treabă la proiect, Mădălina, feedbackul primit pentru proiect este foarte bun. De asemenea,
      îmi plac determinarea și atitudinea ta și sper că vei continua să investești în abilitățile tale așa cum ai
      făcut-o până acum, și chiar mai mult.`,
  },
  {
    id: 'ibm-project-manager-2019',
    company: 'IBM',
    date: new Date('2019-03-15'),
    isTop: true,
    position: 'Project Manager',
    category: 'Management',
    reviewer: 'Raluca Rusu',
    preview: `...având în grijă un proiect și un client foarte dificile... fiind <strong>în fața clientului</strong> pentru comunicare directă și <strong>rezolvarea problemelor</strong>.`,
    review: `Mădălina a avut un început și un parcurs foarte bune în proiect, având în grijă, într-o echipă, un proiect
      și un client foarte dificile și fiind în fața clientului pentru comunicare directă și rezolvarea problemelor.
      Îmi place foarte mult capacitatea ei de a crea și menține o relație bună de lucru atât cu clientul, cât și
      cu membrii echipei, de a se adapta repede la schimbare și de a ajuta oricând este nevoie.`,
  },
];

export const REVIEW_BY_ID: Readonly<Record<string, IReview>> = Object.fromEntries(
  STAKEHOLDER_REVIEWS.map((review) => [review.id, review]),
);
