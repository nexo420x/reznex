# Rezultatul remedierii de securitate — 26 septembrie 2026

Remedierile prioritare sunt publicate în producție la commitul `a1f4d6e6ee3ad4ba04c84a811be142e3dc718814`, deployment `dpl_BwdM3DfQHzaXNdD56c3jYQVfDwdF`. Supabase Auth impune acum parole de minimum 12 caractere și coduri OTP cu expirare la 10 minute. Buildul Vercel și CI sunt READY/succes.

## Schimbări confirmate în producție

- Politicile RLS și accesul Storage au fost restrânse; anon nu poate citi date private de profil, tokenuri newsletter, parola de mentenanță, chat, chei API sau loguri. Cererile anonime de verificare au întors refuz, fără rânduri.
- RLS nu permite modificarea rolului, e-mailului sau providerului unui profil de către utilizator. Chaturile sunt legate de proprietar. Rutarea chat cere sesiune validă.
- Uploadurile noi trec prin serviciul server și carantină. Bucketul este privat; dimensiunea și tipul sunt limitate. Fișierele necunoscute ori furnizorul de scanare indisponibil sunt refuzate. Referințele vechi publicate nu au fost scanate retroactiv.
- Tokenurile newsletter vechi au fost invalidate, parola de mentenanță a fost rotită și verificată prin hash. Cheile de semnare și criptare sunt configurate în Vercel, iar fallbackul hardcodat a fost eliminat.
- 462 mesaje și 222 titluri de chat existente au fost recriptate AES-256-GCM; fiecare valoare a trecut verificarea decriptării după migrare.
- Cheia API respectă scope-ul, revocarea și `private, no-store`. SVG-ul badge-ului escapează ghilimelele și are politică proprie fără script.
- Baza de date Supabase impune acum TLS. Funcția Edge `moderate-meme`, prezentă activă deși codul local o dezactivează, cere acum JWT valid.
- Toate deploymenturile Vercel rămân protejate prin SSO; nu am schimbat protecția deploymenturilor.
- Endpointul `moderate-meme` este încă activ și returnează `500` cu un răspuns fail-closed la o cerere fără conținut. `verify_jwt=true` nu oprește cheia `anon`, fiindcă aceasta este un JWT Supabase valid.

## Teste

- `npm test`: 59/59 trecute, inclusiv probe SQL cu PostgreSQL/PGlite și teste de regresie.
- `npx tsc --noEmit`: trecut.
- `npm run build`: trecut.
- Supabase staging separat, plan gratuit, fără date copiate: verificare live RLS cu două conturi sintetice. Utilizatorul B a văzut 0 conversații și a șters 0 conversații ale lui A; A a văzut propria conversație. E-mailul privat și actualizarea rolului au respectat izolarea. Cleanup verificat: 0 utilizatori și 0 conversații după test.
- Producție: cererile anonime de citire a câmpurilor private și secrete au fost refuzate; TLS în DB este activ; funcția Edge cere JWT. Detalii fără valori secrete în `readonly-remediation-2026-09-26.json` și `provider-configuration-2026-09-26.json`.
- Dependențele au fost actualizate; auditul npm final al remedierii anterioare a raportat 0 advisories.

## Politica parolelor și OTP

UI-ul de schimbare/resetare a parolei și Supabase Auth cer minimum 12 caractere. Codurile/linkurile OTP expiră după 600 secunde. Setările au fost recitite după actualizarea deploymentului.

## Limite rămase

- API-urile autentificate nu au fost validate prin browser în testul live staging; rețeaua Chromium din mediul de test nu a terminat autentificarea UI, iar cererile HTTP nu sunt incluse în rezultatul pozitiv. Comportamentul handlerelor este acoperit de testele locale; stagingul live confirmă RLS direct în baza reală. Producția a trecut smoke testurile anonime: homepage/login `200` cu CSP, `/api/check-email` `410`, chat/scan/upload `401`.
- Nu am construit un APK, nu am executat livrare reală de e-mail/push și nu am testat restaurarea backupului ori MFA la conturile Supabase/Vercel. Configurația sursă Android dezactivează backup și cleartext.
- Funcția Edge legacy este încă activă. Repository-ul nu conține apelanți, iar sursa locală este goală/dezactivată. Verificarea agregată a jurnalelor Supabase pentru ultimele 24 de ore a găsit trei invocări, toate către `/functions/v1/moderate-meme`, toate HTTP 500 și în intervalul probelor mele; nu a apărut altă rută Edge Function în acea fereastră. Statisticile funcției confirmă 3 cereri, 0 succes și 3 erori de server. Această fereastră scurtă nu exclude consumatori externi istorici sau activi în afara retenției. La cererea proprietarului, funcția rămâne activă până la verificarea suplimentară a consumatorilor; nu o șterge/dezactiva automat.
- Proiectul nu avea schema standard `supabase_migrations.schema_migrations`; SQL-ul de securitate a fost aplicat direct în tranzacție. Nu folosi `supabase db push` până când istoricul acestor versiuni și migrarea istorică sunt reconciliate cu CLI-ul.
- Nu există dovadă că toate fișierele publicate istoric au fost scanate; fișiere noi cu rezultat necunoscut sunt blocate. Proiectul Supabase este Free, deci protecția HIBP pentru parole nu este disponibilă conform entitlement-urilor observate.
- Nicio suită finită nu dovedește absența tuturor vulnerabilităților. Monitorizarea, revizuirea periodică a logurilor, procedura de restaurare și testele după schimbări de infrastructură rămân necesare.
