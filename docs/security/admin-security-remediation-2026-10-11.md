# Corecții de securitate admin — 11 octombrie 2026

## Stare finală

Corecțiile DB sunt aplicate în producție. Codul și actualizările de dependențe sunt publicate pe `main`, commit [098ba0e](https://github.com/nexo420x/reznex/commit/098ba0e51bd57a2b0667a04a2ede30c99ad5ab5b). [Deploymentul Vercel](https://vercel.com/nexo420xs-projects/reznex/6TEHkAMGimpd3tU7cdAFvU6SYTnL) și [verificările GitHub](https://github.com/nexo420x/reznex/actions/runs/38136743310) au reușit. Modificările locale preexistente ale utilizatorului nu au fost incluse în publicare și au fost păstrate în workspace.

După deployment, **31/31 probe HTTP live au trecut**: toate cele 7 pagini admin, acces RSC, API-urile administrative și de newsletter cu sesiune lipsă sau cookie fals, redirecturi RO/EN, antete private/no-store, refuzul citirii anonime a e-mailurilor, funcția admin anonimă returnând false și proiecția publică funcțională. Script: `scripts/test-admin-live-readonly.cjs`; dovezi: `admin-live-http-2026-10-11.json`. Nu s-a trimis niciun e-mail și nu s-au modificat date prin aceste probe.

## Modificări

- Eliminarea tuturor politicilor vechi/permisive de pe `profiles`, inclusiv cele reintroduse în producție. Membrii citesc numai propriul profil; datele publice se citesc prin proiecția `public_profiles`, fără e-mail și rol.
- Proprietarul este identificat printr-un UUID în `reznex_private.admin_owner`, inaccesibil rolurilor anon, authenticated și service_role. E-mailul și username-ul sunt folosite doar pentru verificarea inițială a contului în scriptul de aplicare, niciodată drept autorizație la fiecare cerere.
- Funcția comună `reznex_is_admin()` cere simultan: UUID-ul proprietarului, rolul admin actual din DB, AAL2, sesiune existentă pentru același utilizator, `not_after` neexpirat, cont neblocat și cel puțin un factor MFA verificat.
- Serverul și proxy-ul apelează aceeași autorizare SQL, cu refuz în caz de eroare. Datele protejate prin RLS folosesc deja această funcție; API-urile cu service role verifică separat autorizarea pe server înainte de operațiuni.
- Schimbările de rol prin aplicație sunt interzise, inclusiv pentru proprietar. Nici un writer privilegiat al aplicației nu poate atribui `admin` unui alt UUID prin scrierea unui profil. Nu au fost șterși sau retrogradați utilizatori în producție.
- Contul proprietarului are protecție contra ștergerii profilului prin aplicație și contra ștergerii accidentale a identității Auth prin FK. Butoanele de promovare au fost eliminate, iar ștergerea proprietarului este dezactivată și în UI. Textele noi folosesc helperul i18n pentru RO/EN.
- Răspunsurile `/admin` folosesc `private, no-store`, inclusiv redirecturile și prefixele locale.
- Actualizări corective: Next.js și pachetele Next aferente la **16.3.8**, sharp la **0.35.5**, source-map-js la **1.2.2**. Versiunile directe modificate sunt fixate exact și lockfile-ul este actualizat.

## Verificare

`npm test`: **72/72 teste trecute**, plus verificarea SQL PWA. Testele suplimentare acoperă promovare blocată, un alt cont cu rol admin introdus artificial prin SQL de test, MFA, configurație privată, API-urile administrative și sesiunile lipsă, malformate, expirate sau revocate. Testele care șterg sesiuni sau modifică roluri sunt executate exclusiv în baza sintetică PGlite.

`npm run build` și TypeScript: trecute cu Next.js 16.3.8. UI: 12 randări sintetice în română/engleză, pentru dashboard și lista utilizatorilor, în stările loading, fără rezultate și cu înregistrări. Nu s-a cerut parola proprietarului și nu s-a folosit sesiunea sa din browser.

Verificarea bazei de producție, în tranzacție READ ONLY, confirmă:

| Scenariu | Rezultat |
| --- | --- |
| Identitate care nu este proprietar | 0 e-mailuri străine vizibile |
| Membru existent | numai propriul profil; 0 e-mailuri străine |
| Proprietar fără MFA / AAL1 | drepturi admin refuzate |
| Proprietar AAL2 cu session_id inexistent | drepturi admin refuzate |
| Proprietar AAL2 și sesiune activă | drepturi admin păstrate |
| Configurație privată | membrul nu o poate citi; service_role nu o poate modifica |
| Politici profiles | exact cele 4 politici revizuite |

Aceste probe folosesc roluri și claims simulate în conexiunea privilegiată DB; nu reprezintă autentificări HTTP ale proprietarului. Site-ul public este verificat separat fără sesiune și cu cookie invalid. Dovezi DB: `admin-remediation-live-2026-10-11.json`.

`npm audit --omit=dev --audit-level=moderate`: **0 vulnerabilități** la data verificării. Auditul complet mai raportează **5 intrări high într-un singur lanț de dezvoltare**: eslint-config-next → @next/eslint-plugin-next → fast-glob → micromatch → braces. Nu există versiune corectată compatibilă publicată pentru cauza braces la această verificare; sugestia automată de a retrograda Next ESLint la 14 nu este aplicată. Lanțul nu este parte din dependențele de producție. Nu procesa configurații/patternuri de lint de la surse neîncrezute; urmărește patch-ul upstream și actualizează când este disponibil.

## Aplicare și recuperare

Migrarea: `supabase/migrations/20261011112437_admin_owner_lockdown.sql`, creată cu CLI Supabase. Este tranzacțională, poate fi reaplicată păstrând UUID-ul configurat și refuză bootstrap-ul fără un administrator existent valid sau dacă descoperă administratori suplimentari. În proiectul curent nu există ledger `supabase_migrations.schema_migrations`; scriptul aplică SQL direct, fără a inventa istoricul migrărilor vechi. Fișierul din repository rămâne sursa revizuită a schimbării.

Pentru scriptul `scripts/admin-security-release.cjs`, configurează local `ADMIN_OWNER_EMAIL` cu adresa verificată a proprietarului, apoi folosește `inspect`, `apply` sau `verify`. Conexiunea este TLS cu certificat verificat. Nu salva parole sau tokenuri în documente ori Git. UUID-ul este rezolvat o singură dată la bootstrap; schimbarea ulterioară a username-ului sau adresei nu transferă accesul altui cont. Scriptul de verificare inițială presupune în continuare username-ul `petru`; dacă proprietarul îl schimbă, ajustează verificarea operațională separat.

Recuperarea sau transferul contului se face numai printr-o intervenție SQL de încredere, după verificarea identității: actualizarea configurației private și a rolurilor în aceeași tranzacție, cu sesiuni revocate. Nu există endpoint de recuperare care să transfere proprietatea pe baza unui username/e-mail furnizat de client. Păstrează accesul securizat la contul Supabase și autentificator.

## Limite

Supabase Security Advisors prin Management API nu a putut fi rulat: credentialul local a primit HTTP 401. Verificările SQL directe ale politicilor, privilegiilor și sesiunilor au fost executate cu succes; nu pretindem că verificarea automată Advisors a trecut.

Verificarea sesiunii active blochează accesul administrativ după eliminarea sesiunii din Auth. Un token AAL2 furat dintr-o sesiune încă activă rămâne o amenințare până la revocare; MFA nu protejează singur un dispozitiv compromis. Conturile Supabase, GitHub și Vercel cu privilegii asupra infrastructurii pot modifica aplicația/configurația și trebuie protejate separat cu MFA și acces minim. Nu se declară securitate absolută sau absența oricărei vulnerabilități.

Referințe: [Supabase — revocarea sesiunilor și session_id](https://supabase.com/docs/guides/auth/sessions#how-to-ensure-an-access-token-jwt-cannot-be-used-after-a-user-signs-out), [Next.js 16.3.8](https://github.com/vercel/next.js/releases/tag/v16.3.8), [sharp advisory](https://github.com/advisories/GHSA-wq5f-xc86-pv6w), [source-map-js advisory](https://github.com/advisories/GHSA-68fv-2mgg-jv7q), [braces advisory](https://github.com/advisories/GHSA-vfj7-8cjw-p6xm).
