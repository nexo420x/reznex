NIVEL ÎNCEPĂTOR–INTERMEDIAR · DURATĂ ESTIMATĂ: 40–50 MINUTE





## **Introducere**

Parola este una dintre cele mai vechi și mai utilizate metode de protejare a conturilor digitale. O folosim pentru e-mail, rețele sociale, magazine online, aplicații bancare, platforme de lucru și numeroase alte servicii.

Cu toate acestea, o parolă poate deveni o vulnerabilitate dacă este slabă, reutilizată sau păstrată în condiții nesigure.

Un atacator nu trebuie întotdeauna să spargă tehnic un sistem pentru a obține acces la un cont. Uneori este suficient să găsească o parolă publicată într-o breșă de securitate, să o ghicească sau să păcălească utilizatorul să o dezvăluie.

În această lecție vom învăța:

- cum sunt compromise parolele;
- de ce reutilizarea parolelor este periculoasă;
- ce metode folosesc atacatorii;
- cum funcționează un manager de parole;
- cum alegem și utilizăm un manager în siguranță;
- cum construim o strategie eficientă pentru protejarea conturilor.

## **1. Ce înseamnă o parolă compromisă?**

O parolă este considerată compromisă atunci când a ajuns în posesia unei persoane neautorizate sau există motive serioase să credem că nu mai este secretă.

O parolă poate fi compromisă chiar dacă utilizatorul nu observă nimic neobișnuit.

De exemplu, un site pe care ai un cont poate suferi o breșă de securitate. Datele utilizatorilor pot fi copiate și publicate sau comercializate pe internet. Dacă parola ta apare printre aceste informații, atacatorii pot încerca să o folosească și pe alte platforme.

### **Cum ajunge o parolă în mâinile atacatorilor?**


[cymulate.com](https://cymulate.com/cybersecurity-glossary/credential-compromise/)

Cele mai întâlnite situații sunt:

**1. Breșe de securitate**

Un serviciu online este compromis, iar atacatorii obțin datele unor utilizatori.

**2. Phishing**

Utilizatorul primește un mesaj sau accesează un site fals care imită o platformă cunoscută și își introduce datele de autentificare.

**3. Malware**

Un program malițios poate înregistra apăsările tastelor, poate captura informații din browser sau poate accesa date stocate pe dispozitiv.

**4. Parole slabe**

Atacatorii pot ghici sau testa parole simple, comune sau bazate pe informații personale.

**5. Reutilizarea parolelor**

O parolă compromisă pe un site poate fi încercată automat pe alte servicii.

**6. Expunerea accidentală**

Parolele pot ajunge în documente, capturi de ecran, mesaje, fișiere partajate sau notițe nesecurizate.

## **2. Cum atacă infractorii conturile protejate prin parolă?**

### **2.1. Brute force**


[linkedin.com](https://www.linkedin.com/pulse/brute-force-attacks-challenges-isps-telecom-operators-samarjit-biswas-8n78c)

Un atac de tip brute force presupune încercarea repetată a unor combinații de parole până când este găsită una corectă.

Cu cât parola este mai simplă și mai scurtă, cu atât poate fi mai ușor de ghicit prin încercări automate.

De exemplu, parole precum:

- `123456`;
- `password`;
- `qwerty`;
- `admin123`;

sunt alegeri foarte slabe, deoarece apar frecvent în listele de parole comune.

**Cum ne protejăm?**

- Folosim parole lungi și unice.
- Activăm MFA.
- Alegem servicii care limitează încercările repetate.
- Evităm parolele bazate pe informații personale.

### **2.2. Dictionary attack**

Un atac de tip dictionary folosește liste de cuvinte și combinații frecvente pentru a încerca identificarea unei parole.

Atacatorii pot utiliza:

- cuvinte comune;
- nume;
- date;
- combinații populare;
- variante ale unor parole întâlnite frecvent.

O parolă precum `Alex2026!` poate părea complicată, dar dacă folosește un tipar previzibil, nu oferă protecție suficientă.

**Recomandare:** alege o parolă generată aleatoriu sau o frază de acces lungă, greu de anticipat.

### **2.3. Credential stuffing**


[deepstrike.io](https://deepstrike.io/blog/16-billion-password-leak-massive-data-breach)

Credential stuffing este una dintre cele mai importante metode de compromitere a conturilor.

Atacatorii folosesc combinații de e-mail și parolă obținute dintr-o breșă de securitate și le testează automat pe alte platforme.

Să presupunem că ai aceeași parolă pentru:

- e-mail;
- magazin online;
- rețea socială;
- platformă de streaming.

Dacă magazinul online suferă o breșă, atacatorii pot încerca aceeași combinație și pe celelalte servicii.

Aceasta este problema reutilizării parolelor.

**Regula esențială: fiecare cont trebuie să aibă propria parolă.**

### **2.4. Phishing și pagini false**

Atacatorii pot trimite mesaje care par să provină de la servicii cunoscute.

Un mesaj poate pretinde că:

- trebuie să îți verifici contul;
- plata a fost respinsă;
- contul va fi suspendat;
- trebuie să confirmi o autentificare;
- există o activitate suspectă.

Linkul din mesaj poate duce către o pagină falsă care imită site-ul real.

Dacă introduci parola acolo, aceasta poate ajunge direct la atacator.

**Cum identificăm phishing-ul?**

- Verificăm cu atenție domeniul site-ului.
- Nu accesăm linkuri suspecte din mesaje neașteptate.
- Nu introducem date de autentificare pe pagini deschise din surse nesigure.
- Verificăm solicitările direct în aplicația sau site-ul oficial.
- Folosim passkeys sau MFA rezistent la phishing, acolo unde este disponibil.

### **2.5. Keylogging și malware**

Keylogger-ul este un tip de software sau mecanism malițios care înregistrează apăsările tastelor.

Dacă introduci o parolă pe un dispozitiv compromis, aceasta poate fi capturată.

Alte forme de malware pot încerca să acceseze:

- parolele salvate în browser;
- sesiunile active;
- informațiile copiate în clipboard;
- fișierele care conțin credențiale.

**Protecție:**

- actualizează sistemul de operare;
- instalează aplicații din surse oficiale;
- folosește protecție antimalware;
- evită executarea fișierelor necunoscute;
- nu păstra parolele în documente neprotejate.

## **3. Ce face o parolă să fie puternică?**

O parolă puternică trebuie să fie dificil de ghicit și suficient de lungă încât atacurile automate să devină mult mai costisitoare.

Există două concepte importante:

**Lungimea** – numărul de caractere din parolă.

**Entropia** – măsura imprevizibilității unei parole.

O parolă lungă nu este automat sigură dacă este construită dintr-un tipar foarte previzibil. De aceea, lungimea și caracterul aleatoriu trebuie luate împreună în considerare.

### **Exemple orientative**

| Parolă                                  | Evaluare                                      |
| --------------------------------------- | --------------------------------------------- |
| `12345678`                              | Foarte slabă                                  |
| `parola2026`                            | Slabă                                         |
| `Nume123!`                              | Previzibilă                                   |
| `Vant!Munte7Luna`                       | Mai bună, dar nu ideală dacă este reutilizată |
| Parolă aleatorie generată de un manager | Recomandată                                   |

Nu utiliza exemplele din tabel ca parole reale. Sunt prezentate exclusiv în scop educațional.

### **Fraze de acces**

O frază de acces (*passphrase*) este formată din mai multe cuvinte.

Poate fi mai ușor de memorat decât o combinație aleatorie de caractere și poate oferi o securitate bună dacă este suficient de lungă și imprevizibilă.

Totuși, o expresie celebră, un citat sau o propoziție personală poate fi ghicită. Pentru conturile importante, o parolă aleatorie generată de un manager este de obicei o alegere mai bună.

## **4. Ce este un manager de parole?**


[tomsguide.com](https://www.tomsguide.com/us/best-password-managers%2Creview-3785.html)

Un manager de parole este o aplicație care stochează și gestionează în siguranță parolele și alte informații de autentificare.

În loc să memorezi zeci de parole, trebuie să protejezi o singură parolă principală (*master password*) sau să folosești o metodă de autentificare sigură oferită de aplicație.

Managerul poate:

- genera parole aleatorii;
- salva parolele conturilor;
- completa automat formularele de autentificare;
- identifica parole slabe sau reutilizate;
- sincroniza datele între dispozitive;
- stoca note securizate și alte informații sensibile.

### **Cum funcționează?**


[cyberaltitude.com](https://www.cyberaltitude.com/password-manager-encryption)

Într-un model obișnuit, informațiile sunt păstrate într-un seif digital criptat.

Procesul funcționează, în principiu, astfel:

1. Creezi un cont și configurezi accesul la manager.
2. Setezi o parolă principală puternică sau o metodă de autentificare acceptată.
3. Adaugi parolele conturilor tale.
4. Managerul criptează informațiile înainte de stocare sau sincronizare, în funcție de arhitectura produsului.
5. Când ai nevoie de o parolă, te autentifici și managerul îți oferă acces la informațiile decriptate.

### **Ce înseamnă criptarea?**

Criptarea transformă informațiile într-o formă care nu poate fi citită fără cheia potrivită.

În cazul unui manager de parole, scopul este ca persoanele care nu au acces autorizat la cheia de decriptare să nu poată citi parolele stocate.

Multe servicii utilizează o arhitectură de tip *zero-knowledge*, în care furnizorul nu ar trebui să poată citi conținutul seifului utilizatorului.

Totuși, implementarea diferă de la un produs la altul. Este important să verifici documentația tehnică și politica de securitate a furnizorului.

## **5. De ce este util un manager de parole?**

Să presupunem că ai 30 de conturi online.

Dacă încerci să memorezi toate parolele, există riscul să:

- reutilizezi aceeași parolă;
- alegi parole simple;
- modifici doar câteva caractere între conturi;
- păstrezi parolele în notițe nesecurizate.

Un manager de parole rezolvă o mare parte din aceste probleme.

### **Avantaje principale**

**1. Parole unice**

Poți utiliza o parolă diferită pentru fiecare cont.

**2. Generare aleatorie**

Managerul poate genera parole lungi, greu de ghicit.

**3. Completare automată**

Poate completa datele de autentificare pe site-urile potrivite, reducând riscul de a introduce parola pe un domeniu fals, dacă funcția este configurată corect.

**4. Identificarea parolelor slabe**

Unele produse oferă rapoarte despre parole reutilizate, slabe sau cunoscute ca fiind compromise.

**5. Acces de pe mai multe dispozitive**

Poți avea acces la seif de pe telefon, laptop și tabletă, în funcție de serviciul ales.

## **6. Riscurile managerilor de parole**

Un manager de parole este un instrument de securitate, dar nu este lipsit de riscuri.

Dacă este configurat greșit sau dacă dispozitivul utilizatorului este compromis, informațiile pot fi expuse.

### **6.1. Compromiterea parolei principale**

Dacă atacatorul obține parola principală și poate îndeplini și celelalte condiții de acces, poate încerca să acceseze seiful.

**Protecție:**

- folosește o parolă principală lungă și unică;
- activează MFA;
- nu reutiliza parola principală;
- nu o transmite altor persoane.

### **6.2. Dispozitiv infectat**

Dacă laptopul sau telefonul este infectat cu malware, un atacator poate încerca să acceseze informațiile după ce seiful a fost deblocat.

Criptarea seifului nu poate proteja complet datele în momentul în care acestea sunt deja decriptate și disponibile pe un dispozitiv compromis.

**Protecție:**

- menține dispozitivele actualizate;
- folosește protecție antimalware;
- blochează automat dispozitivul;
- închide seiful când nu îl folosești;
- evită dispozitivele publice sau nesigure pentru accesarea seifului.

### **6.3. Recuperarea contului**

Dacă uiți parola principală, recuperarea accesului poate fi dificilă sau imposibilă, în funcție de arhitectura managerului.

Unele produse oferă mecanisme de recuperare, altele nu pot recupera seiful deoarece nu dețin cheia necesară pentru decriptare.

**Protecție:**

- citește procedura de recuperare înainte de a alege produsul;
- configurează metodele de recuperare disponibile;
- păstrează în siguranță codurile de recuperare;
- nu depozita singura copie a informațiilor de recuperare în interiorul aceluiași seif.

### **6.4. Extensii și aplicații false**

Atacatorii pot crea extensii sau aplicații care imită manageri cunoscuți.

Instalarea unei aplicații false poate expune parolele și datele personale.

**Protecție:**

- descarcă aplicațiile din site-ul oficial sau din magazinele oficiale;
- verifică dezvoltatorul;
- evită extensiile cu nume și pictograme asemănătoare;
- verifică permisiunile solicitate.

## **7. Cum alegem un manager de parole?**

Nu toate aplicațiile oferă aceleași funcții și același nivel de protecție. Înainte de a alege un produs, trebuie să verificăm câteva criterii importante.

### **Criterii de selecție**

| Criteriu            | Ce trebuie să ofere                                         |
| ------------------- | ----------------------------------------------------------- |
| Criptare            | Criptarea seifului și protecție adecvată a cheilor          |
| MFA                 | Posibilitatea activării autentificării multifactor          |
| Generare parole     | Parole aleatorii, lungi și configurabile                    |
| Sincronizare        | Sincronizare securizată între dispozitive                   |
| Recuperare          | Procedură clară pentru pierderea accesului                  |
| Audit de securitate | Informații despre verificări și audituri independente       |
| Actualizări         | Remedierea periodică a vulnerabilităților                   |
| Export              | Posibilitatea exportării datelor într-un format gestionabil |

### **Exemple de manageri de parole**


**Bitwarden**

Manager de parole cu versiune gratuită, sincronizare între dispozitive și opțiuni pentru utilizatori individuali și organizații.

[Site oficial Bitwarden](https://bitwarden.com/)


**1Password**

Serviciu comercial de administrare a parolelor, cu funcții pentru utilizatori individuali, familii și echipe.

[Site oficial 1Password](https://1password.com/)


**KeePass**

Manager de parole open-source, care permite păstrarea locală a bazei de date. Necesită mai multă atenție la configurarea și realizarea copiilor de siguranță.

[Site oficial KeePass](https://keepass.info/)


**Proton Pass**

Manager de parole care pune accent pe criptare și protecția confidențialității.

[Site oficial Proton Pass](https://proton.me/pass)

Nu există un singur produs potrivit pentru toată lumea. Alegerea depinde de modul în care dorești să stochezi datele, de dispozitivele folosite și de nivelul de control pe care îl dorești.

## **8. Cum configurăm corect un manager de parole?**

Să presupunem că ai decis să folosești un manager de parole pentru conturile personale.

Este important să îl configurezi corect de la început.

### **Pasul 1 – Descarcă aplicația oficială**

Accesează site-ul oficial al produsului sau magazinul oficial de aplicații.

Verifică numele dezvoltatorului și evită linkurile primite prin mesaje neașteptate.

### **Pasul 2 – Creează parola principală**

Parola principală protejează accesul la seiful digital.

Alege o parolă:

- lungă;
- unică;
- greu de ghicit;
- care nu este utilizată pe niciun alt site.

Nu utiliza numele, data nașterii sau alte informații personale ușor de găsit.

### **Pasul 3 – Activează MFA**

Dacă managerul oferă autentificare multifactor, activeaz-o.

Poți utiliza o aplicație de autentificare, o cheie de securitate sau altă metodă acceptată.

Păstrează codurile de recuperare separat de seif, într-un loc sigur.

### **Pasul 4 – Instalează aplicațiile pe dispozitivele necesare**

Instalează managerul doar pe dispozitivele pe care le folosești și pe care le poți proteja.

Activează blocarea automată a seifului după o perioadă de inactivitate.

### **Pasul 5 – Activează generatorul de parole**

Utilizează generatorul pentru a crea parole unice pentru conturile noi.

Nu încerca să inventezi variante ale aceleiași parole.

### **Pasul 6 – Migrează parolele existente**

Poți începe prin a muta parolele din browser sau din alte metode de stocare.

După migrare:

- verifică dacă toate conturile importante au fost transferate;
- schimbă parolele reutilizate;
- elimină duplicatele;
- șterge fișierele temporare sau exporturile neprotejate.

### **Pasul 7 – Verifică securitatea seifului**

Analizează opțiunile de securitate și verifică dacă:

- MFA este activ;
- dispozitivele conectate sunt cunoscute;
- sesiunile necunoscute sunt eliminate;
- există o metodă de recuperare configurată;
- actualizările sunt instalate.

## **9. Cum gestionăm parolele compromise?**

Dacă afli că o parolă a fost expusă, trebuie să acționezi rapid.

Nu este suficient să aștepți să apară o notificare de la serviciul respectiv.

### **Procedura recomandată**

1. **Schimbă parola compromisă**

   Accesează serviciul prin aplicația sau site-ul oficial și setează o parolă nouă, unică.
2. **Verifică reutilizarea**

   Dacă ai utilizat aceeași parolă pe alte platforme, schimb-o și acolo.
3. **Verifică sesiunile active**

   Închide sesiunile pe care nu le recunoști și, dacă există opțiunea, deconectează toate dispozitivele.
4. **Activează MFA**

   Adaugă un al doilea factor de autentificare pentru a reduce riscul unor accesări ulterioare.
5. **Verifică datele de recuperare**

   Controlează adresa de e-mail, numărul de telefon și metodele de recuperare asociate contului.
6. **Verifică activitatea contului**

   Caută autentificări, mesaje, tranzacții sau modificări pe care nu le-ai efectuat.
7. **Verifică dispozitivul**

   Dacă suspectezi malware, investighează dispozitivul înainte de a introduce noile parole pe el.

### **Ce faci dacă parola contului de e-mail a fost compromisă?**

Contul de e-mail este deosebit de important deoarece este utilizat frecvent pentru recuperarea altor conturi.

Dacă atacatorul obține acces la e-mail, poate încerca să reseteze parolele altor servicii.

În acest caz:

- securizează imediat contul de e-mail;
- verifică regulile de redirecționare a mesajelor;
- verifică adresele și numerele de recuperare;
- elimină sesiunile necunoscute;
- verifică aplicațiile terțe care au acces la cont;
- activează MFA.

## **10. Verificarea parolelor expuse**

Există servicii care permit verificarea dacă o adresă de e-mail sau o parolă apare în anumite breșe de securitate cunoscute.

Un exemplu este:

**Have I Been Pwned**

[Accesează Have I Been Pwned](https://haveibeenpwned.com/)

Serviciul permite verificarea adreselor de e-mail înregistrate în breșe de date cunoscute.

Pentru verificarea parolelor, există o funcție separată, Pwned Passwords.

Atenție

Nu introduce niciodată parola ta reală într-un site necunoscut care promite să îți verifice securitatea. Folosește doar servicii cunoscute și documentate. Verificarea unei adrese de e-mail nu înseamnă că toate conturile asociate sunt compromise, iar absența unei adrese din baza de date nu garantează că parola este sigură.

## **11. Manager de parole sau parole salvate în browser?**

Multe browsere oferă funcții integrate pentru salvarea și completarea automată a parolelor.

Acestea pot fi o soluție practică, mai ales dacă folosești predominant un singur ecosistem de dispozitive.

Totuși, un manager dedicat poate oferi funcții suplimentare de administrare.

| Caracteristică             | Browser                        | Manager dedicat              |
| -------------------------- | ------------------------------ | ---------------------------- |
| Salvarea parolelor         | Da                             | Da                           |
| Generarea parolelor        | De obicei                      | De obicei                    |
| Sincronizare               | În ecosistemul browserului     | În funcție de serviciu       |
| Note securizate            | Limitat, în funcție de produs  | Frecvent disponibil          |
| Partajare controlată       | Limitată, în funcție de produs | Disponibilă la unele produse |
| Auditul parolelor          | Variabil                       | Frecvent disponibil          |
| Administrare pentru echipe | Limitată                       | Disponibilă la unele produse |

Important este să protejezi contul principal al browserului sau managerului și să activezi autentificarea multifactor.

Niciun manager nu poate compensa un dispozitiv infectat sau un cont principal compromis.

## **12. Studiu de caz: aceeași parolă folosită pe cinci platforme**

Să presupunem că un utilizator folosește aceeași parolă pentru cinci servicii:

- e-mail;
- rețea socială;
- magazin online;
- platformă de streaming;
- serviciu de stocare în cloud.

Unul dintre aceste servicii suferă o breșă de securitate. Datele de autentificare ajung în posesia atacatorilor.

Aceștia încearcă automat combinația de e-mail și parolă pe celelalte platforme.

Dacă parola este aceeași, atacatorii pot obține acces la mai multe conturi.

### **Ce consecințe pot apărea?**

- acces la mesaje private;
- acces la informații personale;
- comenzi efectuate fără acord;
- acces la documente din cloud;
- resetarea altor parole;
- furt de identitate digitală.

### **Cum ar fi putut fi prevenit incidentul?**

Dacă fiecare cont ar fi avut o parolă diferită, breșa unui singur serviciu nu ar fi oferit automat acces la celelalte conturi.

Un manager de parole ar fi putut genera și păstra parole unice pentru toate cele cinci platforme.

MFA ar fi oferit un nivel suplimentar de protecție pentru conturile care îl suportă.

**Lecția principală:** o parolă compromisă nu trebuie să devină cheia tuturor conturilor tale.

## **13. Exercițiu practic: construiește-ți strategia de parole**

Imaginează-ți că ai următoarele conturi:

**Inventarul conturilor digitale**

**E-mail personal**

Prioritate foarte ridicată

Critic

**Servicii financiare**

Prioritate foarte ridicată

Critic

**Stocare în cloud**

Prioritate ridicată

Ridicat

**Rețele sociale**

Prioritate ridicată

Ridicat

**Magazine online**

Prioritate medie

Normal

### **Plan de lucru**

1. Instalează un manager de parole ales dintr-o sursă oficială.
2. Configurează o parolă principală unică și puternică.
3. Activează MFA pentru manager.
4. Mută parolele conturilor în seif.
5. Schimbă parolele reutilizate, începând cu e-mailul și serviciile financiare.
6. Activează MFA pentru conturile importante.
7. Verifică sesiunile active.
8. Configurează o metodă sigură de recuperare.

Scopul nu este doar să ai un manager instalat, ci să elimini treptat obiceiurile care fac conturile vulnerabile.

## **14. Checklist REZNEX – protecția parolelor**

- Fiecare cont are o parolă unică.
- Parolele importante sunt suficient de lungi și imprevizibile.
- Nu păstrez parolele în documente neprotejate.
- Folosesc un manager de parole de încredere.
- Parola principală este unică și puternică.
- Am activat MFA pentru managerul de parole.
- Am configurat în siguranță recuperarea accesului.
- Am schimbat parolele reutilizate.
- Am verificat dacă adresa mea de e-mail apare în breșe cunoscute.
- Verific periodic sesiunile active.
- Nu introduc parole pe site-uri deschise prin linkuri suspecte.
- Nu folosesc dispozitive nesigure pentru accesarea seifului.
- Am un plan pentru cazul în care pierd accesul la manager.

## **15. Test de verificare a cunoștințelor**

**Evaluare REZNEX**

0 / 8 răspunsuri

**1. Ce înseamnă o parolă compromisă?**

O parolă schimbată recent

O parolă ajunsă în posesia unei persoane neautorizate

O parolă cu mai mult de 12 caractere

**2. Ce este credential stuffing?**

Folosirea unor credențiale furate pentru a încerca accesul la alte servicii

Generarea unei parole aleatorii

Criptarea unui seif digital

**3. De ce trebuie să folosim parole diferite pentru fiecare cont?**

Pentru că parolele diferite sunt întotdeauna mai ușor de memorat

Pentru a preveni accesul automat la alte conturi dacă una este compromisă

Pentru a evita actualizările

**4. Care este rolul unui manager de parole?**

Să elimine necesitatea actualizărilor

Să publice parolele pe internet

Să stocheze și să gestioneze în siguranță credențialele

**5. Ce este parola principală?**

Parola folosită pentru accesarea seifului managerului

Parola routerului

Parola contului de e-mail

**6. Ce se întâmplă dacă dispozitivul este infectat cu malware?**

Managerul devine imposibil de compromis

Informațiile pot fi expuse după deblocarea seifului

Toate parolele devin automat mai puternice

**7. Ce trebuie făcut dacă parola de e-mail este compromisă?**

Ignori situația

Schimbi doar parola unui cont neimportant

Securizezi e-mailul, verifici sesiunile și metodele de recuperare

**8. Este sigur să introduci parola într-un site necunoscut care promite verificarea ei?**

Nu, poate fi o metodă de colectare a parolelor

Da, dacă site-ul are un design modern

Da, dacă verificarea durează puțin

Verifică răspunsurile

## **16. Concluzie**

Parolele rămân o componentă importantă a securității digitale, dar modul în care le gestionăm face diferența dintre un cont protejat și unul vulnerabil.

Cele mai importante idei din această lecție sunt:

- Parolele pot fi furate prin phishing, malware sau breșe de securitate.
- Reutilizarea parolelor permite atacatorilor să compromită mai multe conturi pornind de la o singură breșă.
- Parolele trebuie să fie lungi, unice și greu de anticipat.
- Managerii de parole reduc riscul reutilizării și facilitează administrarea credențialelor.
- Parola principală a managerului trebuie protejată cu atenție.
- MFA oferă un nivel suplimentar de protecție.
- Contul de e-mail trebuie securizat cu prioritate.
- Recuperarea accesului la manager trebuie planificată înainte de apariția unei probleme.

**Principiul REZNEX:** nu încerca să memorezi toate parolele. Construiește un sistem prin care fiecare cont este protejat cu o parolă unică, iar credențialele sunt păstrate într-un mod sigur.

## **17. Resurse pentru aprofundare**

1. [Have I Been Pwned](https://haveibeenpwned.com/) – verificarea adreselor de e-mail în breșe de securitate cunoscute.
2. [Bitwarden](https://bitwarden.com/) – manager de parole și documentație.
3. [1Password](https://1password.com/) – soluție de administrare a parolelor.
4. [KeePass](https://keepass.info/) – manager de parole open-source.
5. [CISA – Secure Our World](https://www.cisa.gov/secure-our-world) – recomandări pentru protejarea conturilor.
6. [NIST Digital Identity Guidelines](https://pages.nist.gov/800-63-4/) – recomandări tehnice privind identitatea digitală și autentificarea.

**Finalul Lecției 5 – REZNEX**
