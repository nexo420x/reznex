# Identitatea fondatorului — 22 octombrie 2026

Implementare locală, fără deploy în producție.

## URL-uri

- Canonical: https://www.reznex.ro/despre
- Person: https://www.reznex.ro/despre#petru-harjaba
- Fotografie: https://www.reznex.ro/petru2.png — PNG 987 × 829, HTTP 200 fără autentificare. Hash-ul SHA-256 coincide cu fișierul local. Imaginea nu a fost editată sau redenumită.

## Fișiere și schimbări

- `lib/founder-identity.ts`: identificatori comuni, ProfilePage, Person, ImageObject și Tellnex ca CreativeWork cu aceeași persoană drept creator.
- `app/despre/layout.tsx`: JSON-LD pe server cu nonce CSP și escaparea `<`; metadate dedicate RO/EN, canonical, OG și Twitter cu fotografia originală. Titlu RO: „Petru Hârjabă – Fondator Reznex și creator Tellnex”.
- `app/despre/page.tsx`: eliminată schema Person veche; actualizat alt-ul imaginii fără modificarea aspectului.
- `app/layout.tsx`: organizația existentă primește ID stabil și referința founder. Preview-ul global nu se schimbă.
- `lib/localized-metadata.ts`, `lib/i18n.ts`: metadate și alt în engleză.
- `scripts/test-founder-identity.cjs`: verificări de consistență și dimensiuni fotografie.

Schema anterioară nu avea fotografie sau identificator Person. Domeniile generale din sameAs (linkedin.com, playtech.ro, ziare.com, bacau.net și intrări duplicate reznex.ro) nu identificau persoana și au fost eliminate. Nu s-au introdus profiluri externe neverificate; linkul LinkedIn vizibil rămâne intact. Datele biografice suplimentare din vechea schemă, necerute în această sarcină, nu au fost reproduse.

## Verificări efectuate

- ESLint pe fișierele de implementare modificate: trecut.
- Teste dedicate: 3/3 trecute.
- Browser local RO/EN: un canonical, o definiție Person, legături de entități corecte, OG/Twitter cu fotografia exactă, fără noindex. JSON-LD apare în HTML-ul inițial.
- HTML-ul main înainte/după este identic după excluderea alt-urilor și a stilurilor inline tranzitorii ale animațiilor. Nicio clasă CSS, dimensiune, secțiune vizibilă sau animație nu a fost schimbată. Capturi în `.tmp/founder-before.png` și `.tmp/founder-after.png`.
- Producție read-only: /despre, /petru2.png, /robots.txt și /sitemap.xml returnează 200. Pagina este deja în sitemap. Robots permite pagina și fotografia. Nu au fost modificate protecțiile infrastructurii.
- Cereri cu User-Agent Googlebot, bingbot și OAI-SearchBot: 200 pentru pagină și fotografie. Nu reprezintă probe de la IP-urile reale ale crawlerelor și nu verifică toate regulile Cloudflare.
- Dependențele au fost restaurate ulterior cu `npm ci --no-audit --no-fund`: `sharp 0.35.5` și `@react-pdf/renderer 4.6.0`, deja declarate. `package.json` și `package-lock.json` au rămas neschimbate.
- `npx tsc --noEmit`: trecut. `npm run build`: trecut, inclusiv compilarea, verificarea TypeScript și generarea celor 111 pagini.
- Build-ul de producție a fost pornit temporar local pe portul 3100: `/despre` răspunde HTTP 200 în RO/EN, cu titlurile corecte, canonical, imagine OG și Person legat de Organization; fotografia răspunde 200. Serverul temporar a fost oprit, iar serverul dev a fost repornit pe 3000; `/` și `/despre` răspund 200.
- Lint global: nu trece din cauza problemelor existente în restul proiectului. Raportul scanării este `.tmp/lint-restored.json` (373 erori, 298 avertismente la momentul scanării). Cele șase erori de import CommonJS din noul test SEO au fost apoi corectate prin importuri dinamice; testele 3/3 și lint-ul tuturor fișierelor SEO, al testului și al configurației ESLint trec. Celelalte erori nu au fost mascate sau reparate prin modificări nesolicitate ale componentelor.
- Configurația ESLint exclude acum numai directorul temporar `.tmp/**`, care conține cache-uri Next arhivate și artefacte generate; nicio regulă ESLint nu a fost dezactivată.
- Validarea schemei a fost locală, structurală; Google Rich Results Test și Schema Markup Validator nu au fost executate.

## Pași după implementare

1. Restaurarea dependențelor și validarea build-ului sunt încheiate. Problemele generale de lint rămân de remediat separat; nu s-a făcut deploy.
2. După deploy, validarea URL-ului în Rich Results Test și Schema Markup Validator. Eligibilitatea unui rezultat îmbogățit depinde și de conținutul predominant al paginii; aceasta rămâne pagina Despre a platformei.
3. Google Search Console: URL Inspection pentru /despre, test live și Request indexing; verificarea sitemap-ului existent.
4. Bing Webmaster Tools: URL Inspection / trimitere URL pentru aceeași pagină și verificarea sitemap-ului.
5. Monitorizarea recrawl-ului. Schimbarea nu garantează un Knowledge Panel sau afișarea imediată a fotografiei corecte în Google, Bing ori sisteme AI.

Referință: https://developers.google.com/search/docs/appearance/structured-data/profile-page
