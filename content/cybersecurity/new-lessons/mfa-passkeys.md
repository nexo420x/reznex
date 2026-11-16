Nivel: Începător – Intermediar Durată estimată: 25–35 de minute

## **INTRODUCERE: DE CE NU MAI ESTE SUFICIENTĂ O PAROLĂ?**

Gândește-te la câte conturi folosești într-o zi obișnuită: e-mail,
rețele sociale, aplicații bancare, magazine online, platforme de lucru
sau conturi de jocuri.

Toate aceste conturi conțin informații personale. Unele au fotografii,
conversații și documente, iar altele pot oferi acces la bani sau la date
importante.

În mod tradițional, accesul la un cont se face prin introducerea unei
adrese de e-mail și a unei parole. Problema este că parola nu mai
reprezintă întotdeauna o protecție suficientă.

O parolă poate ajunge în mâinile unui atacator în mai multe moduri: -
Poți introduce datele de autentificare pe un site fals, care imită o
platformă cunoscută.

- Un serviciu pe care ai un cont poate suferi o
breșă de securitate. - Poți folosi aceeași parolă pe mai multe site-uri,
iar compromiterea unuia le poate pune în pericol și pe celelalte.

- Cineva poate încerca să ghicească o parolă slabă sau să o obțină
printr-un atac automat.

Problema principală: dacă cineva îți află parola, poate încerca să se
conecteze la contul tău fără să aibă vreun contact direct cu tine.

Aici intervin MFA și passkeys. Aceste tehnologii adaugă un nivel
suplimentar de protecție și fac mult mai dificilă preluarea unui cont.

## **CE ÎNSEAMNĂ AUTENTIFICAREA MULTIFACTOR (MFA)?**

MFA vine de la Multi-Factor Authentication, adică autentificare cu mai
mulți factori.

Pe scurt, înseamnă că pentru a intra într-un cont nu este suficientă
doar parola. Trebuie să demonstrezi că ești proprietarul contului
folosind cel puțin încă un factor de autentificare.

Un exemplu simplu:

Să presupunem că vrei să intri în contul tău de e-mail. Introduci adresa
și parola corectă, dar platforma îți cere și să confirmi autentificarea
printr-o aplicație de pe telefon.

Chiar dacă un atacator a aflat parola, nu va putea intra automat în cont
dacă nu poate trece și de al doilea factor.

2.1. CELE TREI CATEGORII DE FACTORI DE AUTENTIFICARE

Există trei categorii principale:

1.  CEVA CE ȘTII O informație pe care numai tu ar trebui să o cunoști:
    parola, codul PIN sau un răspuns secret.

2.  CEVA CE AI Un dispozitiv sau un obiect aflat în posesia ta:
    telefonul, o cheie de securitate fizică sau un dispozitiv de
    autentificare.

3.  CEVA CE EȘTI O caracteristică biometrică: amprenta, recunoașterea
    facială sau, în anumite sisteme, recunoașterea irisului.

Important: doi factori înseamnă două categorii diferite, nu două parole.
De exemplu, o parolă și un cod PIN sunt ambele informații pe care le
știi și nu reprezintă, în mod normal, doi factori diferiți.

## **CUM FUNCȚIONEAZĂ MFA ÎN PRACTICĂ?**

Să luăm exemplul unui cont de e-mail protejat prin parolă și o aplicație
de autentificare.

1.  Deschizi pagina de conectare.
2.  Introduci adresa de e-mail și parola.
3.  Platforma verifică dacă datele sunt corecte.
4.  Primești o solicitare de autentificare suplimentară.
5.  Deschizi aplicația de autentificare și introduci codul temporar sau
    aprobi solicitarea.
6.  Platforma verifică și acest factor.
7.  Dacă verificările sunt corecte, primești acces la cont.

În acest fel, parola compromisă nu mai este suficientă pentru a obține
accesul.

Atenție: MFA nu face un cont imposibil de compromis. Un atacator poate
încerca să te păcălească să aprobi o autentificare, să obțină codul prin
phishing sau să exploateze o sesiune deja deschisă. De aceea, contează
foarte mult și modul în care folosești această protecție.

## **CE METODE MFA EXISTĂ ȘI CÂT DE SIGURE SUNT?**

Nu toate metodele de autentificare suplimentară oferă același nivel de
protecție.

4.1. CODURI PRIMITE PRIN SMS

După introducerea parolei, platforma trimite un cod prin SMS la numărul
tău de telefon.

Este o metodă mai bună decât folosirea exclusivă a parolei, dar are
anumite riscuri.

De exemplu, un atacator poate încerca un atac de tip SIM Swap, prin care
convinge operatorul de telefonie să transfere numărul tău pe o cartelă
SIM controlată de el. Astfel, poate primi mesajele destinate numărului
tău.

SMS-ul poate fi, de asemenea, expus unor atacuri de interceptare sau
redirecționare.

Recomandare: folosește SMS-ul dacă nu ai o alternativă mai bună, dar
preferă aplicațiile de autentificare sau passkeys atunci când platforma
le oferă.

4.2. APLICAȚII DE AUTENTIFICARE

Aplicațiile de autentificare generează coduri temporare, de obicei
formate din șase cifre, care se schimbă la intervale scurte, frecvent de
30 de secunde.

Exemple de aplicații: - Google Authenticator - Microsoft Authenticator -
2FAS - Aegis Authenticator

Avantajul este că nu depinzi de primirea unui SMS și nici de existența
semnalului telefonic pentru generarea codului.

Totuși, există un risc important: dacă introduci codul pe un site fals,
atacatorul îl poate folosi rapid pentru a încerca să intre în contul
real.

4.3. NOTIFICĂRI DE APROBARE (PUSH AUTHENTICATION)

În loc să introduci un cod, primești o notificare pe telefon și trebuie
să confirmi dacă tu încerci să te conectezi.

De exemplu, încerci să intri în contul tău de la calculator și primești
o notificare pe telefon.

Unele servicii îți cer să selectezi un număr afișat pe ecranul
calculatorului, pentru a verifica dacă solicitarea îți aparține.

Este important să nu aprobi niciodată notificări de autentificare pe
care nu le-ai solicitat. Dacă primești mai multe solicitări neașteptate,
este posibil ca cineva să încerce să-ți acceseze contul.

4.4. CHEI FIZICE DE SECURITATE

O cheie fizică de securitate este un dispozitiv pe care îl conectezi la
calculator sau îl apropii de telefon pentru a confirma identitatea.

Exemple de produse: cheile din familia YubiKey.

Acestea pot utiliza standarde precum FIDO2 și WebAuthn și oferă o
protecție foarte bună împotriva phishingului, deoarece autentificarea
este legată de domeniul site-ului legitim.

Pentru conturile foarte importante, precum e-mailul principal sau
conturile administrative, o cheie fizică poate fi o alegere excelentă.

## **CE SUNT PASSKEYS ȘI DE CE REPREZINTĂ UN PAS ÎNAINTE?**

Până acum am discutat despre parole și despre metodele prin care
confirmăm că suntem proprietarii unui cont. Există însă o tehnologie
care încearcă să elimine complet necesitatea parolelor tradiționale:
passkeys.

Un passkey este o metodă modernă de autentificare care folosește
criptografia cu chei publice și private.

Poate suna complicat, dar mecanismul este destul de simplu dacă îl
privim printr-un exemplu.

Să presupunem că îți creezi un cont pe o platformă care acceptă
passkeys.

În momentul activării: - Dispozitivul tău generează o pereche de chei
criptografice. - Cheia privată rămâne protejată pe dispozitivul tău sau
într-un sistem securizat de sincronizare. - Cheia publică este transmisă
platformei. - Atunci când vrei să te conectezi, platforma verifică
răspunsul criptografic generat cu ajutorul cheii private.

Tu confirmi autentificarea folosind amprenta, recunoașterea facială sau
codul de deblocare al dispozitivului.

Cel mai important lucru: nu mai trebuie să introduci o parolă pe care un
atacator să o poată fura printr-o pagină falsă.

5.1. CUM TE PROTEJEAZĂ PASSKEYS ÎMPOTRIVA PHISHINGULUI?

Să presupunem că primești un e-mail care te trimite către un site fals,
foarte asemănător cu pagina unei platforme pe care o folosești.

Dacă utilizezi o parolă, există riscul să o introduci pe pagina falsă.
Atacatorul o poate captura și încerca să o folosească pe site-ul real.

În cazul unui passkey, autentificarea este legată criptografic de
domeniul legitim al serviciului.

Prin urmare, un passkey creat pentru site-ul real nu poate fi folosit în
mod normal pentru autentificarea pe un domeniu fals.

Acesta este unul dintre cele mai importante avantaje ale tehnologiei.

5.2. PASSKEY VERSUS PAROLĂ TRADIȚIONALĂ

Caracteristică: Parolă | Passkey - Trebuie memorată: Da | Nu - Poate fi
reutilizată: Da | Nu în același mod - Poate fi furată printr-o pagină
falsă: Da | Protejată prin legarea de domeniu - Necesită confirmare pe
dispozitiv: Nu neapărat | Da - Folosește criptografie cu chei publice și
private: Nu | Da

5.3. UNDE POȚI FOLOSI PASSKEYS?

Tot mai multe servicii oferă această metodă de autentificare. Printre
exemple se numără: - Google - Apple - Microsoft - PayPal

Disponibilitatea diferă în funcție de serviciu, dispozitiv și regiune.

## **CUM ÎȚI ACTIVEZI PROTECȚIA MFA ȘI PASSKEYS?**

Teoria este importantă, dar protecția reală începe atunci când aplici
aceste metode pe propriile conturi.

Îți recomandăm să începi cu adresa principală de e-mail. Motivul este
simplu: dacă cineva obține acces la e-mailul tău, poate încerca să
reseteze parolele multor altor conturi.

PASUL 1. ACTIVEAZĂ MFA PE CONTUL PRINCIPAL

1.  Intră direct pe site-ul oficial al serviciului.
2.  Accesează secțiunea de securitate a contului.
3.  Caută opțiunea „Verificare în doi pași”, „Two-Step Verification” sau
    „Multi-Factor Authentication”.
4.  Activează o metodă suplimentară de autentificare.
5.  Dacă este posibil, alege o aplicație de autentificare sau o cheie
    fizică de securitate.
6.  Păstrează codurile de recuperare într-un loc sigur.

PASUL 2. CONFIGUREAZĂ UN PASSKEY

Dacă serviciul permite utilizarea passkeys:

1.  Deschide setările de securitate ale contului.
2.  Caută secțiunea „Passkeys” sau „Chei de acces”.
3.  Selectează opțiunea de creare a unui passkey.
4.  Confirmă identitatea folosind mecanismul de securitate al
    dispozitivului.
5.  Testează autentificarea pentru a verifica dacă funcționează corect.

Nu șterge metodele vechi de recuperare înainte să verifici că noua
metodă funcționează și că ai o variantă de acces de rezervă.

PASUL 3. VERIFICĂ DISPOZITIVELE CONECTATE

Intră în setările contului și verifică lista dispozitivelor și
sesiunilor active.

Dacă observi: - Un dispozitiv pe care nu îl recunoști. - O autentificare
dintr-o locație neașteptată. - O sesiune pe care nu ai inițiat-o. -
Modificări ale datelor de recuperare pe care nu le-ai făcut.

Închide sesiunile suspecte, schimbă parola de pe un dispozitiv sigur și
verifică metodele de recuperare.

## **CUM ARE LOC FURTUL UNUI CONT?**

Furtul unui cont nu presupune întotdeauna spargerea unui sistem
informatic. În foarte multe cazuri, atacatorul încearcă să determine
utilizatorul să îi ofere singur accesul.

Să vedem câteva dintre cele mai întâlnite metode.

7.1. PHISHING – PAGINI FALSE DE AUTENTIFICARE

Primești un mesaj care pare să vină de la o platformă cunoscută.

Mesajul spune că trebuie să îți verifici contul urgent, altfel acesta va
fi suspendat.

Accesezi linkul, ajungi pe o pagină care imită site-ul original și
introduci adresa de e-mail și parola.

În realitate, datele ajung la atacator.

Cum te protejezi: - Nu accesa linkurile de autentificare din mesaje
neașteptate. - Verifică atent domeniul site-ului. - Folosește passkeys
atunci când sunt disponibile. - Nu comunica nimănui codurile de
autentificare.

7.2. CREDENTIAL STUFFING – FOLOSIREA PAROLELOR DEJA COMPROMISE

Această metodă este foarte eficientă atunci când oamenii folosesc
aceeași parolă pe mai multe platforme.

De exemplu:

Ai aceeași parolă pentru un magazin online și pentru contul de e-mail.
Magazinul online suferă o breșă de securitate, iar parola ta ajunge
într-o bază de date furată.

Atacatorii pot încerca automat aceleași combinații de e-mail și parolă
pe alte servicii.

Dacă parola este reutilizată, există riscul ca și celelalte conturi să
fie compromise.

Cum te protejezi:

Folosește parole diferite pentru fiecare serviciu și un manager de
parole care să le genereze și să le păstreze în siguranță.

7.3. MFA FATIGUE – BOMBARDARAREA CU SOLICITĂRI DE AUTENTIFICARE

Atacatorul a obținut deja parola victimei, dar nu poate trece de
verificarea suplimentară.

Începe să trimită numeroase solicitări de aprobare către telefonul
acesteia.

Victima primește notificări repetate și, la un moment dat, poate aproba
una doar pentru a scăpa de ele.

În acel moment, atacatorul poate obține acces.

Cum te protejezi:

Nu aproba niciodată solicitări pe care nu le-ai inițiat. Dacă primești
notificări repetate, schimbă parola și verifică activitatea contului.

7.4. SIM SWAP – PRELUAREA NUMĂRULUI DE TELEFON

Atacatorul încearcă să convingă operatorul de telefonie mobilă să
transfere numărul victimei pe o altă cartelă SIM.

Dacă reușește, poate primi SMS-uri destinate victimei, inclusiv unele
coduri de autentificare.

Acest subiect va fi analizat în detaliu în lecția 6 REZNEX.

Cum te protejezi: - Solicită operatorului măsuri suplimentare de
securizare a numărului. - Folosește o aplicație de autentificare sau o
cheie de securitate în locul SMS-ului, unde este posibil. - Contactează
imediat operatorul dacă telefonul pierde brusc semnalul fără o
explicație.

## **CE FACI DACĂ CINEVA ȚI-A FURAT CONTUL?**

Să presupunem că primești o notificare prin care ești informat că parola
contului tău a fost schimbată, deși tu nu ai făcut această modificare.

Este posibil ca cineva să fi obținut acces neautorizat.

Într-o astfel de situație, timpul contează.

PLAN DE INTERVENȚIE ÎN CAZUL UNUI CONT COMPROMIS

1.  RECUPEREAZĂ ACCESUL Folosește pagina oficială de recuperare a
    contului, accesată direct, nu prin linkuri din mesaje suspecte.

2.  SCHIMBĂ PAROLA Setează o parolă nouă, unică și puternică, de pe un
    dispozitiv sigur.

3.  ÎNCHIDE SESIUNILE ACTIVE Deconectează toate dispozitivele și
    sesiunile pe care nu le recunoști.

4.  VERIFICĂ MFA ȘI PASSKEYS Elimină metodele de autentificare adăugate
    fără permisiunea ta și configurează din nou protecția.

5.  VERIFICĂ DATELE DE RECUPERARE Asigură-te că adresa de e-mail și
    numărul de telefon asociate contului îți aparțin.

6.  VERIFICĂ ACTIVITATEA CONTULUI Caută mesaje trimise fără acordul tău,
    reguli de redirecționare a e-mailurilor și modificări suspecte.

7.  PROTEJEAZĂ ȘI CELELALTE CONTURI Dacă ai reutilizat parola
    compromisă, schimb-o și pe toate celelalte servicii unde ai
    folosit-o.

Dacă este vorba despre un cont bancar sau despre o posibilă fraudă
financiară, contactează imediat banca prin canalele sale oficiale.

## **GREȘELI FRECVENTE CARE ÎȚI POT COMPROMITE CONTURILE**

Chiar dacă ai MFA activat, anumite obiceiuri pot reduce considerabil
nivelul de protecție.

Iată câteva greșeli pe care ar trebui să le eviți:

Greșeală: Aprobi notificări necunoscute. De ce este periculoasă: Poți
autoriza accesul atacatorului.

Greșeală: Trimiți coduri MFA altor persoane. De ce este periculoasă:
Acestea pot autentifica atacatorul.

Greșeală: Folosești aceeași parolă peste tot. De ce este periculoasă:
Compromiterea unui cont le poate afecta pe celelalte.

Greșeală: Nu păstrezi codurile de recuperare. De ce este periculoasă:
Poți pierde accesul la propriul cont.

Greșeală: Ignori notificările de securitate. De ce este periculoasă:
Poți rata o tentativă de preluare.

Greșeală: Folosești SMS când există alternative mai sigure. De ce este
periculoasă: Numărul poate fi vizat prin SIM Swap.

## **RECOMANDĂRI PRACTICE PENTRU SECURIZAREA CONTURILOR**

Nu trebuie să fii specialist IT pentru a-ți proteja conturile. Câteva
măsuri aplicate consecvent pot reduce foarte mult riscul.

LISTA DE VERIFICARE REZNEX

[ ] Activează MFA pentru contul principal de e-mail. [ ] Activează MFA
pentru conturile importante. [ ] Configurează passkeys acolo unde sunt
disponibile. [ ] Folosește parole unice pentru fiecare serviciu. [ ] Nu
aproba solicitări de autentificare necunoscute. [ ] Păstrează codurile
de recuperare într-un loc sigur. [ ] Verifică periodic dispozitivele
conectate. [ ] Elimină metodele de recuperare pe care nu le mai
controlezi. [ ] Nu introduce datele de autentificare pe pagini suspecte.
[ ] Păstrează telefonul și calculatorul actualizate.

## **STUDIU DE CAZ: CUM POATE FI PRELUAT UN CONT ÎN DOAR CÂTEVA MINUTE?**

Să analizăm o situație realistă.

Andrei folosește aceeași parolă pentru mai multe servicii online. Într-o
zi, primește un e-mail care pare să vină de la platforma sa de e-mail.
Mesajul îl informează că trebuie să își confirme urgent contul.

Andrei accesează linkul și introduce parola. Pagina pare normală, dar
este falsă.

Atacatorul obține parola și încearcă să se conecteze la contul real.
Andrei primește o notificare de autentificare pe telefon, dar nu a
solicitat-o.

Pentru că nu înțelege ce se întâmplă, aprobă solicitarea.

Atacatorul intră în cont.

Ulterior, schimbă parola, modifică adresa de recuperare și încearcă să
obțină acces și la alte conturi asociate aceleiași adrese de e-mail.

CE AR FI PUTUT FACE ANDREI DIFERIT?

1.  Să verifice autenticitatea mesajului înainte de accesarea linkului.
2.  Să nu introducă parola pe o pagină suspectă.
3.  Să nu aprobe notificări de autentificare pe care nu le-a inițiat.
4.  Să utilizeze un passkey, dacă serviciul îl permite.
5.  Să folosească parole diferite pentru fiecare serviciu.

Acest exemplu arată că securitatea nu depinde doar de tehnologia
folosită, ci și de deciziile utilizatorului.

## **TEST DE VERIFICARE A CUNOȘTINȚELOR**

Răspunde la întrebările de mai jos pentru a verifica dacă informațiile
prezentate au fost înțelese.

ÎNTREBAREA 1. Ce înseamnă MFA? A. Folosirea mai multor parole pentru
același cont. B. Autentificarea folosind cel puțin doi factori diferiți.
C. Schimbarea parolei în fiecare zi.

Răspuns corect: B. Explicație: MFA presupune folosirea a cel puțin doi
factori de autentificare din categorii diferite.

ÎNTREBAREA 2. Care dintre următoarele reprezintă ceva ce ai? A. Parola
contului. B. Amprenta digitală. C. Telefonul pe care primești o
solicitare de autentificare.

Răspuns corect: C. Explicație: Telefonul sau o cheie fizică de
securitate reprezintă factori bazați pe posesie.

ÎNTREBAREA 3. Ce este un passkey? A. O parolă mai lungă. B. O metodă de
autentificare bazată pe criptografie cu chei publice și private. C. Un
cod primit prin SMS.

Răspuns corect: B. Explicație: Passkeys folosesc o pereche de chei
criptografice și sunt rezistente la phishing prin legarea autentificării
de domeniul legitim.

ÎNTREBAREA 4. Ce trebuie să faci dacă primești o solicitare MFA pe care
nu ai inițiat-o? A. Să o aprobi pentru a verifica ce se întâmplă. B. Să
o ignori și să verifici securitatea contului. C. Să trimiți codul unui
prieten.

Răspuns corect: B. Explicație: Nu aproba solicitări necunoscute.
Verifică activitatea contului și schimbă parola dacă există indicii de
compromitere.

ÎNTREBAREA 5. Ce este un atac de tip credential stuffing? A. Testarea
automată a unor combinații de autentificare furate pe alte servicii. B.
Trimiterea unui virus prin SMS. C. Blocarea unui cont prin prea multe
parole.

Răspuns corect: A. Explicație: Atacatorii reutilizează automat
combinații de utilizator și parolă obținute din breșe anterioare.

ÎNTREBAREA 6. Care este una dintre cele mai bune măsuri împotriva SIM
Swap? A. Publicarea numărului de telefon pe rețele sociale. B. Folosirea
exclusivă a SMS-ului pentru autentificare. C. Protejarea numărului la
operator și utilizarea unor metode MFA independente de SMS.

Răspuns corect: C. Explicație: Măsurile suplimentare la operator și
metodele MFA independente de numărul de telefon reduc riscul.

ÎNTREBAREA 7. De ce sunt passkeys mai rezistente la phishing? A. Pentru
că folosesc aceeași parolă peste tot. B. Pentru că autentificarea este
legată criptografic de domeniul serviciului. C. Pentru că nu necesită
niciodată un dispozitiv.

Răspuns corect: B. Explicație: Un passkey nu poate fi folosit în mod
normal pe un domeniu fals, deoarece verificarea este legată de serviciul
legitim.

## **CONCLUZIE: CE TREBUIE SĂ REȚII DIN ACEASTĂ LECȚIE?**

Protejarea conturilor online nu mai înseamnă doar alegerea unei parole
complicate. În prezent, este important să folosim mai multe metode de
verificare și să înțelegem cum încearcă atacatorii să obțină acces la
informațiile noastre.

Cele mai importante idei sunt:

-   MFA adaugă un nivel suplimentar de securitate și reduce riscul
    accesului neautorizat.
-   Passkeys reprezintă o alternativă modernă la parole și oferă
    protecție puternică împotriva phishingului.
-   Aplicațiile de autentificare sunt, în general, o alegere mai bună
    decât SMS-ul.
-   Solicitările MFA necunoscute nu trebuie aprobate niciodată.
-   Parolele reutilizate pot permite atacatorilor să compromită mai
    multe conturi.
-   Recuperarea contului trebuie configurată înainte să apară o
    problemă, nu după ce ai pierdut accesul.

Un cont bine protejat nu este neapărat un cont care nu poate fi atacat
niciodată. Este un cont pentru care ai redus riscurile, ai configurat
metode de recuperare și știi cum să reacționezi atunci când apare o
problemă.

MESAJUL FINAL REZNEX

Nu aștepta să îți fie furat contul pentru a începe să îl protejezi.
Activează autentificarea multifactor, folosește passkeys acolo unde sunt
disponibile și nu aproba niciodată o conectare pe care nu ai inițiat-o.

## **MATERIALE ȘI RESURSE SUPLIMENTARE**

Pentru cei care doresc să aprofundeze subiectul, recomandăm următoarele
resurse:

1.  CISA – Recomandări privind parolele și securitatea conturilor:
    https://www.cisa.gov/secure-our-world/use-strong-passwords

2.  FIDO Alliance – Ghid despre passkeys:
    https://fidoalliance.org/passkeys/

3.  NIST – Digital Identity Guidelines: https://pages.nist.gov/800-63-4/

4.  CISA – Recunoașterea și raportarea atacurilor de phishing:
    https://www.cisa.gov/secure-our-world/recognize-and-report-phishing
