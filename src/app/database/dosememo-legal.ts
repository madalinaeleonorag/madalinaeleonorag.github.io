export type Language = 'en' | 'ro';

// Copy of DoseMemo/src/app/legal/legal-documents.ts (privacy policy and terms), published for Google Play
// (madalinaeleonorag.github.io/projects/dosememo/privacy and /terms). Keep both copies the same.
// Drafted for review: have them checked by a lawyer before the Google Play release.

export interface LegalSection {
  heading: string;
  paragraphs: string[];
}

export interface LegalDocument {
  title: string;
  intro: string;
  sections: LegalSection[];
}

export type LegalDocumentId = 'privacy' | 'terms';

export const LEGAL_UPDATED = '2026-12-28';
export const COPYRIGHT = '© 2026 Mădălina-Eleonora Gheorghe';
const CONTACT = 'madalinaeleonora.gheorghe@gmail.com';

const privacyEn: LegalDocument = {
  title: 'Privacy policy',
  intro:
    'DoseMemo is built so that your health information stays on your phone. This policy explains what the app handles, where it is kept, what can leave your phone and what rights you have.',
  sections: [
    {
      heading: 'Who is responsible',
      paragraphs: [
        `DoseMemo is made by Mădălina-Eleonora Gheorghe, an individual developer based in Romania. For anything about privacy, write to ${CONTACT}.`,
      ],
    },
    {
      heading: 'The short version',
      paragraphs: [
        'There is no account and no sign-up. DoseMemo has no servers, no analytics, no advertising and no tracking. Your information is not sold or shared with anyone.',
        'The developer cannot see what you enter in the app.',
      ],
    },
    {
      heading: 'What the app keeps on your phone',
      paragraphs: [
        'Medications and how to take them, including earlier plans and your own notes; the doses you take, skip or miss, with the reasons you choose; stock counts, and box expiry and prescription dates if you add them; menstrual cycle dates if you use them; appointments; the times of your daily routine; and your settings.',
        'Much of this is health information, a special category of personal data under Article 9 of the GDPR. You create it, it stays on your device, and it is used only to show your plan, remind you and keep your history.',
        'If you set a PIN, only a scrambled form of it (a salted PBKDF2 hash) is stored, never the PIN itself.',
      ],
    },
    {
      heading: 'How it is protected',
      paragraphs: [
        'Your information is stored in an encrypted database (SQLCipher). The key is kept by Android in the phone’s secure hardware (Android Keystore).',
        'DoseMemo is excluded from Android’s cloud backup and from phone-to-phone transfer, so your health information is not copied to Google’s servers.',
        'You can add a PIN or fingerprint lock, and hide medication names in notifications for when others can see your screen.',
      ],
    },
    {
      heading: 'When information leaves your phone',
      paragraphs: [
        'Only when you choose to:',
        'Backup file. "Export backup" creates a file with all your DoseMemo information and lets you choose where to save or send it. If you set a password, the file is encrypted with it; without a password it is not encrypted, so keep it somewhere safe.',
        'Automatic backups. Unless you turn them off in Settings, DoseMemo keeps one copy a week (or a day or a month, as you choose; the last 3) inside its own storage on the phone. When the phone has a screen lock, each copy is encrypted with a key kept in the phone’s secure hardware, so only DoseMemo on that phone can open it. Without a screen lock they are not encrypted. They never leave the phone and are deleted with the app.',
        'Medication list. "Prepare summary" shows a list of your current medications, the doses taken in the last four weeks and your stock, for a doctor visit. Showing the doses taken is optional. "Share" passes it as text to the app you pick in your phone’s share menu. "Print or save as PDF" opens your phone’s print dialog, which prints it on the printer you choose or saves a PDF where you choose; a printer or print service you pick receives the page. Nothing is sent unless you do one of these.',
        'Emergency card. "Make emergency card" draws an image on your phone with only the medications you mark for it, and the name and notes you type (both optional; kept in the encrypted storage). It leaves the app only if you save or share it, to the app you pick. If you set it as your lock screen wallpaper, anyone who sees your lock screen can read it.',
        'Feedback and contact. If you write to the developer from the About screen, or answer the short feedback form (offered after 3 and 10 days of use, then now and then, and open any time from Settings), your own email app sends the message. The form adds your answers and, unless you untick it, a technical block shown on the form first: app and Android version, phone model, language, look, and whether reminders, exact alarms and unrestricted battery use are on. It never adds medication data. You can read and change everything before sending. The developer then receives your email address and what you wrote, uses them only to reply and to improve DoseMemo, and deletes them within two years, or sooner if you ask. The legal bases are answering your request (Article 6(1)(b) GDPR) and the legitimate interest of improving the app (Article 6(1)(f)). Please do not include health details you want to keep private; if you do, they are used only to answer you.',
        'Links. The About screen links to Google Play, LinkedIn, the developer’s website and, if shown, an optional donation page. They open outside DoseMemo and their own privacy policies apply. The website counts visits with GoatCounter, without cookies and without collecting personal data.',
      ],
    },
    {
      heading: 'Permissions on your phone',
      paragraphs: [
        'Notifications: to remind you about doses, low stock and appointments.',
        'Alarms and reminders (exact alarms): so reminders arrive on time.',
        'Fingerprint or face: only if you turn on the lock. Android checks it; DoseMemo never receives your fingerprint or face data.',
        'Run at startup: so reminders are planned again after the phone restarts.',
        'Internet: none. From build 11, DoseMemo does not ask for internet access, so it cannot connect to the internet. Earlier builds listed it only because the app framework (Capacitor) declared it; they never connected either. Your information is not sent anywhere.',
      ],
    },
    {
      heading: 'Google Play',
      paragraphs: ['When you download DoseMemo from Google Play, Google processes information about the download under its own privacy policy. The developer only sees anonymous totals from Google, such as the number of installs.'],
    },
    {
      heading: 'Web demo and direct download',
      paragraphs: [
        'Until DoseMemo is on Google Play, a web demo and the Android installation file (APK) are offered at dosememo-demo.madalinaeleonora-gheorghe.workers.dev, hosted by Cloudflare. Cloudflare processes the technical information needed to deliver the pages and the file, such as your IP address, under its own privacy policy. The developer only sees anonymous totals, such as the number of requests. Each download of the Android file adds one to a counter, which is the only thing stored: no IP address or other detail about who downloaded it. The portfolio shows that number.',
        'In the app, About › Check for a new version opens the download page in your browser with the build number of your copy, so the page can say whether a newer one is out. It happens only when you tap it, and nothing else is sent; the app itself never connects to the internet.',
        'Update emails. If you enter your email address on the download page, it goes to Buttondown, the service that keeps the list and sends the emails for the developer. You first get an email asking you to confirm; after that, one short email for each new Android version. The address is used only for these emails, and each one has an unsubscribe link that removes you from the list. Buttondown\'s own privacy policy applies. The legal basis is your consent (article 6(1)(a) GDPR), which you can withdraw at any time.',
        'The demo starts with invented medications and keeps what you enter only in your browser. Nothing is sent to the developer or to a server, and clearing the browser\'s data for the site deletes it. Do not enter real health information in the demo; it cannot remind you of anything.',
      ],
    },
    {
      heading: 'Children',
      paragraphs: ['DoseMemo is meant for adults. Children under 16 should use it together with a parent or guardian.'],
    },
    {
      heading: 'Your rights',
      paragraphs: [
        'Everything in the app is in your hands: you can see and change it at any time, export it with "Export backup", and delete it by deleting items, or all of it by uninstalling DoseMemo or clearing its data in Android settings. Deleted information cannot be recovered without a backup.',
        `For information the developer holds (feedback emails), you have the right to access, correct, delete, restrict, object to processing and receive a copy, and to withdraw consent at any time. Write to ${CONTACT}; you will get an answer within one month.`,
        'You can also complain to the Romanian data protection authority, ANSPDCP (www.dataprotection.ro), or to the authority in the EU country where you live.',
      ],
    },
    {
      heading: 'Changes to this policy',
      paragraphs: ['If this policy changes, the new version will appear in the app and on the developer’s website with a new date. Important changes will be shown in the app before they apply.'],
    },
  ],
};

const privacyRo: LegalDocument = {
  title: 'Politica de confidențialitate',
  intro:
    'DoseMemo este construit astfel încât informațiile tale de sănătate să rămână pe telefon. Această politică explică ce gestionează aplicația, unde sunt păstrate datele, ce poate pleca de pe telefon și ce drepturi ai.',
  sections: [
    {
      heading: 'Cine este responsabil',
      paragraphs: [
        `DoseMemo este creat de Mădălina-Eleonora Gheorghe, dezvoltator independent din România. Pentru orice întrebare despre confidențialitate, scrie la ${CONTACT}.`,
      ],
    },
    {
      heading: 'Pe scurt',
      paragraphs: [
        'Nu există cont și nici înregistrare. DoseMemo nu are servere, nu folosește statistici, reclame sau urmărire. Informațiile tale nu sunt vândute și nu sunt împărtășite cu nimeni.',
        'Dezvoltatorul nu poate vedea ce introduci în aplicație.',
      ],
    },
    {
      heading: 'Ce păstrează aplicația pe telefon',
      paragraphs: [
        'Medicamentele și modul de administrare, inclusiv planurile anterioare și notițele tale; dozele luate, sărite sau ratate, cu motivele alese de tine; cantitățile din sertar și, dacă le adaugi, datele de expirare ale cutiilor și de valabilitate ale rețetelor; datele ciclului menstrual, dacă le folosești; programările; orele rutinei tale zilnice; și setările tale.',
        'Multe dintre acestea sunt date privind sănătatea, o categorie specială de date cu caracter personal conform articolului 9 din GDPR. Tu le creezi, ele rămân pe dispozitiv și sunt folosite doar pentru a-ți arăta planul, a-ți aminti și a păstra istoricul.',
        'Dacă setezi un PIN, se păstrează doar o formă codificată a lui (hash PBKDF2 cu sare), niciodată PIN-ul însuși.',
      ],
    },
    {
      heading: 'Cum sunt protejate',
      paragraphs: [
        'Informațiile tale sunt păstrate într-o bază de date criptată (SQLCipher). Cheia este păstrată de Android în hardware-ul securizat al telefonului (Android Keystore).',
        'DoseMemo este exclus din copiile de siguranță Android în cloud și din transferul între telefoane, așa că datele tale de sănătate nu sunt copiate pe serverele Google.',
        'Poți adăuga blocare cu PIN sau amprentă și poți ascunde numele medicamentelor din notificări, pentru când alții îți pot vedea ecranul.',
      ],
    },
    {
      heading: 'Când pleacă informații de pe telefon',
      paragraphs: [
        'Doar când alegi tu:',
        'Fișierul de copie. „Exportă copia” creează un fișier cu toate informațiile din DoseMemo și te lasă să alegi unde îl salvezi sau cui îl trimiți. Dacă alegi o parolă, fișierul este criptat cu ea; fără parolă nu este criptat, așa că păstrează-l într-un loc sigur.',
        'Copii automate. Dacă nu le oprești din Setări, DoseMemo păstrează o copie pe săptămână (sau pe zi ori pe lună, cum alegi; ultimele 3) în spațiul propriu de pe telefon. Când telefonul are blocare a ecranului, fiecare copie este criptată cu o cheie păstrată în hardware-ul securizat al telefonului, deci doar DoseMemo de pe acel telefon o poate deschide. Fără blocare a ecranului nu sunt criptate. Nu părăsesc telefonul și se șterg odată cu aplicația.',
        'Lista de medicamente. „Pregătește rezumatul” arată o listă cu medicamentele tale de acum, dozele luate în ultimele patru săptămâni și stocul, pentru o vizită la medic. Dozele luate apar doar dacă vrei. „Trimite” o dă ca text aplicației pe care o alegi din meniul de partajare al telefonului. „Tipărește sau salvează PDF” deschide fereastra de tipărire a telefonului, care o tipărește la imprimanta aleasă de tine sau salvează un PDF unde alegi; imprimanta sau serviciul de tipărire ales primește pagina. Nu se trimite nimic dacă nu faci una dintre acestea.',
        'Card de urgență. „Fă cardul de urgență” desenează pe telefon o imagine doar cu medicamentele pe care le alegi pentru el și cu numele și notele pe care le scrii (ambele opționale; păstrate în stocarea criptată). Iese din aplicație doar dacă o salvezi sau o trimiți, către aplicația pe care o alegi. Dacă o pui ca fundal pe ecranul de blocare, oricine vede ecranul de blocare o poate citi.',
        'Păreri și contact. Dacă îi scrii dezvoltatorului din ecranul Despre sau răspunzi la formularul scurt de păreri (propus după 3 și 10 zile de folosire, apoi din când în când, și disponibil oricând din Setări), mesajul este trimis de propria ta aplicație de e-mail. Formularul adaugă răspunsurile tale și, dacă nu debifezi, un bloc tehnic afișat întâi în formular: versiunea aplicației și a Android-ului, modelul telefonului, limba, aspectul și dacă reminderele, alarmele exacte și folosirea nerestricționată a bateriei sunt pornite. Nu adaugă niciodată date despre medicamente. Poți citi și schimba totul înainte de trimitere. Dezvoltatorul primește adresa ta de e-mail și ce ai scris, le folosește doar pentru a-ți răspunde și a îmbunătăți DoseMemo și le șterge în cel mult doi ani sau mai devreme, dacă ceri. Temeiurile legale sunt răspunsul la solicitarea ta (articolul 6 alineatul (1) litera (b) din GDPR) și interesul legitim de a îmbunătăți aplicația (articolul 6 alineatul (1) litera (f)). Te rog să nu incluzi detalii de sănătate pe care vrei să le păstrezi private; dacă o faci, sunt folosite doar pentru a-ți răspunde.',
        'Linkuri. Ecranul Despre conține linkuri către Google Play, LinkedIn, site-ul dezvoltatorului și, dacă apare, o pagină opțională de donații. Acestea se deschid în afara DoseMemo și se aplică propriile lor politici de confidențialitate. Site-ul numără vizitele cu GoatCounter, fără cookie-uri și fără a colecta date personale.',
      ],
    },
    {
      heading: 'Permisiunile de pe telefon',
      paragraphs: [
        'Notificări: pentru mementouri despre doze, stoc scăzut și programări.',
        'Alarme și mementouri (alarme exacte): ca mementourile să sosească la timp.',
        'Amprentă sau față: doar dacă activezi blocarea. Android face verificarea; DoseMemo nu primește niciodată datele amprentei sau ale feței.',
        'Pornire la deschiderea telefonului: ca mementourile să fie replanificate după repornire.',
        'Internet: niciuna. De la build-ul 11, DoseMemo nu mai cere acces la internet, deci nu se poate conecta la internet. Build-urile anterioare îl afișau doar pentru că platforma aplicației (Capacitor) îl declara; nici ele nu se conectau. Informațiile tale nu sunt trimise nicăieri.',
      ],
    },
    {
      heading: 'Google Play',
      paragraphs: ['Când descarci DoseMemo din Google Play, Google prelucrează informații despre descărcare conform propriei politici de confidențialitate. Dezvoltatorul vede de la Google doar totaluri anonime, cum ar fi numărul de instalări.'],
    },
    {
      heading: 'Demo-ul web și descărcarea directă',
      paragraphs: [
        'Până când DoseMemo apare pe Google Play, un demo web și fișierul de instalare pentru Android (APK) sunt oferite la dosememo-demo.madalinaeleonora-gheorghe.workers.dev, găzduite de Cloudflare. Cloudflare prelucrează informațiile tehnice necesare pentru a livra paginile și fișierul, cum ar fi adresa IP, conform propriei politici de confidențialitate. Dezvoltatorul vede doar totaluri anonime, cum ar fi numărul de accesări. Fiecare descărcare a fișierului pentru Android crește cu unu un contor, singurul lucru păstrat: nicio adresă IP și niciun alt detaliu despre cine l-a descărcat. Portofoliul afișează acest număr.',
        'În aplicație, Despre › Caută o versiune nouă deschide pagina de descărcare în browser, cu numărul build-ului instalat, ca pagina să-ți spună dacă există unul mai nou. Se întâmplă doar când apeși și nu se trimite nimic altceva; aplicația nu se conectează niciodată la internet.',
        'Emailuri despre versiuni noi. Dacă îți lași adresa de email pe pagina de descărcare, ea ajunge la Buttondown, serviciul care păstrează lista și trimite emailurile pentru dezvoltator. Primești întâi un email în care confirmi; apoi, câte un email scurt pentru fiecare versiune nouă pentru Android. Adresa e folosită doar pentru aceste emailuri, iar fiecare are un link de dezabonare care te scoate din listă. Se aplică politica de confidențialitate a Buttondown. Temeiul legal este consimțământul tău (articolul 6 alineatul (1) litera (a) din GDPR), pe care îl poți retrage oricând.',
        'Demo-ul pornește cu medicamente inventate și păstrează ce introduci doar în browserul tău. Nimic nu este trimis dezvoltatorului sau unui server, iar ștergerea datelor browserului pentru acest site le șterge. Nu introduce informații reale despre sănătate în demo; nu îți poate aminti nimic.',
      ],
    },
    {
      heading: 'Copii',
      paragraphs: ['DoseMemo este destinat adulților. Copiii sub 16 ani ar trebui să îl folosească împreună cu un părinte sau tutore.'],
    },
    {
      heading: 'Drepturile tale',
      paragraphs: [
        'Tot ce este în aplicație este în mâinile tale: poți vedea și modifica oricând, poți exporta cu „Exportă copia” și poți șterge elemente sau totul, dezinstalând DoseMemo sau ștergând datele aplicației din setările Android. Informațiile șterse nu pot fi recuperate fără o copie.',
        `Pentru informațiile pe care le deține dezvoltatorul (e-mailurile cu păreri), ai dreptul de acces, rectificare, ștergere, restricționare, opoziție și portabilitate, precum și dreptul de a-ți retrage oricând consimțământul. Scrie la ${CONTACT}; vei primi răspuns în cel mult o lună.`,
        'Poți depune și o plângere la Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal, ANSPDCP (www.dataprotection.ro), sau la autoritatea din țara UE în care locuiești.',
      ],
    },
    {
      heading: 'Modificări ale acestei politici',
      paragraphs: ['Dacă politica se schimbă, noua versiune va apărea în aplicație și pe site-ul dezvoltatorului, cu o dată nouă. Modificările importante vor fi afișate în aplicație înainte să se aplice.'],
    },
  ],
};

const termsEn: LegalDocument = {
  title: 'Terms of use',
  intro: 'These terms apply when you install or use DoseMemo. Please read them; if you do not agree, do not use the app.',
  sections: [
    {
      heading: 'Not medical advice',
      paragraphs: [
        'DoseMemo is a personal organiser for the plan you enter. It does not diagnose, treat or prevent any condition, and it does not recommend medications, doses or changes to your treatment.',
        'Estimates such as the next period, when a medication runs out or what to pack for a trip are calculations from your own entries and may be wrong. Always follow your doctor’s and pharmacist’s instructions, and the leaflet of each medication.',
        'In an emergency, call 112 or your local emergency number.',
      ],
    },
    {
      heading: 'Your responsibilities',
      paragraphs: [
        'Check that what you enter matches your prescription, and keep it up to date when your treatment changes.',
        'Keep notifications allowed for DoseMemo, and make regular backups with "Export backup".',
        'Keep your phone, your PIN and your backup files safe.',
      ],
    },
    {
      heading: 'Reminders can be late or missing',
      paragraphs: [
        'Reminders depend on Android. Battery saving, phone settings, a switched-off or restarted phone, or a change of time zone can delay or stop them. Do not rely on DoseMemo alone for medications where a missed or late dose could be dangerous.',
      ],
    },
    {
      heading: 'Price and account',
      paragraphs: ['DoseMemo is free to use and does not need an account. Core features will not be put behind a payment.'],
    },
    {
      heading: 'Your information',
      paragraphs: [
        'Your information stays on your phone, as explained in the privacy policy. If you uninstall the app, clear its data or lose your phone without a backup, the information cannot be recovered by anyone, including the developer.',
      ],
    },
    {
      heading: 'Copyright and open-source components',
      paragraphs: [
        `${COPYRIGHT}. All rights reserved. DoseMemo is free to use. Its source code is not published, and the app, its code, name and logo may not be copied, changed, redistributed or used for other apps without permission.`,
        'DoseMemo includes open-source components, each used under its own license. The list and license texts are in the app under Settings → Privacy and terms → Open-source licenses.',
        'The medicine names suggested in the editor come from the European Medicines Agency (EMA), Article 57 product data (https://www.ema.europa.eu/en/human-regulatory-overview/post-authorisation/data-medicines-iso-idmp-standards-post-authorisation/public-data-article-57-database), reused as EMA allows with EMA acknowledged as the source. Only names and active substances are included. EMA does not guarantee that the list is complete, accurate or up to date; always check the name against your box or prescription.',
      ],
    },
    {
      heading: 'No warranty',
      paragraphs: [
        'DoseMemo is provided "as is", without warranties of any kind, to the extent the law allows. The developer works to keep it accurate and reliable but cannot promise that it will always work without errors.',
      ],
    },
    {
      heading: 'Limitation of liability',
      paragraphs: [
        'To the extent the law allows, the developer is not liable for missed or wrong doses, lost information or other damage resulting from using DoseMemo or from not being able to use it.',
        'Nothing in these terms limits liability that cannot be limited by law, such as liability for intent or gross negligence, for harm to life or health caused by negligence, or your rights as a consumer.',
      ],
    },
    {
      heading: 'Changes',
      paragraphs: [
        'The app and these terms may change. The current version is always available in the app and on the developer’s website, with its date. Important changes will be shown in the app before they apply. You can stop using DoseMemo at any time by uninstalling it.',
      ],
    },
    {
      heading: 'Applicable law',
      paragraphs: [
        'These terms are governed by Romanian law. If you are a consumer living in another EU country, you keep the protection of the mandatory laws of that country.',
      ],
    },
    {
      heading: 'Contact',
      paragraphs: [`Questions about these terms: ${CONTACT}.`],
    },
  ],
};

const termsRo: LegalDocument = {
  title: 'Termeni de utilizare',
  intro: 'Acești termeni se aplică atunci când instalezi sau folosești DoseMemo. Te rog să îi citești; dacă nu ești de acord, nu folosi aplicația.',
  sections: [
    {
      heading: 'Nu este sfat medical',
      paragraphs: [
        'DoseMemo este un organizator personal pentru planul pe care îl introduci. Nu diagnostichează, nu tratează și nu previne nicio afecțiune și nu recomandă medicamente, doze sau modificări ale tratamentului.',
        'Estimările, precum următoarea menstruație, când se termină un medicament sau ce să iei într-o călătorie, sunt calcule făcute din propriile tale date și pot fi greșite. Urmează mereu indicațiile medicului și ale farmacistului și prospectul fiecărui medicament.',
        'În caz de urgență, sună la 112.',
      ],
    },
    {
      heading: 'Responsabilitățile tale',
      paragraphs: [
        'Verifică dacă ce introduci corespunde rețetei și actualizează datele când tratamentul se schimbă.',
        'Păstrează notificările permise pentru DoseMemo și fă regulat copii cu „Exportă copia”.',
        'Păstrează în siguranță telefonul, PIN-ul și fișierele de copie.',
      ],
    },
    {
      heading: 'Mementourile pot întârzia sau lipsi',
      paragraphs: [
        'Mementourile depind de Android. Economisirea bateriei, setările telefonului, un telefon oprit sau repornit ori schimbarea fusului orar le pot întârzia sau opri. Nu te baza doar pe DoseMemo pentru medicamentele la care o doză ratată sau întârziată poate fi periculoasă.',
      ],
    },
    {
      heading: 'Preț și cont',
      paragraphs: ['DoseMemo este gratuit și nu necesită cont. Funcțiile de bază nu vor deveni contra cost.'],
    },
    {
      heading: 'Informațiile tale',
      paragraphs: [
        'Informațiile tale rămân pe telefon, așa cum explică politica de confidențialitate. Dacă dezinstalezi aplicația, îi ștergi datele sau pierzi telefonul fără o copie, informațiile nu mai pot fi recuperate de nimeni, nici de dezvoltator.',
      ],
    },
    {
      heading: 'Drepturi de autor și componente open-source',
      paragraphs: [
        `${COPYRIGHT}. Toate drepturile rezervate. DoseMemo se folosește gratuit. Codul sursă nu este publicat, iar aplicația, codul, numele și logoul ei nu pot fi copiate, modificate, redistribuite sau folosite pentru alte aplicații fără permisiune.`,
        'DoseMemo include componente open-source, fiecare folosită conform propriei licențe. Lista și textele licențelor se află în aplicație, la Setări → Confidențialitate și termeni → Licențe open-source.',
        'Numele de medicamente sugerate în editor provin de la Agenția Europeană a Medicamentului (EMA), datele de produs „Article 57” (https://www.ema.europa.eu/en/human-regulatory-overview/post-authorisation/data-medicines-iso-idmp-standards-post-authorisation/public-data-article-57-database), reutilizate așa cum permite EMA, cu menționarea EMA ca sursă. Sunt incluse doar numele și substanțele active. EMA nu garantează că lista este completă, corectă sau actuală; verifică mereu numele cu cutia sau rețeta ta.',
      ],
    },
    {
      heading: 'Fără garanții',
      paragraphs: [
        'DoseMemo este oferit „ca atare”, fără garanții de niciun fel, în măsura permisă de lege. Dezvoltatorul se străduiește să îl păstreze corect și fiabil, dar nu poate promite că va funcționa mereu fără erori.',
      ],
    },
    {
      heading: 'Limitarea răspunderii',
      paragraphs: [
        'În măsura permisă de lege, dezvoltatorul nu răspunde pentru doze ratate sau greșite, informații pierdute sau alte prejudicii rezultate din folosirea DoseMemo ori din imposibilitatea de a-l folosi.',
        'Nimic din acești termeni nu limitează răspunderea care nu poate fi limitată prin lege, cum ar fi răspunderea pentru intenție sau culpă gravă, pentru vătămarea vieții sau sănătății din culpă ori drepturile tale de consumator.',
      ],
    },
    {
      heading: 'Modificări',
      paragraphs: [
        'Aplicația și acești termeni se pot schimba. Versiunea actuală este mereu disponibilă în aplicație și pe site-ul dezvoltatorului, cu data ei. Modificările importante vor fi afișate în aplicație înainte să se aplice. Poți înceta oricând să folosești DoseMemo, dezinstalându-l.',
      ],
    },
    {
      heading: 'Legea aplicabilă',
      paragraphs: [
        'Acești termeni sunt guvernați de legea română. Dacă ești consumator și locuiești în altă țară din UE, îți păstrezi protecția oferită de legile obligatorii din acea țară.',
      ],
    },
    {
      heading: 'Contact',
      paragraphs: [`Întrebări despre acești termeni: ${CONTACT}.`],
    },
  ],
};

export const LEGAL_DOCUMENTS: Record<LegalDocumentId, Record<Language, LegalDocument>> = {
  privacy: { en: privacyEn, ro: privacyRo },
  terms: { en: termsEn, ro: termsRo },
};

