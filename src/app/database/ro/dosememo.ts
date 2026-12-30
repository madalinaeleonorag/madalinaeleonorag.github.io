// Romanian version of ../dosememo.ts; replaces it in the Romanian build. Keep both in step.
// The app's own words (Am luat, Amână, Sari peste, Sertar, cură…) follow the app's Romanian texts.

export interface CaseStudyImage {
  image: string;
  alt: string;
  caption: string;
}

export const DOSEMEMO = {
  title: 'DoseMemo',
  formerName: 'DoseSync',
  slogan: 'Programarea medicației pentru tratamente care nu încap într-un simplu memento zilnic.',
  tagline: 'Funcționează offline · Date private · Android (iOS mai târziu)',
  status: 'Folosită zilnic pe telefonul meu Android. Poți încerca demo-ul web sau instala aplicația pentru Android până apare pe Google Play',
  techStack: ['Angular 22', 'Signals', 'Ionic', 'Capacitor 9', 'TypeScript', 'SQLCipher', 'Vitest', 'Playwright'],

  hero: {
    image: 'dosememo/today.webp',
    alt: 'Ecranul Azi din DoseMemo: data, rândul „Urmează: 13:00”, săptămâna curentă și dozele de la prânz, cu Am luat și Sari peste și o etichetă de stoc scăzut',
    caption: 'Azi: ce urmează, fără să derulezi',
  } as CaseStudyImage,

  app: {
    headline: 'Tratamentul tău, exact așa cum l-a scris medicul.',
    intro:
      'Majoritatea aplicațiilor de mementouri presupun o pastilă, în fiecare zi, la aceeași oră. DoseMemo se ocupă de restul: pastile doar în anumite zile ale lunii, un supliment doar iarna, o cură de 10 zile care îți urmează ciclul sau un medicament luat doar la nevoie. Îți amintește la timp, ține socoteala a ce a rămas și păstrează o evidență clară pentru medic.',
    availability: 'Demo web și descărcare pentru Android · în curând pe Google Play',

    goodFit: [
      'Iei mai multe medicamente sau suplimente, după programe diferite.',
      'Unele țin de calendar: zilele 1–15 ale lunii sau octombrie–martie.',
      'Unele tratamente îți urmează ciclul menstrual.',
      'Iei unele medicamente doar la nevoie și vrei o limită zilnică sigură.',
      'Vrei ca datele despre sănătate să rămână pe telefonul tău, fără cont.',
      'Te-ai săturat de abonamente pentru funcții de bază.',
    ],
    notYet: [
      'Ai nevoie de o aplicație pentru iPhone (întâi vine Android).',
      'Vrei să urmărești simptome, stări sau somn. DoseMemo notează doar ce ai luat.',
      'Ai nevoie ca un membru al familiei să îți vadă dozele de la distanță (planificat pentru mai târziu).',
    ],

    steps: [
      { title: 'Adaugi medicamentul', text: 'Numele, doza, câte ai și când le iei, în cuvinte simple.' },
      { title: 'Primești un memento', text: 'Telefonul îți amintește la ora potrivită, chiar și cu aplicația închisă.' },
      { title: 'Apeși Am luat', text: 'DoseMemo notează ora și actualizează câte au rămas. Ai greșit? Anulezi.' },
    ],

    featureGroups: [
      {
        title: 'Ziua ta dintr-o privire',
        text: 'Deschizi aplicația și vezi ce ai de luat acum.',
        shots: [
          { image: 'dosememo/today.webp', alt: 'Ecranul Azi: „Urmează: 13:00 · Sulfat feros, Vitamina D3”, săptămâna și dozele de la prânz, cu „0 din 3 luate” și un buton care le marchează pe cele 2 de la 13:00', caption: 'Azi: întâi doza următoare' },
          { image: 'dosememo/why.webp', alt: 'Fereastra „De ce e aici doza asta?” pentru sulfat feros: în fiecare zi la 13:00, 1 comprimat, următoarea doză mâine, la 4 ore distanță de levotiroxină, se termină în jur de 20 decembrie', caption: 'Atingi un nume ca să vezi de ce' },
        ],
        features: [
          { title: 'Ce urmează', text: 'Doza următoare e sub dată, fără să derulezi. Doar dozele care urmează au butonul plin, iar o atingere le marchează pe cele de la aceeași oră.' },
          { title: 'De ce doza asta?', text: 'Atingi un nume pentru programul în cuvinte, doza următoare și când se termină cutia.' },
          { title: 'Recuperezi după o pauză', text: 'Ai lipsit o zi? Răspunzi la toate dozele rămase într-o singură listă, cu orele la care le-ai luat de fapt.' },
        ],
      },
      {
        title: 'Luată, sărită sau mai târziu',
        text: 'Zilele reale nu urmează mereu planul, așa că evidența poate spune ce s-a întâmplat de fapt.',
        shots: [
          { image: 'dosememo/reasons.webp', alt: 'O listă care întreabă de ce e sărită o doză: sfatul medicului, reacții adverse, stare de rău, s-a terminat, plecat de acasă, altceva', caption: 'Un motiv, dacă vrei' },
          { image: 'dosememo/appointments.webp', alt: 'Ecranul Azi cu o programare la dentist la 16:30 deasupra dozelor și cu mutarea orelor în antetul dozelor care urmează', caption: 'Programarea de azi, prima, și mutarea orelor' },
        ],
        features: [
          { title: 'O atingere, cu anulare', text: 'Înregistrezi o doză acum sau la ora la care ai luat-o. O greșeală se poate anula.' },
          { title: 'Sărită, cu motiv dacă vrei', text: 'Sari peste dintr-o atingere sau spui de ce: reacții adverse, s-a terminat, sfatul medicului. Bine de știut la următoarea vizită.' },
          { title: 'Muți dozele de azi', text: 'Te trezești târziu sau ai analize pe nemâncate? Muți dozele rămase cu una până la trei ore, cu tot cu mementouri.' },
        ],
      },
      {
        title: 'Mementouri la care poți răspunde',
        text: 'Vin chiar și cu aplicația închisă.',
        shots: [
          { image: 'dosememo/reminders.webp', alt: 'Ultimul ecran din turul de bun venit: mementouri cu Am luat, Amână și Sari peste', caption: 'Am luat, Amână sau Sari peste' },
        ],
        features: [
          { title: 'Răspunzi din notificare', text: 'Titlul e numele medicamentului, așa că dintr-o privire știi ce iei. Am luat, Amână și Sari peste funcționează fără să deschizi aplicația, iar numele pot fi ascunse pe ecranul de blocare.' },
          { title: 'Te așteaptă', text: 'Dozele de la aceeași oră vin într-un singur grup, cu un singur sunet. Una fără răspuns rămâne pe ecran și, dacă vrei, sună din nou la fiecare 5 minute.' },
          { title: 'Verificarea mementourilor', text: 'O pagină găsește setările Android care pot întârzia mementourile și te ajută să le rezolvi pe fiecare.' },
        ],
      },
      {
        title: 'Programe pentru tratamente reale',
        text: 'Majoritatea aplicațiilor presupun o pastilă pe zi. DoseMemo urmează planul scris de medic.',
        shots: [
          { image: 'dosememo/editor.webp', alt: 'Editorul unui medicament: nume, concentrație, cantitate per doză, cât de des și orele', caption: 'Întâi ce și când, atât' },
          { image: 'dosememo/editor-when.webp', alt: 'Previzualizarea lunii pentru o cură de antibiotic de 7 zile: 10–16 decembrie sunt marcate și sunt listate dozele următoare', caption: 'Planul, previzualizat pe loc' },
          { image: 'dosememo/editor-more.webp', alt: 'Mai multe opțiuni în editor: șapte rânduri închise, fiecare cu ce e setat, de exemplu „Cu mâncare” sau „Levotiroxină (4 h)”', caption: 'Restul e opțional' },
        ],
        features: [
          { title: 'Programe flexibile', text: 'În fiecare zi, în anumite zile ale săptămânii sau ale lunii, la câteva ore, zile da și zile pauză, sezonier, o dată sau doar la nevoie.' },
          { title: 'Cantități care se schimbă', text: 'Jumătate de comprimat în unele zile, unul întreg în altele sau o doză care scade pe parcursul săptămânilor.' },
          { title: 'Ușor de configurat', text: 'Numele, cantitatea, orele și stocul sunt de ajuns. Numele sunt sugerate din lista Agenției Europene pentru Medicamente, căutată direct pe telefon, iar o previzualizare a lunii arată planul înainte de salvare.' },
        ],
      },
      {
        title: 'Planuri care se schimbă',
        text: 'O doză nouă, o călătorie sau o pauză nu ar trebui să rescrie ce s-a întâmplat deja.',
        shots: [
          { image: 'dosememo/move-course.webp', alt: 'Gestionarea medicamentului, în editor: pauză între două date, mutarea curei din luna aceasta, oprire sau ștergere', caption: 'Pauză sau mutarea curei din luna aceasta' },
        ],
        features: [
          { title: 'Trecutul rămâne cum a fost', text: 'Schimbi o doză de azi sau de la o dată aleasă. O cronologie arată ce s-a schimbat și când.' },
          { title: 'Pauză și mutare', text: 'Pui un tratament pe pauză sau începi cura de luna aceasta în altă zi. Luna următoare revine la zilele obișnuite.' },
          { title: 'Ore care îți urmează rutina', text: 'Legi o doză de trezire sau de o masă, de exemplu cu 30 de minute înainte de micul dejun.' },
        ],
      },
      {
        title: 'Cure și ciclul tău',
        text: 'Pentru tratamentele care nu urmează calendarul.',
        shots: [
          { image: 'dosememo/calendar.webp', alt: 'Calendar lunar: o bară plină verde, pe jumătate portocalie sau goală roșie sub fiecare zi trecută, zilele estimate de menstruație în roz și marcaje de programări, cu legendă', caption: 'Luna, în culori' },
          { image: 'dosememo/periods.webp', alt: 'Pagina cu datele menstruației: patru începuturi notate, cu durata ciclurilor, fiecare cu Modifică și Șterge, și un ciclu mediu de 29 de zile', caption: 'Corectezi o dată notată' },
        ],
        features: [
          { title: 'Cure care îți urmează ciclul', text: 'În ziua 1 a menstruației, pornești cura din ziua respectivă. Nimic nu începe singur: următoarea menstruație e doar o estimare, iar datele notate se pot corecta pe pagina lor.' },
          { title: 'Cure pe care le pornești tu', text: 'Antibiotice sau un puseu: apeși „Încep cura azi” și ea rulează atâtea zile cât ai stabilit.' },
          { title: 'Luna, în culori', text: 'Verde când ai luat toate dozele, portocaliu când ai luat o parte, roșu când nu ai luat niciuna, explicat și în cuvinte.' },
        ],
      },
      {
        title: 'Doze la nevoie, în siguranță',
        text: 'Limite clare înainte să apeși, după regulile date de medic sau din prospect.',
        shots: [
          { image: 'dosememo/as-needed.webp', alt: 'Medicamente la nevoie pe ecranul Azi: ibuprofen, cel mult 3 pe zi, la 6 ore distanță, cu „0 din 3 azi · În limită”, și dimenhidrinat pentru zbor', caption: 'Numărul și limita, înainte să apeși' },
        ],
        features: [
          { title: 'Maxim zilnic și interval minim', text: '„1 din 3 azi · În limită” sau când e posibilă doza următoare. Te întreabă înainte să notezi una în plus.' },
          { title: 'Două medicamente la distanță', text: 'Fierul la două ore de calciu? Ecranul Azi îți spune să aștepți, de exemplu până la 14:30. DoseMemo îți respectă regulile; nu verifică interacțiuni.' },
          { title: 'Notele tale', text: 'Cu mâncare, pe stomacul gol, înghițit întreg, la frigider: apar la doză și în memento.' },
        ],
      },
      {
        title: 'Stoc și rețete',
        text: 'Știi ce ai în sertar înainte să se termine.',
        shots: [
          { image: 'dosememo/drawer.webp', alt: 'Sertarul cu medicamente: sulfat feros la „De cumpărat curând”, cu stoc scăzut, 1 ridicare rămasă, 6 zile rămase, numărul și butonul Adaugă în stoc', caption: 'Sus, ce se termină primul' },
          { image: 'dosememo/boxes.webp', alt: 'Sulfat feros în două cutii: 6 comprimate în folosință, care expiră în martie 2027, și 30 care expiră în iunie 2028, cu formularul Adaugă în stoc deschis', caption: 'Două cutii, două date de expirare' },
        ],
        features: [
          { title: 'Stoc care se numără singur', text: 'Fiecare doză se scade, iar anularea o pune la loc. Ai scăpat o pastilă? Scrii câte sunt de fapt în cutie.' },
          { title: 'Se termină în jur de…', text: 'Data la care se termină fiecare medicament, plus zilele rămase la cele zilnice, cu o notificare când stocul scade.' },
          { title: 'Rețete și expirare', text: 'Ții mai multe cutii, fiecare cu data ei de expirare: prima folosită e cea care expiră prima. Urmărești ridicările de pe rețetă și vezi când o cutie sau o rețetă se termină prea devreme.' },
        ],
      },
      {
        title: 'Călătorii și programări',
        text: 'Viața nu se oprește pentru un tratament, așa că DoseMemo planifică în jurul ei.',
        shots: [
          { image: 'dosememo/trip.webp', alt: 'Planificarea unei călătorii: data plecării și a întoarcerii, zile în plus, fusul orar al destinației și situații, de exemplu zbor', caption: 'Planifici o călătorie' },
          { image: 'dosememo/appointment-form.webp', alt: 'Formular de programare: control la cardiologie pe 16 decembrie la 10:30, City Clinic, camera 12, cu o notă', caption: 'Programări cu mementouri' },
        ],
        features: [
          { title: 'Ce pui în bagaj', text: 'Cât să iei cu tine din fiecare medicament și dacă ai destul, inclusiv pentru zboruri.' },
          { title: 'Fusuri orare', text: 'Păstrezi ora de acasă, treci la ora locală sau muți treptat, câte o oră pe zi.' },
          { title: 'Programări', text: 'Vizite la medic și analize, afișate deasupra dozelor din ziua aceea, cu mementouri în seara dinainte și cu două ore înainte.' },
        ],
      },
      {
        title: 'Istoricul tău',
        text: 'Fapte în loc de memorie, fără să urmărească altceva.',
        shots: [
          { image: 'dosememo/history.webp', alt: 'Istoric: un card cu tipare (dozele de la 13:00 din weekend, deseori ratate), 94% luate în 7 zile și câte o bară pentru fiecare medicament', caption: 'Istoric, cu tipare' },
          { image: 'dosememo/correct.webp', alt: 'Corectarea unei doze trecute: schimbi ora la care a fost luată, o marchezi ca sărită sau ștergi înregistrarea', caption: 'Corectezi o înregistrare din trecut' },
        ],
        features: [
          { title: 'Luate, sărite și ratate', text: 'Pe 7 sau 30 de zile, pentru fiecare medicament și zi cu zi.' },
          { title: 'Tipare, fără AI', text: 'Fapte simple, de exemplu „Dozele de la 14:00 în weekend: 5 din 11 ratate”. Fără judecăți și fără sfaturi.' },
          { title: 'Corecturi', text: 'Repari o doză înregistrată greșit. Stocul ține cont de schimbare, iar rândul păstrează ce scria înainte.' },
        ],
      },
      {
        title: 'Pentru medic și urgențe',
        text: 'Informația potrivită pe hârtie sau pe ecranul de blocare, doar când o împarți tu.',
        shots: [
          { image: 'dosememo/summary.webp', alt: 'Lista de medicamente pentru o vizită la medic: fiecare cu programul în cuvinte, dozele luate în ultimele 4 săptămâni și stocul', caption: 'O listă pentru medic' },
          { image: 'dosememo/emergency.webp', alt: 'Pagina cardului de urgență: un avertisment că oricine poate citi ecranul de blocare și medicamentele alese pentru card', caption: 'Card de urgență' },
        ],
        features: [
          { title: 'Listă pentru medic', text: 'Medicamentele tale în cuvinte și, dacă vrei, dozele luate în ultimele patru săptămâni. O tipărești, o salvezi ca PDF sau o trimiți.' },
          { title: 'Card de urgență', text: 'O imagine pentru ecranul de blocare sau portofel, doar cu medicamentele pe care le alegi, care se poate citi fără deblocarea telefonului.' },
        ],
      },
      {
        title: 'Confortabilă pentru toți',
        text: 'Mare, clară și calmă, cu text pe fiecare buton principal.',
        shots: [
          { image: 'dosememo/simple.webp', alt: 'Azi, cu text și butoane mai mari și cu taburi etichetate în partea de jos', caption: 'Text și butoane mai mari' },
          { image: 'dosememo/dark.webp', alt: 'Azi, în tema închisă Burgundy', caption: 'Mod întunecat' },
          { image: 'dosememo/tour.webp', alt: 'Primul ecran de bun venit: datele rămân pe telefon, aplicația nu dă sfaturi medicale și se poate alege dintre șase limbi, patru marcate Beta', caption: 'Șase limbi' },
        ],
        features: [
          { title: 'Aspectul tău, mărimea ta', text: 'Teme de culoare sau culoarea ta, deschis și întunecat, și text care urmează mărimea din telefon.' },
          { title: 'Te descurci ușor', text: 'Taburi cu etichete în partea de jos, un scurt tur de bun venit și o culoare și o formă pentru fiecare medicament.' },
          { title: 'Șase limbi', text: 'Română și engleză, plus franceză, germană, italiană și spaniolă în beta, până le verifică vorbitori nativi.' },
        ],
      },
      {
        title: 'Privată și sigură',
        text: 'Informațiile despre sănătate sunt ale tale, așa că nu pleacă de pe telefon decât dacă le trimiți tu.',
        shots: [
          { image: 'dosememo/lock.webp', alt: 'Ecran de blocare cu taste mari și un link pentru PIN uitat', caption: 'Blocare opțională cu PIN' },
          { image: 'dosememo/backup.webp', alt: 'Setări pentru copii de siguranță: exportul unei copii, restaurarea dintr-un fișier și data ultimei copii salvate în afara telefonului', caption: 'Copii de siguranță păstrate de tine' },
        ],
        features: [
          { title: 'Criptată pe telefon', text: 'O bază de date criptată, exclusă din copiile în cloud. Fără cont, fără reclame, fără urmărire.' },
          { title: 'PIN și amprentă', text: 'Opționale. Dacă uiți PIN-ul, intri din nou cu blocarea ecranului telefonului.' },
          { title: 'Copii de siguranță controlate de tine', text: 'Salvezi totul într-un fișier, inclusiv detaliile cardului de urgență, cu parolă dacă vrei. O copie automată (săptămânală implicit) rămâne și pe telefon.' },
        ],
      },
    ],

    comingNext: [
      { title: 'Widgeturi pe ecranul principal', text: 'Doza următoare și estimarea ciclului, fără să deschizi aplicația.' },
      { title: 'Avertismente din prospecte', text: 'Când două medicamente nu ar trebui luate apropiat, cu sursa oficială afișată.' },
      { title: 'iPhone', text: 'După lansarea pe Android.' },
    ],

    playStore: {
      url: 'https://play.google.com/store/apps/details?id=io.github.madalinaeleonorag.dosememo',
      live: false,
    },

    // Până apare pe Google Play: un demo web cu medicamente inventate și fișierul pentru Android publicat lângă el.
    tryIt: {
      siteUrl: 'https://dosememo-demo.madalinaeleonora-gheorghe.workers.dev/',
      demoUrl: 'https://dosememo-demo.madalinaeleonora-gheorghe.workers.dev/demo/',
      androidUrl: 'https://dosememo-demo.madalinaeleonora-gheorghe.workers.dev/download/DoseMemo.apk',
      installUrl: 'https://dosememo-demo.madalinaeleonora-gheorghe.workers.dev/android',
      countUrl: 'https://dosememo-demo.madalinaeleonora-gheorghe.workers.dev/downloads.json',
    },

    // Site-ul produsului, la rădăcina adresei demo-ului (din 28 decembrie 2026).
    site: {
      title: 'Site-ul DoseMemo',
      text: 'O prezentare pe o singură pagină pentru cine ar putea folosi aplicația: ce poate, ce rămâne privat și cum o obții, în engleză și în română, cu răspunsuri la întrebările frecvente și o a doua pagină cu toate funcțiile. Demo-ul web și descărcarea pentru Android pornesc de acolo, așa că e linkul de trimis până când aplicația apare pe Google Play.',
      shot: {
        image: 'dosememo/site.webp',
        alt: 'Site-ul DoseMemo: titlul paginii, butoanele pentru demo și pentru instalarea pe Android și trei ecrane de telefon',
        caption: 'Pagina de trimis înainte de Google Play',
      } as CaseStudyImage,
    },

    privacy: [
      'Fără cont și fără înregistrare.',
      'Datele rămân pe telefonul tău, criptate. Nimic nu se trimite la un server.',
      'Un PIN sau o amprentă, opțional, îi ține pe alții departe de aplicație.',
      'Fără reclame, fără urmărire, fără vânzare de date.',
      'Îți salvezi și îți restaurezi datele oricând vrei.',
    ],

    faq: [
      { q: 'Este gratuită?', a: 'Da. Funcțiile de bază vor rămâne gratuite, fără limită la numărul de medicamente.' },
      { q: 'Am nevoie de cont?', a: 'Nu. Deschizi aplicația și începi să adaugi medicamente.' },
      { q: 'Îmi spune ce doză să iau?', a: 'Nu. DoseMemo urmează planul pe care îl introduci din rețetă. Nu dă sfaturi medicale și nu îți schimbă tratamentul.' },
      { q: 'Ce se întâmplă dacă schimb telefonul?', a: 'Exporți datele într-un fișier din Setări și le restaurezi pe telefonul nou. DoseMemo este exclusă intenționat din copiile Android, ca datele despre sănătate să nu ajungă niciodată în cloud.' },
      { q: 'Ce fac dacă îmi uit PIN-ul?', a: 'Deschizi DoseMemo cu PIN-ul, modelul sau parola cu care îți deblochezi telefonul, apoi alegi un PIN nou. De aceea PIN-ul poate fi activat doar pe un telefon cu blocare de ecran.' },
      { q: 'Cum o pot încerca?', a: 'Deschide demo-ul web de pe această pagină: pornește cu medicamente inventate, păstrează ce schimbi doar în browserul tău și nu poate suna mementouri. Ca s-o folosești de-adevăratelea, descarcă aplicația pentru Android (un fișier APK; Android îți cere voie să-l instalezi). Va apărea și pe Google Play, iar pe iPhone mai târziu.' },
    ],
  },

  summary: [
    'DoseMemo este o aplicație gratuită, care păstrează datele private, pentru planificarea și evidența medicamentelor și suplimentelor. A pornit de la o nevoie personală: nicio aplicație încercată nu putea reprezenta propriul meu tratament fără abonamente, limite de medicamente sau programe rigide.',
    'În centru se află un motor de reguli care poate exprima ce alte aplicații gestionează greu: anumite zile ale lunii, perioade sezoniere, cure cu durată fixă, programe legate de ciclul menstrual și doze la nevoie (PRN) cu limite de siguranță.',
  ],

  problems: [
    'Nu poți alege anumite zile ale lunii pentru un medicament.',
    'Nu poți lega o cură de un eveniment biologic, cum ar fi ciclul menstrual.',
    'Planurile care se schimbă des (o pastilă acum, două săptămâna viitoare) sunt greu de reprezentat.',
    'Profilurile multiple, accesul pentru îngrijitori, rapoartele PDF și alertele de stoc cer abonament.',
    'Aplicațiile gratuite câștigă deseori din parteneriate de date sau din reclame care întrerup.',
  ],

  users: [
    {
      title: 'Persoane cu tratamente complexe',
      text: 'Planuri neregulate, cu doze zilnice, lunare, sezoniere, legate de ciclu și la nevoie. Propriul meu tratament este setul de teste de referință.',
    },
    {
      title: 'Pacienți pe termen lung și cei care îi sprijină',
      text: 'O evidență a ce s-a luat, când și ce s-a sărit le dă pacientului și medicului o bază comună și obiectivă de discuție. DoseMemo notează respectarea tratamentului, nu simptomele.',
    },
  ],

  regimen: [
    { medication: 'Medicamentul 1', pattern: 'Zilnic, dimineața', blocks: 'Recurență zilnică, moment al zilei cu nume' },
    { medication: 'Medicamentul 2', pattern: 'Zilele 1–15 ale fiecărei luni', blocks: 'Interval de zile ale lunii' },
    { medication: 'Medicamentul 3', pattern: 'La nevoie, seara', blocks: 'PRN' },
    {
      medication: 'Medicamentul 4',
      pattern: 'Zilnic la prânz, cu mâncare, din octombrie până în martie',
      blocks: 'Recurență zilnică, perioadă anuală, text cu instrucțiuni',
    },
    {
      medication: 'Medicamentul 5',
      pattern: '10 zile pe lună, legate de ciclul menstrual',
      blocks: 'Ancorare la ciclu cu decalaj, durata curei',
    },
    {
      medication: 'Medicamentele 6 și 7',
      pattern: 'La nevoie, declanșate de evenimente (zboruri lungi, imobilizare)',
      blocks: 'PRN cu etichetă de context și maxim zilnic',
    },
    { medication: 'Medicamentul 8', pattern: '3 luni, de 3 ori pe zi', blocks: 'Durata curei, mai multe ore pe zi' },
  ],

  market: [
    {
      type: 'Ecosisteme de sănătate cu multe funcții',
      strengths: 'Rapoarte detaliate, urmărirea stocului, notarea simptomelor, acces pentru îngrijitori.',
      gap: 'Interfețe încărcate; programe limitate la intervale fixe, fără zile din calendar și fără tratamente legate de ciclu.',
    },
    {
      type: 'Aplicații cu abonament',
      strengths: 'Verificarea interacțiunilor, alerte pentru îngrijitori, interfețe îngrijite.',
      gap: 'Profilurile, partajarea, alertele de stoc și rapoartele sunt plătite; bazele de medicamente se limitează deseori la o regiune.',
    },
    {
      type: 'Instrumente minimaliste, axate pe confidențialitate',
      strengths: 'Fără cont, date locale, notificări la care poți răspunde, protecții pentru dozele la nevoie.',
      gap: 'Suport limitat pentru tratamente neregulate, legate de evenimente sau de ciclu.',
    },
  ],

  research: [
    {
      title: 'Propriul tratament ca test',
      text: 'Opt medicamente reale, cu planuri zilnice, lunare, sezoniere, legate de ciclu, cu cure și la nevoie, au devenit tabelul de mai sus. Fiecare rând trebuia să funcționeze fără cazuri speciale și este și acum primul set de teste unitare.',
    },
    {
      title: 'Analiza aplicațiilor existente',
      text: 'Am comparat aplicațiile de medicație existente cu acel tratament, am văzut unde nu fac față (zile din calendar, cicluri, planuri care se schimbă, abonamente) și le-am grupat în cele trei tipuri de mai jos. Nu sunt numite, intenționat.',
    },
    {
      title: 'Regulile Android pentru mementouri',
      text: 'Alarme exacte, permisiunea pentru notificări pe Android 13+, economisirea bateriei care întârzie alarmele la unele mărci și mementouri pierdute după repornire, inclusiv o doză care vine înainte de prima deblocare a telefonului. Fiecare a devenit o cerință de design: o pagină de verificare a mementourilor, replanificare la pornire și repornire și butoane care funcționează din notificare.',
    },
    {
      title: 'Surse oficiale și regulile magazinului',
      text: 'Lista de medicamente a Agenției Europene pentru Medicamente pentru sugestii de nume (inclusă în aplicație, deci nimic din ce scrii nu pleacă de pe telefon), GDPR pentru datele despre sănătate și regulile Google Play pentru aplicații de sănătate și conturi noi de dezvoltator, care au dat formă planului de lansare.',
    },
    {
      title: 'Folosire zilnică de la prima versiune',
      text: 'Folosesc DoseMemo în fiecare zi pe telefonul meu, de la prima versiune. Schimbările venite din această folosire sunt într-un jurnal, majoritatea cu motivul lor, iar câteva se regăsesc printre deciziile de mai jos.',
    },
    {
      title: 'Evaluări de design de la asistenți AI',
      text: 'În decembrie 2026 am dat mai multor asistenți AI aceeași descriere și aceleași capturi de ecran și i-am întrebat ce nu este clar. Am păstrat ce se potrivește cu principiile (un editor mai scurt, butoane mai discrete, acțiuni în masă mai sigure) și am lăsat deoparte restul. Nu înlocuiesc testele cu oameni reali, care urmează.',
    },
  ],

  decisions: [
    {
      decision: 'Datele rămân pe telefon, fără cont și fără server',
      why: 'Listele de medicamente sunt date despre sănătate. Fără server, nu există o copie centrală care să se scurgă sau să fie vândută, iar nimeni nu trebuie să se înregistreze ca să înceapă.',
      tradeoff: 'Deocamdată fără sincronizare între dispozitive și fără acces pentru îngrijitori. Copiile de siguranță sunt fișiere păstrate de utilizator.',
    },
    {
      decision: 'Un motor de reguli în TypeScript simplu, separat de ecrane',
      why: 'Programul este partea cea mai riscantă. Funcțiile pure se pot testa pe tratamentul real fără telefon, iar mementourile și ecranul Azi folosesc aceleași răspunsuri.',
      tradeoff: 'Mai multă muncă de proiectare la început decât o listă de ore fixe.',
    },
    {
      decision: 'Schimbările de plan păstrează trecutul',
      why: 'Când o doză se schimbă de lunea viitoare, zilele dinainte trebuie să păstreze planul pe care îl aveau, altfel Istoricul și stocul ar fi rescrise.',
      tradeoff: 'Fiecare medicament păstrează o listă cu planurile anterioare și datele lor.',
    },
    {
      decision: 'Un singur aspect, cu taburi etichetate',
      why: 'Două sisteme de navigare dublau ecranele de construit și testat, iar taburile cu text se parcurg mai ușor, mai ales de utilizatorii în vârstă și cu text mare.',
      tradeoff: 'Aspectul mai compact a dispărut, deci taburile ocupă mereu puțin spațiu.',
    },
    {
      decision: 'Un ecran Azi calm: întâi doza următoare, seria oprită',
      why: 'Un rând sub dată răspunde la „ce fac acum?” fără derulare. O serie întreruptă poate da senzația de eșec, așa că seria și cercul de progres sunt opționale și oprite inițial.',
      tradeoff: 'Mai puțină „gamificare”, intenționat.',
    },
    {
      decision: 'Editorul cere minimul; restul sunt rânduri închise',
      why: 'O evaluare din exterior a arătat că cineva care adaugă o pastilă pe zi vedea nouă secțiuni și putea crede că toate sunt obligatorii. Acum sunt deschise doar numele, cantitatea, orele, previzualizarea și stocul, iar fiecare rând închis spune ce e setat în el.',
      tradeoff: 'Setările opționale sunt cu o atingere mai departe.',
    },
    {
      decision: 'Marcarea ca luate acoperă o singură oră, nu o parte întreagă a zilei',
      why: 'Vechiul buton marca toate dozele de la prânz, deci o doză de la 14:00 putea fi înregistrată la 13:00. Acum spune ora și numărul de doze, iar marcarea unei absențe întregi ca luată cere întâi confirmare.',
      tradeoff: 'Încă o atingere când două doze sunt la o oră distanță.',
    },
    {
      decision: 'Fără întrebare de recuperare pentru un PIN uitat',
      why: 'Cei care știu cel mai probabil medicamentele cuiva sunt chiar cei pe care PIN-ul îi ține departe. În schimb, intri din nou cu blocarea ecranului telefonului, deci PIN-ul are nevoie de ea.',
      tradeoff: 'Telefoanele fără blocare de ecran nu pot folosi PIN-ul.',
    },
    {
      decision: 'Reguli de distanță de la utilizator, nu verificarea interacțiunilor',
      why: 'Fără o bază de interacțiuni oficială, cu surse, avertismentele ar fi presupuneri. DoseMemo păstrează intervalele date de medic sau din prospect și nu propune niciodată altele.',
      tradeoff: 'Oamenii introduc singuri regulile.',
    },
    {
      decision: 'Tipare ca fapte simple, fără AI',
      why: '„Dozele de la 14:00 în weekend: 5 din 11 ratate” te ajută să potrivești planul cu viața reală. Se calculează pe telefon și nu dă sfaturi.',
      tradeoff: 'Fără sugestii „inteligente”.',
    },
    {
      decision: 'Gratuită, fără reclame și fără achiziții în aplicație',
      why: 'Lipsurile găsite în cercetare erau abonamentele și înțelegerile pe date. Google Play nu permite ca o aplicație gratuită să devină ulterior plătită, ceea ce se potrivește.',
      tradeoff: 'Costurile sunt suportate de mine. Aplicația nu are buton de donații.',
    },
    {
      decision: 'Redenumită din DoseSync în DoseMemo',
      why: 'Un nume care spune ce face aplicația (ține minte dozele) și un identificator final înainte de prima încărcare, pentru că după aceea nu se mai poate schimba. Datele salvate trec singure la numele noi.',
      tradeoff: 'Lucrul la brand și marcă este amânat până după prima lansare.',
    },
  ],

  launch: [
    { step: 'Construită și folosită zilnic', status: 'Gata', text: 'Folosită în fiecare zi pe telefonul meu Android din noiembrie 2026, cu tratamentul meu real. Declarată pregătită pentru producție pe 14 decembrie 2026.' },
    { step: 'Versiunea de lansare', status: 'Gata', text: 'Android App Bundle semnat, pictograma aplicației, grafica pentru magazin, politica de confidențialitate și termenii publicate pe acest site. Versiunile se construiesc la cerere în GitHub Actions.' },
    { step: 'Demo web și descărcare pentru Android', status: 'Gata', text: 'Din 27 decembrie 2026 oricine poate încerca DoseMemo în browser, cu un plan și două luni de istoric care se potrivesc calendarului vizitatorului, sau poate instala de acolo aplicația semnată pentru Android. Codul rămâne privat.' },
    { step: 'Play Console', status: 'Urmează', text: 'Un cont de dezvoltator de organizație: echipa Google Play a confirmat că aplicațiile medicale au nevoie de unul, iar mementourile pentru medicamente sunt trecute la Medical. Va fi o PFA cu număr D-U-N-S. Apoi prezentarea din magazin în engleză și română (schițată), formularul de siguranță a datelor („nu se colectează date”) și declarația pentru aplicații de sănătate.' },
    { step: 'Test închis', status: 'Urmează', text: 'Regula Google de 12 testeri timp de 14 zile e scrisă pentru conturile personale, deci n-ar trebui să se aplice unui cont de organizație. Un test scurt cu prieteni și foști colegi rămâne util pentru setările de baterie de pe alte mărci de telefoane.' },
    { step: 'Acces la producție', status: 'Mai târziu', text: 'Lansarea în producție după verificarea contului. Cine a testat aplicația o păstrează și primește actualizări.' },
    { step: 'Publică pe Google Play', status: 'Mai târziu', text: 'Apoi widgeturi pe ecranul principal, iOS și, după o analiză de confidențialitate, copii opționale în cloud și acces pentru îngrijitori.' },
  ],

  principles: [
    { title: 'Previzibilă și calmă', text: 'Butoane mari, o singură acțiune clară, instrucțiuni afișate lângă doză.' },
    { title: 'Datele utilizatorului îi aparțin', text: 'Doar local, în prima versiune. Fără cont, fără urmărire, fără vânzare de date.' },
    { title: 'Siguranța înaintea comodității', text: 'Limite pentru dozele la nevoie, intervale de toleranță și o tratare clară a dozelor ratate.' },
    { title: 'Mică și concentrată', text: 'Un instrument pentru urmarea tratamentului, nu un dosar medical sau o rețea socială.' },
  ],

  antiFeatures: [
    'Fără funcții sociale sau de comunitate (risc de dezinformare medicală).',
    'Fără chatbot medical cu AI: informația trebuie să fie structurată, cu surse și fără ambiguități.',
    'Fără urmărirea detaliată a stilului de viață; Health Connect și Apple Health fac deja asta.',
    'Fără plată pentru funcțiile de bază și fără limită la numărul de medicamente.',
    'Fără dosar medical complet; locul lui este într-o aplicație separată.',
  ],

  screens: [
    { image: 'dosememo/today.webp', alt: 'Ecranul Azi: dozele următoare grupate pe momente ale zilei', caption: 'Azi: un singur pas următor, clar' },
    { image: 'dosememo/calendar.webp', alt: 'Calendar lunar cu marcaje pline verzi, pe jumătate portocalii și goale roșii, zile estimate de menstruație și programări', caption: 'Calendar: luna dintr-o privire' },
    { image: 'dosememo/editor.webp', alt: 'Editorul unui medicament: nume, concentrație, cantitate per doză și ore', caption: 'Editorul unui medicament' },
    { image: 'dosememo/drawer.webp', alt: 'Sertarul cu medicamente, împărțit în cele de cumpărat curând și cele în stoc', caption: 'Sertar: stoc și „se termină în jur de”' },
    { image: 'dosememo/history.webp', alt: 'Istoric cu un card de tipare și câte o bară pentru fiecare medicament', caption: 'Istoric și tipare' },
    { image: 'dosememo/trip.webp', alt: 'Planificarea călătoriei, cu date, fus orar și situații', caption: 'Planificarea călătoriei' },
    { image: 'dosememo/dark.webp', alt: 'Ecranul Azi în tema închisă Burgundy', caption: 'Mod întunecat' },
    { image: 'dosememo/simple.webp', alt: 'Ecranul Azi cu taburi etichetate și text mai mare', caption: 'Taburi etichetate, text mai mare' },
  ] as CaseStudyImage[],

  gallery: [
    { image: 'dosememo/today.webp', alt: 'Ecranul Azi cu dozele următoare', caption: 'Azi' },
    { image: 'dosememo/appointments.webp', alt: 'Ecranul Azi cu o programare deasupra dozelor', caption: 'O programare pe Azi' },
    { image: 'dosememo/examples.webp', alt: 'Azi, cu medicamente inventate, un mesaj care spune asta și un buton care șterge datele de probă', caption: 'Încercare cu date de probă' },
    { image: 'dosememo/why.webp', alt: 'Fereastra „De ce e aici doza asta?”', caption: 'De ce doza asta' },
    { image: 'dosememo/editor.webp', alt: 'Editorul unui medicament: nume, concentrație, cantitate și ore', caption: 'Adăugarea unui medicament' },
    { image: 'dosememo/settings.webp', alt: 'Setările, ca listă de șapte categorii', caption: 'Setări în șapte categorii' },
    { image: 'dosememo/about.webp', alt: 'Ecranul Despre: de ce există aplicația și cum trimiți o părere sinceră', caption: 'Despre și păreri' },
    { image: 'dosememo/reasons.webp', alt: 'Lista motivelor pentru care sari peste o doză', caption: 'De ce a fost sărită o doză' },
    { image: 'dosememo/calendar.webp', alt: 'Calendar lunar cu zile colorate și o estimare a ciclului', caption: 'Calendar' },
    { image: 'dosememo/drawer.webp', alt: 'Sertarul cu medicamente', caption: 'Sertar' },
    { image: 'dosememo/correct.webp', alt: 'Corectarea unei înregistrări din Istoric', caption: 'Corectarea Istoricului' },
    { image: 'dosememo/summary.webp', alt: 'Lista de medicamente pentru o vizită la medic', caption: 'Listă pentru medic' },
    { image: 'dosememo/trip.webp', alt: 'Planificarea călătoriei', caption: 'Planificarea călătoriei' },
    { image: 'dosememo/dark.webp', alt: 'Mod întunecat', caption: 'Mod întunecat' },
    { image: 'dosememo/lock.webp', alt: 'Ecran de blocare', caption: 'Ecran de blocare' },
  ] as CaseStudyImage[],

  roadmap: [
    {
      phase: 'MVP 0',
      title: 'Funcționează pentru mine',
      status: 'Gata',
      items: [
        'Motor de reguli: zilnic, zile ale săptămânii, zile ale lunii, interval, sezonier, ciclu și la nevoie',
        'Ecranul Azi, calendarul și sertarul cu medicamente',
        'Mementouri native cu Am luat, Amână și Sari peste',
        'Stoc cu notificare când scade; anularea reface stocul',
        'Doze luate, sărite și ratate; maxim zilnic și interval minim la nevoie',
        'Stocare criptată (SQLCipher) și copie de siguranță JSON',
        'Română, engleză, franceză, germană, italiană și spaniolă de la primul ecran',
      ],
    },
    {
      phase: 'MVP 1',
      title: 'Lansarea pe Google Play',
      status: 'Gata',
      items: [
        'Urmărirea ciclului, cu estimarea următorului început',
        'Intervale de toleranță și tratarea dozelor ratate',
        'Pauză fără schimbarea istoricului; înregistrare ulterioară',
        'Fusuri orare în călătorii',
        'Estimarea epuizării stocului și cronologia zilnică a dozelor',
        'Blocare opțională cu PIN sau biometrie',
        'Culoare și formă pentru fiecare medicament; teme, mod deschis și întunecat, mărimea textului și taburi etichetate',
        'Pregătită pentru producție pe 14 decembrie 2026, după folosire zilnică de la prima versiune',
      ],
    },
    {
      phase: 'Etapa 2',
      title: 'Pentru medic',
      status: 'Mai târziu',
      items: [
        'Listă de medicamente pentru vizite la medic (făcută mai devreme, trimisă ca text sau tipărită ca PDF)',
        'Schimbări de plan care păstrează istoricul (făcute mai devreme)',
        'Copii automate pe telefon (săptămânale implicit), sigilate cu o cheie din Android Keystore (făcute mai devreme)',
        'Calculul cantităților pentru călătorie (făcut mai devreme, cu situații precum zborul)',
        'Widgeturi pe ecranul principal (actualizarea următoare)',
        'Copii opționale în cloud și acces pentru îngrijitori, după o analiză de confidențialitate',
      ],
    },
    {
      phase: 'Etapa 3',
      title: 'Informații oficiale',
      status: 'Mai târziu',
      items: [
        'Concentrația și forma în căutarea medicamentelor, din registrul ANMDMR (sugestiile de nume din lista EMA sunt gata)',
        'Rețete și farmacii (programările simple au fost făcute mai devreme)',
        'Avertismente despre alimente și medicamente din prospecte, cu sursa afișată',
      ],
    },
  ],

  architectureIntro:
    'O aplicație hibridă: o aplicație single-page în Angular, într-un înveliș nativ oferit de Capacitor. Logica de business este TypeScript simplu și funcționează fără rețea. Tot ce are nevoie de sistemul de operare trece prin pluginuri Capacitor. Prima versiune nu are server.',

  layers: [
    { name: 'Prezentare', text: 'Componente Angular standalone, cu componente UI Ionic. Ecranul Azi, formulare, cronologie.' },
    { name: 'Stare', text: 'Angular Signals, astfel încât ecranul Azi se actualizează consecvent.' },
    {
      name: 'Domeniu',
      text: 'Motorul de reguli, ciclul de viață al dozei, stocul și istoricul. TypeScript simplu, fără importuri din Angular sau Capacitor, testat unitar separat.',
      highlight: true,
    },
    { name: 'Integrare', text: 'Pluginuri Capacitor: notificări locale, SQLite criptat, biometrie, preferințe.' },
    { name: 'Sistem nativ', text: 'Android SDK și iOS SDK.' },
  ],

  regimenModel: `interface Regimen {
  id: string;
  medicationId: string;
  recurrence?: Recurrence;        // absentă = doar la nevoie (PRN)
  activeWindow?: ActiveWindow;    // interval de date sau perioadă anuală (oct.–mar.)
  course?: { length: number; unit: 'day' | 'week' | 'month' };
  anchor?: { type: 'cycleStart' | 'fixedDate' | 'firstDose'; offsetDays: number };
  times: DoseTime[];              // oră fixă sau moment al zilei
  prn?: { maxPerDay?: number; minGapHours?: number; contexts?: string[] };
  tolerance: { onTimeMinutes: number; lateMinutes: number };
  pauses: { from: string; to?: string }[];
  instructions?: string;          // de exemplu: cu mâncare
}

type Recurrence =
  | { kind: 'daily' }
  | { kind: 'everyNDays'; n: number }
  | { kind: 'weekdays'; days: number[] }
  | { kind: 'dayOfMonthRange'; from: number; to: number };`,

  engineFunctions: [
    {
      name: 'dosesForDate(regimen, date, context)',
      text: 'Pură și deterministă: întoarce dozele dintr-o zi. Stă la baza ecranului Azi și a testelor unitare; tratamentul de referință de mai sus este primul set de teste.',
    },
    {
      name: 'projectDoses(regimens, from, days)',
      text: 'Produce dozele pentru următoarele 14–30 de zile. O folosește planificatorul de notificări, pentru că mementourile trebuie programate din timp.',
    },
  ],

  replanEvents: [
    'O schemă de tratament este adăugată, modificată, pusă pe pauză sau reluată',
    'Se notează începutul unui ciclu sau se schimbă estimarea',
    'Se schimbă fusul orar sau ceasul sistemului',
    'Dispozitivul repornește sau aplicația se actualizează',
  ],

  lifecycle: ['Programată', 'Luată', 'Sărită', 'Ratată'],

  notifications: [
    'Programate prin mecanismul de alarme al sistemului, deci mementourile vin și cu aplicația închisă.',
    'Android 13+ cere permisiune pentru notificări; Android 12+ restricționează alarmele exacte.',
    'Unii producători opresc alarmele ca să economisească bateria, așa că o pagină de verificare a mementourilor găsește acele setări și trimite la fiecare rezolvare.',
    'Mementourile nu supraviețuiesc singure unei reporniri sau schimbări de fus orar, așa că aplicația replanifică la pornirea telefonului, la deschidere și la schimbarea fusului.',
    'Acțiunile sunt idempotente: dacă apeși de două ori Am luat, se înregistrează o singură doză și stocul scade o singură dată.',
    'Utilizatorii pot ascunde numele medicamentelor pe ecranul de blocare.',
  ],

  privacy: [
    { title: 'Fără server', text: 'Fără cont, fără analiză a utilizării. Datele despre medicație nu părăsesc dispozitivul.' },
    { title: 'Stocare criptată', text: 'Bază de date SQLCipher, cu cheia în Android Keystore. Se încarcă în Signals la pornire și fiecare schimbare se scrie imediat. Mutarea din vechea stocare recitește datele înainte de a șterge originalul.' },
    { title: 'Copie deținută de utilizator', text: 'Export și import JSON, opțional criptate cu parolă (AES-GCM, PBKDF2); o copie automată săptămânală în spațiul aplicației (zilnică sau lunară, la alegere, ultimele 3 păstrate), sigilată cu o cheie AES din Android Keystore care funcționează doar cât telefonul este deblocat. Copiile Android în cloud și transferul între dispozitive sunt excluse.' },
    { title: 'Blocarea aplicației', text: 'PIN opțional, păstrat doar ca hash PBKDF2 cu salt, cu deblocare prin amprentă sau față și o așteptare tot mai lungă după încercări greșite. Un PIN uitat se recuperează cu blocarea ecranului telefonului, deci utilizatorii în vârstă nu își pierd niciodată accesul la date.' },
    { title: 'Pregătită pentru GDPR', text: 'Datele despre sănătate sunt o categorie specială (art. 9); funcțiile în cloud au nevoie de consimțământ și de o analiză de securitate.' },
  ],

  currentState: [
    {
      label: 'Construit',
      text: 'Un motor de reguli în TypeScript pur, testat pe tratamentul de referință; stare cu Signals; doze luate, sărite și ratate; verificări de siguranță pentru dozele la nevoie și reguli de distanță între medicamente; mementouri native cu Am luat, Amână și Sari peste; stocare SQLite criptată și nicio permisiune de internet; blocare cu PIN și biometrie; pauză, înregistrare ulterioară, estimarea stocului, istoricul dozelor, planificarea călătoriei cu situații proprii, programări cu mementouri; fusuri orare; șase limbi; teme deschise și închise cu culori de stare fixe, testate la contrast, și text care urmează mărimea din telefon; verificarea mementourilor, copii automate (săptămânale implicit) și sugestii de nume din lista EMA; o imagine pentru cardul de urgență desenată pe telefon; corectarea istoricului, care păstrează ce scria înainte, previzualizarea restaurării și mutarea unei cure lunare pentru o lună; mai multe cutii per medicament, cu date de expirare proprii, notificări grupate pentru dozele de la aceeași oră, o pagină pentru corectarea datelor menstruației și un editor cu părțile opționale restrânse; limba telefonului sau a browserului, până se alege alta; o versiune demo pentru web, cu plan și istoric inventate. Peste 300 de teste unitare și teste Playwright în browser pentru fluxurile principale (luarea și anularea unei doze, un plan legat de ciclu, corectarea istoricului, copia de siguranță și restaurarea), plus verificări scriptate în browser în timpul dezvoltării, pentru schimbarea orei, luni scurte, copii protejate și deteriorate, fusuri orare și un nume pentru fiecare control, pentru cititoarele de ecran.',
    },
    { label: 'Încă nu', text: 'Un medicament își păstrează planurile anterioare cu datele lor, nu în tabele Regimen separate; mai este de făcut o verificare completă cu TalkBack pe telefon și nu există widgeturi pe ecranul principal. Urmează: publicarea pe Google Play.' },
  ],

  release: [
    'Construirea Android App Bundle cu Android Studio și Capacitor.',
    'Completarea formularului de siguranță a datelor din Play Console și publicarea unei politici de confidențialitate.',
    'Publicarea dintr-un cont de dezvoltator de organizație, cerut de Google pentru aplicațiile medicale; pentru un cont personal regula ar fi un test închis cu cel puțin 12 testeri, timp de 14 zile.',
    'Răspunsul la întrebările pentru accesul la producție, din jurnalul schimbărilor venite din folosirea reală.',
  ],

  betaGoals: [
    'Folosită în fiecare zi pe telefonul meu de la prima versiune, cu tratamentul și istoricul meu real.',
    'Mementouri verificate pe un Pixel și pe un emulator Android: butoanele din notificare cu aplicația închisă, alarme exacte, economisirea bateriei și reporniri.',
    'Versiunea semnată, testată cu telefonul blocat și repornit. A arătat că o doză de dinainte de prima deblocare nu era anunțată niciodată; acum sună imediat după deblocare, iar dozele la care s-a răspuns deja rămân tăcute.',
    'Fiecare schimbare venită din această folosire este notată într-un jurnal, cu motivul ei.',
    'După lansare: părerile din aplicație (după 3 și 10 zile, la câteva luni și oricând din Setări), trimise din aplicația de email a utilizatorului.',
  ],

  risks: [
    { risk: 'Notificările nu funcționează pe unele dispozitive', plan: 'O pagină de verificare pentru setările de baterie și alarme exacte, reprogramare la repornire' },
    {
      risk: 'Configurarea regulilor este prea complexă pentru utilizatorii fără cunoștințe tehnice',
      plan: 'Doar esențialul este deschis inițial, previzualizarea lunii pe loc și un rezumat al fiecărei reguli în cuvinte simple („În fiecare zi, din octombrie până în martie, la prânz, cu mâncare”)',
    },
    { risk: 'Google Play cere un cont de organizație pentru aplicațiile medicale', plan: 'O PFA cu număr D-U-N-S, înființată înainte de deschiderea contului' },
    { risk: 'Extinderea necontrolată a proiectului', plan: 'O listă de funcții excluse; separarea între MVP 0 și MVP 1' },
    { risk: 'Răspunderea pentru informații medicale', plan: 'Doar surse oficiale, fără sfaturi, cu avertismente clare' },
  ],
};
