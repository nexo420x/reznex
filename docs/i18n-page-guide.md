# Ghid pentru pagini noi bilingve

Reznex are româna (`ro`) ca limbă implicită și engleza (`en`) ca limbă alternativă. Pagina trebuie să folosească limba aleasă în selectorul existent; nu adăuga un al doilea selector și nu folosi Google Translate în browser.

## Prompt de copiat pentru o pagină sau funcționalitate nouă

> Construiește această pagină/funcționalitate în Reznex respectând integral logica existentă de localizare. Româna (`ro`) rămâne limba implicită, iar engleza (`en`) trebuie să fie completă și naturală. Folosește `useLocale()` și `useTranslations()` din sistemul existent și adaugă cheile lipsă în `lib/i18n.ts`; nu lăsa texte vizibile hardcodate într-o singură limbă. Tradu și titlurile, descrierile, butoanele, formularele, placeholder-ele, validările, erorile, confirmările, stările de încărcare/goale/succes, dialogurile, textele accesibile, notificările și orice conținut exportat sau descărcat. Pentru metadata urmează modelul din `lib/localized-metadata.ts` și adaugă ruta dacă lipsește. Dacă pagina afișează conținut dinamic sau trimis de utilizatori, verifică dacă tipul și câmpurile sunt deja suportate de `/api/content-translation`; folosește hook-ul/API-ul și cache-ul existent, fără apeluri directe la LLM din client și fără regenerare la fiecare schimbare de limbă. Dacă tipul nou nu este suportat, extinde explicit allowlist-ul, citirea sursei, afișarea și cache-ul după hash-ul sursei; păstrează datele tehnice, identificatorii, numerele și URL-urile. Dacă există traduceri predefinite în engleză, folosește-le înainte să propui generare plătită. Verifică pagina și stările ei în ambele limbi, inclusiv paginile de detaliu și conținutul dinamic; apoi rulează verificările de tip/build potrivite proiectului. La final raportează ce a fost tradus, ce tipuri de conținut rămân în afara fluxului și dacă ar putea exista cost LLM.

## Pentru textele interfeței (UI)

- În componentă, citește limba din `useLocale()` și textele prin `useTranslations()` (`const t = useTranslations();`).
- Adaugă chei clare, grupate după secțiunea aplicației, în obiectul `en` din `lib/i18n.ts`; cheia este folosită cu fallback-ul românesc existent. Folosește engleză naturală, nu traducere literală.
- Nu construi markup cu texte vizibile într-o singură limbă și nu traduce doar titlul principal. Include și stările rare: erori API, lipsa rezultatelor, acces refuzat, validări, confirmări și acțiuni secundare.
- Pentru mesaje cu valori variabile, folosește interpolare/funcții în componentă astfel încât ordinea cuvintelor să fie naturală în ambele limbi. Formatează datele și numerele cu locale-ul activ.
- Pentru pagini server-side sau metadata, urmează modelul din `lib/localized-metadata.ts` și layout-urile existente. Nu importa hook-uri React în componente server.

## Pentru conținut dinamic și traducerea cu cache

Hook-ul `useContentTranslations()` din `lib/use-content-translations.ts` și ruta `app/api/content-translation/route.ts` gestionează cache-ul curent. Tipurile acceptate acum sunt `antennas`, `memes`, `projects`, `vault` și `pinouts`, în limitele câmpurilor din `FIELD_ALLOWLIST`.

- UI citește traducerea salvată pentru limba engleză. Dacă lipsește, ruta poate genera și salva o traducere pentru hash-ul exact al sursei; schimbarea ulterioară a sursei produce un hash nou.
- La publicarea unui conținut nou, folosește `prefetchContentTranslation()` numai pentru entitățile deja acceptate și după publicarea reușită, dacă fluxul paginii cere traducere imediată.
- Nu apela modelul direct din browser și nu trimite conținut arbitrar. Ruta server verifică tipul, identificatorii și câmpurile permise. Cache-ul evită regenerarea pentru aceeași versiune a sursei.
- Dacă adaugi un tip nou, extinde în aceeași schimbare tipurile din hook și API, allowlist-ul și selectarea câmpurilor sursă, logica de afișare/fallback și orice prefetch necesar. Verifică schema/cache-ul existent și adaugă migration numai dacă structura bazei chiar trebuie schimbată. Documentează variabilele de mediu ori operațiile necesare.
- Vault nu face backfill LLM din hook: are conținut englezesc încorporat. Păstrează acel comportament pentru conținutul cu traduceri editate manual.
- Dacă serviciul de traducere lipsește ori dă eroare, interfața trebuie să rămână utilizabilă și să afișeze sursa în română. Nu pretinde că acel conținut e tradus complet.

## Verificare înainte de livrare

1. Caută textele vizibile hardcodate în pagină și componentele copil.
2. Parcurge toate stările relevante în română și engleză; verifică inclusiv meniurile, dialogurile, formularele, elementele mobile și textele generate la runtime.
3. Verifică metadata, titlul documentului, textul pentru accesibilitate și exporturile/descărcările.
4. Pentru conținut dinamic, confirmă că fiecare câmp afișat are traducere sau fallback intenționat și că un cache hit nu generează cerere către LLM.
5. Rulează typecheck/build conform scripturilor proiectului și repară regresiile înainte să declari pagina complet localizată.

Automatizarea nu detectează și nu traduce în siguranță orice șir arbitrar dintr-o pagină nouă. Textele UI trebuie adăugate explicit în i18n, iar un tip nou de conținut dinamic trebuie conectat explicit la API/cache.

## Proiecte WIP

Tipurile `wip_projects`, `wip_updates` și `wip_photos` folosesc cache-ul existent, cu verificarea sesiunii și a accesului la sursă prin RLS înainte de citirea traducerii. În aceste pagini, hook-ul citește doar cache-ul. Generarea este permisă autorului pentru conținut partajat, la salvare/publicare, prin prefetch. Pentru mai multe înregistrări folosește `prefetchContentTranslations`, care trimite loturi de maximum 10 ID-uri. Ciornele nu sunt trimise la LLM. Vezi `docs/wip-projects.md` pentru migrare și acces.
