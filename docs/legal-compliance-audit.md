# Audit juridic și de informare Reznex

Data cercetării: **11 octombrie 2026**. Domeniu: `/terms`, `/privacy`, integrarea
analizelor, RezAI, traduceri, newsletter și verificarea fișierelor din cod.
Acesta este un audit de documente și implementare, nu o opinie juridică semnată,
o verificare a conturilor furnizorilor sau o certificare de conformitate.

## Situația confirmată de administrator

Reznex este gratuit, nu produce venituri, nu are donații sau servicii plătite.
Există colaborări prin barter/ajutor reciproc. RezAI utilizează un model OpenAI
prin intermediarul **LLM API Inc., SUA**, nu o integrare directă OpenAI.
Lipsa veniturilor nu exclude automat toate normele privind activitatea economică,
consumatorii sau serviciile intermediare; barterul trebuie analizat factual.

## Legislație verificată și relevanța ei

| Cadru | Relevanță pentru Reznex | Ce trebuie făcut |
| --- | --- | --- |
| [GDPR, Regulamentul 2016/679](https://eur-lex.europa.eu/eli/reg/2016/679/) și Legea 190/2018 | Datele utilizatorilor, inclusiv identificatori și contribuții | Informare exactă, temei pe scop, drepturi, destinatari, retenție și garanții pentru transferuri; proceduri efective, nu doar text |
| [Legea 506/2004, art. 4 și 12](https://legislatie.just.ro/Public/DetaliiDocumentAfis/214211) | Stocare în terminal și comunicări electronice | Acord anterior pentru stocare neesențială; newsletter separat și dezabonare funcțională; inventarul stocării |
| [AI Act: art. 50, text actual](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50) și [ghidurile Comisiei](https://digital-strategy.ec.europa.eu/en/policies/guidelines-ai-transparency-obligations) | Chatbot și conținut generat | Informare clară cel târziu la prima interacțiune; analiza rolului de furnizor/deployer și a obligațiilor specifice |
| [Regulamentul 2026/1744 — Digital Omnibus on AI](https://eur-lex.europa.eu/eli/reg/2026/1744/oj) | Modificare recentă a AI Act | Consultarea textului actualizat, nu a unui calendar vechi. Tranziția art. 50(2) până la 2 decembrie 2026 pentru anumite sisteme anterioare nu amână generic informarea chatbotului |
| [DSA, Regulamentul 2022/2065](https://eur-lex.europa.eu/eli/reg/2022/2065), [Legea 50/2024](https://legislatie.just.ro/public/DetaliiDocument/280106) | Posibil pentru găzduirea contribuțiilor utilizatorilor | Stabilirea încadrării; contact, reguli de moderare, notificări și motivarea restricțiilor dacă se aplică; verificarea obligației de informare ANCOM |
| [OUG 155/2024, modificată inclusiv prin Legea 124/2025](https://legislatie.just.ro/Public/DetaliiDocument/293121) — NIS2 | Condiționat de sector, dimensiune și desemnare | Nu declarați conformitate NIS2 numai pentru că există un site sau loguri. Încadrarea nu este demonstrată aici |
| [Legea 232/2022 — accesibilitate](https://legislatie.just.ro/Public/FormaPrintabila/00000G0KNQ8P76GT0TQ0JXEJG1KWCZGC) | Condiționat de tipul serviciului și excepții | Verificarea domeniului, aplicabil din 28 iunie 2025 pentru serviciile vizate; nu orice site este automat inclus; analiza excepției pentru microîntreprinderi care furnizează servicii |
| [OUG 141/2021 — conținut și servicii digitale](https://legislatie.just.ro/Public/FormaPrintabila/00000G2C6B82UM8PJ173NHZTP6BIFKMF) | Condiționat de calitatea de comerciant și relația contractuală | Gratuitatea nu este o excludere universală: actul privește și anumite servicii furnizate în schimbul datelor personale |
| [Regulamentul 2024/3228](https://eur-lex.europa.eu/eli/reg/2024/3228/oj) | Referințele la SOL/ODR | Platforma europeană ODR a fost închisă la 20 iulie 2025; nu adăugați un link vechi ca obligație actuală |
| [Legea 8/1996](https://legislatie.just.ro/Public/DetaliiDocument/259087) și Codul civil | Contribuții, fotografii, licențe, răspundere | Licențe proporționale, respectarea excepțiilor legale și a vieții private; disponibilitatea publică a datelor nu exclude drepturi asupra bazei de date |

Nu există o cerință generală de a enumera toate aceste acte în footer sau în
termeni. Obligația este respectarea normelor aplicabile și informarea cerută de ele.
Nu am prezentat propunerile legislative ca drept în vigoare.

## Corecții aplicate în cele două pagini, în română și engleză

- Separarea acceptării termenilor de acordul pentru analize/newsletter; eliminarea
  ideii că simpla navigare constituie acord necondiționat pentru orice scop.
- Eliminarea declarației că protecția consumatorilor și ANPC sunt excluse automat.
- Precizarea priorității drepturilor imperative față de exonerările tehnice.
- Înlocuirea citărilor eronate despre fotografia obiectivelor cu reguli prudente.
  [Legea 297/2018](https://legislatie.just.ro/Public/DetaliiDocumentAfis/208570)
  privește RNPM, nu Codul aerian; acesta este reglementat prin
  [Legea 21/2020](https://legislatie.just.ro/public/DetaliiDocument/223700).
- Identificarea intermediarului AI, a istoricului transmis și a traducerilor;
  eliminarea garanției universale de neantrenare și de ștergere instantanee.
- Eliminarea furnizorilor ipotetici Firebase/Netlify din lista principală;
  includerea Resend, Sightengine și a verificării hashurilor prin VirusTotal.
- Explicarea newsletterului, opoziției, limitelor portabilității și a actualizării
  informării fără consimțământ implicit.
- Corectarea termenului pentru drepturi la o lună, cu prelungirea legală motivată.
- Corectarea afirmației că indicativele radio și datele publice nu pot fi personale.
- Eliminarea termenului neverificat unic de 30–90 zile pentru toate logurile.
- Menționarea moderării automate și posibilității de reanalizare umană.

Aceste corecții reduc afirmațiile false; **nu stabilesc că procedurile descrise sunt
deja implementate operațional**. De exemplu, confirmarea și motivarea sesizărilor
trebuie efectiv furnizate de administrator, nu doar promise pe pagină.

## Cel mai important punct rămas: contractele lanțului AI

Au fost consultate [termenii LLM API](https://llmapi.ai/terms/),
[informarea de confidențialitate](https://llmapi.ai/policy/) și
[DPA, versiunea 1.2 din iulie 2026](https://llmapi.ai/dpa/).

DPA descrie o retenție implicită fără conținut și un mod opțional cu păstrare
până la 90 zile. Secțiunea 9 tratează furnizorii AI separat de subprocessatori
și atribuie clientului verificarea relației contractuale din aval. Prin urmare,
existența DPA public nu demonstrează acoperirea completă a lanțului către OpenAI.
Confirmarea că el este aplicabil contului Reznex și a mecanismului pentru datele
utilizatorilor trebuie obținută și păstrată ca dovadă.

[Documentația oficială OpenAI](https://developers.openai.com/api/docs/guides/your-data)
distinge între antrenare și retenție: datele API nu sunt folosite implicit pentru
antrenare, însă monitorizarea abuzurilor poate implica păstrarea conținutului.
Zero Data Retention presupune condiții și aprobare. Aceste reguli nu dovedesc
setările contului OpenAI folosit de intermediar pentru Reznex.

Solicitați în scris furnizorului:

1. Confirmarea aplicabilității DPA și a rolurilor fiecărei entități din rutare.
2. Regiunea și entitatea OpenAI care primesc datele, termenii/DPA aplicabili,
   garanțiile transferurilor și posibilitatea efectivă de exercitare a drepturilor.
3. Confirmarea setărilor All Data Mode, caching, rutării/fallbackurilor, retenției
   conținutului și metadatelor și absenței opt-in-ului pentru antrenare.
4. Clarificarea permisiunii de a oferi RezAI utilizatorilor finali: termenii
   restricționează furnizarea accesului serviciului către terți fără autorizare.
   Nu este stabilit aici dacă integrarea Reznex intră în acea restricție.
5. Clarificarea regulilor pentru utilizatorii finali minori. Pragul de 18 ani pentru
   titularul contului gateway nu dovedește automat o interdicție identică pentru
   toți utilizatorii aplicației; DPA are condiții distincte pentru datele minorilor.

## Acțiuni necesare înainte de a considera auditul închis

| Prioritate | Acțiune și dovadă necesară |
| --- | --- |
| Critică | Clarificarea lanțului contractual și a transferurilor AI; nu tratați o simplă căsuță de acord ca soluție pentru un transfer sau contract neacoperit |
| Ridicată | Inventar real de retenție: conturi, conversații, analize, traduceri, uploaduri, loguri, backupuri, e-mail, abonări/dezabonări; termene aprobate și mecanisme efective de ștergere |
| Ridicată | Confirmarea DPA/contractelor pentru Supabase, Vercel, Google, Resend, Sightengine și alți destinatari efectivi, cu regiuni și garanții de transfer |
| Ridicată | Verificarea producției în browser pentru acord/refuz/retragere; publicarea modificărilor locale și verificarea scripturilor injectate de hosting |
| Ridicată | Registru al prelucrărilor, evaluarea interesului legitim și evaluarea necesității DPIA; sub 250 persoane nu înseamnă excludere universală pentru prelucrări recurente |
| Ridicată | Procedură pentru acces/ștergere/opoziție, identificare proporțională, răspunsuri și evidența solicitărilor; testarea ștergerii contului, fișierelor și copiilor relevante |
| Ridicată | Procedură pentru incidente: evaluarea notificării autorității în termenul GDPR și informarea persoanelor când există risc ridicat; documentarea incidentelor |
| Ridicată | Evaluarea încadrării DSA și eventualei notificări ANCOM. Excepțiile micro/întreprinderilor mici nu elimină generic obligațiile găzduirii. [Ghid ANCOM](https://www.ancom.ro/servicii-digitale/furnizori-servicii-intermediare/) |
| Medie | Verificarea efectivă a regulii de vârstă și a capacității contractuale. Art. 8 GDPR privește consimțământul copilului pentru anumite servicii; nu este o vârstă universală pentru toate prelucrările |
| Medie | Verificarea datelor radio preluate din surse publice: sursă, temei, informare art. 14 unde se aplică, atribuire/licență și eliminarea datelor personale nejustificate |
| Medie | Identificarea completă a operatorului și a datelor de contact obligatorii pentru încadrarea reală; adresa de corespondență nu trebuie inventată sau publicată automat fără evaluare |
| Medie | Revizuirea barterului, eventualelor avantaje și afișării partenerilor; etichetare clară lângă conținutul relevant, dacă are caracter promoțional |

Pentru validarea juridică finală, avocatul trebuie să primească documentele
actualizate împreună cu dovezile de mai sus. Nu este suficient să revizuiască
doar textele publice.

## Validare tehnică

TypeScript și ESLint pentru paginile juridice și traduceri au trecut. Noile chei
de informare au texte în română și engleză. Nu au fost inspectate dashboardurile
furnizorilor, baza de date de producție sau executarea procedurilor de administrator.
Nu s-a efectuat un audit vizual complet în browser al ambelor pagini și al tuturor
fluxurilor asociate. Modificările sunt locale, fără publicare.
