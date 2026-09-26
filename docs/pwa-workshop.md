# Atelierul Reznex

Pagina de pornire a aplicației instalate este `/atelier`, inclusiv pe desktop. Într-o filă obișnuită de browser, această adresă revine la homepage; site-ul prezintă instalarea, fără link de acces direct la atelier. Este o separare de interfață, nu o restricție de securitate: autentificarea și RLS protejează datele.

## Experiența aplicației instalate

- Desktop: navigare laterală persistentă. Tablete: navigare adaptată lățimii. Telefon: bară inferioară și spațiu pentru zona de siguranță a dispozitivului.
- Antetul folosește chiar `public/logo.png`, decupat vizual prin CSS și inclus în cache-ul offline.
- Profil → Aspect: portocaliu neon sau galben solar, spațiere aerisită/compactă, text standard/mărit.
- Profil → Acasă: alegerea ecranului de pornire și activarea separată a statisticilor, notițelor recente, traseelor de învățare și comunității. Implicit sunt afișate doar secțiunile esențiale.
- Profil → Interacțiuni: vibrații dezactivate/foarte discrete/discrete și animații reduse. Setarea sistemului pentru mișcare redusă este respectată. Vibrațiile folosesc Vibration API, doar la interacțiuni reale; pe browsere fără suport (inclusiv Safari/iOS) nu se simulează cu sunete sau alte artificii. Testul din setări arată dacă API-ul a acceptat cererea, fără să garanteze vibrația fizică.
- Profil → Cont: editarea numelui, biografiei, localității și vizibilității profilului, plus deconectare. Folosește tabela existentă `profiles`; nu necesită SQL suplimentar.
- Preferințele de interfață sunt locale, separate pe cont și dispozitiv. Nu se sincronizează între dispozitive. Resetarea lor nu șterge caietul sau contul.
- Testul `node scripts/test-app-experience.cjs` verifică separarea site/aplicație, navigarea adaptivă, persistența setărilor și comutatorul haptic cu un API simulat; nu testează hardware fizic.

## 1. Supabase

Copiază întregul fișier `supabase/migrations/20260926_workshop.sql` în **Supabase → SQL Editor → New query → Run**, o singură dată. Creează caietul privat cu RLS, sincronizarea cu verificarea versiunilor, urmărirea makerilor, notificările din cont și coada pentru push. Nu modifică notițe sau proiecte existente.

Migrarea presupune tabelele existente `projects` (`id`, `user_id`, `title`, `slug`) și `project_comments` (`project_id`, `user_id`). Notificările apar pentru evenimente noi, după rularea SQL-ului. Comentariile notifică autorul proiectului; publicarea unui proiect notifică urmăritorii makerului.

## 2. Variabile în hosting

`node scripts/setup-pwa.cjs` generează o singură dată cheile în `.env.local`, fără să le afișeze și fără să înlocuiască valori existente. Adaugă aceleași valori în variabilele proiectului de hosting:

- `NEXT_PUBLIC_VAPID_PUBLIC_KEY`
- `VAPID_PRIVATE_KEY`
- `VAPID_SUBJECT`
- `PWA_CRON_SECRET`
- `SUPABASE_SERVICE_ROLE_KEY` (cheia secretă a proiectului Supabase; niciodată cu prefixul `NEXT_PUBLIC_`)

Cheile VAPID trebuie păstrate la redeploy. Schimbarea lor cere reactivarea abonamentelor push. Apoi fă build și deploy. Cheia publică este necesară la build.

## 3. Expedierea notificărilor

Un job programat trebuie să apeleze, de exemplu o dată pe minut:

```http
POST https://www.reznex.ro/api/pwa/dispatch
Authorization: Bearer VALOAREA_PWA_CRON_SECRET
```

Poți folosi Supabase Cron: activează extensiile `pg_cron`, `pg_net` și Vault din Dashboard. Salvează secretul în Vault sub numele `reznex_pwa_cron_secret`, apoi rulează fișierul separat `supabase/pwa-cron.sql`. Jobul trimite efectiv push către utilizatorii care au activat funcția. Nu rulează și nu trimite nimic doar prin instalarea codului sau a migrării principale.

Fără job, notificările rămân vizibile în Atelier → Profil, dar nu sunt expediate pe dispozitive. Coada procesează câte 20 de evenimente per apel, cu maximum 5 încercări, și ignoră evenimentele mai vechi de două zile. Livrarea este de tip „cel puțin o dată”; tag-ul notificării reduce duplicatele afișate la reîncercări.

## Utilizare și limite

- Apasă **Pregătește accesul offline** în Atelier, cât timp ai internet. Sunt descărcate aplicația, calculatoarele și referințele pinout. După un deploy, actualizează copia offline din același loc.
- În aplicație, deschide o lecție și apasă **Păstrează offline**. Sunt salvate textul și tabelele, maximum 40 de lecturi. Imaginile, video și simulările din lecții necesită internet. Pinout-urile din **Unelte** sunt disponibile separat, offline.
- **Caietul** păstrează text, checklist și până la trei fotografii comprimate per notiță. Salvarea pe dispozitiv începe la fiecare editare. Cu un cont, sincronizarea are loc la deschiderea aplicației/caietului, la închiderea notiței sau la reconectare când editorul este închis. Aplicația trebuie să fie deschisă; sistemul de operare nu garantează sincronizarea în fundal după închiderea ei. Există și buton manual de sincronizare. Maximum 200 de notițe active în cont.
- Caietul de vizitator este separat de caietul contului. Exportul JSON este disponibil pentru copii de siguranță; nu există import automat al acestui export.
- În conflict între dispozitive, **Păstrează ambele versiuni** creează o copie a variantei locale și descarcă originalul din cont. Ștergerile sunt sincronizate ca marcaje pentru a nu reapărea pe alt dispozitiv.
- Fotografiile sunt private, în documentul notiței, protejate prin RLS. Nu sunt publicate în proiecte sau într-un bucket public.
- Ciorna text a formularului de proiect rezistă închiderii aplicației. Fișierele proiectului trebuie reselectate, conform mesajului din formular. Publicarea rămâne explicită și necesită internet.
- Instalarea, splash-ul și notificările diferă între sisteme. Pe iPhone, push necesită deschiderea aplicației adăugate pe ecranul principal și o versiune compatibilă de iOS. Permisiunea este cerută numai la apăsarea butonului de activare.
- Browserul poate elibera stocarea locală. În Profil există cererea pentru stocare persistentă; exportul și sincronizarea oferă copii suplimentare. Datele locale ale conturilor rămân pe dispozitiv, separate prin ID-ul contului; nu sunt criptate local.
- API-urile, autentificarea și paginile private nu intră în cache-ul service worker-ului. RezAI, publicarea, urmărirea și sincronizarea folosesc internetul.

## Verificare locală

Folosește `npm run build` și `npm run start`. Service worker-ul este dezactivat implicit în dezvoltare; `NEXT_PUBLIC_PWA_DEV=true` îl activează explicit. Testează modul offline după pregătire și o reîncărcare completă. Iconițele se regenerează cu `node scripts/generate-pwa-icons.cjs`, din vectorul original al siglei.

Teste automate: `node --test scripts/test-pwa.cjs`. Testul browser `scripts/test-pwa-browser.cjs` necesită Playwright Core și Chrome; variabilele `PWA_TEST_URL` și `PWA_CHROME_PATH` pot suprascrie adresele locale. Nu folosește conturi reale și blochează cererile externe.

Pentru testul SQL local: `npm install --prefix .tmp/browser-check --no-save @electric-sql/pglite playwright-core`, apoi `node scripts/test-pwa-sql.cjs`. Testul creează o bază temporară în memorie; nu rulează migrarea pe proiectul Supabase real.
