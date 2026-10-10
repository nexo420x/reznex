# Proiecte în lucru (WIP)

## Activare

1. În proiectul Supabase folosit de Reznex, deschide **SQL Editor → New query**.
2. Copiază integral `supabase/migrations/20261006181442_wip_projects.sql` și rulează o singură dată.
3. Într-o interogare nouă, rulează o singură dată `supabase/migrations/20261006210706_wip_project_slugs.sql` pentru URL-uri cu numele proiectului. Dacă migrarea de la pasul 2 este deja aplicată, rulează doar această migrare nouă.
4. Publică modificările aplicației. Secțiunea este la `/projects/wip`, accesibilă din `/projects` și din dashboard-ul autentificat.

Migrarea necesită infrastructura existentă: Auth, Storage și `content_translations`.
Nu sunt necesare pachete noi sau variabile de mediu suplimentare. Nu activa accesul public pentru bucket.

## Formularul unificat

Crearea se face într-un singur formular: fotografii cu previzualizare și legendă,
titlu, descriere, domeniu, stadiu, componente adăugate cu **+ / Enter**, următorul
pas și vizibilitate. Prima fotografie devine coperta. Componentele apar și pe
cartonașele din listă, și în detaliile proiectului.

La salvare, API-ul creează întâi o ciornă privată, încarcă fotografiile și abia
apoi aplică vizibilitatea aleasă. Dacă un pas eșuează, formularul rămâne deschis
și păstrează datele; reîncercarea folosește aceleași ID-uri de proiect/fotografii.
Editarea include galeria în același formular; modificările fotografiilor se
salvează imediat, iar celelalte câmpuri la apăsarea butonului de salvare.

Componentele folosesc coloana existentă `materials`, un element pe linie.
Listele vechi separate prin virgulă sau punct și virgulă rămân lizibile.
Formularul folosește schema inițială. URL-urile cu slug necesită migrarea separată de la pasul 3.

## URL-uri cu numele proiectului

- Exemplu: `/projects/wip/statie-meteo-cu-esp32`.
- Slugul este generat de baza de date pentru toate proiectele existente și viitoare. Diacriticele românești sunt normalizate, iar titlurile repetate primesc sufixe numerice (`-2`, `-3`).
- Slugul rămâne stabil după modificarea titlului; aceeași adresă funcționează în ambele limbi.
- Linkurile vechi cu UUID continuă să funcționeze și sunt înlocuite în bara de adresă cu slugul după verificarea accesului.
- Citirea după slug folosește aceeași sesiune și aceleași politici RLS. Ciornele rămân vizibile numai autorului.
- Scrierile, jurnalul, imaginile și traducerile folosesc în continuare UUID-ul intern.
- În Table Editor → `wip_projects`, coloana `slug` arată adresa fiecărui proiect. Migrarea nu schimbă data ultimei actualizări a proiectelor existente.

## Date și acces

Pagina `/projects/wip` are o introducere publică, redată și în HTML-ul inițial,
cu metadata RO/EN, canonical, Open Graph și intrare în sitemap. Doar această
pagină de prezentare permite indexarea. Lista de proiecte se încarcă după
autentificare; proiectele individuale și formularul `/projects/wip/new` păstrează
`noindex, nofollow` din layout. API-ul, RLS și accesul la fotografii nu se schimbă.

- `wip_projects`: tabel separat de `projects`; titlu, descriere, categorie, următorul pas, componente, link HTTPS, stadiu, vizibilitate, autor și date.
- `wip_updates`: jurnalul cronologic, legat prin `project_id`.
- `wip_photos`: fotografiile galeriei sau ale unei actualizări; fișiere în bucket-ul privat `wip-photos`.
- `draft`: doar autorul poate vedea proiectul, jurnalul, fotografiile și traducerile.
- `members`: conturile autentificate pot citi; sesiunile Supabase anonime sunt excluse.
- Scrierile trec prin API: verificare sesiune, autor, origine, limită de cereri și validare. Browserul are doar SELECT prin RLS; service role rămâne pe server.
- Fotografiile sunt decodate și recodate cu validarea existentă, fără metadatele originale. Browserul le redimensionează înainte de upload pentru a rămâne sub limita de request a hostingului. Maximum 6 poze per galerie / actualizare.
- Imaginile sunt servite prin API cu sesiune și RLS la fiecare acces, `private, no-store`. Linkurile nu oferă acces persoanelor deconectate.
- Finalizarea păstrează proiectul, URL-ul și jurnalul în zona WIP. Nu copiază automat în tabelul `projects`.

## Construiește și tu

În **Supabase → SQL Editor → New query**, rulează integral, o singură dată,
`supabase/migrations/20261010201925_project_builds.sql`, apoi publică aplicația.
Necesită migrările WIP, slug și fundația de securitate deja existente.
Nu sunt necesare pachete sau variabile de mediu noi.

- Butonul de pe un proiect publicat creează un WIP privat pe contul autentificat.
  Componentele sunt preluate în limita de 1.500 de caractere a listei WIP.
  Fotografii, cod și descrierea autorului original nu sunt republicate automat.
- Un index unic pentru sursă și proprietar previne duplicatele, inclusiv la
  cereri simultane. O nouă apăsare deschide construcția existentă.
- `origin_project_id`, `origin_title` și `origin_author` păstrează atribuirea.
  Dacă sursa este ștearsă, titlul și autorul salvate rămân vizibile fără link.
- `build_steps` păstrează etapele și bifarea lor; `owned_components` păstrează
  componentele disponibile. Autorul poate edita, adăuga și reordona etapele.
  Salvarea verifică `updated_at`, pentru a refuza suprascrierea unei versiuni noi.
- Contorul public include doar construcțiile cu `visibility = 'members'`,
  `status` egal cu `building` sau `help`, fără rezultat publicat. Ciornele și
  identitatea proprietarilor nu sunt expuse prin contor.
- „Pregătește publicarea” deschide `/projects/new?wip=ID` cu formularul existent,
  precompletat cu titlu, descriere și componente. Descrierea este limitată la cele
  800 de caractere permise de formular. Fotografiile finale se încarcă explicit;
  jurnalul și imaginile din bucket-ul privat nu sunt făcute publice.
- Inserarea în `projects` verifică proprietarul WIP și păstrează atribuirea în
  trigger-ele din schema privată. În aceeași tranzacție, WIP devine `completed`
  și primește `published_project_id`. `source_wip_id` este unic în `projects`.
  Atribuirea nu poate fi rescrisă prin editarea proiectului publicat.
- O ciornă WIP rămâne privată și după publicarea rezultatului. Numai pagina nouă
  din `projects` este publică. Ștergerea WIP nu elimină rezultatul publicat.
- Etapele personalizate folosesc cache-ul `wip_projects`, câmpurile `step_0`
  până la `step_23`. Bifarea etapelor sau componentelor nu intră în hash-ul
  traducerii și nu solicită generare LLM. Modificarea titlurilor etapelor
  partajate solicită prefetch prin fluxul existent; ciornele rămân excluse.

După migrare și deploy: pornește o construcție, repetă apăsarea pentru a vedea
același WIP, salvează componente și etape, apoi partajează și publică rezultatul.
Din alt cont, un WIP privat trebuie să rămână inaccesibil, iar unul partajat
poate fi citit fără controale de editare. Atribuirea trebuie să apară atât în WIP,
cât și pe rezultatul publicat. Migrarea nu a fost aplicată automat în producție.

## Traduceri

Interfața și metadatele sunt bilingve. Cache-ul existent acceptă `wip_projects`, `wip_updates` și `wip_photos` (legende). Înainte de citirea cache-ului, sursa trece prin RLS cu sesiunea utilizatorului.

Generarea este permisă doar autorului pentru conținut partajat. Salvarea proiectului partajat / publicarea unei actualizări / încărcarea unei fotografii cu legendă solicită generarea pentru versiunea sursă. Afișarea paginii și schimbarea limbii citesc doar cache-ul. Pot exista costuri LLM pentru conținut nou sau modificat, folosind modelul deja configurat pentru traduceri. Dacă serviciul nu răspunde, conținutul original rămâne vizibil.

## Verificare

`node --test scripts/test-wip.cjs` execută migrarea într-un PostgreSQL izolat (PGlite), fără acces la baza reală. Verifică ciornele, accesul între membri, refuzul accesului anonim și al scrierilor directe, bucket-ul privat chiar în prezența unor politici vechi permisive, integritatea relațiilor și limitele fotografiilor.

După aplicarea migrației, verifică pe deployment cu două conturi: creează ciornă, încarcă fotografii, partajează, adaugă o actualizare cu poze și marchează finalizat. Al doilea cont poate vedea doar proiectul partajat și nu poate modifica nimic. Revenirea la ciornă îi retrage accesul.

Ștergerea elimină înregistrările și încearcă eliminarea fișierelor. Dacă Storage nu este disponibil în acel moment, un fișier orfan poate rămâne privat; API-ul nu îl mai servește fără rândul `wip_photos`. Curățarea fișierelor orfane se poate face ulterior din Storage.
