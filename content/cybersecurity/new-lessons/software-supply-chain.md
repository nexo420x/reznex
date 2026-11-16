Nivel începător–intermediar

Lecție practică

Durată: 45–55 minute

**Tema lecției:** Cum pot atacatorii compromite aplicații, organizații și utilizatori prin intermediul componentelor software, bibliotecilor externe, furnizorilor și actualizărilor aparent legitime.

## **1. Obiectivele lecției**

La finalul lecției vei putea:

- Să explici ce este un atac asupra lanțului de aprovizionare software.
- Să identifici riscurile utilizării bibliotecilor și dependențelor externe.
- Să înțelegi cum poate fi compromisă o actualizare software.
- Să recunoști semnele unui atac de tip supply chain.
- Să aplici măsuri de prevenție pentru aplicații și infrastructură.
- Să înțelegi importanța verificării codului, a provenienței și a integrității software-ului.

## **2. Ce este lanțul de aprovizionare software?**

Atunci când instalezi o aplicație, probabil îți imaginezi că aceasta a fost construită integral de compania care o distribuie.

În realitate, majoritatea aplicațiilor moderne sunt construite folosind componente dezvoltate de numeroși furnizori și programatori.

O aplicație poate include:

- Cod scris de dezvoltatorii companiei.
- Biblioteci open-source.
- Module externe.
- Framework-uri.
- Instrumente de compilare.
- Servicii cloud.
- Sisteme de actualizare.
- Componente furnizate de terți.

Toate aceste elemente formează **lanțul de aprovizionare software** (Software Supply Chain).


[tldrsec.com](https://tldrsec.com/p/supply-chain-security-overview)

### **Exemplu simplu**

Imaginează-ți că o companie dezvoltă o aplicație de facturare.

Pentru a economisi timp, echipa folosește:

- O bibliotecă pentru autentificare.
- O bibliotecă pentru generarea PDF-urilor.
- Un framework pentru interfață.
- Un serviciu extern pentru procesarea plăților.

Aplicația poate fi sigură din perspectiva codului scris de companie, dar dacă una dintre bibliotecile externe este compromisă, întreaga aplicație poate deveni vulnerabilă.

**Ideea principală:** O aplicație este la fel de sigură pe cât de sigur este întregul ecosistem de componente de care depinde.

## **3. Cum funcționează un atac asupra lanțului de aprovizionare?**

În loc să atace direct o companie bine protejată, infractorul încearcă uneori să compromită un furnizor sau o componentă utilizată de aceasta.


[snyk.io](https://snyk.io/blog/npm-security-preventing-supply-chain-attacks/)

Un atac poate avea următoarele etape:

1. **Identificarea unei componente populare**

   Atacatorul caută biblioteci, pachete sau furnizori folosiți de numeroase aplicații.
2. **Compromiterea componentei sau a furnizorului**

   Poate exploata o vulnerabilitate, fura un cont de dezvoltator sau compromite infrastructura de distribuție.
3. **Introducerea codului malițios**

   Componenta poate primi o versiune modificată care conține funcții ascunse și nedorite.
4. **Distribuirea actualizării compromise**

   Pachetul este publicat printr-un canal aparent legitim.
5. **Instalarea de către victime**

   Dezvoltatorii sau organizațiile instalează componenta, fără să știe că aceasta a fost compromisă.
6. **Executarea codului malițios**

   În funcție de permisiuni și de modul de utilizare, atacatorul poate obține acces la date sau sisteme.

Un aspect periculos este că software-ul compromis poate proveni dintr-o sursă considerată de încredere.

## **4. Tipuri importante de atacuri supply chain**

### **4.1. Biblioteci și dependențe compromise**

O dependență software este o componentă externă pe care o aplicație o folosește pentru a funcționa.

Exemple:

- Biblioteci JavaScript.
- Pachete Python.
- Biblioteci Java.
- Module .NET.
- Componente pentru aplicații mobile.


[menacyberwire.com](https://menacyberwire.com/post/four-malicious-npm-packages-deliver-infostealers-and-phantom-bot-ddos-malware)

Un atacator poate publica un pachet malițios care imită numele unui pachet popular sau poate compromite un pachet legitim.

Există două situații importante:

**Typosquatting:** Atacatorul publică un pachet cu un nume foarte asemănător cu al unuia legitim.

Exemplu fictiv:

- Pachet legitim: `secure-library`
- Pachet malițios: `secur3-library`

Un dezvoltator care tastează greșit numele poate instala din greșeală pachetul malițios.

**Dependency confusion:** Atacatorul profită de modul în care sistemele de gestionare a dependențelor aleg între pachetele interne și cele publice.

Dacă organizația nu configurează corect sursele pachetelor, poate instala o componentă externă în locul celei interne.

### **4.2. Actualizări software compromise**

Uneori, utilizatorii au încredere în actualizări pentru că acestea provin de la producătorul aplicației.

Totuși, dacă infrastructura producătorului sau procesul de distribuție este compromis, o actualizare poate conține cod malițios.


[gzt.com](https://www.gzt.com/teknoloji/bilgisayar-guncellemelerine-dikkat-sahte-windows-guncellemesi-sifrelerimizi-calabilir-4206774)

Exemplu:

O companie distribuie un program de contabilitate. Atacatorul compromite sistemul folosit pentru pregătirea actualizărilor.

Utilizatorii descarcă o actualizare aparent legitimă, dar aceasta conține cod malițios.

**Concluzie:** Faptul că o actualizare este distribuită printr-un canal oficial nu garantează singur că procesul de producție și distribuție a fost sigur.

### **4.3. Compromiterea conturilor dezvoltatorilor**

Dezvoltatorii pot avea acces la:

- Codul sursă.
- Depozitele de pachete.
- Sistemele de compilare.
- Cheile de semnare.
- Sistemele de publicare.

Dacă atacatorul fură contul unui dezvoltator, poate încerca să modifice sau să publice componente malițioase.

Măsuri importante:

- MFA rezistent la phishing.
- Acces cu privilegii minime.
- Chei și tokenuri protejate.
- Revizuirea modificărilor de cod.
- Monitorizarea activităților neobișnuite.

### **4.4. Compromiterea procesului de build**

Procesul de build transformă codul sursă într-o aplicație executabilă sau într-un pachet care poate fi distribuit.

Dacă sistemul de build este compromis, atacatorul poate modifica rezultatul fără să fie evident din codul sursă verificat.


[manticore.ai](https://manticore.ai/blog/cicd-security-integration)

Acest lucru poate afecta:

- Aplicații desktop.
- Aplicații mobile.
- Servicii web.
- Sisteme interne.
- Produse distribuite clienților.

## **5. Exemple reale de atacuri asupra lanțului software**

Aceste incidente demonstrează că riscul nu este doar teoretic.


**1. SolarWinds – 2020**

Atacatorii au compromis procesul de construire și distribuire a unor actualizări pentru produsul Orion. Organizații care au instalat actualizările compromise au fost afectate.

Lecție: securitatea procesului de build și distribuție este esențială.


**2. Codecov – 2021**

Un atac a afectat un script folosit în anumite medii de integrare și testare. Informații sensibile din mediile clienților au putut fi expuse.

Lecție: scripturile și instrumentele de dezvoltare pot avea acces la secrete importante.


**3. XZ Utils – 2024**

O tentativă sofisticată de introducere a unei funcționalități malițioase într-o componentă open-source utilizată pe scară largă a fost descoperită înainte de a produce impactul extins urmărit.

Lecție: reputația și popularitatea unui proiect nu înlocuiesc verificarea tehnică.

Aceste cazuri arată că atacurile pot viza furnizori, infrastructură de build, scripturi și proiecte open-source.

## **6. Ce este o dependență software vulnerabilă?**

Nu toate componentele periculoase sunt introduse intenționat de atacatori.

Uneori, o bibliotecă legitimă conține o vulnerabilitate de securitate.

De exemplu:

- O bibliotecă are o vulnerabilitate de execuție de cod.
- O aplicație folosește o versiune veche a bibliotecii.
- Atacatorul identifică aplicația și exploatează vulnerabilitatea.
- Aplicația poate fi compromisă.

Este important să diferențiem:

| Situație               | Explicație                                                      |
| ---------------------- | --------------------------------------------------------------- |
| Dependență vulnerabilă | Componentă legitimă cu o problemă de securitate                 |
| Dependență malițioasă  | Componentă creată sau modificată pentru a provoca daune         |
| Dependență abandonată  | Componentă care nu mai primește întreținere                     |
| Dependență compromisă  | Componentă legitimă asupra căreia a obținut control un atacator |

## **7. Cum verificăm dacă o componentă software este de încredere?**

Nu există o verificare unică ce garantează siguranța, dar mai multe controale pot reduce riscul.

### **7.1. Verifică sursa pachetului**

Înainte să instalezi o bibliotecă, verifică:

- Cine este autorul sau organizația care o întreține?
- Este proiectul activ?
- Există un depozit oficial de cod?
- Există un istoric coerent al versiunilor?
- Există avertismente de securitate?
- Numele pachetului este scris corect?

Nu instala automat primul rezultat găsit într-un motor de căutare.

### **7.2. Verifică dependențele**

Instrumentele de analiză a dependențelor pot identifica componente vulnerabile sau riscuri cunoscute.

Exemple:

- Dependabot.
- OWASP Dependency-Check.
- Snyk.
- OSV-Scanner.

### **7.3. Folosește lockfile-uri**

Un lockfile păstrează versiunile exacte ale dependențelor instalate.

Exemple:

- `package-lock.json`
- `yarn.lock`
- `pnpm-lock.yaml`
- `poetry.lock`
- `Pipfile.lock`

Aceste fișiere reduc riscul ca instalările ulterioare să aducă versiuni diferite și neașteptate ale componentelor.

### **7.4. Verifică integritatea pachetelor**

Hash-urile criptografice și semnăturile digitale pot ajuta la verificarea integrității și autenticității artefactelor software.

De exemplu, dacă un fișier este modificat, hash-ul său poate deveni diferit.

**Exemplu simplificat de verificare**

Valori fictive, pentru ilustrare

Hash-ul așteptat

`a1b2c3d4...`

Hash-ul fișierului descărcat

`a1b2c3d4...`

Valorile coincid

Dacă hash-urile diferă, fișierul trebuie investigat înainte de utilizare.

Atenție: hash-ul confirmă integritatea doar în raport cu o valoare de referință de încredere. Nu dovedește singur că fișierul este lipsit de cod malițios.

## **8. SBOM – lista componentelor software**

Un concept foarte important în securitatea lanțului de aprovizionare este **SBOM** (Software Bill of Materials).

SBOM este un inventar al componentelor care alcătuiesc un produs software.

Poate include:

- Numele componentelor.
- Versiunile acestora.
- Furnizorii.
- Relațiile dintre dependențe.
- Informații despre licențe.
- Identificatori utilizați pentru identificarea componentelor.


[docs.bytesafe.dev](https://docs.bytesafe.dev/software-composition-analysis/)

### **De ce este important SBOM?**

Imaginează-ți că apare o vulnerabilitate într-o bibliotecă populară.

Fără un inventar al componentelor, organizația trebuie să investigheze manual toate aplicațiile.

Cu SBOM, poate identifica mai repede ce produse folosesc biblioteca respectivă.

SBOM nu garantează că software-ul este sigur, dar ajută la vizibilitate și la gestionarea riscurilor.

## **9. Măsuri de protecție pentru utilizatorii obișnuiți**

Chiar dacă nu ești programator, poți fi afectat de un atac supply chain.

O aplicație compromisă poate ajunge pe dispozitivul tău printr-o actualizare sau printr-un program distribuit de un furnizor.

Respectă următoarele reguli:

1. Descarcă aplicațiile din surse oficiale.
2. Evită programele piratate și versiunile modificate.
3. Nu instala aplicații primite prin linkuri necunoscute.
4. Activează actualizările automate pentru sistemele și aplicațiile de încredere.
5. Verifică avertismentele de securitate ale producătorilor.
6. Nu dezactiva antivirusul pentru a instala un program suspect.
7. Folosește un cont fără privilegii administrative pentru activitățile zilnice.
8. Dezinstalează aplicațiile pe care nu le mai folosești.

**Atenție:** Nu înseamnă că trebuie să refuzi actualizările. Actualizările oficiale sunt esențiale pentru securitate. Dacă există un avertisment credibil că o versiune a fost compromisă, urmează instrucțiunile oficiale ale furnizorului și ale autorităților de securitate.

## **10. Măsuri de protecție pentru dezvoltatori și organizații**

Pentru companiile care dezvoltă software, securitatea trebuie aplicată pe întregul ciclu de viață al aplicației.



### **10.1. Secure SDLC**

Secure Software Development Life Cycle presupune integrarea securității în toate etapele dezvoltării:

- Planificare.
- Proiectare.
- Dezvoltare.
- Testare.
- Compilare.
- Distribuție.
- Monitorizare și mentenanță.

### **10.2. Principiul privilegiilor minime**

Un instrument de build nu trebuie să aibă acces la toate sistemele companiei.

O componentă trebuie să primească numai permisiunile necesare.

### **10.3. Protejarea secretelor**

Nu păstra parole, chei API sau tokenuri în codul sursă.

Folosește soluții dedicate de management al secretelor și limitează accesul la acestea.

### **10.4. Revizuirea codului**

Modificările importante trebuie analizate de alte persoane înainte de publicare.

Acordă atenție în special:

- Modificărilor neobișnuite.
- Codului greu de explicat.
- Scripturilor care accesează resurse externe.
- Dependențelor nou introduse.
- Modificărilor procesului de build.

### **10.5. Semnarea artefactelor software**

Semnăturile digitale pot ajuta utilizatorii și sistemele să verifice cine a publicat un artefact și dacă acesta a fost modificat după semnare.

Semnarea trebuie să fie susținută de protejarea cheilor și de un proces de publicare sigur.

### **10.6. Securizarea CI/CD**

CI/CD reprezintă automatizarea integrării, testării și livrării software.

Controale recomandate:

- MFA pentru conturile de dezvoltare.
- Protecția branch-urilor importante.
- Revizuirea modificărilor.
- Izolarea mediilor de build.
- Acces limitat la tokenuri și secrete.
- Loguri și monitorizare.
- Verificarea provenienței artefactelor.

## **11. Ce faci dacă suspectezi că ai instalat software compromis?**

Dacă descoperi că o aplicație sau o actualizare instalată este compromisă, nu trata situația ca pe o simplă eroare tehnică.

Posibil incident de securitate

### **Pași de răspuns**

1. **Oprește utilizarea aplicației suspecte**

   Nu mai introduce parole sau informații sensibile în aceasta.
2. **Izolează dispozitivul dacă există indicii de infectare**

   Deconectează-l de la rețea dacă este necesar pentru limitarea propagării sau a exfiltrării datelor. Într-o organizație, urmează procedura echipei de securitate.
3. **Verifică avertismentele producătorului**

   Consultă canalele oficiale pentru a identifica versiunea afectată și instrucțiunile de remediere.
4. **Schimbă credențialele compromise**

   Folosește un dispozitiv sigur. Revocă sesiunile, tokenurile și cheile care ar fi putut fi expuse.
5. **Păstrează dovezile**

   Salvează logurile, versiunile instalate, mesajele de eroare și notificările relevante.
6. **Elimină cauza și restaurează în siguranță**

   Aplică actualizarea corectată sau reinstalează dintr-o sursă de încredere, conform recomandărilor producătorului.
7. **Monitorizează activitatea după remediere**

   Verifică accesările, modificările neautorizate și eventualele activități suspecte.

În cazul unei organizații, echipa de securitate trebuie să evalueze și dacă atacul s-a propagat către alte sisteme.

## **12. Studiu de caz: O bibliotecă populară devine malițioasă**

O companie dezvoltă o aplicație pentru administrarea comenzilor.

Programatorii folosesc o bibliotecă open-source pentru procesarea datelor.

Biblioteca este populară și are numeroși utilizatori. Într-o zi, contul unui administrator al proiectului este compromis.

Atacatorul publică o versiune nouă care conține cod malițios.

Sistemul de build al companiei descarcă automat cea mai nouă versiune și o include în aplicație.

Compania distribuie apoi aplicația către clienți.

### **Ce probleme apar?**

- Aplicația companiei este afectată.
- Clienții pot instala versiunea compromisă.
- Informațiile procesate de aplicație pot fi expuse.
- Compania trebuie să investigheze toate sistemele care au folosit componenta.

### **Ce ar fi putut preveni incidentul?**

1. Verificarea și controlul versiunilor dependențelor.
2. Monitorizarea schimbărilor neobișnuite.
3. Analiza automată a componentelor.
4. Verificarea provenienței și semnăturilor.
5. Revizuirea procesului de build.
6. Separarea mediilor de dezvoltare și producție.

### **Concluzia studiului de caz**

O companie poate respecta regulile de securitate în propriul cod și totuși poate distribui software periculos dacă nu verifică dependențele și procesul de livrare.

## **13. Exercițiu practic REZNEX**

**Obiectiv:** Construiește o listă simplă de verificare pentru aplicațiile pe care le folosești.

**Checklist de securitate software**

0/8

Descarc aplicațiile din surse oficiale.

Verific numele dezvoltatorului înainte de instalare.

Evit programele piratate sau modificate.

Păstrez sistemul de operare și aplicațiile actualizate.

Verific avertismentele de securitate ale producătorilor.

Nu dezactivez protecțiile pentru a instala aplicații suspecte.

Dezinstalez aplicațiile pe care nu le mai folosesc.

Știu cum să raportez o aplicație suspectă.

Resetează checklistul

## **14. Test final – Verifică ce ai învățat**

**Evaluare REZNEX**

0/8 răspunsuri

**1. Ce reprezintă lanțul de aprovizionare software?**

Doar codul scris de programatorul principal

Toate componentele, instrumentele și furnizorii implicați în livrarea software-ului

Doar serverele companiei

**2. Ce este typosquatting?**

Publicarea unui pachet cu nume asemănător unui pachet legitim

Actualizarea automată a unei aplicații

Criptarea unui hard disk

**3. Ce este un SBOM?**

Un antivirus

Un inventar al componentelor software

O parolă de administrator

**4. De ce sunt periculoase actualizările compromise?**

Pentru că nu pot fi instalate

Pentru că pot distribui cod malițios printr-un canal aparent legitim

Pentru că șterg întotdeauna datele

**5. Ce rol are un lockfile?**

Păstrează versiunile exacte ale dependențelor

Șterge automat virușii

Înlocuiește autentificarea MFA

**6. Ce poate confirma un hash verificat față de o valoare de referință de încredere?**

Că fișierul nu conține malware

Că integritatea fișierului corespunde valorii așteptate

Că autorul fișierului este întotdeauna legitim

**7. Ce este CI/CD?**

Un sistem de automatizare a integrării și livrării software

Un tip de cartelă SIM

Un protocol de e-mail

**8. Ce ar trebui să faci dacă suspectezi o aplicație compromisă?**

Să introduci din nou toate parolele în aplicație

Să ignori avertismentul

Să oprești utilizarea, să verifici sursele oficiale și să securizezi credențialele expuse

Verifică răspunsurile

## **15. Resurse suplimentare**

Pentru aprofundare, recomand următoarele surse:

- [OWASP – Top 10 CI/CD Security Risks](https://owasp.org/www-project-top-10-ci-cd-security-risks/) – riscuri de securitate în procesele de dezvoltare și livrare.
- [CISA – Software Bill of Materials](https://www.cisa.gov/sbom) – informații despre SBOM.
- [SLSA – Supply-chain Levels for Software Artifacts](https://slsa.dev/) – un cadru pentru îmbunătățirea securității provenienței software.
- [Sigstore](https://www.sigstore.dev/) – instrumente pentru semnarea și verificarea artefactelor software.
- [OSV – Open Source Vulnerabilities](https://osv.dev/) – bază de date pentru vulnerabilități în software open-source.
- [ENISA](https://www.enisa.europa.eu/) – resurse europene de securitate cibernetică.

## **16. Concluzia lecției**

Lanțul de aprovizionare software este una dintre cele mai importante zone de securitate pentru aplicațiile moderne.

Nu este suficient ca dezvoltatorii să scrie cod sigur. Trebuie să se asigure și că bibliotecile, instrumentele, furnizorii și procesele de distribuție sunt protejate.

**Cele 7 reguli REZNEX de reținut:**

1. Verifică sursa componentelor software.
2. Folosește versiuni controlate ale dependențelor.
3. Monitorizează vulnerabilitățile.
4. Protejează conturile dezvoltatorilor.
5. Securizează procesul de build și distribuție.
6. Verifică integritatea și proveniența artefactelor.
7. Reacționează rapid la avertismente și incidente.

**Principiul final REZNEX**

Nu ai securizat o aplicație doar pentru că ai verificat codul pe care l-ai scris. Trebuie să înțelegi și să protejezi toate componentele din care este construită.
