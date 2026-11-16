Nivel: Începător – Intermediar · Durată estimată: 30–40 de minute



**Cum îți protejezi fișierele împotriva atacurilor ransomware și cum te asiguri că le poți recupera dacă dispozitivul este compromis**

## **1. Introducere: Ce se întâmplă dacă mâine nu mai poți deschide niciun fișier?**

Imaginează-ți următoarea situație:

Pornești calculatorul într-o dimineață și observi că documentele tale nu mai pot fi deschise. Fotografiile au fost redenumite, proiectele nu mai funcționează, iar pe desktop apare un mesaj care îți cere bani pentru recuperarea fișierelor.

Mesajul spune că toate datele au fost criptate și că trebuie să plătești o anumită sumă pentru a primi cheia de decriptare.

În acel moment, poți pierde accesul la:

- Documente personale și profesionale.
- Fotografii și videoclipuri.
- Proiecte la care ai lucrat luni întregi.
- Baze de date și informații despre clienți.
- Documente contabile și financiare.
- Fișiere importante pentru activitatea unei companii.

Aceasta este una dintre situațiile provocate de un atac de tip ransomware.

Ransomware-ul nu este doar un virus care afișează reclame sau încetinește calculatorul. Este o amenințare care poate bloca accesul la informații importante și poate afecta activitatea unei persoane sau chiar a unei organizații întregi.

În această lecție vei învăța cum funcționează aceste atacuri, cum pot ajunge pe un dispozitiv, ce trebuie să faci dacă ești afectat și cum să construiești o strategie eficientă de backup.

## **2. Ce este ransomware?**

Ransomware este un tip de software malițios (malware) conceput pentru a bloca accesul la date sau sisteme și pentru a solicita o răscumpărare în schimbul presupusei recuperări a accesului.

Termenul provine din combinarea cuvintelor englezești *ransom* (răscumpărare) și *software*.

În majoritatea atacurilor moderne, ransomware-ul folosește criptarea pentru a face fișierele inaccesibile fără cheia corespunzătoare.

De exemplu, un document obișnuit numit:

`contract_client.docx`

poate deveni un fișier cu o extensie necunoscută, iar sistemul nu îl mai poate deschide în mod normal.

Atacatorul lasă apoi un mesaj în care solicită plata unei sume de bani, deseori în criptomonede, în schimbul unei chei despre care pretinde că poate recupera fișierele.

**Important:** plata răscumpărării nu garantează că vei primi cheia de decriptare și nici că toate fișierele vor putea fi recuperate.

## **3. Cum funcționează un atac ransomware?**

Un atac ransomware nu începe neapărat în momentul în care observi mesajul de răscumpărare.

În multe cazuri, atacatorul poate avea acces la sistem cu mult timp înainte ca fișierele să fie criptate.

Să urmărim etapele unui atac obișnuit.


[cisecurity.org](https://www.cisecurity.org/insights/blog/renew-your-ransomware-defense-with-cisas-updated-guidance)

### **Etapa 1. Obținerea accesului inițial**

Atacatorul trebuie să găsească o modalitate de a intra în sistem.

Acest lucru se poate întâmpla prin:

- E-mailuri de phishing cu atașamente malițioase.
- Linkuri către site-uri compromise.
- Exploatarea unor vulnerabilități software.
- Parole furate sau conturi fără protecție MFA.
- Servicii de acces la distanță configurate necorespunzător.

De exemplu, un angajat primește un e-mail care pare să conțină o factură. Deschide atașamentul, iar un program malițios ajunge să ruleze pe calculator.

### **Etapa 2. Stabilirea prezenței în sistem**

După obținerea accesului, atacatorul poate încerca să mențină accesul la dispozitiv sau la rețea.

În unele cazuri, poate instala componente malițioase suplimentare sau poate compromite conturi care îi permit să revină ulterior.

### **Etapa 3. Identificarea și accesarea datelor**

Atacatorul încearcă să identifice fișierele și resursele importante.

Poate urmări:

- Documente.
- Baze de date.
- Servere.
- Dosare partajate în rețea.
- Sisteme de backup accesibile din conturile compromise.

Într-o companie, atacatorul poate încerca să ajungă și la alte calculatoare sau servere conectate la aceeași infrastructură.

### **Etapa 4. Exfiltrarea datelor**

Unele grupări ransomware copiază informațiile victimei înainte să le cripteze.

Acest lucru permite atacatorilor să amenințe că vor publica documente confidențiale dacă victima nu plătește.

Această metodă se numește *double extortion* (dublă extorcare).

Așadar, chiar dacă o companie reușește să recupereze fișierele din backup, poate avea în continuare o problemă de confidențialitate dacă datele au fost copiate de atacatori.

### **Etapa 5. Criptarea fișierelor**

Atacatorul lansează componenta ransomware care criptează datele accesibile.

În funcție de permisiunile obținute, pot fi afectate:

- Fișierele locale.
- Unitățile de stocare conectate.
- Folderele partajate.
- Serverele.
- Unele sisteme de backup.

### **Etapa 6. Solicitarea răscumpărării**

La final, victima găsește un mesaj în care atacatorul solicită bani pentru recuperarea datelor.

Uneori există și un termen-limită, iar atacatorii amenință că vor crește suma sau vor publica informațiile furate.

**De reținut:** mesajul de răscumpărare este doar ultima parte vizibilă a unui atac care poate să fi început cu mult înainte.

## **4. Tipuri de ransomware pe care trebuie să le cunoști**

Nu toate atacurile ransomware funcționează exact la fel. De-a lungul timpului au apărut mai multe variante, fiecare cu particularități.

### **4.1. Crypto-ransomware – criptarea fișierelor**


Este una dintre cele mai cunoscute forme de ransomware.

Programul malițios criptează fișierele victimei, iar acestea nu mai pot fi accesate în mod normal fără cheia de decriptare corespunzătoare.

De exemplu, fotografiile, documentele Word, fișierele Excel sau proiectele de lucru pot deveni inaccesibile.

**Exemplu practic:**

Ai un folder cu 500 de documente importante. După infectare, toate documentele sunt criptate. Calculatorul funcționează în continuare, dar nu mai poți utiliza informațiile din acele fișiere.

### **4.2. Locker ransomware – blocarea dispozitivului**


[elecos.com.ar](https://elecos.com.ar/ransomware-el-secuestro-digital-que-amenaza-a-empresas-y-usuarios)

Această variantă urmărește blocarea accesului la dispozitiv sau la anumite funcții ale sistemului.

În loc să cripteze neapărat fiecare fișier individual, atacatorul poate împiedica utilizatorul să folosească normal calculatorul.

Pe ecran apare un mesaj prin care se solicită plata unei răscumpărări.

### **4.3. Double extortion – criptare și furt de date**

Aceasta este o metodă de extorcare folosită în numeroase atacuri moderne.

Atacatorul:

1. Obține acces la infrastructură.
2. Copiază informațiile confidențiale.
3. Criptează fișierele.
4. Cere bani pentru decriptare.
5. Amenință că va publica datele furate dacă victima refuză plata.

Acest tip de atac este deosebit de periculos pentru companii, deoarece poate afecta atât disponibilitatea, cât și confidențialitatea informațiilor.

### **4.4. Ransomware-as-a-Service (RaaS)**

Ransomware-as-a-Service este un model prin care dezvoltatorii unei platforme ransomware oferă infrastructura și instrumentele unor afiliați care desfășoară atacurile.

Cu alte cuvinte, persoanele care organizează atacurile nu trebuie neapărat să dezvolte singure programul malițios.

Acest model permite extinderea activităților infracționale și face ca amenințarea să fie mai greu de combătut.

## **5. Cum ajunge ransomware-ul pe calculatorul tău?**

Una dintre cele mai importante întrebări este: cum poate un program malițios să ajungă pe un dispozitiv?

În multe situații, atacul începe printr-o acțiune aparent banală.

### **5.1. E-mailuri cu atașamente malițioase**


[securitylab.ru](https://www.securitylab.ru/news/559351.php)

Primești un mesaj care pare să conțină o factură, o ofertă, un document contabil sau o confirmare de comandă.

Atașamentul poate conține un fișier malițios sau poate determina utilizatorul să descarce și să execute un program periculos.

Exemple de mesaje suspecte:

- „Factura ta restantă trebuie achitată astăzi.”
- „Contul tău va fi suspendat dacă nu deschizi documentul.”
- „Ai primit un document important pentru semnare.”
- „Descarcă arhiva pentru a vedea detaliile comenzii.”

**Cum te protejezi:**

Nu deschide automat atașamentele neașteptate. Verifică expeditorul printr-un canal separat și nu activa macrocomenzi sau alte funcții solicitate de documente necunoscute.

### **5.2. Programe descărcate din surse nesigure**

Uneori, ransomware-ul este ascuns în programe care par legitime.

De exemplu:

- Programe piratate.
- Activatoare neoficiale.
- Jocuri modificate din surse necunoscute.
- Arhive descărcate de pe site-uri suspecte.
- Programe care pretind că oferă funcții premium gratuit.

Un utilizator caută un program plătit, găsește o versiune modificată și o instalează fără să verifice sursa.

În spatele instalării poate exista un program malițios.

**Cum te protejezi:**

Descarcă programele numai din site-urile oficiale sau din magazinele de aplicații de încredere. Evită versiunile piratate și dezactivează protecțiile sistemului doar la solicitarea unor surse necunoscute.

### **5.3. Exploatarea vulnerabilităților**


[bmi.gv.at](https://www.bmi.gv.at/magazin/2026_05_06/27_cybersicherheit.html)

Un sistem de operare sau o aplicație care nu este actualizată poate conține vulnerabilități de securitate.

Atacatorii pot exploata aceste probleme pentru a obține acces neautorizat.

De exemplu, o companie folosește un server care nu a mai primit actualizări de securitate de mult timp. Dacă există o vulnerabilitate cunoscută și exploatabilă, serverul poate deveni o țintă.

**Cum te protejezi:**

- Instalează actualizările de securitate.
- Elimină programele pe care nu le mai folosești.
- Nu expune serviciile administrative direct pe internet fără protecții adecvate.
- Folosește MFA pentru accesul de la distanță.
- Verifică periodic sistemele și aplicațiile.

### **5.4. Accesul prin parole compromise**

Atacatorii pot folosi conturi pentru care au obținut deja datele de autentificare.

De exemplu, dacă un cont administrativ are o parolă slabă sau reutilizată și nu are MFA, acesta poate deveni o poartă de intrare în infrastructura unei organizații.

**Cum te protejezi:**

Folosește parole unice, un manager de parole, MFA și limitează accesul administrativ doar persoanelor care au nevoie de el.

### **5.5. Accesul prin servicii de la distanță configurate necorespunzător**

Servicii precum Remote Desktop Protocol (RDP) permit accesarea de la distanță a unui calculator sau server.

Dacă sunt expuse necorespunzător, protejate cu parole slabe sau administrate fără controale suplimentare, pot fi exploatate de atacatori.

**Cum te protejezi:**

Accesul de la distanță trebuie limitat, monitorizat și protejat prin MFA, VPN sau alte mecanisme adecvate. Nu expune servicii administrative direct pe internet fără o analiză de securitate.

## **6. Ce este backup-ul și de ce este atât de important?**

Am văzut cum ransomware-ul poate face fișierele inaccesibile. Următoarea întrebare este: ce faci dacă datele au fost deja criptate?

Aici intervine backup-ul.

Backup înseamnă realizarea unei copii a datelor importante, astfel încât acestea să poată fi recuperate dacă originalele sunt pierdute, șterse, deteriorate sau compromise.


[topmarket.co.il](https://www.topmarket.co.il/en/backup-solutions-for-the-cloud-how-to-make-the-right-choice/)

Să presupunem că ai pe calculator:

- 2.000 de fotografii.
- 300 de documente.
- 15 proiecte importante.
- O arhivă cu documente personale.

Dacă toate aceste fișiere există într-un singur loc și calculatorul este compromis, poți pierde totul.

Dacă ai o copie de siguranță realizată corect și protejată separat, poți recupera datele fără să depinzi de atacator.

**Un backup bun nu este doar o copie a fișierelor. Este o copie pe care o poți recupera atunci când ai cu adevărat nevoie de ea.**

## **7. Regula 3-2-1: metoda de bază pentru protejarea datelor**

Una dintre cele mai cunoscute recomandări pentru realizarea copiilor de siguranță este regula 3-2-1.


[cloudorbis.com](https://www.cloudorbis.com/blog/ransomware-protection-edmonton)

Regula presupune:

### **3 – Păstrează trei copii ale datelor**

Ar trebui să ai:

- Datele originale.
- Prima copie de siguranță.
- A doua copie de siguranță.

De ce?

Dacă o copie este deteriorată sau compromisă, mai ai încă o variantă de recuperare.

### **2 – Folosește două tipuri diferite de medii de stocare**

Nu păstra toate copiile în același loc sau pe același tip de dispozitiv.

Poți utiliza:

- SSD sau HDD extern.
- NAS (Network Attached Storage).
- Serviciu de backup în cloud.
- Alt sistem de stocare separat.

Ideea este să reduci riscul ca o singură defecțiune sau un singur incident să afecteze toate copiile.

### **1 – Păstrează o copie într-o altă locație**

Cel puțin o copie trebuie păstrată în afara locației principale.

De exemplu:

- O copie în cloud, protejată corespunzător.
- Un HDD extern păstrat într-o altă locație fizică.
- O infrastructură de backup separată.

Această măsură ajută și în cazul incendiilor, inundațiilor, furturilor sau altor incidente care afectează locația principală.

### **Exemplu concret de aplicare a regulii 3-2-1**

Să presupunem că ai un calculator pe care păstrezi toate documentele importante.

## **Cum arată un sistem 3-2-1**

Copia 1 · Original

**Calculatorul personal**

Fișierele originale, utilizate zilnic

Copia 2 · Backup local

**HDD extern**

Conectat doar când realizezi sau verifici backup-ul, apoi deconectat

Copia 3 · Backup extern

**Backup în cloud**

Cont separat și protejat, cu recuperare și versiuni ale fișierelor

Exemplu ilustrativ: cele trei copii trebuie administrate astfel încât să nu fie compromise simultan.

Dacă ransomware-ul infectează calculatorul, copia de pe HDD poate rămâne protejată dacă unitatea este deconectată, iar copia din cloud poate permite recuperarea versiunilor anterioare, dacă serviciul oferă această funcție și contul nu a fost compromis.

## **8. De ce un backup conectat permanent poate fi periculos?**

Aceasta este una dintre cele mai importante greșeli pe care le poți face.

Să presupunem că ai cumpărat un HDD extern și îl lași conectat permanent la calculator. În fiecare zi, programul de backup copiază automat documentele pe el.

Pare o soluție foarte bună.

Problema apare atunci când calculatorul este infectat cu ransomware.

Dacă unitatea externă este conectată și accesibilă, programul malițios poate încerca să cripteze sau să șteargă și fișierele de pe ea.

Astfel, poți pierde atât datele originale, cât și copia de siguranță.

### **Cum reduci acest risc?**

- Deconectează HDD-ul extern după realizarea backup-ului.
- Folosește un sistem de backup cu protecție împotriva modificării sau ștergerii copiilor.
- Păstrează o copie într-o locație separată.
- Folosește conturi de backup cu permisiuni limitate.
- Nu utiliza aceleași date administrative pentru toate sistemele.

**Reține:** o copie de siguranță accesibilă permanent dintr-un sistem compromis poate deveni și ea o victimă a atacului.

## **9. Backup offline, backup online și backup imuabil**

Pentru a proteja datele împotriva ransomware-ului, trebuie să înțelegi diferența dintre aceste trei concepte.

### **9.1. Backup offline**


[gearbrain.com](https://www.gearbrain.com/how-to-backup-mac-pc-2639953236.html)

Un backup offline este o copie de siguranță care nu este conectată permanent la sistemul principal și nu poate fi accesată direct de acesta în mod obișnuit.

Exemplu:

Realizezi backup pe un HDD extern, îl verifici și apoi îl deconectezi fizic.

Avantajul este că un atacator care compromite calculatorul nu poate accesa în mod normal unitatea atunci când aceasta este deconectată.

### **9.2. Backup online**


[codehero.co.id](https://codehero.co.id/en/article/importance-of-data-backup-for-business)

Un backup online este păstrat pe un serviciu accesibil prin rețea sau internet.

Avantaje:

- Poți accesa datele de la distanță.
- Copiile pot fi realizate automat.
- Poți recupera informațiile fără să ai fizic dispozitivul de backup lângă tine.

Riscuri:

- Contul de backup poate fi compromis.
- Atacatorul poate încerca să șteargă copiile.
- Sincronizarea poate transmite și modificări nedorite sau fișiere criptate.

Important: sincronizarea fișierelor nu este întotdeauna același lucru cu backup-ul. Dacă un fișier este criptat sau șters, modificarea se poate sincroniza și pe celelalte dispozitive.

De aceea, este important să alegi un serviciu care oferă istoric de versiuni, recuperare și protecție împotriva ștergerii neautorizate.

### **9.3. Backup imuabil (Immutable Backup)**


[gryzagroup.com](https://www.gryzagroup.com/blog/backup-inmutable-empresas)

Backup-ul imuabil este o copie de siguranță care nu poate fi modificată sau ștearsă în perioada de protecție configurată, nici măcar prin operațiuni obișnuite efectuate de un cont cu privilegii ridicate.

De exemplu, o companie poate configura o copie de backup care să nu poată fi modificată timp de 30 de zile.

Dacă ransomware-ul compromite sistemele companiei și încearcă să șteargă copiile, mecanismul de imutabilitate poate împiedica această operațiune în perioada stabilită.

Această metodă este deosebit de utilă pentru organizații, servere și infrastructuri care gestionează date importante.

Totuși, protecția depinde de configurare, de implementarea tehnică și de securitatea infrastructurii care păstrează copiile.

## **10. Cum construiești un plan de backup pentru calculatorul personal?**

Nu trebuie să ai o infrastructură complexă pentru a-ți proteja datele.

Poți începe cu un plan simplu și eficient.

### **Pasul 1. Identifică datele importante**

Înainte de a realiza backup, stabilește ce informații trebuie protejate.

De exemplu:

- Documente personale.
- Fotografii și videoclipuri.
- Fișiere de lucru.
- Proiecte și arhive.
- Documente financiare.
- Date importante ale aplicațiilor.

Nu uita că unele informații sunt stocate în foldere mai puțin evidente, nu doar pe desktop.

### **Pasul 2. Alege mediile de stocare**

Poți începe cu un HDD sau SSD extern și un serviciu de backup în cloud.

Alege capacitatea în funcție de volumul datelor și păstrează suficient spațiu pentru istoricul versiunilor.

### **Pasul 3. Configurează backup-ul automat**

Un backup manual este util, dar poate fi uitat.

Configurează o frecvență potrivită:

- Zilnic pentru datele care se modifică des.
- Săptămânal pentru datele care se schimbă mai rar.
- Imediat după proiecte sau modificări importante, dacă este necesar.

Frecvența trebuie stabilită în funcție de cât de multe date îți poți permite să pierzi între două copii de siguranță.

### **Pasul 4. Protejează copiile de siguranță**

Folosește:

- Parole puternice.
- MFA pentru conturile de backup.
- Criptarea datelor atunci când este potrivită.
- Permisiuni limitate.
- O copie offline sau imuabilă.

### **Pasul 5. Verifică dacă backup-ul a fost realizat**

Nu presupune că un backup este funcțional doar pentru că programul afișează mesajul „Finalizat”.

Verifică periodic dacă fișierele există, dacă sunt complete și dacă pot fi deschise.

### **Pasul 6. Testează restaurarea**

Acesta este pasul pe care foarte mulți utilizatori îl ignoră.

Încearcă să restaurezi câteva fișiere într-un folder separat și verifică dacă sunt identice cu originalele.

Dacă nu poți restaura informațiile în condiții normale, este posibil ca backup-ul să nu fie utilizabil atunci când apare o urgență.

## **11. Ce faci dacă dispozitivul tău este infectat cu ransomware?**

Să presupunem că ai deschis un document și, după câteva minute, observi că fișierele nu mai pot fi accesate. Pe ecran apare un mesaj care solicită bani pentru recuperarea datelor.

Primul lucru pe care trebuie să îl faci este să nu intri în panică și să nu începi să încerci soluții găsite la întâmplare pe internet.

O reacție greșită poate agrava situația.


[training.game](https://www.training.game/en/compliance/)

### **11.1. Izolează dispozitivul**

Dacă suspectezi o infectare activă:

- Deconectează cablul de rețea.
- Dezactivează conexiunea Wi-Fi.
- Deconectează dispozitivele externe de stocare, dacă o poți face în siguranță.
- Nu conecta alte calculatoare sau unități de backup la dispozitivul suspect.

Scopul este să limitezi răspândirea atacului și accesul la alte resurse.

Într-o companie, izolarea trebuie făcută conform procedurii de intervenție, în coordonare cu echipa IT sau de securitate.

### **11.2. Nu șterge imediat fișierele suspecte**

Poate fi tentant să formatezi calculatorul sau să ștergi toate fișierele necunoscute.

Totuși, acest lucru poate distruge informații utile pentru investigarea incidentului.

Într-o organizație, este important să fie păstrate dovezile necesare analizei tehnice.

Nu încerca să cureți sistemul înainte să stabilești amploarea incidentului și să existe o copie sigură a informațiilor necesare investigației.

### **11.3. Nu plăti imediat răscumpărarea**

Atacatorii pot solicita bani promițând că vor furniza cheia de decriptare.

Problema este că:

- Nu există garanția că vei primi cheia.
- Cheia primită poate să nu funcționeze.
- Unele fișiere pot rămâne deteriorate.
- Atacatorii pot solicita ulterior și mai mulți bani.
- Plata nu elimină automat accesul atacatorilor din sistem.
- Datele furate pot fi publicate chiar și după plată.

În plus, plata poate finanța activități infracționale.

Înainte de orice decizie, solicită ajutor specializat și analizează opțiunile de recuperare.

### **11.4. Verifică dacă există un instrument de decriptare**

Există cazuri în care cercetătorii în securitate descoperă vulnerabilități în anumite variante ransomware și publică instrumente gratuite de decriptare.

O resursă utilă este:

[No More Ransom – Instrumente și informații pentru victimele ransomware](https://www.nomoreransom.org/).

Platforma oferă informații despre identificarea unor variante ransomware și despre instrumentele de recuperare disponibile.

Atenție: nu orice variantă ransomware poate fi decriptată gratuit. Folosește numai instrumente din surse de încredere și verifică dacă sunt potrivite pentru varianta identificată.

### **11.5. Restaurează datele dintr-un backup curat**

Dacă ai copii de siguranță realizate înainte de infectare, acestea pot fi cea mai bună soluție de recuperare.

Înainte de restaurare:

1. Identifică sistemele afectate.
2. Asigură-te că accesul atacatorului a fost eliminat.
3. Reinstalează sau reconstruiește sistemele compromise, după caz.
4. Actualizează sistemul de operare și aplicațiile.
5. Schimbă credențialele compromise.
6. Verifică integritatea backup-ului.
7. Restaurează datele în infrastructura curată.
8. Monitorizează sistemul după recuperare.

Nu restaura automat un backup într-un sistem care este încă compromis. În caz contrar, există riscul ca atacul să continue.

## **12. Ce diferență există între backup și sincronizarea fișierelor?**

Aceasta este o confuzie foarte frecventă.

Mulți utilizatori cred că dacă folosesc Google Drive, OneDrive sau Dropbox, toate datele lor sunt automat protejate împotriva oricărui atac.

Nu este chiar așa.

**Sincronizarea** înseamnă că modificările efectuate într-un loc sunt reflectate și în alte locații conectate.

**Backup-ul** urmărește păstrarea unor copii recuperabile ale datelor, inclusiv a unor versiuni anterioare.

Să luăm un exemplu:

Ai un document important sincronizat în cloud. Ransomware-ul îl criptează pe calculator. Dacă sincronizarea transmite modificarea, versiunea criptată poate ajunge și în cloud.

Prin urmare, simplul fapt că folosești un serviciu cloud nu garantează că ai un backup utilizabil.

| Caracteristică                                   | Sincronizare        | Backup                          |
| ------------------------------------------------ | ------------------- | ------------------------------- |
| Actualizează automat fișierele între dispozitive | Da                  | Nu neapărat                     |
| Păstrează versiuni anterioare                    | Depinde de serviciu | De regulă, dacă este configurat |
| Protejează împotriva ștergerii accidentale       | Nu întotdeauna      | Da, dacă există retenție        |
| Poate ajuta la recuperarea după ransomware       | Uneori              | Da, dacă este curat și protejat |
| Necesită configurare specifică                   | Uneori              | Da                              |

Serviciile cloud pot oferi atât sincronizare, cât și funcții de backup. Important este să verifici ce funcții sunt efectiv activate și cât timp sunt păstrate versiunile anterioare.

## **13. Cum protejează companiile infrastructura împotriva ransomware?**

Pentru o persoană fizică, un HDD extern și o copie în cloud pot reprezenta un început bun.

Pentru o companie, situația este mai complexă.

O organizație poate avea zeci sau sute de calculatoare, servere, baze de date și aplicații care trebuie protejate.

Din acest motiv, este necesară o strategie de securitate care combină mai multe măsuri.

### **13.1. Segmentarea rețelei**


[researchgate.net](https://www.researchgate.net/figure/Configuration-of-the-enterprise-network_fig1_319637372)

Segmentarea presupune împărțirea rețelei în zone separate, astfel încât compromiterea unui dispozitiv să nu permită automat accesul la toate celelalte sisteme.

De exemplu, calculatoarele angajaților, serverele importante și infrastructura de backup pot fi plasate în segmente diferite, cu reguli stricte de comunicare între ele.

Astfel, se limitează posibilitatea răspândirii atacului.

### **13.2. Principiul privilegiilor minime**

Fiecare utilizator trebuie să aibă doar permisiunile necesare pentru activitatea sa.

Un angajat care lucrează cu documente obișnuite nu ar trebui să aibă automat drepturi administrative asupra serverelor companiei.

Dacă un cont este compromis, limitarea permisiunilor poate reduce impactul atacului.

### **13.3. Protecția infrastructurii de backup**

Sistemele de backup trebuie protejate separat de infrastructura principală.

Recomandări:

- Conturi administrative separate.
- Autentificare multifactor.
- Restricționarea accesului la consola de backup.
- Copii offline sau imuabile.
- Monitorizarea operațiunilor de ștergere.
- Testarea periodică a restaurării.

### **13.4. Soluții de securitate pentru endpoint-uri**

Companiile pot utiliza soluții precum EDR (Endpoint Detection and Response) și XDR (Extended Detection and Response).

Acestea pot ajuta la identificarea activităților suspecte de pe calculatoare, servere și alte sisteme.

De exemplu, dacă un proces începe brusc să modifice un număr foarte mare de fișiere, soluția de securitate poate identifica un comportament neobișnuit și poate declanșa o alertă sau o acțiune de izolare.

### **13.5. Instruirea angajaților**

Tehnologia nu este suficientă dacă utilizatorii nu cunosc riscurile.

Angajații trebuie să știe:

- Cum recunosc mesajele de phishing.
- Cum verifică atașamentele suspecte.
- De ce nu trebuie să instaleze programe necunoscute.
- Cum raportează un incident.
- De ce nu trebuie să conecteze dispozitive USB necunoscute.

Un angajat informat poate preveni un incident înainte ca acesta să afecteze întreaga organizație.

## **14. RPO și RTO: două concepte importante în recuperarea datelor**

În securitatea organizațională, nu este suficient să spui că ai backup. Trebuie să știi și cât de repede poți reveni la activitate și cât de multe date îți poți permite să pierzi.

Aici intervin două concepte.

### **RPO – Recovery Point Objective**

RPO reprezintă cantitatea maximă de date pe care o organizație își permite să o piardă, exprimată de regulă ca interval de timp.

Exemplu:

Dacă ai un RPO de 4 ore, organizația urmărește să poată recupera datele până la un punct aflat cu cel mult 4 ore înainte de incident.

Cu alte cuvinte, dacă sistemul se defectează la ora 16:00, ținta este ca datele recuperate să nu fie mai vechi de ora 12:00.

### **RTO – Recovery Time Objective**

RTO reprezintă timpul-țintă în care un sistem sau un serviciu trebuie readus în funcțiune după un incident.

Exemplu:

Dacă RTO este de 8 ore, organizația urmărește să restabilească serviciul în maximum 8 ore.

## **Exemplu simplificat**

**RPO**

# **4 ore**

Cât de multe date îți poți permite să pierzi

**RTO**

# **8 ore**

În cât timp trebuie restabilit serviciul

**De reținut:**

- RPO se referă la pierderea de date.
- RTO se referă la timpul necesar recuperării serviciului.

Aceste obiective trebuie stabilite în funcție de importanța sistemelor și de nevoile organizației. Nu toate aplicațiile au aceleași cerințe.

## **15. Greșeli frecvente în protecția împotriva ransomware**

Chiar dacă o persoană sau o companie realizează backup, anumite greșeli pot face copiile inutile exact atunci când este nevoie de ele.

| Greșeală                                         | De ce este periculoasă                         |
| ------------------------------------------------ | ---------------------------------------------- |
| Păstrarea tuturor copiilor pe același calculator | Un singur atac poate afecta toate copiile      |
| HDD conectat permanent                           | Ransomware-ul îl poate accesa                  |
| Lipsa copiilor externe                           | Un incident fizic poate distruge toate datele  |
| Lipsa istoricului de versiuni                    | Fișierele criptate pot înlocui versiunile bune |
| Niciun test de restaurare                        | Nu știi dacă backup-ul funcționează            |
| Cont de backup fără MFA                          | Atacatorul poate compromite și copiile         |
| Actualizări amânate                              | Vulnerabilitățile pot rămâne exploatabile      |
| Plata imediată a răscumpărării                   | Nu garantează recuperarea datelor              |

## **16. Lista de verificare REZNEX – Ești pregătit împotriva ransomware?**

Folosește această listă pentru a verifica dacă ai luat măsurile esențiale.

**Protecția dispozitivului**

- Sistemul de operare este actualizat.
- Aplicațiile sunt actualizate.
- Folosesc o soluție de securitate potrivită dispozitivului.
- Nu instalez programe din surse necunoscute.
- Nu deschid atașamente suspecte.
- Folosesc un cont fără privilegii administrative pentru activitățile obișnuite, atunci când este posibil.

**Protecția datelor**

- Am cel puțin o copie de siguranță a datelor importante.
- Respect principiile regulii 3-2-1.
- Am o copie offline sau imuabilă.
- Backup-ul este protejat prin autentificare corespunzătoare.
- Există versiuni anterioare ale fișierelor importante.
- Am testat restaurarea unor fișiere.

**Pregătirea pentru incidente**

- Știu cum să deconectez dispozitivul de la rețea.
- Știu cui trebuie să raportez un incident.
- Am un plan de recuperare a datelor.
- Cunosc diferența dintre backup și sincronizare.
- Știu că plata răscumpărării nu garantează recuperarea.

## **17. Studiu de caz: O companie își pierde accesul la toate documentele**

Să analizăm o situație realistă.

O companie cu aproximativ 40 de angajați folosește un server central pentru documente, facturi, contracte și proiecte.

În fiecare zi, angajații accesează documentele prin rețeaua internă.

Compania are și un HDD extern pe care realizează backup automat. Problema este că HDD-ul rămâne conectat permanent la server.

Într-o zi, un angajat primește un e-mail care pare să conțină o factură de la un furnizor. Deschide atașamentul, iar calculatorul său este compromis.

Atacatorul reușește să obțină acces la infrastructura companiei și ajunge la serverul central.

Începe criptarea documentelor. Ulterior, sunt afectate și fișierele de pe HDD-ul extern conectat permanent.

Dimineața următoare, compania descoperă că nu mai poate accesa documentele și primește un mesaj prin care i se solicită o răscumpărare.

### **Ce greșeli a făcut compania?**

1. Angajații nu erau suficient de instruiți pentru identificarea mesajelor de phishing.
2. Accesul la infrastructură nu era suficient de bine segmentat.
3. Backup-ul era conectat permanent la server.
4. Nu exista o copie imuabilă sau offline separată.
5. Nu fusese testată suficient procedura de restaurare.

### **Cum ar fi putut preveni situația?**

Compania ar fi trebuit să:

- Instruiască periodic angajații.
- Folosească MFA pentru conturile importante.
- Aplice principiul privilegiilor minime.
- Segmenteze rețeaua.
- Păstreze copii de siguranță offline sau imuabile.
- Testeze periodic recuperarea datelor.
- Monitorizeze activitățile suspecte din infrastructură.

**Concluzia studiului de caz:** un backup realizat fără o strategie de protecție poate deveni inutil exact atunci când ai cea mai mare nevoie de el.

## **18. Test de verificare a cunoștințelor**

Acum să verificăm dacă informațiile prezentate au fost înțelese.

**Test REZNEX**

0 / 8 răspunsuri

**1. Ce este ransomware?**

Un program care optimizează calculatorul

Un program malițios care blochează accesul la date și solicită o răscumpărare

O aplicație pentru realizarea copiilor de siguranță

**2. Ce înseamnă double extortion?**

Atacatorul criptează datele și amenință că publică informațiile furate

Atacatorul trimite două e-mailuri

Utilizatorul realizează două copii de siguranță

**3. Ce presupune regula 3-2-1?**

3 parole, 2 calculatoare și un antivirus

3 copii, 2 tipuri de medii și o copie într-o altă locație

3 backup-uri în același folder

**4. De ce este periculos să lași HDD-ul de backup conectat permanent?**

Pentru că se descarcă bateria

Pentru că ransomware-ul îl poate accesa și compromite

Pentru că fișierele devin automat publice

**5. Care este diferența principală dintre sincronizare și backup?**

Nu există nicio diferență

Sincronizarea reflectă modificările, iar backup-ul păstrează copii recuperabile

Backup-ul funcționează numai fără internet

**6. Ce trebuie să faci când suspectezi o infectare ransomware activă?**

Să conectezi toate HDD-urile pentru salvare

Să plătești imediat răscumpărarea

Să izolezi dispozitivul de rețea și să anunți persoanele responsabile

**7. Ce reprezintă RPO?**

Cantitatea maximă de date pe care organizația își permite să o piardă, exprimată ca interval de timp

Timpul necesar pentru instalarea unui antivirus

Numărul de copii de siguranță

**8. Ce reprezintă RTO?**

Timpul-țintă pentru restabilirea unui sistem sau serviciu

Numărul de utilizatori ai unui server

Durata de viață a unui HDD

Verifică răspunsurile

Răspunde la toate cele 8 întrebări.

## **19. Concluzie: Ce trebuie să reții din această lecție?**

Ransomware reprezintă o amenințare serioasă deoarece poate afecta atât accesul la informații, cât și continuitatea activității unei persoane sau organizații.

Un atac poate începe de la un simplu e-mail, un program descărcat dintr-o sursă nesigură sau o vulnerabilitate neactualizată.

Cele mai importante lucruri pe care trebuie să le reții sunt:

- Ransomware-ul poate cripta fișierele și poate bloca accesul la informații.
- Unele atacuri implică și furtul datelor înainte de criptare.
- Plata răscumpărării nu garantează recuperarea informațiilor.
- Regula 3-2-1 este o bază importantă pentru strategia de backup.
- O copie offline sau imuabilă poate proteja datele împotriva atacurilor.
- Sincronizarea nu înlocuiește automat backup-ul.
- Restaurarea trebuie testată periodic.
- În cazul unei infectări, dispozitivul trebuie izolat și incidentul trebuie investigat înainte de recuperarea datelor.

**Mesajul final REZNEX**

Nu te baza pe faptul că nu vei fi niciodată victima unui atac ransomware. Bazează-te pe faptul că ai un plan prin care îți poți proteja și recupera datele chiar dacă un astfel de atac are loc.

## **20. Materiale și resurse suplimentare**

Pentru aprofundarea subiectului, recomandăm următoarele resurse:

1. [No More Ransom – Instrumente de identificare și recuperare în cazul ransomware](https://www.nomoreransom.org/).
2. [CISA – StopRansomware: recomandări și ghiduri de protecție](https://www.cisa.gov/stopransomware).
3. [CISA – Recomandări generale pentru securitatea digitală](https://www.cisa.gov/secure-our-world).
4. [NCSC – Ghid privind prevenirea și gestionarea ransomware](https://www.ncsc.gov.uk/collection/ransomware).
5. [NIST – Cybersecurity Framework](https://www.nist.gov/cyberframework).
