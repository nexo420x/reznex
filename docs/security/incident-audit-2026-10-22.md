# Reznex — audit tehnic și de securitate, 22 octombrie 2026

## STATUS GENERAL: RED — riscuri deschise, fără compromitere demonstrată

**Producția nu a fost modificată.** Nu s-au făcut upgrade PostgreSQL, migrări, schimbări RLS, rotații, restarturi, deploymenturi sau ștergeri. După solicitarea de a continua exclusiv read-only, au fost efectuate doar citiri și redactarea dovezilor/raportului local. Remedierile propuse necesită aprobarea separată a proprietarului.

RED indică necesitatea tratării prioritare a patch-urilor și recuperabilității; nu afirmă că un atac a reușit. Domeniu: cod disponibil, SQL în tranzacții read-only, API-uri administrative, HTTP public și agregate de loguri. Nu este o investigație forensic completă a hosturilor furnizorilor.

**A. Suntem protejați acum?** Nu am identificat PHP în aplicația/deploymentul inspectat, deci nu am identificat aplicabilitatea celor două CVE PHP recente. Nu putem declara întreaga platformă protejată: PostgreSQL are un upgrade de securitate disponibil, dependențele din sursa producției au advisories, iar backupul/recuperarea nu sunt confirmate.

**B. Există dovezi de compromitere?** Nu s-a demonstrat compromiterea în verificările efectuate. Lipsesc verificarea integrală a artefactelor executate și logurile host/CDN; agregatele și căutările de indicatori nu exclud atacuri. Expunerea istorică a cheii legacy de chat este confirmată, fără a demonstra preluarea serverului.

## PHP / SERVER

| Element | Dovezi și limită |
| --- | --- |
| Platformă web | Vercel API: proiect `reznex`, framework `nextjs`, Node `24.x`, deployment `READY`; site public prin Cloudflare. |
| Deployment inspectat | `dpl_7dyFATRYdRJjm2xJvNWZV691zuJy`, commit `389972c3f705dcd9cd0d6fceaec162f93582843a`, identic cu HEAD local înainte de audit. |
| Versiuni din sursa deploymentului | Next.js **16.3.8**, sharp **0.35.5**, follow-redirects **1.16.0**, din manifest/lockfile Git. Nu reprezintă măsurarea procesului executat. |
| PHP înainte / după | **Neidentificat / neschimbat**. Niciun patch PHP aplicat. Zero fișiere PHP/Composer/Dockerfile/nginx.conf/php.ini/.htaccess între cele 4.011 fișiere urmărite de Git. |
| PHP CLI/FPM, pooluri, socketuri, ini, mod_php | Neaplicabile aplicației Node inspectate; nu este demonstrată absența unor hosturi suplimentare în afara inventarului accesibil. |
| OS/kernel web, patch-uri distribuție | Infrastructură administrată de furnizor, neexpuse prin accesul disponibil. Windows-ul stației de lucru nu este producția. |
| Bază de date efectivă | SQL live: PostgreSQL **17.6**, aarch64 Linux; Management API: `supabase-postgres-17.6.1.141`, regiune `eu-west-1`. |
| Upgrade DB disponibil | **17.11**, build `supabase-postgres-17.11.0.003`, GA, eligibil, fără erori/avertismente de validare raportate. Estimare API: **1 oră**. Nu a fost pornit. |

[PHP.net](https://www.php.net/archive/2026.php) și [PHP Foundation](https://thephp.foundation/blog/2026/10/21/todays-php-security-release-and-how-were-strengthening-php-security/) confirmă CVE-2026-109618 / CVE-2026-109619 și versiunile reparate **8.2.35, 8.3.36, 8.4.27, 8.5.12**. Pentru orice host PHP suplimentar trebuie verificat runtime-ul web, buildul pachetului și advisory-ul distribuției pentru backport; `php -v` singur nu ajunge. Nu s-au rulat exploituri sau payloaduri RCE.

Nu există acces OS pentru procese, SSH, sudoers, systemd, cron de host, permisiuni Unix, conexiuni outbound sau kernel. Nu au fost scanate porturile infrastructurii partajate. Nu s-au reparat/modificat servicii de producție.

## NETWORK / CDN / configurație de producție

- HTTPS public funcțional; conexiune SQL cu TLS și verificarea certificatului.
- Supabase permite acces DB din **`0.0.0.0/0` și `::/0`**, configurație aplicată. Autentificarea rămâne obligatorie; aceasta nu înseamnă acces anonim la date. Nu există inventar complet al porturilor originului.
- URL-ul direct Vercel răspunde 302 anonim; protecție SSO `all_except_custom_domains`. Reduce accesul prin acest URL, fără a demonstra că fiecare origine/domeniu alternativ este protejat.
- Configurare WAF Vercel: endpoint verificat → 404; log-drains → 403. Nu interpretăm răspunsurile drept „WAF oprit” sau „loguri inexistente”. Regulile și retenția Cloudflare nu au fost accesibile.
- `/.env`, `/.git/config`, `/server-status`, `/backup.sql` → 404; `/phpinfo.php` → 403. Probe limitate la aceste căi, nu garanție pentru toate numele de backup/config.
- CSP cu nonce, HSTS, `nosniff`, frame protection și `private, no-store` pe API-urile private testate. `/api/admin/analytics` → 403; `/api/chats`, `/api/user/api-keys` → 401 anonim.
- Niciun serviciu/port închis; nicio regulă firewall modificată. Nu au fost găsite endpointuri PHP/debug servite de probele de mai sus; nu este un inventar exhaustiv al infrastructurii.

## APPLICATION / DATABASE

37 de tabele publice, toate cu RLS activ. Anon/authenticated nu au CREATE în schema public. Un singur administrator, cu factor MFA verificat. Testele verifică proprietarul configurat, AAL2, sesiuni revocate/expirate și ban; numărul factorilor nu certifică autentificările istorice.

Operațiile obișnuite folosesc identitatea utilizatorului; operațiile privilegiate folosesc `service_role` pe server. Rolul de inspecție `postgres` are BYPASSRLS/CREATEROLE/CREATEDB, dar nu superuser. Nu s-a identificat conectare directă `pg` din rutele aplicației. Variabile administrative `POSTGRES_*` și JWT secret sunt prezente în mediul de producție; necesitatea lor trebuie revizuită înaintea eliminării. Valorile nu au fost afișate.

Advisors semnalează `public_profiles` ca SECURITY DEFINER view. În proiect este o proiecție publică intenționată; testele verifică ascunderea emailului și datelor private. Nu trebuie schimbată automat în SECURITY INVOKER. Alte avertismente: `pg_net` în public, funcții SECURITY DEFINER accesibile browserului, HIBP dezactivat. RPC-urile admin/notebook au verificări explicite; `handle_new_user` este trigger. Avertismentele linterului nu demonstrează singure escaladare de privilegii.

Auth: minimum 12 caractere, confirmare email activă, autentificare anonimă dezactivată, MFA TOTP activ, JWT 3.600 secunde. HIBP și CAPTCHA dezactivate; activarea CAPTCHA necesită integrare/testare.

**Uploaduri:** limită 8 MiB, carantină privată, cote, verificarea prefixului proprietarului, `upsert: false`. Imaginile sunt decodate și re-encodate PNG cu sharp, maximum 24 megapixeli; SVG este respins. Originalul nu este publicat. Non-imaginile folosesc allowlist de extensii, hash VirusTotal recent și fail-closed; sunt servite `application/octet-stream`, în Storage fără execuție PHP.

**Lacune față de cerință:** PDF/ZIP și fișierele tehnice nu au validare semantică/MIME real completă; reputația hashului nu o înlocuiește. Calea finală este furnizată de client, deși prefixul proprietarului este verificat. Nu există respingere explicită a fiecărei extensii periculoase din nume cu extensii multiple; allowlistul verifică finalul numelui. Nu s-a demonstrat RCE din aceste diferențe. O schimbare de cale trebuie să actualizeze clienții care construiesc URL-ul din calea trimisă.

Zero obiecte Storage cu nume potrivite regexului pentru `.php*`, `.phtml`, `.phar`, `.cgi`, `.asp`, `.aspx`, `.jsp`, `.exe`, `.sh`, inclusiv urmate de punct. Nu s-a scanat conținutul fiecărui obiect. `upload-quarantine` și `wip-photos` sunt private; bucketurile publice au limite MIME/dimensiune și nu trebuie folosite pentru documente confidențiale. Testele SQL resping uploadul direct și accesul la WIP al altui utilizator.

## DEPENDENCIES / schimbări locale pregătite înaintea restricției read-only

| Element | Înainte | Local după pregătire | Producție |
| --- | --- | --- | --- |
| Next.js / third-parties / eslint-config-next | 16.3.8 | 16.4.2 | Neschimbată |
| follow-redirects | 1.16.0 | 1.16.1 | Neschimbată |
| sharp | 0.35.5 | 0.35.5 | Lockfile deployment: 0.35.5 |
| npm audit total | 1 critical, 6 high | 0 critical, 5 high | Fără redeploy |
| npm audit --omit=dev după | — | 0 vulnerabilități raportate | Nu dovedește starea binară live |

- [Next.js RCE image optimization](https://github.com/advisories/GHSA-2464-fhr4-w9xw): framework în intervalul raportat; advisory-ul indică sharp ≥0.35.5 ca workaround. Rezolvarea locală și lockfile-ul commitului de producție au 0.35.5. Nu s-a demonstrat exploatabilitatea Reznex.
- [Server Actions DoS](https://github.com/advisories/GHSA-p3m5-59mp-jv5r): necesită cel puțin o Server Action. Căutarea în codul aplicației nu a identificat `use server`; expunerea nu a fost reprodusă.
- [follow-redirects array headers](https://github.com/advisories/GHSA-q3jh-wrc6-jgq8) și [sensitiveHeaders](https://github.com/advisories/GHSA-8r9p-f939-6h3c): risc de transmitere a credentialelor pe redirect, reparat local prin 1.16.1. Nu s-a demonstrat o cale exploatabilă în aplicație.
- Cele 5 high rămase sunt lanțul ESLint/fast-glob/micromatch/[braces](https://github.com/advisories/GHSA-vfj7-8cjw-p6xm), același advisory de recursie/DoS, fără patch declarat. Nu sunt 5 atacuri independente. Nu s-a aplicat downgrade major prin `npm audit fix --force`.

Schimbări exclusiv locale: manifest, lockfile, pachete instalate și mock pentru căutarea publică Supabase în `scripts/security-audit.cjs`, pentru izolarea testelor. Copii anterioare ale manifestului/lockfile-ului: `.tmp/security-2026-10-22-before/`. Nu s-a făcut commit/push/deploy. Scripturile noi de audit au doar operații remote read-only și salvează dovezi locale.

## COMPROMISE CHECK / integritate / SECRETS

- Git curat la început, HEAD identic cu commitul declarat de deployment. Artefactul executat nu a fost comparat integral byte-cu-byte; acest rezultat nu exclude fișiere străine pe host.
- Audit aplicație: 303 înregistrări în 30 zile, zero potriviri pentru regexul din script (`php://`, `base64_decode`, `gzinflate`, `shell_exec`, `/dev/shm`, `authorized_keys`, `/etc/passwd`). 12 etichete administrative/modificatoare nu demonstrează operații neautorizate. Există și telemetrie raportată de client, fără autoritate forensic.
- `auth.audit_log_entries` este goală; logurile găzduite `auth_logs`/`auth_audit_logs` există separat. Lipsa rândurilor din tabela SQL nu înseamnă lipsa autentificărilor.
- Agregatele de loguri și perioada efectivă sunt consemnate în secțiunea de dovezi de mai jos. Indicatorii sunt euristici, nu un detector exhaustiv de RCE/webshell.
- Runtime logs Vercel: fluxul a expirat după 15 secunde fără eșantion utilizabil. Neinspectate: SSH/nginx/FPM/journal/Cloudflare și persistența pe host.
- Scanare exactă a 18 valori private în fișierele locale și 141 fișiere din buildul client existent: zero potriviri. Nu detectează secrete necunoscute/codificate/fragmentate/rotite și nu certifică bundle-ul live.
- Istoric: 405 commituri, 6 apariții ale `CHAT_LEGACY_ENCRYPTION_KEY`; cheia curentă nu a fost găsită de scan. SQL live: zero mesaje legacy. Copiile istorice criptate cu cheia expusă rămân potențial expuse.
- Nicio rotație. Cheia legacy trebuie tratată ca expusă; inventarierea copiilor și eliminarea dependenței de ea necesită aprobare. Dacă apar dovezi de compromitere: conservarea logurilor/timestampurilor și izolarea înainte de curățare, apoi rotație coordonată DB/service-role/JWT, OAuth, email, AI, moderare, semnare și push, în funcție de accesul real al hostului compromis.

## BACKUPS / MONITORING

Management API: **zero backupuri listate, PITR false, fără interval fizic raportat**. Un backup extern și un restore reușit nu au fost demonstrate; aceasta nu dovedește inexistența unei copii externe. [Backupurile DB nu includ obiectele Storage](https://supabase.com/docs/guides/platform/backups). Nu s-a făcut restore sau export de date reale în audit.

Un job pg_cron activ, la fiecare minut; nu certifică livrarea notificărilor. Uptime/error/space alerts și retenția centralizată nu sunt confirmate. Recomandare: probe externe homepage/healthcheck, alerte 5xx și eșec cron, utilizare DB/storage, loguri cu retenție 30 zile și alerte pentru autentificări eșuate/schimbări admin. Metricile host sunt responsabilitatea furnizorului; aplicația urmărește limitele funcțiilor și DB. Fără tokenuri/conținut privat în loguri.

## Dovezi finale pentru loguri

Au fost interogate cu succes **30 de ferestre zilnice**, de la **22 septembrie 2026, 21:21** până la **22 octombrie 2026, 21:21**, ora Bucureștiului (18:21 UTC). Suma agregatelor este **371.965 evenimente**; nu reprezintă tot atâtea cereri unice, deoarece un request poate apărea în mai multe servicii. Nu certifică înregistrarea integrală a traficului. Un timeout intermediar a fost reluat fără repetarea ferestrelor deja reușite.

| Sursă | Evenimente | Semnături text suspecte | Refuzuri auth/permisiuni | Status HTTP ≥500 |
| --- | ---: | ---: | ---: | ---: |
| API Gateway / edge_logs | 221.766 | 0 | 0 | 3 |
| PostgreSQL | 91.170 | 0 | 68 | 0 |
| PostgREST | 40.162 | 0 | 0 | 0 |
| Auth | 9.697 | 0 | 0 | 0 |
| Auth audit | 1.983 | 0 | 0 | 0 |
| Storage | 1.687 | 0 | 0 | 0 |
| PgBouncer / Supavisor | 5.310 | 0 | 0 | 0 |
| Realtime | 181 | 0 | 0 | 0 |
| Edge Function invocations / console | 9 | 0 | 0 | 3 |

Semnături în mesajele găzduite: `php://`, `base64_decode`, `gzinflate`, `shell_exec`, `/dev/shm`, `authorized_keys`, `/etc/passwd`. Câmpul numit `auth_failures` în dovezi include și `permission denied`, deci **nu este numărul tentativelor de login**. Statusuri HTTP lipsă sunt tratate numeric ca zero doar pentru filtrare, nu ca răspunsuri reale fără erori.

Clasificarea suplimentară a confirmat un 504 pe 19 octombrie și un 502 pe 12 octombrie, plus două refuzuri SQLSTATE `42501` în 10–11 octombrie; fără parole greșite în aceste două evenimente. O fereastră suplimentară de detaliu a expirat, deși agregarea ei zilnică a reușit. **57 din cele 68 de evenimente DB sunt în fereastra 25–26 septembrie**. Aceste numărători nu demonstrează nici atac reușit, nici cauză legitimă: este necesară corelarea cu operațiile administrative și testele din perioada respectivă.

Verificarea clusterului a confirmat: **toate cele 57 sunt `permission denied`, SQLSTATE `42501`, fără potriviri pentru parole greșite/autentificare eșuată**. Cele trei invocări Edge Function din aceeași fereastră au HTTP 500. Refuzurile indică aplicarea unor limite de acces; originea intenționată sau ostilă nu poate fi stabilită numai din această clasificare.

Dovezi locale fără valori secrete: [snapshot și agregate](incident-evidence-2026-10-22.json), [teste](incident-tests-2026-10-22.txt), [build](incident-build-2026-10-22.txt). Scripturi reproductibile: `node scripts/security-incident-readonly.cjs --live` și `node scripts/security-incident-logs-readonly.cjs --live`; toate operațiile remote sunt citiri, iar rezultatele sunt salvate local în `.tmp/security-incident/`. Lipsa tokenurilor/permisiunilor ori timeouturile trebuie raportate ca verificări incomplete, nu ca rezultate curate.

## Teste și limite

`npm test`: **85/85 trecute**, plus verificările SQL PWA și traduceri. `npm run build`: reușit pe Next.js 16.4.2, TypeScript trecut, 111 pagini generate. Prima încercare a fost blocată de sandbox la fonturi; repetarea cu rețea a trecut.

Teste sintetice/mockuri și SQL local, nu E2E producție. HTTP live: răspunsuri anonime/protecții. Nu s-au creat conturi, trimis emailuri, încărcat fișiere, făcut plăți, declanșat joburi/webhookuri sau modificat sesiuni live. Login/register/logout/reset/email/upload/dashboard/admin/integrări necesită staging după aprobarea remedierii. Nu s-a identificat un flux de plăți în rutele inspectate.

## REMAINING RISKS / propuneri pentru aprobare

| Prioritate / termen | Propunere exactă | Risc și revenire |
| --- | --- | --- |
| High — azi | Confirmare backup extern DB + Storage și restore izolat înaintea upgrade-ului. | Date sensibile: criptare/acces separat. Restore numai într-un mediu izolat. |
| Investigație — 24h | Corelarea refuzurilor DB, în special clusterul 25–26 septembrie, cu auditul administrativ și testele autorizate. | Doar citiri/conservarea probelor; fără ștergeri sau atribuirea automată a unei cauze benigne. |
| High — plan în 24h | PostgreSQL 17.6 → 17.11 GA, după backup și verificarea extensiilor/integrărilor. [Anunț Supabase](https://supabase.com/changelog/postgres-15-19-17-11-breaking-changes). | Estimare o oră, posibil downtime/incompatibilități. Nu se presupune downgrade in-place: restore verificat în proiect separat și plan de comutare. Neautorizat acum. |
| Prioritar — următorul release aprobat | Review patch local Next 16.4.2 / follow-redirects 1.16.1, preview și regresii, apoi producție. Exploitabilitate condiționată, descrisă mai sus. | Rollback la deploymentul salvat, fără migrare DB; reintroduce versiunile vechi. Fără deploy automat. |
| Medie — 7 zile | Allowlist Postgres după inventarul clienților admin/backup și adreselor reale. | Poate bloca clienții legitimi; salvare configurație, revenire prin console/API. |
| Medie — 7 zile | Reducerea secretelor DB/JWT nefolosite din runtime; tratarea cheii legacy. | Poate rupe integrări/decriptare; inventar, staging, tranziție. Un secret expus nu devine sigur prin rollback. |
| Medie — 7 zile | Validare de conținut non-imagini și cale generată server-side; clienții folosesc calea returnată. | Poate respinge fișiere legitime/rupe linkuri; URL-uri existente păstrate, teste RO/EN, rollback deployment. |
| Medie — 7 zile | Loguri de securitate/alerting/retentie și review WAF Cloudflare. | Cost/volum/confidențialitate; metadate minime, dezactivarea collectorului dacă afectează serviciul. |
| Medie — 7 zile | Review HIBP/CAPTCHA și privilegiile avertizate de Advisors. | Posibil blocaj login/RPC; testare separată și revenire configurată. |
| High advisory, tooling — săptămânal | Urmărire patch braces, fără input neîncredere în CI. | Fără downgrade/override incompatibil; teste și lockfile anterior la orice schimbare. |

Checklistul de host (SSH, FPM, php.ini, servicii/porturi, chmod, cron/systemd, kernel, OS packages, containere) este **neaplicabil aplicației inspectate sau neverificabil la furnizor**, nu bifat artificial ca sigur. Inventarul unor VPS/staging-uri suplimentare necesită confirmarea proprietarului.
