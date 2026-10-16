# Audit de securitate Reznex — 15 octombrie 2026

## Verdict și domeniu

Audit de cod și configurație, regresii locale cu date sintetice, verificări SQL/HTTP limitate în producție. Nu constituie certificare, pentest exhaustiv sau garanție de absență a vulnerabilităților. Remedierile de mai jos sunt în workspace; nu au fost publicate și nu au fost aplicate modificări bazei de producție.

Au fost inspectate controalele comune și rutele API pentru autentificare/admin, chat, chei API, upload/scan/moderare, newsletter/contact/invitații, analytics, traduceri, proiecte/WIP și push; CSP/proxy, cache PWA, configurarea Android și gestionarea cheii în CLI. Profunzimea diferă: handler-ele și politicile critice au teste, Android/CLI au numai inspecție de cod. Paginile editoriale nu au fost parcurse individual în browser.

## Constatări și remedieri

| ID | Severitate contextuală | Constatare | Stare |
| --- | --- | --- | --- |
| P-01 | Medie | Push citea întreg corpul înaintea limitei de 4096 caractere, fără cotă per utilizator. Consum de memorie/DB prin cereri autentificate repetate; exploatarea volumetrică depinde și de limitele infrastructurii. | Reparat local: limită de 4096 bytes în streaming, anularea citirii la depășire, 20 operații/minut/utilizator, refuz dacă serviciul de cote e indisponibil. Mesaj nou RO/EN. |
| P-02 | Medie | Generarea traducerilor pentru catalogul public avea numai limită per IP și cache, insuficiente pentru un plafon comun al apelurilor plătite sau cereri concurente pe cache gol. | Reparat local: maximum 200 apeluri/24h la nivelul platformei, consumat înaintea furnizorului numai pentru cache miss cu generare. Cache hit rămâne disponibil. Nu este plafon financiar exact; prețul/tokenii variază. |
| P-03 | High în advisory; tooling de dezvoltare | npm raportează 5 pachete afectate în lanțul ESLint de aceeași vulnerabilitate `braces` (recursie/DoS). | Deschis: avizul nu indică versiune reparată. Nu s-a aplicat downgrade-ul major sugerat de npm la Next 14. Dependențele de producție au 0 advisories în scanarea separată. |
| P-04 | Expunere istorică | 6 apariții ale `CHAT_LEGACY_ENCRYPTION_KEY` în patch-uri Git, în 3 commituri. | Cheia actuală nu a fost găsită; baza reală are 0 mesaje în format legacy. Rămâne risc pentru copii istorice criptate cu cheia expusă; recriptarea bazei actuale nu protejează retroactiv asemenea copii. Nu s-a rescris istoricul și nu s-au șters chei/backupuri. |

Sursa pentru P-03: [GitHub Advisory GHSA-vfj7-8cjw-p6xm](https://github.com/advisories/GHSA-vfj7-8cjw-p6xm). Cele 5 rezultate npm reprezintă lanțul de dependențe, nu 5 exploatări distincte ale aplicației.

## Dovezi actuale

- SQL în tranzacție read-only, TLS cu verificarea certificatului: 37 tabele publice, toate cu RLS activ; inventar total 50 relații în public/storage/reznex_private. 69 politici și 22 funcții publice în snapshotul local al schemei.
- `consume_security_quota`, `record_approved_upload` și operațiile privilegiate ale cozii push nu au EXECUTE pentru anon/authenticated. Rolurile browser nu au CREATE în schema public.
- `public_profiles` este intenționat o proiecție publică cu `security_barrier`, executată cu drepturile proprietarului. Nu o tratăm drept view cu RLS implicit: datele publicate sunt controlate de proiecție; teste SQL verifică ascunderea e-mailului și biografiei private.
- Tabela internă `reznex_private.pwa_notification_jobs` nu are RLS, dar nici anon, nici authenticated nu au SELECT; schemă privată. Întărire suplimentară posibilă, nu dovadă de acces public.
- `handle_new_user` este trigger SECURITY DEFINER, cu search_path public și EXECUTE moștenit de rolurile browser. Nu poate fi apelat ca funcție obișnuită, iar acestea nu au CREATE în public; nu s-a demonstrat escaladare. Revocarea EXECUTE inutil și search_path gol sunt îmbunătățiri de minimizare a privilegiilor.
- Un singur administrator, cu factor MFA verificat. Testele locale verifică proprietarul configurat, AAL2, sesiune revocată/expirată, eliminarea factorului și banul. Agregatul live nu dovedește că fiecare sesiune curentă a trecut MFA.
- Bucketurile `upload-quarantine` și `wip-photos` sunt private; bucketurile publice verificate au limite de dimensiune și MIME. Testele verifică refuzul uploadurilor neverificate, proprietarul și transformarea imaginilor.
- HTTP live: `/admin` și `/admin/users` → login; API admin → 403; chats și user/api-keys → 401 fără sesiune. Răspunsurile private testate au `private, no-store`. Homepage are CSP/HSTS/nosniff/frame protection. `/auth/mfa` oferă un shell public (200); statutul singur nu dovedește acces administrativ.
- Scanare exactă a 18 valori private locale: 0 potriviri în fișierele curente și 142 fișiere din buildul client verificat. Istoric: 393 commituri, numai cheia legacy menționată mai sus. Nu detectează toate secretele necunoscute, codificate, fragmentate sau obiectele Git inaccesibile.

## Verificare și reproducere

- `npm test`: **85/85 teste trecute**, plus ambele verificări SQL independente (PWA și cache traduceri). Include autorizare, IDOR, CSRF, XSS SVG în Chromium, criptare/tamper, upload, API scopes și SQL/PGlite. Logul final este `test-results-2026-10-15.txt`.
- `scripts/test-security-platform.cjs`: teste noi pentru streaming supradimensionat fără Content-Length, refuz la cotă indisponibilă/epuizată, mesaj RO/EN, salvare legitimă și plafon traduceri/cache hit/consum unic.
- Testele SQL pentru cache-ul traducerilor sunt acum incluse în `npm test` și `npm run test:security`.
- `next typegen` + `tsc --noEmit`: succes. Build de producție: succes după permiterea descărcării Google Fonts. Ultima ajustare elimină un consum duplicat al cotei și este verificată de regresia dedicată.
- ESLint pe cele trei fișiere TypeScript schimbate: succes. `git diff --check`: succes.
- `npm audit --omit=dev`: 0 vulnerabilități raportate. Audit complet: 5 high în tooling; JSON-urile sunt păstrate separat.
- `node scripts/security-platform-readonly.cjs --live`: inventar și HTTP read-only, fără conținut de utilizatori sau valori secrete în raport. Necesită credențialele locale existente.

## Lucruri care nu sunt validate sau închise

1. API-ul Supabase Management pentru configurația Auth răspunde **401** cu tokenul disponibil. CAPTCHA, parole, OTP, redirects și protecția parolelor compromise nu sunt reconfirmate acum; raportul din septembrie nu este dovadă a configurației actuale. Este necesar acces de citire valid în proiect.
2. Raportul precedent documentează o funcție Edge `moderate-meme` activă, diferită de sursa locală goală. Starea/configurația ei actuală nu au fost reconfirmate prin Management API. Necesită inventar al funcțiilor publicate și al consumatorilor înainte de dezactivare.
3. Nu s-au făcut probe distructive, flood/DoS, trimiteri reale email/push, apeluri AI plătite, bypass-uri MFA împotriva contului real, restaurare backup, audit al conturilor Vercel/Supabase, infrastructurii furnizorilor sau APK construit.
4. Testele RLS locale folosesc fixture și migrări selectate; nu sunt replay integral al întregii baze live. Verificarea live a metadatelor completează, dar nu înlocuiește un pentest cu conturi sintetice pe fiecare flux autenticat și fiecare politică din producție.
5. Plafonul traducerilor limitează consumul, dar nu implementează deduplicare atomică a tuturor cache miss-urilor concurente. Vizitatorii pot epuiza bugetul comun și amâna traduceri noi; sursa și cache-ul rămân disponibile.
6. Înregistrarea push transferă intenționat un endpoint la contul curent. Endpointurile sunt secrete-capabilitate; rămân de verificat concurența plafonului de 5 dispozitive și dovada posesiei la transfer într-un test separat cu browsere și push real.
7. Scanarea retroactivă a tuturor fișierelor publicate, politica de retenție, restaurarea backupurilor și incidentele istorice nu sunt dovedite prin aceste teste.
8. Remedierile sunt locale. Publicarea, verificarea după deploy și monitorizarea cotelor sunt necesare înainte de a considera P-01/P-02 închise în producție.

Referință pentru responsabilitățile configurației produselor: [Supabase product security](https://supabase.com/docs/guides/security/product-security).
