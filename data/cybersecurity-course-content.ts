export type BilingualText = { ro: string; en: string };
type LessonCard = { title: BilingualText; body: BilingualText };
type LessonSection = {
  title: BilingualText;
  intro: BilingualText;
  cards: LessonCard[];
  layout?: "steps";
};
type QuizQuestion = {
  prompt: BilingualText;
  options: BilingualText[];
  answer: number;
  explanation: BilingualText;
};
export type CybersecurityCourseContent = {
  keyIdea: BilingualText;
  sections: LessonSection[];
  takeaways: BilingualText[];
  quiz: QuizQuestion[];
};

const text = (ro: string, en: string): BilingualText => ({ ro, en });

export const CYBERSECURITY_COURSE_CONTENT: Record<string, CybersecurityCourseContent> = {
  "mfa-passkeys": {
    keyIdea: text(
      "O parolă furată nu ar trebui să fie suficientă pentru a-ți lua contul. Adaugă un al doilea factor și o metodă de recuperare pe care doar tu le controlezi.",
      "A stolen password should not be enough to take over your account. Add a second factor and a recovery method only you control."
    ),
    sections: [
      {
        title: text("De ce nu mai ajunge parola?", "Why a password is no longer enough"),
        intro: text("Parolele ajung la atacatori prin phishing, breșe de date sau reutilizare. După o breșă, aceleași date pot fi încercate automat pe alte servicii.", "Passwords are exposed through phishing, data breaches, and reuse. After a breach, the same credentials may be tried automatically on other services."),
        cards: [
          { title: text("Phishing", "Phishing"), body: text("O pagină falsă copiază aspectul unui serviciu cunoscut și îți cere parola.", "A fake page imitates a familiar service and asks for your password.") },
          { title: text("Reutilizare", "Password reuse"), body: text("O parolă folosită pe mai multe site-uri transformă o breșă mică într-un risc pentru toate conturile.", "Using one password on multiple sites turns a single breach into a risk for every account.") },
          { title: text("MFA", "MFA"), body: text("Autentificarea multifactor cere încă o dovadă după parolă: ceva ce ai sau ceva ce ești.", "Multi-factor authentication asks for another proof after your password: something you have or something you are.") },
        ],
      },
      {
        title: text("Alege un factor rezistent la phishing", "Choose a phishing-resistant factor"),
        intro: text("Metodele MFA nu oferă aceeași protecție. Folosește cea mai sigură opțiune disponibilă pentru conturile importante.", "MFA methods do not offer the same protection. Use the strongest option available for important accounts."),
        cards: [
          { title: text("Passkeys și chei FIDO", "Passkeys and FIDO security keys"), body: text("Autentificarea este legată de site-ul legitim, ceea ce face mult mai greu ca o pagină falsă să-ți fure accesul.", "Sign-in is bound to the legitimate website, making it much harder for a fake page to steal access.") },
          { title: text("Aplicație de autentificare", "Authenticator app"), body: text("Codurile generate local sunt o alternativă bună la SMS. Nu introduce un cod într-o pagină la care ai ajuns dintr-un mesaj suspect.", "Locally generated codes are a good alternative to SMS. Do not enter a code on a page opened from a suspicious message.") },
          { title: text("SMS", "SMS"), body: text("E mai bine decât o parolă singură, dar numărul poate fi redirecționat printr-un atac SIM Swap. Folosește-l doar când nu ai o opțiune mai bună.", "It is better than a password alone, but your number can be redirected through a SIM-swap attack. Use it when stronger options are unavailable.") },
        ],
      },
      {
        title: text("Configurează contul principal", "Secure your primary account"),
        intro: text("Începe cu e-mailul: de acolo se pot reseta multe dintre celelalte conturi.", "Start with your email account: it can be used to reset many of your other accounts."),
        layout: "steps",
        cards: [
          { title: text("Activează MFA", "Turn on MFA"), body: text("Intră direct în setările oficiale ale contului și activează passkey, cheie de securitate sau aplicație de autentificare.", "Open the account’s official settings directly and enable a passkey, security key, or authenticator app.") },
          { title: text("Păstrează recuperarea", "Protect recovery"), body: text("Salvează codurile de recuperare într-un loc separat și actualizează adresa și numărul de recuperare.", "Store recovery codes separately and update your recovery email and phone number.") },
          { title: text("Respinge cererile neașteptate", "Reject unexpected prompts"), body: text("Nu aproba o notificare de conectare pe care nu ai inițiat-o. Schimbă parola dacă primești solicitări repetate.", "Never approve a sign-in prompt you did not initiate. Change your password if prompts keep arriving.") },
        ],
      },
      {
        title: text("Dacă cineva a intrat deja în cont", "If someone has already accessed your account"),
        intro: text("Recuperează contul prin canalul oficial, de pe un dispozitiv sigur, apoi verifică dacă atacatorul a schimbat metodele de recuperare.", "Recover the account through its official channel from a trusted device, then check whether recovery methods were changed."),
        cards: [
          { title: text("Închide sesiunile", "End active sessions"), body: text("Deconectează dispozitivele necunoscute și elimină metodele de autentificare pe care nu le recunoști.", "Sign out unknown devices and remove sign-in methods you do not recognize.") },
          { title: text("Schimbă parola", "Change the password"), body: text("Folosește una nouă și unică. Dacă ai reutilizat-o, schimb-o și pe celelalte servicii.", "Use a new, unique password. If you reused it, change it on the other services too.") },
          { title: text("Verifică activitatea", "Review account activity"), body: text("Caută mesaje, reguli de redirecționare, achiziții sau schimbări de profil pe care nu le-ai făcut.", "Look for messages, forwarding rules, purchases, or profile changes you did not make.") },
        ],
      },
      {
        title: text("Înțelege cei trei factori", "Understand the three authentication factors"),
        intro: text("MFA înseamnă să combini categorii diferite de dovezi. Două parole nu sunt doi factori, fiindcă ambele sunt ceva ce știi.", "MFA combines different categories of proof. Two passwords are not two factors because both are something you know."),
        cards: [
          { title: text("Ceva ce știi", "Something you know"), body: text("O parolă sau un PIN. Nu îl reutiliza și nu îl trimite prin mesaje.", "A password or PIN. Do not reuse it or send it in messages.") },
          { title: text("Ceva ce ai", "Something you have"), body: text("Telefonul, o cheie de securitate sau o aplicație de autentificare aflată în posesia ta.", "Your phone, a security key, or an authenticator app in your possession.") },
          { title: text("Ceva ce ești", "Something you are"), body: text("Amprenta sau recunoașterea facială pot debloca un dispozitiv ori confirma o acțiune.", "A fingerprint or face scan can unlock a device or confirm an action.") },
        ],
      },
      {
        title: text("Recunoaște tentativa de preluare", "Recognize an account takeover attempt"),
        intro: text("Un atac poate începe cu o parolă expusă, apoi continuă prin aprobări MFA insistente sau schimbarea datelor de recuperare.", "An attack may begin with an exposed password, then continue with repeated MFA prompts or changes to recovery details."),
        layout: "steps",
        cards: [
          { title: text("Apare o autentificare necunoscută", "An unfamiliar sign-in appears"), body: text("Verifică alertele din aplicația oficială și nu folosi linkul primit într-un mesaj suspect.", "Check alerts in the official app and avoid links in suspicious messages.") },
          { title: text("Vin solicitări MFA repetate", "Repeated MFA prompts arrive"), body: text("Respinge-le. Nu aproba o conectare doar ca să dispară notificarea.", "Reject them. Do not approve a sign-in just to make the notification go away.") },
          { title: text("Sunt schimbate setările de recuperare", "Recovery settings are changed"), body: text("Dacă nu mai poți intra, folosește procesul oficial de recuperare și anunță serviciul prin canalul său real.", "If you are locked out, use the official recovery process and contact the service through a verified channel.") },
        ],
      },
      {
        title: text("Fă un audit rapid al conturilor", "Run a quick account-security audit"),
        intro: text("Parcurge conturile în ordinea impactului: e-mailul principal, banca, operatorul de telefonie și apoi rețelele sociale.", "Review accounts by impact: primary email, bank, phone carrier, then social networks."),
        cards: [
          { title: text("Metode de conectare", "Sign-in methods"), body: text("Activează MFA și elimină dispozitivele sau metodele de conectare pe care nu le recunoști.", "Enable MFA and remove devices or sign-in methods you do not recognize.") },
          { title: text("Date de recuperare", "Recovery details"), body: text("Verifică adresa și numărul asociate. Asigură-te că ai acces la codurile de rezervă.", "Check the linked email and phone. Make sure you can access recovery codes.") },
          { title: text("Sesiuni și reguli", "Sessions and rules"), body: text("Caută sesiuni active necunoscute, reguli de redirecționare și aplicații terțe conectate.", "Look for unfamiliar active sessions, forwarding rules, and connected third-party apps.") },
        ],
      },
    ],
    takeaways: [
      text("Protejează mai întâi e-mailul principal.", "Secure your primary email first."),
      text("Preferă passkeys sau chei de securitate când sunt disponibile.", "Prefer passkeys or security keys when available."),
      text("Păstrează codurile de recuperare și nu aproba cereri MFA neașteptate.", "Keep recovery codes safe and reject unexpected MFA prompts."),
    ],
    quiz: [
      { prompt: text("Care metodă este, de regulă, cea mai rezistentă la phishing?", "Which method is generally the most phishing-resistant?"), options: [text("Un passkey", "A passkey"), text("Un cod SMS", "An SMS code"), text("Aceeași parolă lungă peste tot", "The same long password everywhere")], answer: 0, explanation: text("Passkey-ul este legat criptografic de domeniul serviciului.", "A passkey is cryptographically bound to the service’s domain.") },
      { prompt: text("De ce începi securizarea cu e-mailul principal?", "Why start by securing your primary email?"), options: [text("Pentru că e-mailul consumă mai multă baterie", "Because email uses more battery"), text("Pentru că poate fi folosit la resetarea altor conturi", "Because it can be used to reset other accounts"), text("Pentru că înlocuiește automat toate parolele", "Because it automatically replaces all passwords")], answer: 1, explanation: text("Accesul la e-mail poate permite resetarea parolelor pentru multe servicii.", "Access to email can allow password resets for many services.") },
      { prompt: text("Ce faci cu o notificare MFA pe care nu ai cerut-o?", "What should you do with an MFA prompt you did not request?"), options: [text("O aprobi ca să dispară", "Approve it to make it go away"), text("O respingi și verifici contul", "Reject it and review your account"), text("Trimiți codul prin mesaj", "Send the code by text")], answer: 1, explanation: text("O cerere neașteptată poate însemna că cineva încearcă să se conecteze.", "An unexpected prompt may mean someone is trying to sign in.") },
      { prompt: text("De ce nu sunt două parole doi factori MFA?", "Why are two passwords not two MFA factors?"), options: [text("Ambele sunt ceva ce știi", "Both are something you know"), text("Parolele nu pot fi folosite online", "Passwords cannot be used online"), text("MFA cere mereu două telefoane", "MFA always requires two phones")], answer: 0, explanation: text("Factorii trebuie să provină din categorii diferite, cum ar fi ceva ce știi și ceva ce ai.", "Factors must come from different categories, such as something you know and something you have.") },
      { prompt: text("Ce verifici într-un audit al contului?", "What should you review in an account audit?"), options: [text("Doar fotografia de profil", "Only the profile picture"), text("Sesiuni active, metode MFA și date de recuperare", "Active sessions, MFA methods, and recovery details"), text("Numărul de postări", "The number of posts")], answer: 1, explanation: text("Aceste setări pot arăta acces neautorizat și îți pot permite să recapeți controlul.", "These settings can reveal unauthorized access and help you regain control.") },
    ],
  },
  "ransomware-backups": {
    keyIdea: text("Ransomware-ul poate bloca fișiere și poate fura date. Backupul bun nu este doar o copie: trebuie să rămână separată și să poată fi restaurată.", "Ransomware can lock files and steal data. A good backup is more than a copy: it must stay separate and be restorable."),
    sections: [
      {
        title: text("Ce se întâmplă într-un atac?", "What happens in an attack?"),
        intro: text("Atacurile pot începe cu un atașament, un cont compromis sau un software neactualizat. Unele grupuri fură date înainte să cripteze fișierele.", "Attacks can begin with an attachment, a compromised account, or outdated software. Some groups steal data before encrypting files."),
        cards: [
          { title: text("Intrarea", "Initial access"), body: text("Un mesaj, o parolă reutilizată sau o vulnerabilitate oferă primul punct de acces.", "A message, reused password, or vulnerability provides the first foothold.") },
          { title: text("Blocarea", "Locking files"), body: text("Fișierele devin inaccesibile, iar atacatorul cere bani pentru o cheie de decriptare.", "Files become inaccessible, and the attacker demands money for a decryption key.") },
          { title: text("Șantajul", "Extortion"), body: text("Datele furate pot fi folosite pentru presiune suplimentară. Plata nu garantează recuperarea sau ștergerea lor.", "Stolen data may be used for further pressure. Payment does not guarantee recovery or deletion.") },
        ],
      },
      {
        title: text("Construiește backupuri care rezistă", "Build backups that can survive"),
        intro: text("Regula 3-2-1 este un punct de plecare simplu: trei copii, pe două tipuri de suport, cu una păstrată separat.", "The 3-2-1 rule is a simple starting point: three copies, on two types of media, with one stored separately."),
        cards: [
          { title: text("3 copii", "3 copies"), body: text("Păstrează originalul și încă două copii ale datelor importante.", "Keep the original and two additional copies of important data.") },
          { title: text("2 suporturi", "2 media types"), body: text("Nu ține toate copiile pe același calculator sau pe același disc.", "Do not keep every copy on the same computer or drive.") },
          { title: text("1 copie separată", "1 separate copy"), body: text("Deconectează discul după backup sau folosește o copie cu protecție împotriva modificării.", "Disconnect the drive after backup or use a copy protected against modification.") },
        ],
      },
      {
        title: text("Backup sau sincronizare?", "Backup or sync?"),
        intro: text("Sincronizarea ține folderele identice. Dacă un fișier este șters sau criptat, schimbarea se poate sincroniza și în cloud.", "Sync keeps folders identical. If a file is deleted or encrypted, that change may sync to the cloud too."),
        cards: [
          { title: text("Sincronizarea", "Sync"), body: text("E bună pentru acces la aceleași fișiere pe mai multe dispozitive, dar nu înlocuiește o copie independentă.", "It is useful for accessing the same files on multiple devices, but does not replace an independent backup.") },
          { title: text("Istoricul versiunilor", "Version history"), body: text("Verifică dacă serviciul păstrează versiuni vechi și cât timp le poți restaura.", "Check whether the service keeps older versions and how long they remain restorable.") },
          { title: text("Testul restaurării", "Restore test"), body: text("Recuperează periodic câteva fișiere într-o locație separată. O copie netestată poate eșua când ai nevoie de ea.", "Periodically restore a few files to a separate location. An untested backup may fail when you need it.") },
        ],
      },
      {
        title: text("Dacă suspectezi o infectare", "If you suspect an infection"),
        intro: text("Acționează calm și evită să conectezi backupurile la un dispozitiv care poate fi compromis.", "Act calmly and avoid connecting backups to a device that may be compromised."),
        layout: "steps",
        cards: [
          { title: text("Izolează dispozitivul", "Isolate the device"), body: text("Deconectează-l de la rețea și nu șterge mesajele sau fișierele care pot ajuta la investigarea incidentului.", "Disconnect it from the network and do not delete messages or files that may help investigate the incident.") },
          { title: text("Anunță și cere ajutor", "Report it and get help"), body: text("La serviciu, contactează echipa IT. Acasă, folosește un dispozitiv sigur pentru a cere sprijin de la un specialist.", "At work, contact IT. At home, use a trusted device to get help from a qualified professional.") },
          { title: text("Restaurează cu grijă", "Restore carefully"), body: text("Verifică backupul și dispozitivul înainte de restaurare. Nu te baza pe promisiunea atacatorului că plata va rezolva problema.", "Check the backup and device before restoring. Do not rely on an attacker’s promise that payment will solve the problem.") },
        ],
      },
      {
        title: text("Nu toate atacurile arată la fel", "Not every attack looks the same"),
        intro: text("Ransomware-ul poate cripta documente, bloca accesul la dispozitiv sau combina criptarea cu furtul de date.", "Ransomware may encrypt documents, lock you out of a device, or combine encryption with data theft."),
        cards: [
          { title: text("Crypto-ransomware", "Crypto-ransomware"), body: text("Criptează fișierele astfel încât să nu le poți deschide fără o cheie.", "Encrypts files so you cannot open them without a key.") },
          { title: text("Locker ransomware", "Locker ransomware"), body: text("Blochează accesul la sistem sau la interfață, chiar dacă nu criptează fiecare fișier.", "Locks access to the system or interface, even if it does not encrypt every file.") },
          { title: text("Double extortion", "Double extortion"), body: text("Atacatorul fură date înainte de criptare și amenință că le publică. Backupul singur nu rezolvă expunerea datelor.", "The attacker steals data before encryption and threatens to publish it. A backup alone does not address data exposure.") },
        ],
      },
      {
        title: text("Planifică recuperarea, nu doar copiile", "Plan for recovery, not just copies"),
        intro: text("Un plan bun spune ce restaurezi, în ce ordine și cât timp îți poți permite să fii fără acel serviciu.", "A good plan says what to restore, in what order, and how long you can manage without that service."),
        cards: [
          { title: text("RPO: câtă pierdere accepți", "RPO: how much data loss is acceptable"), body: text("RPO exprimă cât de vechi poate fi ultimul backup. Un RPO de 4 ore înseamnă că țintești să pierzi cel mult ultimele 4 ore de lucru.", "RPO describes how old the latest backup may be. A 4-hour RPO means aiming to lose no more than the last 4 hours of work.") },
          { title: text("RTO: cât durează revenirea", "RTO: how long recovery takes"), body: text("RTO este timpul-țintă pentru repunerea unui serviciu în funcțiune, nu timpul de realizare a backupului.", "RTO is the target time to restore a service, not the time needed to create a backup.") },
          { title: text("Prioritizează datele", "Prioritize data"), body: text("Stabilește ce trebuie restaurat întâi: identitatea și accesul, apoi fișierele de lucru și serviciile secundare.", "Decide what comes back first: identity and access, then working files and secondary services.") },
        ],
      },
      {
        title: text("Cum limitezi răspândirea într-o organizație", "How organizations limit the spread"),
        intro: text("Prevenția nu depinde de un singur antivirus. Conturile, rețeaua și backupurile trebuie protejate împreună.", "Prevention does not depend on one antivirus. Accounts, networks, and backups need protection together."),
        cards: [
          { title: text("Acces minim", "Least privilege"), body: text("Conturile folosesc doar permisiunile necesare, iar accesul administrativ este separat și protejat cu MFA.", "Accounts use only the permissions they need, while administrative access is separate and protected with MFA.") },
          { title: text("Separarea rețelei", "Network segmentation"), body: text("Separă sistemele importante și backupurile, astfel încât un dispozitiv compromis să nu ajungă peste tot.", "Separate important systems and backups so one compromised device cannot reach everything.") },
          { title: text("Exerciții de restaurare", "Restore exercises"), body: text("Testează periodic recuperarea completă, nu doar faptul că jobul de backup a afișat „reușit”.", "Periodically test full recovery, not just whether the backup job reported “success.”") },
        ],
      },
    ],
    takeaways: [text("Păstrează cel puțin o copie deconectată sau protejată la scriere.", "Keep at least one disconnected or write-protected copy."), text("Sincronizarea nu este același lucru cu backupul.", "Sync is not the same as backup."), text("Testează restaurarea înainte să ai o urgență.", "Test restores before an emergency." )],
    quiz: [
      { prompt: text("Ce descrie regula 3-2-1?", "What does the 3-2-1 rule describe?"), options: [text("3 copii, 2 suporturi, 1 copie separată", "3 copies, 2 media types, 1 separate copy"), text("3 parole, 2 conturi, 1 antivirus", "3 passwords, 2 accounts, 1 antivirus"), text("3 copii pe același disc", "3 copies on the same drive")], answer: 0, explanation: text("Diversificarea și separarea copiilor reduc riscul ca un singur incident să le afecteze pe toate.", "Diversifying and separating copies reduces the chance one incident affects them all.") },
      { prompt: text("De ce sincronizarea nu este suficientă?", "Why is sync not enough?"), options: [text("Fișierele nu pot fi accesate online", "Files cannot be accessed online"), text("Ștergerile sau criptarea se pot propaga", "Deletions or encryption may propagate"), text("Sincronizarea șterge automat backupurile", "Sync automatically deletes backups")], answer: 1, explanation: text("Sincronizarea poate replica și schimbările nedorite; backupul păstrează o copie recuperabilă.", "Sync can replicate unwanted changes too; a backup preserves a recoverable copy.") },
      { prompt: text("Care este un prim pas rezonabil la suspiciunea de ransomware?", "What is a reasonable first step when ransomware is suspected?"), options: [text("Conectează toate discurile de backup", "Connect every backup drive"), text("Izolează dispozitivul de rețea", "Isolate the device from the network"), text("Plătește imediat", "Pay immediately")], answer: 1, explanation: text("Izolarea poate limita răspândirea; apoi cere ajutor și investighează înainte de restaurare.", "Isolation can limit spread; then get help and investigate before restoring.") },
      { prompt: text("Ce înseamnă RPO?", "What does RPO mean?"), options: [text("Timpul-țintă pentru repornirea unui server", "The target time to restart a server"), text("Cât de multe date poți pierde, exprimat ca interval de timp", "How much data you can lose, expressed as a time interval"), text("Numărul de copii de backup", "The number of backup copies")], answer: 1, explanation: text("RPO descrie punctul de recuperare și vechimea maximă acceptată a datelor restaurate.", "RPO describes the recovery point and the maximum acceptable age of restored data.") },
      { prompt: text("De ce este important să testezi restaurarea?", "Why is it important to test restores?"), options: [text("Ca să confirmi că datele chiar pot fi recuperate", "To confirm the data can actually be recovered"), text("Ca să sincronizezi mai repede", "To make sync faster"), text("Ca să elimini toate actualizările", "To remove all updates")], answer: 0, explanation: text("Un backup poate fi incomplet sau imposibil de folosit; testul descoperă problema înaintea incidentului.", "A backup may be incomplete or unusable; testing finds that before an incident.") },
    ],
  },
  "web-app-security": {
    keyIdea: text("O aplicație sigură verifică atât cine ești, cât și ce ai voie să accesezi. Validarea trebuie făcută pe server, pentru fiecare cerere.", "A secure app checks both who you are and what you may access. Authorization must be enforced on the server for every request."),
    sections: [
      {
        title: text("Două întrebări diferite", "Two different questions"),
        intro: text("Autentificarea confirmă identitatea. Autorizarea decide ce resurse poate folosi acel cont.", "Authentication confirms identity. Authorization decides which resources that account may use."),
        cards: [
          { title: text("Autentificare", "Authentication"), body: text("„Cine ești?” Parola, MFA sau un passkey ajută la verificarea contului.", "“Who are you?” A password, MFA, or a passkey helps verify the account.") },
          { title: text("Autorizare", "Authorization"), body: text("„Ai voie să vezi această comandă?” Serverul trebuie să verifice proprietarul obiectului.", "“May you view this order?” The server must verify who owns the object.") },
          { title: text("IDOR", "IDOR"), body: text("Dacă schimbarea unui ID în adresă dezvăluie datele altcuiva, lipsește o verificare de acces.", "If changing an ID in a URL reveals someone else’s data, an access check is missing.") },
        ],
      },
      {
        title: text("Cum apare o injecție?", "How does injection happen?"),
        intro: text("O injecție apare când datele introduse sunt tratate ca parte dintr-o comandă, nu ca valoare. Tipul cel mai cunoscut este SQL injection.", "Injection occurs when user input is treated as part of a command instead of as data. SQL injection is a well-known example."),
        cards: [
          { title: text("Interogări parametrizate", "Parameterized queries"), body: text("Separă comanda de valorile introduse. Nu construi interogări SQL prin lipirea textului primit de la utilizator.", "Keep commands separate from user values. Do not build SQL queries by concatenating input.") },
          { title: text("Validare pe server", "Server-side validation"), body: text("Verifică formatul și limitele datelor pe server chiar dacă formularul le verifică deja în browser.", "Check input format and limits on the server even if the browser form also validates them.") },
          { title: text("Erori discrete", "Careful error handling"), body: text("Nu trimite utilizatorului detalii despre interogări, tabele, secrete sau structura internă a aplicației.", "Do not expose query, table, secret, or internal application details in user-facing errors.") },
        ],
      },
      {
        title: text("Reguli de acces care țin pe server", "Access controls that hold up server-side"),
        intro: text("Ascunderea unui buton nu protejează datele. Verifică permisiunea la fiecare operație care citește sau schimbă o resursă.", "Hiding a button does not protect data. Check permission on every operation that reads or changes a resource."),
        layout: "steps",
        cards: [
          { title: text("Leagă resursa de utilizator", "Bind the resource to its owner"), body: text("La citirea unei comenzi, verifică în aceeași cerere că aparține utilizatorului autentificat.", "When loading an order, verify in the same request that it belongs to the signed-in user.") },
          { title: text("Acordă minimul necesar", "Grant least privilege"), body: text("Conturile și serviciile primesc doar permisiunile necesare sarcinii lor.", "Accounts and services should receive only the permissions they need for their task.") },
          { title: text("Testează scenarii negative", "Test negative cases"), body: text("Verifică dacă un cont fără drepturi primește refuz chiar și când încearcă o adresă sau un ID modificat.", "Check that an unauthorized account is denied even when it tries a modified URL or ID.") },
        ],
      },
      {
        title: text("Învață doar într-un laborator autorizat", "Learn only in an authorized lab"),
        intro: text("Testează propriile aplicații sau medii create pentru instruire. Nu scana și nu modifica servicii reale fără acord explicit.", "Test your own applications or purpose-built training environments. Do not scan or alter real services without explicit permission."),
        cards: [
          { title: text("Mediu local", "Local environment"), body: text("Folosește o aplicație demonstrativă pe care o controlezi și date fictive.", "Use a demo app you control and fictional data.") },
          { title: text("Schimbare controlată", "Controlled change"), body: text("Reproduce o problemă, aplică remedierea și verifică faptul că testul eșuează după corecție.", "Reproduce a flaw, apply a fix, and verify that the test fails after the correction.") },
          { title: text("Dovezi utile", "Useful evidence"), body: text("Păstrează loguri și teste care arată problema și remedierea fără a colecta date reale ale altor persoane.", "Keep logs and tests showing the flaw and the fix without collecting real users’ data.") },
        ],
      },
      {
        title: text("Trei familii de injecții", "Three injection families"),
        intro: text("Injecția nu se limitează la SQL. Riscul apare când datele ajung într-un context care le interpretează ca instrucțiuni.", "Injection is not limited to SQL. Risk appears when input reaches a context that interprets it as instructions."),
        cards: [
          { title: text("SQL injection", "SQL injection"), body: text("Inputul ajunge să schimbe o interogare a bazei de date. Interogările parametrizate păstrează valorile separate de instrucțiuni.", "Input changes a database query. Parameterized queries keep values separate from instructions.") },
          { title: text("Cross-site scripting (XSS)", "Cross-site scripting (XSS)"), body: text("Conținutul controlat de un utilizator este afișat ca script activ în browserul altcuiva. Codifică outputul potrivit contextului și evită HTML nesanitizat.", "User-controlled content is rendered as active script in someone else’s browser. Encode output for its context and avoid unsanitized HTML.") },
          { title: text("Command injection", "Command injection"), body: text("Datele utilizatorului ajung într-o comandă de sistem. Evită apelurile de shell construite din text și folosește API-uri cu argumente separate.", "User input reaches a system command. Avoid shell calls built from text and use APIs with separate arguments.") },
        ],
      },
      {
        title: text("Sesiuni, HTTPS și CSRF", "Sessions, HTTPS, and CSRF"),
        intro: text("O aplicație sigură trebuie să protejeze și conexiunea, și sesiunile active, și acțiunile inițiate din browser.", "A secure application must protect the connection, active sessions, and actions initiated from a browser."),
        cards: [
          { title: text("HTTPS", "HTTPS"), body: text("Criptează conexiunea în tranzit și ajută la confirmarea serverului. Nu repară însă controlul de acces slab din aplicație.", "Encrypts traffic in transit and helps authenticate the server. It does not fix weak access control in the application.") },
          { title: text("Cookie-uri de sesiune", "Session cookies"), body: text("Cookie-urile de autentificare trebuie configurate cu atribute de securitate potrivite și protejate împotriva expunerii.", "Authentication cookies should use appropriate security attributes and be protected from exposure.") },
          { title: text("CSRF", "CSRF"), body: text("O cerere falsă poate încerca să folosească sesiunea deja deschisă a victimei. Tokenurile anti-CSRF și verificarea originii reduc riscul.", "A forged request may try to use a victim’s open session. Anti-CSRF tokens and origin checks reduce this risk.") },
        ],
      },
      {
        title: text("Un exemplu: comanda altui client", "A case study: another customer’s order"),
        intro: text("Un magazin online verifică autentificarea, dar caută comanda doar după ID-ul trimis de browser.", "An online store checks authentication but looks up an order using only the ID sent by the browser."),
        layout: "steps",
        cards: [
          { title: text("Problema", "The flaw"), body: text("Un utilizator schimbă identificatorul și primește datele unei alte comenzi: verificarea proprietarului lipsește.", "A user changes the identifier and receives another order’s data: the ownership check is missing.") },
          { title: text("Remedierea", "The fix"), body: text("Serverul caută comanda asociată utilizatorului autentificat și refuză accesul pentru orice alt proprietar.", "The server loads the order for the signed-in user and denies access for any other owner.") },
          { title: text("Testul", "The test"), body: text("Testează cu două conturi fictive: fiecare poate vedea propria comandă, iar cererea încrucișată primește refuz.", "Test with two fictional accounts: each can view its own order, while a cross-account request is denied.") },
        ],
      },
    ],
    takeaways: [text("Autentificarea și autorizarea rezolvă probleme diferite.", "Authentication and authorization solve different problems."), text("Parametrizează interogările și validează datele pe server.", "Parameterize queries and validate input on the server."), text("Testează numai sisteme pe care ai dreptul să le verifici.", "Test only systems you are authorized to assess.")],
    quiz: [
      { prompt: text("Ce verifică autorizarea?", "What does authorization check?"), options: [text("Dacă utilizatorul are voie să acceseze resursa", "Whether the user may access the resource"), text("Dacă parola are suficiente caractere", "Whether the password has enough characters"), text("Dacă pagina se încarcă repede", "Whether the page loads quickly")], answer: 0, explanation: text("Autorizarea stabilește ce resurse și acțiuni sunt permise contului.", "Authorization determines which resources and actions an account may use.") },
      { prompt: text("Cum reduci riscul de SQL injection?", "How do you reduce SQL injection risk?"), options: [text("Ascunzi formularul", "Hide the form"), text("Folosești interogări parametrizate", "Use parameterized queries"), text("Schimbi numele bazei de date", "Rename the database")], answer: 1, explanation: text("Parametrii păstrează datele utilizatorului separate de comanda SQL.", "Parameters keep user input separate from the SQL command.") },
      { prompt: text("Unde ar trebui verificat accesul la o comandă?", "Where should access to an order be checked?"), options: [text("Doar în interfața browserului", "Only in the browser interface"), text("Pe server, la fiecare cerere", "On the server, for every request"), text("Doar când se creează contul", "Only when the account is created")], answer: 1, explanation: text("Clientul poate fi modificat; serverul trebuie să impună permisiunile.", "The client can be modified; the server must enforce permissions.") },
      { prompt: text("Ce risc descrie XSS?", "What risk does XSS describe?"), options: [text("Date controlate de utilizator ajung să ruleze ca script în browser", "User-controlled content runs as script in a browser"), text("Un backup e conectat permanent", "A backup drive stays connected"), text("Un SIM este mutat pe alt telefon", "A SIM is moved to another phone")], answer: 0, explanation: text("XSS apare când conținutul nesigur este interpretat ca script activ.", "XSS occurs when untrusted content is interpreted as active script.") },
      { prompt: text("Ce înseamnă principiul privilegiului minim?", "What does least privilege mean?"), options: [text("Acordă fiecărui cont toate permisiunile", "Give every account all permissions"), text("Acordă doar permisiunile necesare sarcinii", "Grant only the permissions needed for the task"), text("Folosește aceeași parolă pentru echipă", "Use one shared team password")], answer: 1, explanation: text("Limitarea permisiunilor reduce impactul unei erori sau compromiteri.", "Limiting permissions reduces the impact of a flaw or compromise.") },
    ],
  },
  "smart-home-iot": {
    keyIdea: text("Un dispozitiv smart nu este doar un gadget. Este un calculator conectat, cu cont, software, date și o legătură către restul rețelei tale.", "A smart device is more than a gadget. It is a connected computer with an account, software, data, and a path into the rest of your network."),
    sections: [
      {
        title: text("Unde apar riscurile?", "Where do the risks come from?"),
        intro: text("Dispozitivele IoT sunt adesea uitate după configurare, deși continuă să colecteze date și să primească acces la rețea.", "IoT devices are often forgotten after setup, even though they keep collecting data and connecting to your network."),
        cards: [
          { title: text("Setări implicite", "Default settings"), body: text("Parolele comune, conturile nefolosite și accesul remote activat pot lăsa ușa deschisă.", "Common passwords, unused accounts, and enabled remote access can leave a door open.") },
          { title: text("Software învechit", "Outdated software"), body: text("Fără actualizări, vulnerabilitățile cunoscute rămân pe dispozitiv.", "Without updates, known vulnerabilities remain on the device.") },
          { title: text("Date personale", "Personal data"), body: text("Camerele, difuzoarele și senzorii pot dezvălui obiceiuri, imagini sau momentele când ești acasă.", "Cameras, speakers, and sensors can reveal routines, images, or when you are home.") },
        ],
      },
      {
        title: text("Pregătește dispozitivul înainte de conectare", "Prepare a device before connecting it"),
        intro: text("Fă o configurare de bază înainte să îi dai acces la date și la restul echipamentelor.", "Complete a basic security setup before giving it access to data and other devices."),
        layout: "steps",
        cards: [
          { title: text("Verifică producătorul", "Check the manufacturer"), body: text("Caută o politică de actualizări, o perioadă de suport și instrucțiuni clare de resetare.", "Look for an update policy, a support period, and clear reset instructions.") },
          { title: text("Schimbă parola", "Change the password"), body: text("Înlocuiește credențialele implicite cu o parolă unică și activează MFA pentru contul asociat.", "Replace default credentials with a unique password and enable MFA on the linked account.") },
          { title: text("Revizuiește permisiunile", "Review permissions"), body: text("Dezactivează funcțiile remote și colectarea de date de care nu ai nevoie.", "Disable remote features and data collection you do not need.") },
        ],
      },
      {
        title: text("Ține dispozitivele în zona lor", "Keep devices in their own lane"),
        intro: text("O rețea separată pentru IoT limitează ce poate accesa un dispozitiv compromis. Multe routere oferă o rețea guest potrivită pentru acest scop.", "A separate IoT network limits what a compromised device can reach. Many routers offer a guest network that can help."),
        cards: [
          { title: text("Separă IoT", "Separate IoT"), body: text("Pune camerele și prizele pe o rețea separată de laptopurile și documentele personale.", "Place cameras and smart plugs on a network separate from laptops and personal files.") },
          { title: text("Actualizează regulat", "Update regularly"), body: text("Activează actualizările automate dacă sunt disponibile și înlocuiește dispozitivele care nu mai primesc suport.", "Enable automatic updates when available, and replace devices that no longer receive support.") },
          { title: text("Oprește ce nu folosești", "Turn off what you do not use"), body: text("Dezactivează porturile, serviciile cloud și accesul remote care nu îți sunt necesare.", "Disable ports, cloud services, and remote access you do not need.") },
        ],
      },
      {
        title: text("Dacă un dispozitiv pare compromis", "If a device seems compromised"),
        intro: text("Schimbă parolele contului asociat de pe un dispozitiv sigur și verifică activitatea recentă.", "Change the linked account password from a trusted device and review recent activity."),
        cards: [
          { title: text("Izolează-l", "Isolate it"), body: text("Deconectează dispozitivul suspect de la Wi-Fi până înțelegi ce s-a întâmplat.", "Disconnect the suspicious device from Wi-Fi while you investigate.") },
          { title: text("Resetează din sursă", "Reset from a trusted source"), body: text("Urmează procedura oficială a producătorului și instalează actualizările înainte de reconectare.", "Follow the manufacturer’s official reset process and install updates before reconnecting.") },
          { title: text("Protejează rețeaua", "Protect the network"), body: text("Schimbă parolele reutilizate și verifică lista dispozitivelor conectate la router.", "Change reused passwords and review the devices connected to your router.") },
        ],
      },
      {
        title: text("Fiecare tip de dispozitiv are alt risc", "Different devices bring different risks"),
        intro: text("Gândește-te la ce poate observa sau controla un dispozitiv și ce s-ar întâmpla dacă acel acces ar ajunge la altcineva.", "Consider what a device can observe or control and what could happen if someone else gained that access."),
        cards: [
          { title: text("Camere și sonerii video", "Cameras and video doorbells"), body: text("Verifică cine poate vedea fluxul, cât timp sunt păstrate înregistrările și dacă partajarea este activată.", "Check who can view the feed, how long recordings are stored, and whether sharing is enabled.") },
          { title: text("Asistenți vocali și televizoare", "Voice assistants and TVs"), body: text("Revizuiește istoricul vocal, microfonul, conturile conectate și permisiunile aplicațiilor.", "Review voice history, microphones, linked accounts, and app permissions.") },
          { title: text("Prize, becuri și senzori", "Plugs, lights, and sensors"), body: text("Verifică dacă funcționează local sau depind de cloud și ce alte dispozitive pot controla.", "Check whether they work locally or depend on cloud services, and what other devices they can control.") },
        ],
      },
      {
        title: text("Alege un dispozitiv care poate fi întreținut", "Choose a device that can be maintained"),
        intro: text("Prețul și funcțiile nu spun cât timp va primi dispozitivul corecții sau cât de multă informație colectează.", "Price and features do not tell you how long a device will receive fixes or how much data it collects."),
        cards: [
          { title: text("Suport de securitate", "Security support"), body: text("Caută o perioadă de suport clară, actualizări regulate și instrucțiuni pentru raportarea vulnerabilităților.", "Look for a clear support period, regular updates, and instructions for reporting vulnerabilities.") },
          { title: text("Minimizarea datelor", "Data minimization"), body: text("Alege setări prin care colectezi și păstrezi doar datele necesare funcției dispozitivului.", "Choose settings that collect and retain only the data needed for the device’s function.") },
          { title: text("Ecosistemul cloud", "Cloud ecosystem"), body: text("Verifică dacă dispozitivul mai funcționează dacă serviciul cloud se închide și ce date sunt asociate contului.", "Check whether the device still works if its cloud service closes and what data is tied to the account.") },
        ],
      },
      {
        title: text("Exercițiu: desenează rețeaua casei", "Exercise: map your home network"),
        intro: text("Fă o listă simplă cu routerul, dispozitivele smart și calculatoarele. Apoi notează ce ar trebui să poată comunica între ele.", "Make a simple list of your router, smart devices, and computers. Then note which devices need to communicate."),
        layout: "steps",
        cards: [
          { title: text("Separă dispozitivele", "Separate devices"), body: text("Pune IoT pe o rețea guest sau într-un segment separat, dacă routerul oferă această funcție.", "Place IoT devices on a guest network or separate segment if your router supports it.") },
          { title: text("Păstrează accesul necesar", "Keep necessary access"), body: text("Verifică dacă telefonul mai poate controla dispozitivele și dacă funcțiile locale continuă să meargă.", "Check that your phone can still control devices and that local features continue to work.") },
          { title: text("Revizuiește lista lunar", "Review the list monthly"), body: text("Elimină dispozitivele necunoscute și verifică actualizările, conturile și permisiunile.", "Remove unknown devices and review updates, accounts, and permissions.") },
        ],
      },
    ],
    takeaways: [text("Schimbă parola implicită și instalează actualizările.", "Change default passwords and install updates."), text("Separă dispozitivele IoT de echipamentele cu date sensibile.", "Separate IoT devices from equipment holding sensitive data."), text("Verifică ce date colectează și ce funcții remote sunt active.", "Review what data is collected and which remote features are enabled.")],
    quiz: [
      { prompt: text("Ce câștigi printr-o rețea IoT separată?", "What does a separate IoT network provide?"), options: [text("Dispozitivele au baterie mai bună", "Devices get better battery life"), text("Limitezi accesul lor către celelalte echipamente", "You limit their access to other devices"), text("Nu mai trebuie actualizate", "They no longer need updates")], answer: 1, explanation: text("Separarea reduce raza de acțiune a unui dispozitiv compromis.", "Segmentation limits the reach of a compromised device.") },
      { prompt: text("Ce verifici înainte să cumperi un dispozitiv IoT?", "What should you check before buying an IoT device?"), options: [text("Doar culoarea carcasei", "Only the case color"), text("Politica de actualizări și perioada de suport", "Its update policy and support period"), text("Dacă are cât mai multe funcții remote", "Whether it has as many remote features as possible")], answer: 1, explanation: text("Actualizările și suportul contează pentru remedierea vulnerabilităților.", "Updates and support matter for fixing vulnerabilities.") },
      { prompt: text("Ce faci cu accesul remote de care nu ai nevoie?", "What should you do with remote access you do not need?"), options: [text("Îl dezactivezi", "Disable it"), text("Îl publici pe rețele sociale", "Post it on social media"), text("Folosești parola implicită", "Keep the default password")], answer: 0, explanation: text("Dezactivarea funcțiilor nefolosite reduce suprafața de atac.", "Disabling unused features reduces the attack surface.") },
      { prompt: text("Ce verifici înainte de a cumpăra un dispozitiv conectat?", "What should you check before buying a connected device?"), options: [text("Doar numărul de funcții", "Only the number of features"), text("Perioada de suport și actualizările", "Support period and updates"), text("Dacă parola implicită e publicată", "Whether the default password is published")], answer: 1, explanation: text("Un produs fără suport poate rămâne vulnerabil după ce apar probleme noi.", "A product without support may remain vulnerable as new issues are found.") },
      { prompt: text("Ce ar trebui să colecteze un dispozitiv smart?", "What should a smart device collect?"), options: [text("Cât mai multe date, pentru orice eventualitate", "As much data as possible, just in case"), text("Doar datele necesare funcției lui", "Only the data needed for its function"), text("Datele conturilor tale bancare", "Your banking account data")], answer: 1, explanation: text("Minimizarea datelor limitează informațiile expuse dacă un cont sau serviciu este compromis.", "Data minimization limits exposure if an account or service is compromised.") },
    ],
  },
  "password-managers": {
    keyIdea: text("Fiecare serviciu ar trebui să aibă o parolă diferită. Un manager de parole te ajută să faci asta fără să le memorezi pe toate.", "Every service should have a different password. A password manager helps you do that without memorizing them all."),
    sections: [
      {
        title: text("Cum ajunge o parolă compromisă să afecteze alte conturi?", "How can one exposed password affect other accounts?"),
        intro: text("După o breșă, atacatorii încearcă automat perechi de e-mail și parolă pe alte servicii. Metoda se numește credential stuffing.", "After a breach, attackers automatically try exposed email and password pairs on other services. This is called credential stuffing."),
        cards: [
          { title: text("O breșă", "One breach"), body: text("Datele de conectare sunt expuse într-un serviciu pe care îl folosești.", "Sign-in details are exposed from a service you use.") },
          { title: text("Încercări automate", "Automated attempts"), body: text("Aceeași parolă este testată pe e-mail, magazine, jocuri și rețele sociale.", "The same password is tried on email, stores, games, and social networks.") },
          { title: text("Unicitatea oprește propagarea", "Unique passwords stop the spread"), body: text("O parolă unică limitează breșa la serviciul afectat.", "A unique password limits the breach to the affected service.") },
        ],
      },
      {
        title: text("Ce face un manager de parole?", "What does a password manager do?"),
        intro: text("Un manager păstrează credențialele într-un seif criptat și poate genera parole lungi, aleatorii și diferite pentru fiecare cont.", "A password manager stores credentials in an encrypted vault and can generate long, random, unique passwords for each account."),
        cards: [
          { title: text("O singură parolă principală", "One master password"), body: text("Memorezi o parolă principală puternică și activezi MFA pentru seif.", "Memorize one strong master password and enable MFA for the vault.") },
          { title: text("Autocompletare atentă", "Careful autofill"), body: text("Autocompletarea pe domeniul potrivit te poate ajuta să observi paginile false. Verifică totuși adresa site-ului.", "Autofill on the right domain can help spot fake pages. Still check the website address.") },
          { title: text("Recuperare și export", "Recovery and export"), body: text("Înțelege cum îți recuperezi seiful și păstrează o copie de rezervă protejată dacă serviciul o permite.", "Understand how to recover your vault and keep a protected backup if the service supports it.") },
        ],
      },
      {
        title: text("Migrează fără să te blochezi", "Migrate without locking yourself out"),
        intro: text("Începe cu conturile care pot reseta sau afecta celelalte: e-mail, bancă, contul operatorului și conturile principale.", "Start with accounts that can reset or affect others: email, banking, carrier, and primary accounts."),
        layout: "steps",
        cards: [
          { title: text("Instalează din sursa oficială", "Install from the official source"), body: text("Alege un manager cu documentație clară, actualizări regulate și recuperare potrivită nevoilor tale.", "Choose a manager with clear documentation, regular updates, and recovery options that fit your needs.") },
          { title: text("Schimbă parolele reutilizate", "Replace reused passwords"), body: text("Generează parole unice pentru conturile importante și activează MFA unde este disponibil.", "Generate unique passwords for important accounts and enable MFA where available.") },
          { title: text("Testează recuperarea", "Test recovery"), body: text("Verifică faptul că poți accesa seiful și codurile de recuperare de pe un al doilea dispozitiv.", "Confirm you can access the vault and recovery codes from a second device.") },
        ],
      },
      {
        title: text("Dacă ai găsit o parolă expusă", "If you find an exposed password"),
        intro: text("Schimbă parola pe serviciul afectat și pe orice alt cont unde ai reutilizat-o. Folosește doar site-uri oficiale pentru verificări.", "Change the password on the affected service and anywhere else you reused it. Use official services for exposure checks."),
        cards: [
          { title: text("Schimb-o imediat", "Change it promptly"), body: text("Începe cu e-mailul și conturile financiare. Nu refolosi parola veche cu mici variații.", "Start with email and financial accounts. Do not reuse the old password with small changes.") },
          { title: text("Închide sesiunile", "End active sessions"), body: text("Deconectează dispozitivele necunoscute și verifică adresa și numărul pentru recuperare.", "Sign out unknown devices and check your recovery email and phone number.") },
          { title: text("Activează MFA", "Enable MFA"), body: text("Adaugă un al doilea factor și păstrează codurile de recuperare în afara seifului principal.", "Add a second factor and keep recovery codes outside the primary vault.") },
        ],
      },
      {
        title: text("Atacatorii folosesc mai multe metode", "Attackers use more than one method"),
        intro: text("Parolele pot fi ghicite, furate sau încercate automat. O parolă lungă ajută, dar unicitatea și MFA reduc riscuri diferite.", "Passwords may be guessed, stolen, or tried automatically. Length helps, but uniqueness and MFA address different risks."),
        cards: [
          { title: text("Brute force și dicționar", "Brute force and dictionary attacks"), body: text("Încercările automate folosesc parole comune și variante previzibile. Lungimea și aleatorietatea le fac mai greu de ghicit.", "Automated attempts use common passwords and predictable variations. Length and randomness make them harder to guess.") },
          { title: text("Credential stuffing", "Credential stuffing"), body: text("Perechi de date furate într-o breșă sunt încercate pe alte servicii. Parolele unice opresc reutilizarea.", "Credentials stolen in one breach are tried on other services. Unique passwords stop reuse.") },
          { title: text("Phishing și keylogging", "Phishing and keylogging"), body: text("O pagină falsă poate captura ce tastezi; malware-ul poate înregistra apăsările. Verifică domeniul și păstrează dispozitivul actualizat.", "A fake page may capture what you type; malware may record keystrokes. Check the domain and keep your device updated.") },
        ],
      },
      {
        title: text("O parolă puternică trebuie să fie unică", "A strong password must also be unique"),
        intro: text("O parolă lungă, greu de ghicit și folosită o singură dată limitează atât ghicirea, cât și propagarea unei breșe.", "A long, hard-to-guess password used only once limits both guessing and the spread of a breach."),
        cards: [
          { title: text("Folosește generatorul", "Use the generator"), body: text("Lasă managerul să creeze parole aleatorii. Nu porni de la nume, aniversări sau modele de tastatură.", "Let the manager create random passwords. Avoid names, birthdays, and keyboard patterns.") },
          { title: text("Fraza de acces", "Passphrase"), body: text("Pentru parola principală, alege o frază suficient de lungă și greu de ghicit, pe care nu ai mai folosit-o.", "For the master password, choose a long, hard-to-guess passphrase you have never used elsewhere.") },
          { title: text("Evită variațiile mici", "Avoid small variations"), body: text("Adăugarea unei cifre sau schimbarea unei litere nu face sigură o parolă deja expusă.", "Adding a digit or changing one letter does not make an exposed password safe.") },
        ],
      },
      {
        title: text("Alege managerul cu grijă", "Choose a password manager carefully"),
        intro: text("Seiful devine important, deci verifică securitatea, recuperarea și modul în care îl vei folosi zi de zi.", "The vault becomes important, so review its security, recovery, and how you will use it day to day."),
        cards: [
          { title: text("Aplicație autentică", "Authentic app"), body: text("Descarcă aplicația din magazinul sau site-ul oficial și verifică editorul înainte să imporți parole.", "Download from the official store or site and verify the publisher before importing passwords.") },
          { title: text("Recuperare realistă", "Practical recovery"), body: text("Înțelege ce se întâmplă dacă uiți parola principală sau pierzi telefonul. Păstrează codurile de recuperare separat.", "Understand what happens if you forget the master password or lose your phone. Store recovery codes separately.") },
          { title: text("Browser sau manager dedicat?", "Browser or dedicated manager?"), body: text("Managerul browserului poate fi potrivit pentru unii utilizatori. Un manager dedicat poate oferi partajare, audit și funcții pe mai multe platforme. Alege unul pe care îl vei folosi consecvent.", "A browser manager may suit some users. A dedicated manager may add sharing, audits, and cross-platform tools. Choose one you will use consistently.") },
        ],
      },
      {
        title: text("Exercițiu: plan de migrare în 20 de minute", "Exercise: a 20-minute migration plan"),
        intro: text("Nu trebuie să schimbi toate parolele într-o singură sesiune. Începe cu serviciile care pot reseta sau afecta celelalte conturi.", "You do not need to change every password in one sitting. Start with services that can reset or affect other accounts."),
        layout: "steps",
        cards: [
          { title: text("Adaugă e-mailul și banca", "Add email and banking"), body: text("Salvează parolele actuale în seif și verifică datele de recuperare.", "Save current passwords in the vault and verify recovery details.") },
          { title: text("Înlocuiește reutilizările", "Replace reused passwords"), body: text("Generează câte o parolă unică pentru fiecare serviciu și activează MFA.", "Generate a unique password for each service and enable MFA.") },
          { title: text("Verifică accesul", "Check access"), body: text("Conectează-te de pe un al doilea dispozitiv și confirmă că poți accesa seiful și codurile de recuperare.", "Sign in from a second device and confirm you can access the vault and recovery codes.") },
        ],
      },
    ],
    takeaways: [text("Folosește o parolă unică pentru fiecare cont.", "Use a unique password for every account."), text("Protejează seiful cu o parolă principală puternică și MFA.", "Protect the vault with a strong master password and MFA."), text("Schimbă parolele expuse și verifică sesiunile active.", "Change exposed passwords and review active sessions.")],
    quiz: [
      { prompt: text("Ce este credential stuffing?", "What is credential stuffing?"), options: [text("Testarea automată a parolelor expuse pe alte servicii", "Automatically trying exposed passwords on other services"), text("Criptarea backupurilor", "Encrypting backups"), text("Un tip de passkey", "A type of passkey")], answer: 0, explanation: text("Atacatorii încearcă perechi de credențiale furate pe alte site-uri.", "Attackers try stolen credential pairs on other websites.") },
      { prompt: text("De ce să folosești parole diferite?", "Why use different passwords?"), options: [text("Ca să le poți scrie mai repede", "So you can type them faster"), text("Ca o breșă să nu expună automat și alte conturi", "So one breach does not automatically expose other accounts"), text("Ca să dezactivezi MFA", "So you can disable MFA")], answer: 1, explanation: text("Unicitatea limitează impactul unei breșe la acel serviciu.", "Uniqueness limits a breach’s impact to that service.") },
      { prompt: text("Ce protejează seiful managerului de parole?", "What helps protect a password vault?"), options: [text("O parolă principală puternică și MFA", "A strong master password and MFA"), text("O parolă reutilizată", "A reused password"), text("Dezactivarea actualizărilor", "Turning off updates")], answer: 0, explanation: text("Parola principală și al doilea factor sunt protecții importante pentru seif.", "The master password and a second factor are important vault protections.") },
      { prompt: text("Ce face credential stuffing-ul posibil?", "What makes credential stuffing possible?"), options: [text("Reutilizarea aceleiași parole pe servicii diferite", "Reusing the same password across services"), text("Folosirea unui passkey", "Using a passkey"), text("Activarea MFA", "Enabling MFA")], answer: 0, explanation: text("Atacatorii încearcă date expuse de pe o platformă pe alte platforme.", "Attackers try credentials exposed on one platform on other platforms.") },
      { prompt: text("Ce faci dacă parola de e-mail a fost expusă?", "What should you do if your email password was exposed?"), options: [text("O schimbi și verifici sesiunile și recuperarea", "Change it and review sessions and recovery"), text("Aștepți să primești altă alertă", "Wait for another alert"), text("O reutilizezi cu o cifră diferită", "Reuse it with a different digit")], answer: 0, explanation: text("E-mailul poate fi folosit pentru resetarea altor conturi, deci verifică și accesul activ.", "Email can reset other accounts, so review active access too.") },
    ],
  },
  "sim-swap": {
    keyIdea: text("Numărul de telefon poate deveni o cheie de recuperare pentru multe conturi. Dacă altcineva îl preia, codurile SMS pot ajunge la atacator.", "Your phone number can become a recovery key for many accounts. If someone takes it over, SMS codes may reach the attacker."),
    sections: [
      {
        title: text("Ce este SIM Swap?", "What is a SIM swap?"),
        intro: text("Atacatorul convinge sau păcălește operatorul să transfere numărul tău pe un SIM ori eSIM pe care îl controlează.", "An attacker tricks or persuades your carrier to move your number to a SIM or eSIM they control."),
        cards: [
          { title: text("Obține informații", "Gather information"), body: text("Poate folosi date furate, phishing sau inginerie socială pentru a imita titularul contului.", "They may use stolen data, phishing, or social engineering to impersonate the account holder.") },
          { title: text("Cere transferul", "Request a transfer"), body: text("Operatorul mută numărul, iar telefonul tău poate pierde brusc serviciul mobil.", "The carrier moves the number, and your phone may suddenly lose cellular service.") },
          { title: text("Încearcă să preia conturi", "Try to take over accounts"), body: text("Codurile SMS și apelurile de recuperare ajung la SIM-ul nou. Apoi pot urma încercări de resetare a conturilor.", "SMS codes and recovery calls reach the new SIM. Account-reset attempts may follow.") },
        ],
      },
      {
        title: text("Semne de alarmă", "Warning signs"),
        intro: text("Pierderea semnalului nu dovedește singură un SIM Swap, dar o întrerupere neașteptată merită verificată rapid.", "Losing service alone does not prove a SIM swap, but an unexpected outage deserves a quick check."),
        cards: [
          { title: text("Telefonul pierde serviciul", "Your phone loses service"), body: text("Nu mai poți suna sau primi mesaje deși alte persoane din zonă au semnal.", "You cannot call or text even though others nearby have service.") },
          { title: text("Alerte de cont", "Account alerts"), body: text("Primești notificări despre schimbări de SIM, parole sau autentificări pe care nu le-ai cerut.", "You receive alerts about SIM changes, passwords, or sign-ins you did not request.") },
          { title: text("Verifică înainte să concluzionezi", "Verify before concluding"), body: text("Pot exista și avarii de rețea. Contactează operatorul de pe alt telefon și cere verificarea contului.", "Network outages can also happen. Contact your carrier from another phone and ask them to check your account.") },
        ],
      },
      {
        title: text("Redu dependența de numărul de telefon", "Reduce reliance on your phone number"),
        intro: text("Protejează canalul de la care pornește recuperarea și cere operatorului protecțiile disponibile pentru transferul numărului.", "Protect the recovery channel and ask your carrier what safeguards are available for number transfers."),
        layout: "steps",
        cards: [
          { title: text("Activează un PIN de operator", "Set a carrier account PIN"), body: text("Folosește un cod unic și întreabă operatorul dacă oferă blocare suplimentară la portare sau schimbarea SIM-ului.", "Use a unique code and ask whether the carrier offers extra port-out or SIM-change protection.") },
          { title: text("Mută MFA de pe SMS", "Move MFA away from SMS"), body: text("Preferă passkeys, chei de securitate sau aplicații de autentificare pentru conturile importante.", "Prefer passkeys, security keys, or authenticator apps for important accounts.") },
          { title: text("Securizează e-mailul", "Secure your email"), body: text("Folosește MFA rezistent la phishing și păstrează metodele de recuperare actuale.", "Use phishing-resistant MFA and keep recovery methods up to date.") },
        ],
      },
      {
        title: text("Dacă suspectezi un transfer fraudulos", "If you suspect a fraudulent transfer"),
        intro: text("Începe de pe un dispozitiv sigur. Contactează operatorul și banca în paralel dacă sunt implicate conturi financiare.", "Start from a trusted device. Contact your carrier and bank in parallel if financial accounts may be involved."),
        cards: [
          { title: text("Sună operatorul", "Call your carrier"), body: text("Cere blocarea transferului neautorizat și restabilirea numărului pe SIM-ul tău.", "Ask them to stop the unauthorized transfer and restore your number to your SIM.") },
          { title: text("Protejează e-mailul și banca", "Protect email and banking"), body: text("Schimbă parolele compromise, închide sesiunile și contactează banca dacă observi activitate neobișnuită.", "Change exposed passwords, end sessions, and contact your bank if you see unusual activity.") },
          { title: text("Păstrează dovezile", "Keep evidence"), body: text("Notează orele alertelor și păstrează mesajele operatorului pentru raportarea incidentului.", "Record alert times and keep carrier messages for incident reporting.") },
        ],
      },
      {
        title: text("Cum pregătesc atacatorii transferul?", "How do attackers prepare a transfer?"),
        intro: text("Preluarea numărului poate începe cu informații obținute din mai multe locuri. Detaliile publice nu sunt secrete de autentificare.", "A number takeover may begin with information gathered from several places. Public details are not authentication secrets."),
        cards: [
          { title: text("Phishing", "Phishing"), body: text("Un mesaj fals poate cere datele contului de operator sau un cod de verificare.", "A fake message may ask for carrier-account details or a verification code.") },
          { title: text("Inginerie socială", "Social engineering"), body: text("Cineva poate încerca să convingă serviciul de asistență că este titularul numărului.", "Someone may try to convince customer support they own the number.") },
          { title: text("Date expuse", "Exposed personal data"), body: text("Informațiile din breșe și postările publice pot ajuta la construirea unei povești credibile.", "Breach data and public posts can help create a convincing story.") },
        ],
      },
      {
        title: text("Cere protecții de la operator", "Ask your carrier for safeguards"),
        intro: text("Disponibilitatea diferă între operatori. Verifică direct ce controale pot bloca portarea sau schimbarea SIM-ului fără acord.", "Options vary by carrier. Ask directly which controls can block a port-out or SIM change without your approval."),
        cards: [
          { title: text("PIN sau parolă de cont", "Account PIN or password"), body: text("Folosește un cod unic pentru relația cu operatorul și nu îl comunica într-un apel nesolicitat.", "Use a unique code for your carrier account and do not share it in an unsolicited call.") },
          { title: text("Blocare la portare", "Port-out protection"), body: text("Întreabă dacă poți activa un blocaj sau o verificare suplimentară înainte de transferul numărului.", "Ask whether you can enable a lock or extra verification before a number transfer.") },
          { title: text("Alerte de modificare", "Change alerts"), body: text("Activează notificările pentru schimbări de SIM, portare și actualizarea datelor de cont.", "Enable alerts for SIM changes, port-outs, and account-detail updates.") },
        ],
      },
      {
        title: text("SIM fizic, eSIM și recuperare", "Physical SIM, eSIM, and recovery"),
        intro: text("eSIM-ul schimbă forma cartelei, nu elimină riscul de transfer neautorizat. Contează verificările operatorului și securitatea contului asociat.", "An eSIM changes the form of the SIM, not the risk of an unauthorized transfer. Carrier checks and account security still matter."),
        cards: [
          { title: text("Nu presupune că eSIM e imun", "Do not assume eSIM is immune"), body: text("Un număr poate fi transferat și către un eSIM dacă procesul operatorului este abuzat.", "A number can also be moved to an eSIM if the carrier’s process is abused.") },
          { title: text("Protejează contul operatorului", "Secure the carrier account"), body: text("Folosește o parolă unică, MFA dacă există și date de recuperare pe care le controlezi.", "Use a unique password, MFA if available, and recovery details you control.") },
          { title: text("Răspunde în paralel", "Respond in parallel"), body: text("Dacă sunt în joc bani sau conturi importante, contactează operatorul și banca fără să aștepți recuperarea numărului.", "If money or important accounts are at risk, contact your carrier and bank without waiting to recover the number.") },
        ],
      },
    ],
    takeaways: [text("Nu folosi SMS ca singura protecție pentru conturile importante.", "Do not rely on SMS as the only protection for important accounts."), text("Cere operatorului măsuri anti-transfer neautorizat.", "Ask your carrier about unauthorized-transfer safeguards."), text("La pierderea bruscă a semnalului, verifică situația de pe alt telefon.", "If service suddenly disappears, verify the situation from another phone.")],
    quiz: [
      { prompt: text("Ce se întâmplă într-un SIM Swap?", "What happens in a SIM swap?"), options: [text("Numărul este transferat pe un SIM controlat de altcineva", "The number is moved to a SIM controlled by someone else"), text("Telefonul instalează o actualizare", "The phone installs an update"), text("Cartela se blochează după prea multe PIN-uri", "The SIM locks after too many PIN attempts")], answer: 0, explanation: text("Atacatorul încearcă să preia numărul prin transferul către un SIM nou.", "The attacker tries to take over the number by moving it to a new SIM.") },
      { prompt: text("Pierderea semnalului confirmă automat un atac?", "Does loss of service automatically confirm an attack?"), options: [text("Da, întotdeauna", "Yes, always"), text("Nu; verifică și posibilitatea unei avarii", "No; also check for a network outage"), text("Da, dacă bateria e încărcată", "Yes, if the battery is charged")], answer: 1, explanation: text("Pot exista avarii; contactează operatorul de pe alt telefon pentru verificare.", "Outages can happen; contact your carrier from another phone to verify.") },
      { prompt: text("Ce metodă reduce dependența de SMS?", "Which method reduces reliance on SMS?"), options: [text("Passkey sau aplicație de autentificare", "A passkey or authenticator app"), text("Aceeași parolă peste tot", "The same password everywhere"), text("Dezactivarea alertelor", "Turning off alerts")], answer: 0, explanation: text("Passkeys și aplicațiile de autentificare nu depind de transferul numărului.", "Passkeys and authenticator apps do not depend on transferring your phone number.") },
      { prompt: text("Ce informație nu ar trebui oferită într-un apel nesolicitat?", "What should you not share in an unsolicited call?"), options: [text("Codul PIN al contului de operator", "Your carrier-account PIN"), text("Modelul telefonului", "Your phone model"), text("Culoarea carcasei", "Your case color")], answer: 0, explanation: text("Codurile de verificare și PIN-urile nu trebuie comunicate unui apelant neconfirmat.", "Verification codes and PINs should not be shared with an unverified caller.") },
      { prompt: text("Ce faci dacă bănuiești un SIM Swap și ai conturi bancare legate de număr?", "What should you do if you suspect a SIM swap and banking accounts use that number?"), options: [text("Aștepți până revine semnalul", "Wait until service returns"), text("Contactezi operatorul și banca de pe alt dispozitiv", "Contact the carrier and bank from another device"), text("Trimiți codurile primite", "Send any codes you receive")], answer: 1, explanation: text("Contactele paralele pot opri transferul și proteja conturile financiare mai repede.", "Parallel contact can stop the transfer and protect financial accounts sooner.") },
    ],
  },
  "software-supply-chain": {
    keyIdea: text("O aplicație depinde de mai mult decât codul scris de echipa ei. Bibliotecile, conturile de dezvoltator și procesul de actualizare fac parte din lanțul de încredere.", "An application depends on more than the code its team writes. Libraries, developer accounts, and the update process are all part of its trust chain."),
    sections: [
      {
        title: text("Cum se propagă riscul?", "How does risk travel?"),
        intro: text("Aplicațiile moderne folosesc pachete externe și servicii de build. O componentă compromisă poate ajunge la mulți utilizatori printr-o actualizare aparent normală.", "Modern applications use external packages and build services. A compromised component can reach many users through an apparently normal update."),
        cards: [
          { title: text("Dependențe", "Dependencies"), body: text("Bibliotecile economisesc timp, dar fiecare adaugă cod și un furnizor de care proiectul depinde.", "Libraries save time, but each adds code and a supplier the project depends on.") },
          { title: text("Pachete imitate", "Imitated packages"), body: text("Typosquatting folosește nume foarte asemănătoare cu cele ale pachetelor legitime.", "Typosquatting uses names that closely resemble legitimate packages.") },
          { title: text("Build și actualizări", "Builds and updates"), body: text("Un cont compromis sau un proces de build nesecurizat poate altera ceea ce ajunge la utilizator.", "A compromised account or insecure build process can alter what reaches users.") },
        ],
      },
      {
        title: text("Ce poate verifica un utilizator?", "What can an everyday user check?"),
        intro: text("Instalează doar din surse oficiale și fii atent la cereri neobișnuite de permisiuni sau la schimbări bruște de comportament.", "Install only from official sources and watch for unusual permission requests or sudden behavior changes."),
        cards: [
          { title: text("Sursa", "The source"), body: text("Verifică numele editorului și domeniul înainte să descarci sau să actualizezi o aplicație.", "Check the publisher name and domain before downloading or updating an app.") },
          { title: text("Permisiunile", "Permissions"), body: text("Întreabă-te dacă accesul cerut este necesar pentru funcția pe care o folosești.", "Ask whether the requested access is necessary for the feature you use.") },
          { title: text("Alertele credibile", "Credible advisories"), body: text("Dacă apare o avertizare oficială, urmează instrucțiunile editorului sau ale administratorului IT.", "When an official advisory appears, follow the publisher’s or IT administrator’s instructions.") },
        ],
      },
      {
        title: text("Practici utile pentru dezvoltatori", "Useful practices for developers"),
        intro: text("Nu este suficient să verifici codul aplicației: trebuie să știi ce componente și procese au contribuit la livrare.", "Reviewing application code is not enough: you also need to know which components and processes contributed to the release."),
        layout: "steps",
        cards: [
          { title: text("Controlează dependențele", "Control dependencies"), body: text("Folosește surse de încredere, versiuni revizuite și lockfile-uri păstrate în controlul versiunilor.", "Use trusted sources, reviewed versions, and lockfiles kept under version control.") },
          { title: text("Limitează accesul", "Limit access"), body: text("Activează MFA pentru conturile de publicare și oferă tokenurilor doar permisiunile strict necesare.", "Enable MFA on publishing accounts and give tokens only the permissions they need.") },
          { title: text("Păstrează proveniența", "Preserve provenance"), body: text("Un SBOM inventariază componentele. Semnăturile și logurile de build ajută la verificarea provenienței.", "An SBOM inventories components. Signatures and build logs help verify provenance.") },
        ],
      },
      {
        title: text("Când suspectezi o componentă compromisă", "When you suspect a compromised component"),
        intro: text("Nu ignora avertizarea și nu instala versiuni din surse neoficiale. Verifică exact produsul și versiunea menționate.", "Do not ignore the advisory or install versions from unofficial sources. Check the exact product and version involved."),
        cards: [
          { title: text("Oprește folosirea dacă este necesar", "Stop using it if needed"), body: text("Urmează recomandarea oficială pentru dezactivare, actualizare sau eliminare.", "Follow official guidance on disabling, updating, or removing the component.") },
          { title: text("Rotește secretele expuse", "Rotate exposed secrets"), body: text("Dacă un token sau o cheie ar fi putut fi accesată, revoc-o și generează una nouă.", "If a token or key may have been exposed, revoke it and create a new one.") },
          { title: text("Verifică sistemul", "Review the system"), body: text("Consultă echipa de securitate sau administratorul înainte să reconstruiești și să redistribui aplicația.", "Consult your security team or administrator before rebuilding and redistributing the application.") },
        ],
      },
      {
        title: text("Cum poate fi atacat lanțul?", "How can the supply chain be attacked?"),
        intro: text("Atacatorii pot viza pachetul, contul care îl publică sau infrastructura care construiește și distribuie produsul.", "Attackers may target a package, the account that publishes it, or the infrastructure that builds and distributes a product."),
        cards: [
          { title: text("Typosquatting", "Typosquatting"), body: text("Un pachet folosește un nume foarte asemănător cu cel legitim și mizează pe o greșeală de tastare.", "A package uses a name very similar to a legitimate one and relies on a typing mistake.") },
          { title: text("Dependency confusion", "Dependency confusion"), body: text("Un sistem poate prelua din registrul public un pachet cu același nume ca unul intern, dacă sursele nu sunt configurate clar.", "A system may pull a public package with the same name as an internal one if package sources are not clearly configured.") },
          { title: text("Cont sau build compromis", "Compromised account or build"), body: text("Un token furat ori o conductă CI/CD nesecurizată poate modifica pachetul sau artefactul livrat.", "A stolen token or insecure CI/CD pipeline can alter a package or shipped artifact.") },
        ],
      },
      {
        title: text("Cum verifici proveniența", "How to check provenance"),
        intro: text("Nicio verificare izolată nu dovedește că software-ul este sigur. Combinația dintre sursă, versiune, integritate și procesul de build oferă o imagine mai bună.", "No single check proves software is safe. Combining source, version, integrity, and build-process checks gives a stronger picture."),
        cards: [
          { title: text("Lockfile", "Lockfile"), body: text("Fișierul de blocare fixează versiunile rezolvate, astfel încât instalările repetate să folosească aceleași dependențe revizuite.", "A lockfile pins resolved versions so repeated installs use the same reviewed dependencies.") },
          { title: text("Hash și semnătură", "Hash and signature"), body: text("Compară hash-ul doar cu o valoare de referință obținută dintr-o sursă de încredere. Hash-ul confirmă integritatea, nu faptul că autorul este legitim.", "Compare a hash only with a trusted reference. A hash checks integrity, not whether the author is legitimate.") },
          { title: text("SBOM", "SBOM"), body: text("Inventarul componentelor ajută echipa să afle ce produse folosesc o bibliotecă atunci când apare o vulnerabilitate.", "A component inventory helps a team identify which products use a library when a vulnerability is disclosed.") },
        ],
      },
      {
        title: text("Ce ne învață incidentele reale", "What real incidents teach us"),
        intro: text("Atacurile supply chain pot compromite etape diferite. Câteva incidente cunoscute arată de ce trebuie protejat întregul proces.", "Supply-chain attacks can compromise different stages. A few well-known incidents show why the entire process needs protection."),
        cards: [
          { title: text("SolarWinds · 2020", "SolarWinds · 2020"), body: text("Compromiterea procesului de build a afectat actualizări distribuite pentru produsul Orion. Lecția: protejează buildul și distribuția.", "A compromised build process affected updates distributed for Orion. Lesson: protect build and distribution systems.") },
          { title: text("Codecov · 2021", "Codecov · 2021"), body: text("Un script dintr-un instrument de dezvoltare a expus secrete din unele medii. Lecția: tratează scripturile și tokenurile ca acces sensibil.", "A script in a development tool exposed secrets from some environments. Lesson: treat scripts and tokens as sensitive access.") },
          { title: text("XZ Utils · 2024", "XZ Utils · 2024"), body: text("O tentativă de introducere a unei funcții malițioase într-o componentă open-source a fost descoperită înaintea impactului extins. Lecția: popularitatea nu înlocuiește revizuirea.", "An attempt to add malicious behavior to an open-source component was found before wider impact. Lesson: popularity does not replace review.") },
        ],
      },
    ],
    takeaways: [text("Verifică sursa și versiunea componentelor.", "Check component sources and versions."), text("Protejează conturile și tokenurile de build cu MFA și permisiuni minime.", "Protect build accounts and tokens with MFA and least privilege."), text("Păstrează inventarul componentelor și verifică alertele oficiale.", "Keep a component inventory and review official advisories.")],
    quiz: [
      { prompt: text("Ce inventariază un SBOM?", "What does an SBOM inventory?"), options: [text("Componentele software folosite de un produs", "The software components used by a product"), text("Conturile clienților", "Customer accounts"), text("Parolele din browser", "Browser passwords")], answer: 0, explanation: text("SBOM înseamnă Software Bill of Materials: lista componentelor software.", "SBOM means Software Bill of Materials: an inventory of software components.") },
      { prompt: text("Ce descrie typosquatting-ul?", "What does typosquatting describe?"), options: [text("Un pachet cu nume asemănător unuia legitim", "A package with a name resembling a legitimate one"), text("O copie offline", "An offline backup"), text("O cheie de securitate FIDO", "A FIDO security key")], answer: 0, explanation: text("Numele apropiat poate păcăli dezvoltatorii să instaleze pachetul greșit.", "A similar name can trick developers into installing the wrong package.") },
      { prompt: text("Ce faci cu un token de build despre care suspectezi că a fost expus?", "What should you do with a build token you suspect was exposed?"), options: [text("Îl lași activ", "Leave it active"), text("Îl revoci și creezi unul nou", "Revoke it and create a new one"), text("Îl publici în repository", "Publish it in the repository")], answer: 1, explanation: text("Revocarea limitează folosirea ulterioară a secretului compromis.", "Revocation limits further use of a compromised secret.") },
      { prompt: text("Ce rol are un lockfile?", "What is a lockfile for?"), options: [text("Fixează versiunile dependențelor rezolvate", "Pins the resolved dependency versions"), text("Stochează parolele utilizatorilor", "Stores user passwords"), text("Înlocuiește testarea aplicației", "Replaces application testing")], answer: 0, explanation: text("Lockfile-ul face instalările reproductibile și permite revizuirea versiunilor exacte.", "A lockfile makes installs reproducible and lets teams review exact versions.") },
      { prompt: text("Ce poate confirma un hash verificat față de o sursă de încredere?", "What can a hash checked against a trusted source confirm?"), options: [text("Integritatea fișierului față de valoarea așteptată", "The file’s integrity against the expected value"), text("Că fișierul nu conține malware", "That the file contains no malware"), text("Că autorul este întotdeauna legitim", "That the author is always legitimate")], answer: 0, explanation: text("Hashul potrivit confirmă că fișierul corespunde referinței; nu dovedește singur că sursa este sigură.", "A matching hash shows the file matches the reference; it does not prove the source is safe by itself.") },
    ],
  },
};
