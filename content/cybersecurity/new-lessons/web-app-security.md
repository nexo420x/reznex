NIVEL ÎNCEPĂTOR–INTERMEDIAR · DURATĂ ESTIMATĂ: 40–50 MINUTE





## **Introducere**

Aplicațiile web fac parte din activitățile noastre zilnice. Le folosim pentru cumpărături, plăți, comunicare, administrarea documentelor, rezervări și accesarea serviciilor online.

În spatele unei pagini aparent simple se află însă mai multe componente: interfața pe care o vedem, serverele care procesează cererile, bazele de date care păstrează informațiile și mecanismele care stabilesc cine are voie să acceseze anumite funcții.

O aplicație web poate avea un design modern și o experiență de utilizare foarte bună, dar să fie vulnerabilă dacă nu verifică în mod corect datele primite sau drepturile utilizatorilor.

În această lecție vom analiza două categorii importante de vulnerabilități:

- **Atacurile prin injecție** – situații în care datele introduse de utilizator sunt interpretate greșit de aplicație drept instrucțiuni.
- **Problemele de control al accesului** – situații în care un utilizator poate vedea sau modifica informații pentru care nu are permisiune.

Vom explica aceste concepte de la zero, vom analiza exemple și vom vedea ce măsuri pot preveni astfel de incidente.

## **1. Cum funcționează o aplicație web?**

Pentru a înțelege vulnerabilitățile, trebuie să cunoaștem mai întâi structura de bază a unei aplicații web.


[stratoflow.com](https://stratoflow.com/web-application-development/)

În general, există trei componente principale:

**1. Clientul (browserul)**

Este aplicația prin care utilizatorul accesează serviciul. Exemple: Chrome, Firefox, Safari sau Edge.

Browserul afișează paginile, trimite formulare și comunică cu serverul.

**2. Serverul**

Serverul primește cererile browserului și execută logica aplicației. De exemplu, verifică datele de autentificare, calculează prețul unei comenzi sau stabilește dacă un utilizator are dreptul să acceseze o anumită pagină.

**3. Baza de date**

Aici sunt păstrate informațiile aplicației: conturi, parole în formă securizată, comenzi, mesaje, profiluri și alte date.

### **Exemplu practic**

Să presupunem că intri într-un magazin online și cauți un produs.

1. Introduci numele produsului în bara de căutare.
2. Browserul trimite cererea către server.
3. Serverul caută produsul în baza de date.
4. Rezultatele sunt trimise înapoi browserului.
5. Browserul afișează produsele găsite.

Problema apare atunci când aplicația nu tratează corect datele primite de la utilizator. O valoare introdusă într-un formular poate ajunge să fie interpretată ca o comandă, nu ca simplă informație.

Aceasta este una dintre ideile fundamentale din securitatea aplicațiilor web.

## **2. Ce înseamnă o vulnerabilitate prin injecție?**

O vulnerabilitate prin injecție apare atunci când o aplicație transmite date către un alt sistem fără să le separe și să le trateze corect ca date.

În loc să proceseze doar informația introdusă de utilizator, sistemul poate ajunge să interpreteze o parte din aceasta ca instrucțiune.

Imaginează-ți că îi ceri unui angajat să caute un anumit nume într-un dosar. Dacă sistemul de căutare nu face diferența între numele căutat și comenzile administrative, o solicitare introdusă greșit poate influența operațiunea.

În aplicațiile web, astfel de probleme pot afecta bazele de date, interpretoarele de comenzi sau alte componente.

### **2.1. SQL Injection**


[getastra.com](https://www.getastra.com/blog/security-audit/sql-server-audit/)

SQL Injection, prescurtat SQLi, este o vulnerabilitate care apare atunci când o aplicație construiește interogări către o bază de date folosind date introduse de utilizator, fără separarea sigură dintre date și instrucțiunile SQL.

SQL este un limbaj utilizat pentru gestionarea bazelor de date.

O aplicație poate folosi SQL pentru:

- verificarea existenței unui cont;
- afișarea produselor;
- obținerea informațiilor despre comenzi;
- actualizarea datelor unui utilizator;
- ștergerea unor înregistrări.

**Cum apare vulnerabilitatea?**

Să presupunem că o aplicație construiește o interogare SQL prin alipirea directă a textului introdus într-un formular.

Dacă aplicația nu tratează corect caracterele speciale și nu utilizează mecanisme sigure, un atacator poate modifica sensul interogării.

Consecințele pot include:

- acces neautorizat la informații;
- citirea datelor altor utilizatori;
- modificarea sau ștergerea înregistrărilor;
- ocolirea unor verificări de autentificare;
- compromiterea unor componente ale aplicației.

**Cum se previne SQL Injection?**

Cea mai importantă măsură este utilizarea interogărilor parametrizate, cunoscute și ca *prepared statements*.

Acestea permit aplicației să transmită separat instrucțiunea SQL și valorile introduse de utilizator. Astfel, datele sunt tratate ca valori, nu ca instrucțiuni suplimentare.

Alte măsuri utile:

- folosirea unui ORM configurat în mod sigur;
- validarea datelor în funcție de tipul și formatul așteptat;
- acordarea unor permisiuni minime contului folosit de aplicație pentru baza de date;
- evitarea afișării erorilor SQL detaliate utilizatorilor;
- testarea periodică a aplicației.

Un lucru important: simpla eliminare a unor caractere speciale nu reprezintă o protecție suficientă. Aplicația trebuie construită astfel încât datele și comenzile să rămână separate.

### **2.2. Cross-Site Scripting (XSS)**



Cross-Site Scripting, prescurtat XSS, este o vulnerabilitate prin care un atacator poate determina o aplicație web să afișeze sau să execute cod JavaScript nedorit în browserul altui utilizator.

JavaScript este limbajul folosit pentru numeroase funcții interactive ale site-urilor.

Să presupunem că un site permite utilizatorilor să publice comentarii. Dacă aplicația afișează comentariile fără să trateze în siguranță conținutul introdus, un comentariu malițios poate ajunge să fie interpretat ca fiind cod.

**Ce poate face un atacator prin XSS?**

În funcție de vulnerabilitate și de protecțiile existente, poate:

- modifica temporar conținutul paginii afișate victimei;
- afișa formulare false;
- determina browserul să execute acțiuni nedorite;
- accesa anumite informații disponibile în contextul paginii;
- încerca să compromită sesiunea utilizatorului.

XSS nu înseamnă automat că atacatorul poate fura orice parolă sau orice cookie. Impactul depinde de contextul vulnerabilității și de mecanismele de protecție implementate.

**Tipuri principale de XSS**

1. **Stored XSS** – codul malițios este salvat în aplicație, de exemplu într-un comentariu, și este transmis ulterior utilizatorilor care vizualizează conținutul.
2. **Reflected XSS** – conținutul malițios este transmis printr-o cerere și reflectat de aplicație în răspuns.
3. **DOM-based XSS** – vulnerabilitatea apare în modul în care codul JavaScript din browser prelucrează date și modifică pagina.

**Cum se previne XSS?**

- Se utilizează escaparea corespunzătoare a datelor înainte de afișare.
- Se evită introducerea directă a conținutului necontrolat în HTML.
- Se folosesc metode sigure de manipulare a DOM-ului.
- Se implementează o politică Content Security Policy (CSP).
- Se folosesc cookie-uri cu atribute de securitate adecvate.
- Se testează formularele, comentariile și câmpurile în care utilizatorii pot introduce text.

Reține: validarea datelor este utilă, dar nu înlocuiește escaparea corectă la afișare.

### **2.3. Command Injection**

Command Injection apare atunci când o aplicație transmite date necontrolate către un interpretor de comenzi al sistemului de operare.

De exemplu, un server poate utiliza o comandă pentru a procesa un fișier sau pentru a verifica o resursă. Dacă datele primite de la utilizator sunt introduse nesigur în acea comandă, atacatorul poate influența instrucțiunile executate.

Consecințele pot fi grave:

- executarea unor comenzi neautorizate;
- accesarea fișierelor serverului;
- modificarea sau ștergerea unor date;
- compromiterea serverului.

**Prevenire:**

- evitarea executării comenzilor de sistem atunci când există alternative sigure;
- utilizarea API-urilor dedicate;
- transmiterea argumentelor separat, fără construirea comenzilor prin concatenare;
- limitarea permisiunilor procesului care rulează aplicația;
- izolarea componentelor care procesează fișiere.

## **3. Controlul accesului: cine are voie să facă ce?**


[newsletter.systemdesign.one](https://newsletter.systemdesign.one/p/system-design-fundamentals)

Controlul accesului reprezintă procesul prin care o aplicație decide ce informații și funcții poate utiliza fiecare persoană.

Este important să înțelegem diferența dintre două concepte:

**Autentificare (Authentication)**

Răspunde la întrebarea: „Cine ești?”

De exemplu, introduci adresa de e-mail și parola, iar aplicația verifică dacă datele corespund unui cont.

**Autorizare (Authorization)**

Răspunde la întrebarea: „Ce ai voie să faci?”

După autentificare, aplicația trebuie să verifice dacă ai dreptul să vezi un document, să modifici un profil, să ștergi o comandă sau să administrezi alți utilizatori.

O persoană poate fi autentificată corect și totuși să nu aibă dreptul să acceseze anumite informații.

### **3.1. Exemple de roluri și permisiuni**

Să presupunem că o companie folosește o aplicație internă.

| Rol           | Permisiuni                                     |
| ------------- | ---------------------------------------------- |
| Vizitator     | Vizualizarea informațiilor publice             |
| Utilizator    | Acces la propriul cont și propriile documente  |
| Editor        | Crearea și modificarea conținutului            |
| Administrator | Administrarea utilizatorilor și configurărilor |

Dacă un utilizator obișnuit poate accesa funcții rezervate administratorilor, aplicația are o problemă de control al accesului.

### **3.2. Broken Access Control**

Broken Access Control este o categorie de vulnerabilități în care restricțiile de acces nu sunt aplicate corect.

Aceasta poate permite unui utilizator să obțină acces la date sau funcții care ar trebui să fie protejate.

Exemplu:

Un magazin online permite fiecărui client să își consulte comenzile. O comandă are un identificator folosit în adresa paginii.

Dacă aplicația verifică doar dacă utilizatorul este autentificat, dar nu verifică dacă acea comandă îi aparține, un client ar putea ajunge la informațiile altui client prin modificarea identificatorului.

Problema nu este neapărat faptul că identificatorul poate fi ghicit. Problema reală este lipsa verificării permisiunilor pe server.

### **3.3. IDOR – Insecure Direct Object Reference**



IDOR este o formă frecventă de problemă de control al accesului.

Apare atunci când aplicația oferă acces la un obiect folosind un identificator direct, dar nu verifică dacă utilizatorul are dreptul să acceseze acel obiect.

Un obiect poate fi:

- un document;
- o factură;
- o comandă;
- un profil;
- o fotografie;
- un mesaj;
- un fișier încărcat.

**Exemplu simplificat**

Să presupunem că utilizatorul A are acces la documentul cu identificatorul 150, iar utilizatorul B are acces la documentul 151.

Aplicația primește cererea pentru un document și verifică dacă utilizatorul este autentificat. Dacă nu verifică și proprietarul documentului, utilizatorul A ar putea primi documentul utilizatorului B.

**Cum se previne IDOR?**

- Verificarea drepturilor la fiecare cerere care accesează un obiect.
- Asocierea obiectelor cu proprietarii lor.
- Verificarea apartenenței obiectului la utilizatorul autentificat.
- Aplicarea regulilor de autorizare pe server.
- Testarea accesului folosind conturi cu roluri și permisiuni diferite.

Ascunderea identificatorilor sau folosirea unor identificatori greu de ghicit poate reduce anumite riscuri, dar nu înlocuiește verificarea autorizării.

## **4. Principiul privilegiului minim**

Principiul privilegiului minim, cunoscut ca *Principle of Least Privilege*, presupune că fiecare utilizator, aplicație sau proces trebuie să primească doar permisiunile strict necesare pentru activitatea sa.

De exemplu:

- un angajat care consultă facturi nu are nevoie de dreptul de a șterge conturi;
- un editor de conținut nu trebuie să poată modifica setările de securitate;
- un serviciu care doar citește date nu ar trebui să aibă permisiuni de ștergere;
- un cont tehnic nu trebuie să aibă automat drepturi de administrator.

Acest principiu limitează impactul unui atac.

Dacă un cont este compromis, atacatorul nu va avea automat acces la toate funcțiile sistemului, ci doar la cele permise acelui cont.

## **5. Cum se construiește o aplicație web mai sigură?**

Securitatea nu trebuie adăugată doar la finalul dezvoltării. Ea trebuie luată în considerare de la proiectare până la mentenanță.

### **5.1. Validarea datelor**

Aplicația trebuie să verifice dacă informațiile primite sunt conforme cu ceea ce așteaptă.

Exemple:

- o adresă de e-mail trebuie să respecte un format acceptat;
- un câmp numeric trebuie să primească valori numerice;
- un identificator trebuie să respecte tipul așteptat;
- un fișier încărcat trebuie verificat în funcție de tip, dimensiune și conținut.

Validarea trebuie făcută pe server, chiar dacă există verificări și în browser. Verificările din browser pot fi ocolite.

### **5.2. Utilizarea HTTPS**



HTTPS protejează comunicația dintre browser și server folosind TLS.

Acest mecanism ajută la:

- criptarea datelor transmise;
- protejarea integrității comunicației;
- verificarea identității serverului prin certificatul digital.

Fără HTTPS, informații precum datele de autentificare sau conținutul formularelor pot fi expuse în anumite scenarii de interceptare a traficului.

HTTPS este esențial, dar nu repară vulnerabilitățile din codul aplicației. Un site poate folosi HTTPS și totuși să fie vulnerabil la SQL Injection, XSS sau IDOR.

### **5.3. Protejarea sesiunilor**

După autentificare, aplicația folosește de obicei o sesiune pentru a recunoaște utilizatorul între mai multe cereri.

Dacă un atacator obține un identificator de sesiune, poate încerca să utilizeze sesiunea respectivă.

Măsuri recomandate:

- cookie-uri cu atributul `Secure`;
- atributul `HttpOnly` pentru cookie-urile care nu trebuie accesate de JavaScript;
- atributul `SameSite` configurat adecvat;
- regenerarea identificatorului de sesiune după autentificare;
- expirarea sesiunilor inactive;
- invalidarea sesiunii la deconectare;
- protecție CSRF pentru operațiunile care modifică date.

### **5.4. Protecția împotriva CSRF**

Cross-Site Request Forgery (CSRF) este un atac prin care un utilizator autentificat poate fi determinat să trimită o cerere nedorită către un site pe care îl folosește.

De exemplu, dacă o aplicație nu protejează corespunzător operațiunile de modificare a datelor, o pagină malițioasă poate încerca să determine browserul victimei să trimită o cerere folosind sesiunea existentă.

Protecțiile includ:

- tokenuri CSRF;
- configurarea adecvată a cookie-urilor SameSite;
- verificarea originii cererilor, acolo unde este potrivit;
- evitarea operațiunilor care modifică date prin cereri GET.

### **5.5. Actualizări și dependențe**

Aplicațiile web utilizează biblioteci, framework-uri și componente externe.

Dacă o componentă conține o vulnerabilitate, aceasta poate afecta și aplicația care o utilizează.

De aceea:

- framework-urile trebuie actualizate;
- dependențele trebuie inventariate;
- vulnerabilitățile cunoscute trebuie evaluate și remediate;
- actualizările trebuie testate înainte de implementare;
- componentele care nu mai sunt utilizate trebuie eliminate.

Acest subiect va fi aprofundat în lecția 7, dedicată lanțului de aprovizionare software.

## **6. Testarea securității aplicațiilor web**

O aplicație nu devine sigură doar pentru că funcționează corect în utilizarea obișnuită. Trebuie testată și în situații neobișnuite sau în care utilizatorul încearcă să depășească limitele stabilite.

Testarea de securitate poate include:

**1. Revizuirea codului**

Dezvoltatorii verifică dacă datele sunt prelucrate în siguranță, dacă permisiunile sunt aplicate corect și dacă există operațiuni riscante.

**2. Testarea autentificării și autorizării**

Se verifică dacă fiecare rol poate accesa doar funcțiile și informațiile permise.

**3. Testarea validării datelor**

Se verifică modul în care aplicația gestionează date incorecte, neașteptate sau periculoase.

**4. Testarea automată**

Instrumentele specializate pot identifica anumite probleme cunoscute și configurații nesigure.

**5. Testarea manuală**

Un specialist analizează comportamentul aplicației și verifică dacă mecanismele de securitate funcționează în scenarii reale.

Testele trebuie efectuate numai pe aplicații proprii sau pentru care există permisiune explicită. Nu este acceptabil să testezi vulnerabilități pe site-uri aleatorii fără autorizare.

## **7. Instrumente utile pentru învățare și testare**


**OWASP ZAP**

Instrument pentru testarea securității aplicațiilor web. Poate identifica anumite vulnerabilități și probleme de configurare.

[Site oficial OWASP ZAP](https://www.zaproxy.org/)


**Burp Suite**

Platformă utilizată pentru analiza și testarea traficului dintre browser și aplicația web.

[Site oficial Burp Suite](https://portswigger.net/burp)


**OWASP WebGoat**

Aplicație intenționat vulnerabilă, creată pentru învățarea securității web în condiții controlate.

[Proiectul OWASP WebGoat](https://owasp.org/www-project-webgoat/)


**OWASP Juice Shop**

Aplicație vulnerabilă de antrenament, potrivită pentru exerciții practice de securitate web.

[Proiectul OWASP Juice Shop](https://owasp.org/www-project-juice-shop/)

Aceste instrumente sunt utile pentru instruire, audit și testare autorizată. Pentru început, OWASP Juice Shop și WebGoat oferă un mediu controlat în care poți înțelege vulnerabilitățile fără să afectezi sisteme reale.

## **8. Studiu de caz: un magazin online cu acces neautorizat la comenzi**

Să presupunem că o companie deține un magazin online. Clienții se autentifică și pot consulta comenzile plasate.

În urma unei verificări, echipa descoperă că un client poate accesa o comandă care aparține altui client.

**Ce s-a întâmplat?**

Aplicația verifica dacă utilizatorul era autentificat, dar nu verifica dacă respectivul utilizator era proprietarul comenzii.

**Ce informații ar putea fi expuse?**

În funcție de datele păstrate în comandă:

- numele clientului;
- adresa de livrare;
- produsele comandate;
- detalii despre achiziție;
- alte informații personale.

**Care a fost greșeala?**

Echipa de dezvoltare a confundat autentificarea cu autorizarea.

Faptul că un client are un cont valid nu înseamnă că poate accesa toate comenzile din sistem.

**Cum se remediază?**

1. Se implementează verificarea proprietarului fiecărei comenzi.
2. Se aplică autorizarea pe server, pentru fiecare cerere.
3. Se testează accesul folosind mai multe conturi.
4. Se verifică jurnalele pentru identificarea accesărilor suspecte.
5. Se evaluează dacă au fost expuse date personale și se urmează procedura de răspuns la incident.

**Lecția principală:** fiecare cerere trebuie verificată în funcție de identitatea utilizatorului și de permisiunile sale. Nu este suficient ca acesta să fie autentificat.

## **9. Checklist REZNEX – securitatea aplicațiilor web**

Folosește această listă pentru a verifica dacă ai înțeles principalele măsuri de protecție.

- Aplicația folosește HTTPS.
- Datele introduse de utilizatori sunt validate pe server.
- Interogările către baze de date sunt parametrizate.
- Conținutul utilizatorilor este afișat în siguranță.
- Rolurile și permisiunile sunt definite clar.
- Fiecare cerere verifică drepturile utilizatorului.
- Utilizatorii pot accesa doar propriile documente și înregistrări.
- Sesiunile sunt protejate prin cookie-uri configurate corespunzător.
- Aplicația este actualizată periodic.
- Testele de securitate sunt efectuate în mod regulat.
- Erorile tehnice nu dezvăluie informații sensibile.
- Conturile și serviciile folosesc privilegiile minime necesare.

## **10. Test de verificare a cunoștințelor**

**Evaluare REZNEX**

0 / 8 răspunsuri

**1. Ce este SQL Injection?**

Un atac asupra conexiunii Wi-Fi

O vulnerabilitate prin care datele pot modifica o interogare SQL

O metodă de criptare a bazelor de date

**2. Ce înseamnă autentificarea?**

Verificarea identității utilizatorului

Acordarea tuturor permisiunilor

Criptarea bazei de date

**3. Ce este IDOR?**

O eroare de conexiune

O problemă de control al accesului la obiecte

Un protocol de criptare

**4. Care este cea mai potrivită măsură împotriva SQL Injection?**

Schimbarea culorii formularului

Ascunderea butonului de autentificare

Utilizarea interogărilor parametrizate

**5. Ce descrie vulnerabilitatea XSS?**

Executarea de cod nedorit în browserul altui utilizator

Blocarea routerului

Furtul fizic al serverului

**6. Ce presupune principiul privilegiului minim?**

Toți utilizatorii devin administratori

Fiecare primește doar permisiunile necesare

Nimeni nu are voie să acceseze aplicația

**7. Este HTTPS suficient pentru a elimina vulnerabilitățile aplicației?**

Da, elimină toate atacurile

Nu, protejează comunicația, dar nu repară vulnerabilitățile din cod

Da, dacă site-ul are un design modern

**8. Unde trebuie verificată autorizarea?**

Doar în interfața browserului

Doar la prima autentificare

Pe server, pentru fiecare operațiune relevantă

Verifică răspunsurile

## **11. Concluzie**

Securitatea unei aplicații web depinde atât de modul în care sunt prelucrate datele, cât și de modul în care sunt acordate permisiunile.

În această lecție ai învățat că:

- Injecțiile apar atunci când datele sunt interpretate greșit drept instrucțiuni.
- SQL Injection poate compromite informațiile din bazele de date.
- XSS poate determina browserul să execute cod nedorit.
- Command Injection poate afecta serverul care rulează aplicația.
- Autentificarea și autorizarea sunt două procese diferite.
- IDOR permite accesul neautorizat la obiecte dacă aplicația nu verifică drepturile utilizatorului.
- HTTPS, interogările parametrizate, validarea datelor și privilegiul minim sunt măsuri importante de securitate.

O aplicație sigură nu trebuie doar să funcționeze corect pentru utilizatorii obișnuiți. Trebuie să se comporte corect și atunci când primește date neașteptate sau cereri pe care utilizatorul nu ar trebui să le poată executa.

## **12. Resurse pentru aprofundare**

1. [OWASP Top 10](https://owasp.org/www-project-top-ten/) – cele mai importante categorii de riscuri pentru aplicațiile web.
2. [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/) – recomandări tehnice pentru dezvoltarea sigură.
3. [PortSwigger Web Security Academy](https://portswigger.net/web-security) – lecții și laboratoare practice gratuite.
4. [OWASP Juice Shop](https://owasp.org/www-project-juice-shop/) – mediu de antrenament pentru securitate web.
5. [OWASP WebGoat](https://owasp.org/www-project-webgoat/) – exerciții educaționale pentru înțelegerea vulnerabilităților.

**Finalul Lecției 3 – REZNEX**
