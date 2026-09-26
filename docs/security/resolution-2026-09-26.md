# Rezultatul remedierii de securitate — 26 septembrie 2026

Remedierile prioritare sunt publicate în producție la commitul `06b8d412d49a9d8997ce63808759468e7a7c2c72`. La această reluare am aplicat și verificat separat TLS obligatoriu pentru baza de date Supabase și validarea JWT pentru funcția Edge `moderate-meme`. Ultimele schimbări pentru parole sunt pregătite și trec buildul local; se activează în Auth după publicarea commitului următor.

## Schimbări confirmate în producție

- Politicile RLS și accesul Storage au fost restrânse; anon nu poate citi date private de profil, tokenuri newsletter, parola de mentenanță, chat, chei API sau loguri. Cererile anonime de verificare au întors refuz, fără rânduri.
- RLS nu permite modificarea rolului, e-mailului sau providerului unui profil de către utilizator. Chaturile sunt legate de proprietar. Rutarea chat cere sesiune validă.
- Uploadurile noi trec prin serviciul server și carantină. Bucketul este privat; dimensiunea și tipul sunt limitate. Fișierele necunoscute ori furnizorul de scanare indisponibil sunt refuzate. Referințele vechi publicate nu au fost scanate retroactiv.
- Tokenurile newsletter vechi au fost invalidate, parola de mentenanță a fost rotită și verificată prin hash. Cheile de semnare și criptare sunt configurate în Vercel, iar fallbackul hardcodat a fost eliminat.
- 462 mesaje și 222 titluri de chat existente au fost recriptate AES-256-GCM; fiecare valoare a trecut verificarea decriptării după migrare.
- Cheia API respectă scope-ul, revocarea și `private, no-store`. SVG-ul badge-ului escapează ghilimelele și are politică proprie fără script.
- Baza de date Supabase impune acum TLS. Funcția Edge `moderate-meme`, prezentă activă deși codul local o dezactivează, cere acum JWT valid.
- Toate deploymenturile Vercel rămân protejate prin SSO; nu am schimbat protecția deploymenturilor.
- Endpointul `moderate-meme` returnează acum `500` cu un răspuns fail-closed la o cerere anonimă fără conținut. Răspunsul a arătat însă că handlerul live încă se execută, deși nu există apelant în repository. `verify_jwt=true` nu oprește cheia `anon`, fiindcă aceasta este un JWT Supabase valid.

## Teste

- `npm test`: 59/59 trecute, inclusiv probe SQL cu PostgreSQL/PGlite și teste de regresie.
- `npx tsc --noEmit`: trecut.
- `npm run build`: trecut.
- Supabase staging separat, plan gratuit, fără date copiate: verificare live RLS cu două conturi sintetice. Utilizatorul B a văzut 0 conversații și a șters 0 conversații ale lui A; A a văzut propria conversație. E-mailul privat și actualizarea rolului au respectat izolarea. Cleanup verificat: 0 utilizatori și 0 conversații după test.
- Producție: cererile anonime de citire a câmpurilor private și secrete au fost refuzate; TLS în DB este activ; funcția Edge cere JWT. Detalii fără valori secrete în `readonly-remediation-2026-09-26.json` și `provider-configuration-2026-09-26.json`.
- Dependențele au fost actualizate; auditul npm final al remedierii anterioare a raportat 0 advisories.

## Activare imediat după următorul deploy

UI-ul de schimbare/resetare a parolei cere acum minimum 12 caractere. După ce Vercel publică commitul care conține acest formular, setează în Supabase Auth `password_min_length=12` și `mailer_otp_exp=600` și citește din nou valorile prin Management API. Până la acel deploy, setările Auth de producție rămân `6` caractere și `3600` secunde, deci schimbarea nu este încă completă.

## Limite rămase

- API-urile autentificate nu au fost validate prin browser în testul live staging; harnessul local nu a terminat autentificarea UI și cererile HTTP au fost excluse din rezultatul pozitiv. Comportamentul handlerelor este acoperit de testele locale; stagingul live confirmă RLS direct în baza reală.
- Nu am construit un APK, nu am executat livrare reală de e-mail/push și nu am testat restaurarea backupului ori MFA la conturile Supabase/Vercel. Configurația sursă Android dezactivează backup și cleartext.
- Funcția Edge legacy este încă activă. Încercarea de ștergere prin Management API a fost respinsă de verificarea automată fiindcă putea întrerupe consumatori externi necunoscuți. Niciun apelant nu apare în repo, iar sursa locală a funcției este goală/dezactivată. Dezactivarea finală cere confirmarea proprietarului proiectului.
- Proiectul nu avea schema standard `supabase_migrations.schema_migrations`; SQL-ul de securitate a fost aplicat direct în tranzacție. Nu folosi `supabase db push` până când istoricul acestor versiuni și migrarea istorică sunt reconciliate cu CLI-ul.
- Nu există dovadă că toate fișierele publicate istoric au fost scanate; fișiere noi cu rezultat necunoscut sunt blocate. Proiectul Supabase este Free, deci protecția HIBP pentru parole nu este disponibilă conform entitlement-urilor observate.
- Nicio suită finită nu dovedește absența tuturor vulnerabilităților. Monitorizarea, revizuirea periodică a logurilor, procedura de restaurare și testele după schimbări de infrastructură rămân necesare.
