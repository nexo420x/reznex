# Audit de securitate al panoului admin — 11 octombrie 2026

> Audit inițial, înainte de corecții. Starea actualizată și verificările după remediere sunt în [raportul de remediere](admin-security-remediation-2026-10-11.md).

## Verdict

Accesul anonim este blocat pe rutele testate. Există un singur administrator în producție, cu factor MFA verificat, iar contul corespunde adresei furnizate de proprietar și username-ului `petru`. Nu am identificat în verificările efectuate o cale de escaladare a unui utilizator obișnuit la administrator. Totuși, accesul nu este legat exclusiv de identitatea proprietarului și există o expunere confirmată a datelor din profiluri.

Auditul a fost numai în citire în producție. Nu au fost schimbate politici, roluri, sesiuni sau configurații și nu a fost făcut deploy. Fișierele locale ale altor lucrări au rămas intacte.

## Constatări

### A-01 — Ridicat: e-mailurile profilurilor publice sunt accesibile rolului authenticated

În producție există patru politici SELECT vechi pe `public.profiles`, pe lângă `profile_owner_read`: `Permite vizualizare profil propriu`, `Permite vizualizare profiluri publice`, `Profiles public view`, `Users can view own profile`. Politicile permisive se combină cu OR. Cele care acceptă profiluri publice anulează restricția de citire la proprietar/admin pentru acele rânduri. Rolul `authenticated` are SELECT pe întreaga tabelă, inclusiv `email` și `role`.

Confirmare într-o tranzacție READ ONLY: `SET LOCAL ROLE authenticated` și claims sintetice cu un UUID diferit de proprietar, rol authenticated și AAL1; `SELECT count(email) FROM public.profiles` a returnat **2**. Nu au fost extrase sau salvate adresele. Acest test confirmă comportamentul politicilor și privilegiilor DB; nu reprezintă o autentificare HTTP cu un cont real.

Impact: un membru poate interoga direct Data API pentru date din profilurile publice, chiar dacă interfața admin este blocată. Nu este o dovadă de acces la panoul admin sau la toate profilurile private.

Remediere: eliminarea politicilor SELECT vechi, păstrarea accesului proprietar/admin pe `profiles` și folosirea view-ului `public_profiles` pentru datele publice. Aplicare prin migrare controlată, cu teste pentru anon, proprietar, alt membru, admin AAL1 și admin AAL2. Verificarea din nou a politicilor live este obligatorie: testele locale trec, dar producția diferă de fixture.

### A-02 — Mediu: autorizarea nu impune „numai proprietarul”

`lib/admin-auth.ts` și funcția SQL `public.reznex_is_admin()` verifică rolul `admin` și AAL2, fără UUID-ul proprietarului. `app/admin/page.tsx` și `app/admin/users/page.tsx` permit promovarea altor conturi, iar triggerul `guard_profile_identity()` permite unui administrator cu AAL2 să modifice roluri.

În prezent există un singur administrator și este contul indicat de proprietar. Problema este o diferență față de cerința de exclusivitate, nu o escaladare anonimă demonstrată. Un alt cont promovat și cu MFA poate primi aceleași drepturi.

Remediere: identificarea contului prin UUID-ul stabil din `auth.users`, apoi aceeași restricție în verificarea server și funcția SQL de autorizare. Eliminarea promovării din UI și blocarea promovării altor UUID-uri în DB, cu procedură separată de recuperare. Nu folosi username sau metadata editabile de utilizator pentru autorizare. O restricție numai în Next.js nu protejează accesul direct la Supabase.

### A-03 — Întărire recomandată: durata și revocarea sesiunii administrative

Verificarea server folosește `getUser()` și AAL2; politicile SQL folosesc AAL din JWT și rolul curent din DB. Nu există în aceste verificări o cerință explicită de reautentificare recentă sau o verificare SQL a existenței `session_id` în `auth.sessions`.

Impact condiționat: un access token AAL2 furat poate fi utilizabil până la expirare; nu am demonstrat furt de sesiune și nu am verificat configurația efectivă de expirare/revocare din dashboard. MFA protejează autentificarea, dar nu dovedește că fiecare cerere vine de la dispozitivul proprietarului.

Remediere: verificarea configurației Auth, expirare scurtă potrivită operațiunilor sensibile, reautentificare recentă pentru schimbări critice și verificare de sesiune activă dacă se cere revocare imediată. Pentru restricție suplimentară, un gateway de acces/VPN în fața adminului poate fi folosit, fără a înlocui autorizarea API/DB.

## Protecții confirmate

- `verifyAdminServer()` validează utilizatorul cu `getUser()`, citește rolul din DB și cere AAL2; erorile refuză accesul.
- Layout-ul admin are guard; pagina care citește și decriptează chat-uri cu service role are și verificare proprie înaintea accesului și înregistrare de audit obligatorie.
- Endpointurile administrative inspectate verifică autorizarea independent de layout; operațiunile de mentenanță/newsletter verifică originea cererii.
- RLS este activ pe profiles, audit_logs, chats, messages, newsletter_subscribers și site_settings în producție.
- Triggerul de protecție a identității este instalat; schimbarea rolului de către utilizatori obișnuiți este respinsă în testele SQL locale.
- `supabase-admin.ts` are `server-only`; cheia service role nu este introdusă în acel modul ca variabilă publică.
- Paginile testate au CSP cu `frame-ancestors 'none'`.

## Verificări executate

GET anonim, fără urmărirea redirecturilor și fără păstrarea conținutului:

| Rută | Rezultat live |
| --- | --- |
| `/admin` | 307 către `/login` |
| `/admin/users` | 307 către `/login` |
| `/admin/chats` | 307 către `/login` |
| `/admin/analytics` | 307 către `/login` |
| `/api/admin/analytics` | 403, private/no-store |
| `/api/admin/analytics/search-console` | 403, private/no-store |

`npm.cmd run test:security`: **36/36 teste trecute**, inclusiv rol/MFA, protecție modificare profil și izolare chat. Aceste teste folosesc date sintetice și nu certifică singure configurația producției. Nu a fost necesar build deoarece nu s-a schimbat codul aplicației.

Script reproductibil: `scripts/audit-admin-readonly.cjs`. Dovezi fără chei sau conținut de utilizator: `docs/security/admin-audit-readonly-2026-10-11.json`.

## Limite și priorități

Prioritatea 1: corectarea expunerii profilurilor. Prioritatea 2: blocarea autorizării la UUID-ul proprietarului în aplicație și DB. Prioritatea 3: verificarea sesiunilor și a protecției infrastructurii.

Nu au fost testate cu sesiuni HTTP reale conturile proprietarului și ale unui membru, recuperarea parolei/MFA, revocarea efectivă de token, toate variantele RSC/prefetch, rate limiting la volum mare, accesul echipei Vercel/Supabase/GitHub sau compromiterea dispozitivului. Nu au fost făcute încercări de parolă, trimiteri de e-mail, promovări sau ștergeri în producție. Nu se poate declara securitate absolută din acest audit.

Documentație consultată: ghidul local Next.js `node_modules/next/dist/docs/01-app/02-guides/authentication.md` și [Supabase SSR](https://supabase.com/docs/guides/auth/server-side/creating-a-client?queryGroups=framework&framework=nextjs). Ghidul Next.js cere verificări lângă sursa datelor; layout-ul nu este singur o barieră pentru toate punctele de intrare.
