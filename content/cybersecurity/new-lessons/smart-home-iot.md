NIVEL ÎNCEPĂTOR–INTERMEDIAR · DURATĂ ESTIMATĂ: 40–50 MINUTE





## **Introducere**

Imaginează-ți o locuință în care luminile se aprind automat, temperatura este controlată de pe telefon, camera de supraveghere transmite imagini în timp real, iar ușa de la intrare poate fi încuiată de la distanță.

Toate aceste funcții sunt posibile datorită dispozitivelor inteligente și tehnologiei IoT.

IoT vine de la *Internet of Things*, adică Internetul Lucrurilor. Termenul descrie obiectele fizice conectate la internet sau la alte rețele, care pot colecta, transmite și procesa informații.

Aceste dispozitive ne fac viața mai comodă, dar introduc și riscuri de securitate. Un dispozitiv configurat necorespunzător poate deveni o cale de acces către rețeaua locuinței sau către informațiile personale ale utilizatorilor.

În această lecție vom învăța:

- ce este IoT și cum funcționează;
- care sunt cele mai frecvente vulnerabilități ale dispozitivelor inteligente;
- cum pot fi compromise camerele, routerele și sistemele smart home;
- cum configurăm corect o rețea pentru dispozitive IoT;
- cum protejăm datele personale;
- ce trebuie să facem dacă suspectăm că un dispozitiv a fost compromis.

## **1. Ce este Internet of Things (IoT)?**


[linko.com.hk](https://www.linko.com.hk/blogs/general/bluetooth-mesh-vs-zigbee-choosing-the-best-smart-home-solution)

IoT reprezintă o rețea de dispozitive fizice care comunică prin internet sau prin alte tehnologii de conectivitate.

Spre deosebire de un calculator obișnuit, multe dispozitive IoT au funcții limitate, sunt proiectate să funcționeze permanent și nu sunt administrate zilnic de utilizator.

Exemple de dispozitive IoT:

- camere de supraveghere conectate la internet;
- sonerii inteligente;
- becuri și prize inteligente;
- termostate și sisteme de climatizare;
- televizoare smart;
- asistenți vocali;
- roboți de aspirare;
- senzori pentru uși, ferestre și mișcare;
- yale și sisteme inteligente de acces;
- electrocasnice conectate la internet.

### **Cum funcționează un dispozitiv IoT?**

În general, un dispozitiv IoT conține:

**1. Senzori sau componente de control**

Acestea colectează informații din mediul înconjurător sau execută anumite acțiuni.

De exemplu, un senzor de temperatură măsoară temperatura unei camere, iar un termostat poate porni sistemul de încălzire.

**2. Conectivitate**

Dispozitivul comunică prin Wi-Fi, Bluetooth, Zigbee, Thread, Ethernet sau alte tehnologii.

**3. Software și firmware**

Firmware-ul este software-ul integrat în dispozitiv, care îi controlează funcționarea.

**4. Aplicație sau platformă de administrare**

Utilizatorul poate controla dispozitivul printr-o aplicație mobilă, o interfață web sau un serviciu cloud.

**5. Servicii cloud, în anumite cazuri**

Unele dispozitive transmit informații către serverele producătorului pentru stocare, procesare sau acces de la distanță.

Acest lucru înseamnă că securitatea unui dispozitiv nu depinde doar de aparatul fizic, ci și de aplicația folosită, contul utilizatorului, rețeaua locală și serviciile externe.

## **2. De ce sunt dispozitivele IoT vulnerabile?**


[krps.org](https://www.krps.org/missouri-news/2025-10-27/employing-cyber-security-is-as-important-as-ever)

Dispozitivele inteligente pot avea vulnerabilități din mai multe motive.

### **2.1. Parole implicite sau slabe**

Unele dispozitive sunt livrate cu parole inițiale comune sau ușor de ghicit.

Dacă utilizatorul nu schimbă parola, dispozitivul poate fi mai ușor de accesat de persoane neautorizate.

Exemple de parole slabe:

- `12345678`;
- `admin123`;
- `password`;
- aceeași parolă utilizată pentru toate dispozitivele.

**Măsura de protecție:** schimbă parola inițială imediat după instalare și folosește o parolă unică, lungă și dificil de ghicit.

### **2.2. Firmware neactualizat**

Firmware-ul controlează funcționarea dispozitivului. La fel ca sistemele de operare și aplicațiile, poate conține vulnerabilități.

Producătorii publică uneori actualizări pentru:

- remedierea problemelor de securitate;
- eliminarea unor vulnerabilități;
- îmbunătățirea autentificării;
- corectarea erorilor de funcționare.

Dacă dispozitivul nu este actualizat, poate rămâne vulnerabil chiar dacă parola este puternică.

**Măsura de protecție:** verifică periodic actualizările și activează actualizarea automată atunci când producătorul oferă această opțiune într-un mod sigur.

### **2.3. Lipsa suportului de securitate**

Unele dispozitive sunt abandonate de producător după câțiva ani.

Acest lucru poate însemna că:

- nu mai primesc actualizări;
- vulnerabilitățile descoperite nu mai sunt remediate;
- aplicația asociată poate deveni incompatibilă;
- serviciile cloud pot fi întrerupte.

Un dispozitiv care funcționează încă nu este neapărat un dispozitiv sigur.

**Măsura de protecție:** verifică înainte de cumpărare perioada de suport software și politica producătorului privind actualizările de securitate.

### **2.4. Servicii și porturi expuse inutil**

Unele dispozitive permit administrarea de la distanță sau oferă servicii de rețea care nu sunt necesare utilizatorului.

Dacă aceste servicii sunt expuse direct pe internet, pot deveni ținte pentru atacatori.

**Măsura de protecție:** dezactivează administrarea de la distanță dacă nu ai nevoie de ea și evită expunerea directă a dispozitivelor IoT la internet.

### **2.5. Protecție slabă a comunicațiilor**

Dacă un dispozitiv transmite date fără protecții adecvate, informațiile pot fi expuse în anumite condiții.

Datele pot include:

- imagini video;
- înregistrări audio;
- informații despre locuință;
- date de autentificare;
- informații despre obiceiurile utilizatorilor.

**Măsura de protecție:** folosește dispozitive și servicii care oferă comunicații criptate și verifică dacă producătorul explică modul în care sunt protejate datele.

## **3. Riscurile specifice dispozitivelor smart home**

Nu toate dispozitivele inteligente prezintă aceleași riscuri. Impactul unei compromiteri depinde de funcțiile dispozitivului și de informațiile pe care le gestionează.

### **3.1. Camere de supraveghere inteligente**


[camera-surveillance-maison.fr](https://camera-surveillance-maison.fr/collections/camera-de-surveillance-interieur)

Camerele inteligente pot transmite imagini în timp real, pot detecta mișcarea și pot permite accesul de la distanță.

Dacă un atacator obține acces neautorizat, pot apărea consecințe precum:

- vizualizarea imaginilor din locuință;
- accesarea înregistrărilor;
- compromiterea intimității membrilor familiei;
- observarea programului și obiceiurilor locatarilor.

**Cum protejăm camerele?**

1. Schimbăm parola inițială.
2. Activăm autentificarea multifactor, dacă este disponibilă.
3. Actualizăm firmware-ul.
4. Dezactivăm accesul de la distanță dacă nu este necesar.
5. Folosim o rețea separată pentru camere și alte dispozitive IoT.
6. Verificăm periodic sesiunile și dispozitivele conectate la cont.
7. Alegem produse de la producători care oferă actualizări și informații clare despre protecția datelor.

Un aspect important: nu cumpăra o cameră doar în funcție de rezoluție sau preț. Politica de actualizare și securitatea contului sunt la fel de importante.

### **3.2. Routerul – centrul rețelei locuinței**


Routerul este unul dintre cele mai importante echipamente dintr-o locuință conectată.

El gestionează comunicația dintre dispozitive și internet și, de regulă, controlează accesul la rețeaua locală.

Dacă routerul este compromis, atacatorul poate obține o poziție favorabilă pentru a încerca să afecteze și alte dispozitive conectate.

**Riscuri asociate routerelor:**

- parole administrative slabe;
- firmware neactualizat;
- administrare de la distanță expusă inutil;
- configurații Wi-Fi nesigure;
- DNS modificat fără acordul utilizatorului;
- dispozitive necunoscute conectate la rețea.

**Cum securizăm routerul?**

- Schimbăm parola de administrare.
- Folosim WPA3 sau WPA2-AES, în funcție de compatibilitate.
- Dezactivăm WPS dacă nu avem nevoie de această funcție.
- Dezactivăm administrarea din internet dacă nu este necesară.
- Instalăm actualizările firmware.
- Verificăm periodic lista dispozitivelor conectate.
- Folosim o parolă Wi-Fi puternică și unică.
- Dezactivăm serviciile pe care nu le folosim.

Nu confunda parola Wi-Fi cu parola de administrare a routerului. Sunt două credențiale diferite și ambele trebuie protejate.

### **3.3. Televizoare inteligente**


[clubic.com](https://www.clubic.com/actualite-539984-smart-tv-un-veritable-espion-connecte-au-c-ur-de-nos-salons.html)

Un televizor smart poate avea microfon, cameră, aplicații, browser și acces la conturi online.

Riscurile pot include:

- colectarea excesivă de date;
- aplicații nesigure;
- conturi compromise;
- software neactualizat;
- setări de confidențialitate prea permisive.

**Recomandări:**

- instalează aplicații doar din surse oficiale;
- elimină aplicațiile pe care nu le folosești;
- verifică permisiunile aplicațiilor;
- dezactivează funcțiile de colectare a datelor care nu sunt necesare;
- actualizează sistemul televizorului;
- protejează conturile de streaming cu parole unice și MFA, dacă este disponibil.

### **3.4. Asistenți vocali**


[nist.gov](https://www.nist.gov/news-events/news/2025/12/securing-smart-speakers-home-health-care-nist-offers-new-guidelines)

Asistenții vocali permit controlul dispozitivelor prin comenzi audio.

Aceștia pot procesa sau stoca anumite înregistrări, în funcție de produs și de setările contului.

Riscurile pot include:

- activări accidentale;
- colectarea unor date mai multe decât este necesar;
- acces neautorizat la cont;
- integrarea cu servicii externe insuficient protejate.

**Recomandări:**

- verifică istoricul comenzilor vocale;
- configurează opțiunile de ștergere a înregistrărilor;
- dezactivează microfonul când nu dorești captarea comenzilor;
- verifică serviciile conectate;
- protejează contul asociat cu MFA.

### **3.5. Prize, becuri și senzori inteligenți**

Aceste dispozitive pot părea lipsite de importanță, dar fac parte din rețeaua locuinței.

O priză inteligentă compromisă poate permite controlul neautorizat al unui aparat. Un senzor compromis poate transmite informații incorecte sau poate dezvălui anumite obiceiuri ale locatarilor.

**Recomandări:**

- schimbă parolele implicite;
- actualizează firmware-ul;
- verifică producătorul și suportul software;
- limitează accesul la funcțiile necesare;
- evită conectarea dispozitivelor necunoscute la rețeaua principală.

## **4. Atacuri frecvente asupra dispozitivelor IoT**

În această secțiune analizăm câteva metode prin care dispozitivele inteligente pot fi atacate.

### **4.1. Brute force și credential stuffing**

Atacatorii pot încerca parole repetate sau pot utiliza parole obținute din breșe de securitate anterioare.

**Brute force** presupune încercarea repetată a unor combinații de autentificare.

**Credential stuffing** presupune folosirea unor combinații de utilizator și parolă furate de pe alte servicii.

Dacă proprietarul folosește aceeași parolă pentru contul camerei și pentru un alt site, compromiterea acelui alt cont poate pune în pericol și camera.

**Prevenire:**

- parole unice;
- MFA;
- limitarea încercărilor de autentificare;
- monitorizarea accesului;
- eliminarea conturilor neutilizate.

### **4.2. Malware și botnet-uri**


[secureiot.house](https://secureiot.house/the-rise-of-iot-botnets-in-2026-what-connected-device-owners-need-to-know/)

Un botnet este o rețea de dispozitive compromise care pot fi controlate de la distanță de un atacator.

Dispozitivele IoT sunt uneori infectate cu malware deoarece au:

- parole slabe;
- firmware vulnerabil;
- servicii expuse;
- mecanisme de actualizare insuficiente.

Atacatorii pot folosi dispozitivele compromise pentru:

- atacuri DDoS;
- transmiterea traficului malițios;
- scanarea altor sisteme;
- alte activități controlate de la distanță.

Un exemplu cunoscut este Mirai, un malware care a compromis numeroase dispozitive IoT și le-a folosit în atacuri de tip DDoS.

**Cum reducem riscul?**

Actualizăm firmware-ul, schimbăm parolele implicite, dezactivăm serviciile inutile și evităm expunerea directă a dispozitivelor la internet.

### **4.3. Atacuri asupra comunicațiilor**

Dispozitivele IoT comunică prin rețele wireless și servicii online.

Dacă aceste comunicații sunt configurate necorespunzător, atacatorii pot încerca să intercepteze sau să modifice informațiile transmise.

Măsurile de protecție includ:

- utilizarea criptării;
- folosirea rețelelor Wi-Fi securizate;
- evitarea protocoalelor nesigure;
- verificarea certificatelor și a conexiunilor;
- actualizarea aplicațiilor și firmware-ului.

### **4.4. Atacuri asupra contului cloud**

Multe dispozitive inteligente sunt administrate printr-un cont online.

Dacă acel cont este compromis, atacatorul poate obține acces la mai multe dispozitive asociate.

De exemplu, un singur cont poate administra:

- camere;
- senzori;
- becuri;
- prize;
- termostatul;
- sistemul de alarmă.

Prin urmare, securitatea contului cloud este la fel de importantă ca securitatea dispozitivelor fizice.

**Recomandări:** folosește o parolă unică, activează MFA, verifică sesiunile active și elimină dispozitivele pe care nu le mai deții.

## **5. Segmentarea rețelei: separă dispozitivele inteligente de calculatoarele personale**


[hp.com](https://www.hp.com/us-en/shop/tech-takes/secure-home-network-remote-work-guide)

Segmentarea rețelei este una dintre cele mai eficiente metode de reducere a riscurilor într-o locuință inteligentă.

Ideea este simplă: nu toate dispozitivele trebuie să comunice liber între ele.

Să presupunem că ai:

- un laptop pe care lucrezi;
- un telefon cu aplicații bancare;
- o cameră de supraveghere;
- un televizor smart;
- mai multe prize inteligente.

Dacă toate sunt conectate la aceeași rețea și pot comunica fără restricții, compromiterea unui dispozitiv vulnerabil poate crește riscul pentru celelalte.

### **Cum poți organiza rețeaua?**

**Exemplu de organizare a unei locuințe**

**Router principal**

Conexiunea la internet și regulile de rețea

Rețeaua principală

**Dispozitive personale**

Laptopuri, telefoane, calculatoare

Rețeaua IoT

**Dispozitive smart**

Camere, prize, senzori, televizoare

Important

Separarea trebuie configurată astfel încât dispozitivele IoT să nu poată accesa liber dispozitivele personale. O rețea Guest nu oferă întotdeauna toate opțiunile de segmentare necesare.

### **Variante de segmentare**

**1. Rețea Guest**

Multe routere oferă o rețea separată pentru vizitatori. Unele permit conectarea dispozitivelor IoT la aceasta.

Verifică dacă există opțiunea de izolare a dispozitivelor și dacă aceasta nu împiedică funcțiile de care ai nevoie.

**2. VLAN-uri**

VLAN-urile permit împărțirea logică a unei rețele în mai multe segmente.

Această metodă este utilizată frecvent în rețele mai avansate și permite definirea unor reguli precise de comunicare.

**3. Reguli firewall**

Firewall-ul poate controla ce dispozitive pot comunica între ele și ce conexiuni sunt permise.

De exemplu, poți permite unui telefon să acceseze aplicația camerei, dar să limitezi accesul camerei către alte dispozitive din rețeaua personală.

## **6. Confidențialitatea datelor în ecosistemele IoT**

Securitatea nu se referă doar la împiedicarea atacurilor. Este important și modul în care producătorii colectează, utilizează și stochează informațiile utilizatorilor.

Un dispozitiv inteligent poate colecta mai multe informații decât ne imaginăm.

Exemple:

- o cameră colectează imagini;
- un asistent vocal poate procesa comenzi audio;
- un termostat poate dezvălui programul locatarilor;
- o sonerie inteligentă poate înregistra vizitatorii;
- un televizor poate colecta informații despre utilizare.

### **Ce trebuie să verificăm înainte de cumpărare?**

1. Ce date colectează dispozitivul?
2. Unde sunt stocate aceste date?
3. Sunt criptate?
4. Cine poate avea acces la ele?
5. Cât timp sunt păstrate?
6. Pot fi șterse de utilizator?
7. Cât timp oferă producătorul actualizări de securitate?
8. Ce se întâmplă dacă producătorul închide serviciul cloud?

### **Principiul minimizării datelor**

Colectarea datelor trebuie limitată la ceea ce este necesar pentru funcționarea serviciului.

Ca utilizator, poți contribui prin:

- dezactivarea colectării opționale;
- revizuirea permisiunilor aplicațiilor;
- ștergerea înregistrărilor inutile;
- evitarea integrării serviciilor de care nu ai nevoie;
- folosirea setărilor de confidențialitate disponibile.

## **7. Ce faci dacă suspectezi că un dispozitiv IoT a fost compromis?**

Este important să recunoști semnele unei posibile compromiteri.

### **Semne care merită investigate**

- apar dispozitive necunoscute în cont;
- setările se modifică fără intervenția ta;
- dispozitivul repornește în mod repetat;
- există autentificări necunoscute;
- camera se activează în momente neașteptate;
- routerul afișează conexiuni neobișnuite;
- dispozitivul începe să comunice cu destinații suspecte;
- aplicația asociată indică schimbări pe care nu le-ai făcut.

Aceste semne nu dovedesc automat existența unui atac, dar justifică verificări.

### **Pași de intervenție**

**Pasul 1 – Izolează dispozitivul**

Dacă suspectezi o compromitere, deconectează dispozitivul de la rețea. Poți opri conexiunea Wi-Fi sau îl poți deconecta fizic, dacă este sigur să faci acest lucru.

**Pasul 2 – Protejează contul asociat**

De pe un dispozitiv sigur:

- schimbă parola contului;
- activează MFA;
- verifică sesiunile active;
- elimină accesul necunoscut;
- verifică adresele de e-mail și metodele de recuperare.

**Pasul 3 – Verifică routerul**

Controlează lista dispozitivelor conectate, setările DNS, regulile firewall și eventualele modificări neautorizate.

**Pasul 4 – Actualizează dispozitivul**

Instalează firmware-ul oficial, dacă există o versiune sigură disponibilă.

**Pasul 5 – Resetează dispozitivul dacă este necesar**

Dacă nu poți restabili încrederea în dispozitiv, poți efectua o resetare la setările din fabrică, conform instrucțiunilor producătorului.

Atenție: resetarea nu garantează remedierea tuturor problemelor și nu înlocuiește instalarea firmware-ului actualizat.

**Pasul 6 – Reconfigurează în siguranță**

Configurează o parolă nouă, activează MFA și conectează dispozitivul într-o rețea separată, acolo unde este posibil.

Dacă dispozitivul face parte dintr-un sistem de alarmă, control acces sau alt sistem cu rol de siguranță fizică, urmează și procedurile producătorului sau ale furnizorului serviciului.

## **8. Cum alegi un dispozitiv IoT sigur?**

Prevenirea începe înainte de cumpărare.

Un dispozitiv ieftin poate deveni costisitor dacă nu primește actualizări, dacă aplicația nu mai funcționează sau dacă datele personale sunt expuse.

### **Criterii de selecție**

| Criteriu          | Ce trebuie verificat                             |
| ----------------- | ------------------------------------------------ |
| Actualizări       | Există suport software pe termen lung?           |
| Autentificare     | Permite parole unice și MFA?                     |
| Criptare          | Comunicațiile sunt protejate?                    |
| Confidențialitate | Există informații clare despre datele colectate? |
| Producător        | Are un istoric credibil de actualizări?          |
| Configurare       | Permite dezactivarea funcțiilor inutile?         |
| Suport            | Există documentație și asistență tehnică?        |

### **Câteva bune practici**

- Cumpără de la producători care publică informații despre securitate.
- Evită dispozitivele fără documentație.
- Verifică perioada de suport.
- Nu instala aplicații din surse necunoscute.
- Nu păstra dispozitive vechi conectate dacă nu mai primesc actualizări.
- Verifică periodic setările de securitate.

## **9. Exercițiu practic: securizează o locuință inteligentă**

Să presupunem că ai următoarele dispozitive:

## **Locuință inteligentă REZNEX**


**Cameră Wi-Fi**

Monitorizare video


**Televizor smart**

Streaming și aplicații


**Asistent vocal**

Comenzi audio


**Priză inteligentă**

Control de la distanță

Înainte de configurare, identifică principalele riscuri:

- Camera folosește parola inițială.
- Televizorul nu a mai fost actualizat de mult.
- Asistentul vocal are acces la mai multe servicii decât este necesar.
- Priza inteligentă este conectată la aceeași rețea cu laptopul de serviciu.
- Routerul permite administrarea de la distanță.

### **Plan de remediere**

1. Schimbă parola camerei și activează MFA pentru contul asociat.
2. Verifică dacă televizorul mai primește actualizări. Dacă nu, evaluează înlocuirea lui sau limitarea conectivității.
3. Revizuiește permisiunile asistentului vocal.
4. Mută dispozitivele IoT într-o rețea separată.
5. Dezactivează administrarea routerului din internet dacă nu ai nevoie de ea.
6. Actualizează firmware-ul routerului.
7. Verifică periodic dispozitivele conectate.

**Rezultatul urmărit:** o locuință în care dispozitivele inteligente își îndeplinesc funcțiile, dar nu au acces inutil la informațiile și echipamentele personale.

## **10. Checklist REZNEX – securitatea locuinței inteligente**

Folosește lista de mai jos pentru o verificare periodică.

- Am schimbat parolele implicite ale dispozitivelor.
- Folosesc parole unice pentru conturile asociate.
- Am activat MFA unde este disponibil.
- Routerul are firmware actualizat.
- Dispozitivele IoT primesc actualizări.
- Am dezactivat serviciile inutile.
- Administrarea de la distanță este dezactivată dacă nu este necesară.
- Wi-Fi-ul este protejat prin WPA2-AES sau WPA3.
- WPS este dezactivat dacă nu îl folosesc.
- Dispozitivele IoT sunt separate de rețeaua principală, dacă echipamentul permite.
- Am verificat lista dispozitivelor conectate.
- Am verificat permisiunile aplicațiilor.
- Am revizuit setările de confidențialitate.
- Știu cum să izolez un dispozitiv suspect.
- Am verificat dacă producătorii mai oferă suport pentru dispozitivele mele.

## **11. Test de verificare a cunoștințelor**

**Evaluare REZNEX**

0 / 8 răspunsuri

**1. Ce înseamnă IoT?**

Internet of Things – dispozitive fizice conectate

Un sistem exclusiv pentru calculatoare

Un tip de parolă

**2. De ce trebuie schimbată parola implicită a unui dispozitiv?**

Pentru a-i crește viteza

Pentru a reduce riscul accesului neautorizat

Pentru a dezactiva internetul

**3. Ce este firmware-ul?**

Un tip de cablu de rețea

O aplicație bancară

Software-ul integrat care controlează dispozitivul

**4. Ce este un botnet IoT?**

O rețea de dispozitive compromise și controlate de la distanță

O rețea Wi-Fi pentru vizitatori

Un sistem de backup

**5. De ce este utilă segmentarea rețelei?**

Elimină nevoia de parole

Limitează comunicarea dintre dispozitive și reduce propagarea unui atac

Crește automat viteza internetului

**6. Care este o măsură bună pentru protejarea routerului?**

Păstrarea parolei implicite

Activarea tuturor serviciilor de administrare

Actualizarea firmware-ului și schimbarea parolei administrative

**7. Ce faci dacă suspectezi că o cameră inteligentă a fost compromisă?**

Ignori toate alertele

O izolezi și verifici contul și rețeaua asociate

Publici parola pe internet pentru verificare

**8. Ce trebuie verificat înainte de cumpărarea unui dispozitiv IoT?**

Doar culoarea și designul

Doar prețul

Suportul software, actualizările și protecția datelor

Verifică răspunsurile

## **12. Concluzie**

Dispozitivele inteligente ne oferă confort și control, dar fiecare conexiune suplimentară poate introduce un risc de securitate.

O cameră, un televizor sau o priză inteligentă nu trebuie privite doar ca obiecte electrocasnice. Ele sunt sisteme informatice conectate la rețea, cu software, conturi și date care trebuie protejate.

Cele mai importante idei din această lecție sunt:

- Schimbă întotdeauna parolele implicite.
- Instalează actualizările de firmware.
- Protejează conturile cloud cu parole unice și MFA.
- Securizează routerul, deoarece acesta este centrul rețelei.
- Separă dispozitivele IoT de echipamentele personale.
- Verifică permisiunile și datele colectate.
- Evită dispozitivele care nu mai primesc actualizări.
- Izolează rapid un dispozitiv suspect.

**Principiul REZNEX:** un dispozitiv inteligent trebuie să aibă doar accesul de care are nevoie, să primească actualizări și să colecteze doar datele necesare.

## **13. Resurse pentru aprofundare**

1. [CISA – Secure Our World](https://www.cisa.gov/secure-our-world) – recomandări generale pentru securitatea digitală.
2. [CISA – Securing the Internet of Things](https://www.cisa.gov/resources-tools/resources/securing-internet-things-iot) – resurse privind securitatea dispozitivelor IoT.
3. [OWASP Internet of Things](https://owasp.org/www-project-internet-of-things/) – proiecte și informații despre securitatea IoT.
4. [NIST – Internet of Things](https://www.nist.gov/programs-projects/internet-things-iot) – cercetare și recomandări privind securitatea IoT.
5. [ENISA](https://www.enisa.europa.eu/) – Agenția Uniunii Europene pentru Securitate Cibernetică.

**Finalul Lecției 4 – REZNEX**
