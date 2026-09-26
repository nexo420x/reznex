# Remediere securitate Reznex — 26 septembrie 2026

În curs de publicare controlată. Acest document separă modificările testate de verificările efectuate în producție; nu reprezintă o garanție de absență a tuturor vulnerabilităților.

## Modificări

- **SEC-01 / SEC-10:** sesiune verificată și ownership pentru chat, listare, mesaje și ștergere; identitatea din corp este ignorată. Chatul anonim este refuzat. Datele private nu intră în cache partajat.
- **SEC-02:** escapare XML completă a titlului, după trunchiere, și CSP proprie pentru SVG. Payloadul original este inert în Chrome chiar fără CSP.
- **SEC-03:** parolă verificată server-side prin scrypt, cookie HMAC cu expirare, limitare distribuită; cookie-ul literal și parola veche nu mai sunt acceptate. Setările publice expun numai coloanele necesare.
- **SEC-04:** scope `profile` aplicat, scope invalid fără privilegii implicite la citire, chei numai în headere, `private, no-store` inclusiv pe erori. Revocarea se verifică la fiecare apel.
- **SEC-05:** invitația nu enumeră/șterge conturi; cote atomice înainte de trimitere, inclusiv per destinatar și global.
- **SEC-06 / SEC-15:** upload autentificat pe server, bucket privat de carantină, decodare/re-encodare raster, moderare obligatorie pentru meme-uri, verificare de hash pentru atașamente, limite de octeți/pixeli/cost. Publicarea are dovadă server-side legată de obiect și proprietar; triggerul DB blochează inserarea directă a unor URL-uri neverificate. Browserul nu mai poate scrie direct în Storage. Referințele deja publicate sunt păstrate, fără a le declara retroactiv scanate.
- **SEC-07:** identitatea contactului provine din sesiune; HTML/atribute escapate, variantă text, validare și cote.
- **SEC-08:** AES-256-GCM, cheie obligatorie, fără fallback la plaintext/default. Citire explicită pentru migrarea mesajelor vechi; titlurile noi sunt criptate. Migrarea păstrează conținutul și verifică fiecare round-trip.
- **SEC-09:** verificarea publică a existenței conturilor este retrasă; starea newsletterului se citește numai pentru e-mailul sesiunii. Confirmarea are token hashuit, expirare și consum atomic; dezabonarea are token separat semnat.
- **SEC-11:** contoare atomice comune în PostgreSQL, timeouturi la furnizori, corpuri limitate incremental și limite globale. Fail-closed când contorul nu este disponibil. IP-ul este preluat din headerul administrat de Vercel; un alt proxy necesită configurare explicită.
- **SEC-12:** Next 16.3.6, Sharp 0.35.4, Capacitor CLI 8.5.2 și dependențe tranzitive actualizate. `xlsx` înlocuit cu export CSV cu neutralizarea formulelor; handlerul NextAuth nefolosit și dependențele sale retrase. Auditul npm final raportează zero advisories.
- **SEC-13 / SEC-14:** `public_profiles` fără e-mail/rol/provider, vizibilitate redusă pentru profiluri private; tabelul complet este accesibil numai proprietarului/adminului cu MFA. Trigger separat împotriva modificării rolului, e-mailului și providerului. Newsletter și chei API sunt accesibile numai serverului.
- **SEC-16:** RPC caiet respinge NULL și tombstone-uri noi, verifică revizia și proprietarul, serializează cota per proprietar, limitează numărul total și volumul, golește documentul la ștergere.
- Administrare cu MFA verificată lângă accesul la date, paginare/minimizare la chat, evenimente de rol/ștergere emise în DB și acces admin chat înregistrat server-side. Telemetria clientului este etichetată explicit ca neverificată.
- CSP cu nonce per răspuns și scripturi restricționate, adaptată Next 16; migrare de la `middleware.ts` la `proxy.ts`. CLI impune HTTPS și protejează fișierul cheii prin permisiuni/ACL. Android: backup și cleartext dezactivate în configurația sursă. Funcția Edge goală nu mai este declarată activă.
- CI rulează teste de securitate și audit de dependențe inclusiv săptămânal.

## Validare înainte de publicare

- 59 teste automate trecute: 25 regresii de securitate, 27 teste de autentificare/PWA și 7 teste SQL.
- Schema SQL de test include coloanele, constrângerile și politicile originale exportate din Supabase; utilizatorii și conținutul sunt sintetice. Nu este o copie cu date ale utilizatorilor.
- TypeScript și build de producție trecute; PWA offline și experiența desktop/mobil/tabletă trecute în Chrome.
- În Supabase real, 12 apeluri concurente într-un contor sintetic: exact 5 acceptate, 7 refuzate; apelul anonim la RPC refuzat.
- Proiecțiile PostgREST pentru profiluri/autori proiecte și meme-uri verificate. Antenele folosesc o citire separată pentru autor, deoarece nu au FK-ul necesar acelui JOIN.
- Scanare exactă a secretelor în surse/build: nicio potrivire. Istoricul Git conține numai vechea cheie implicită de chat, deja cunoscută din audit; aceasta trebuie retrasă din datele active prin recriptare.
- Deploymenturile Vercel sunt deja protejate cu `all_except_custom_domains`; URL-ul direct al deploymentului vechi redirecționează către autentificarea Vercel.

## Schimbări observabile

1. Administratorii trebuie să configureze/verifice TOTP la `/auth/mfa`.
2. Chatul necesită autentificare. Rolurile `system` din corp sunt refuzate.
3. Uploadurile sunt limitate la 8 MiB. Imaginile acceptate sunt re-encodate PNG; animațiile nu sunt păstrate. Fișierele cu verdict necunoscut, expirat sau furnizor indisponibil nu se publică. Pentru fișiere noi fără reputație trebuie un scanner privat suplimentar; nu trimitem automat conținutul utilizatorilor la VirusTotal.
4. Exportul tabelar este CSV, cu protecție împotriva formulelor.
5. Linkurile newsletter vechi și cookie-urile de mentenanță vechi sunt invalidate. Un abonat existent rămâne abonat; un link nou folosește noul mecanism.
6. Limita caietului include notițele șterse; documentul unei notițe șterse este golit pe server.

## Publicare și limite

Fundația SQL aditivă și secretele Vercel sunt configurate. Restricțiile RLS/Storage și rotația se aplică împreună cu promovarea buildului verificat. Versiunile vechi nu trebuie readuse în producție cu politici permisive.

Nu au fost validate un APK construit (lipsesc SDK-ul Android și runtime-ul Capacitor Android din checkout), restaurarea backupurilor, MFA la conturile furnizorilor sau livrarea reală de e-mail/push. Fișierele istorice nu sunt declarate scanate. Cotele operaționale, retenția și investigarea expunerilor istorice cer monitorizare continuă; un rezultat npm curat nu certifică platforma.

Surse pentru configurarea infrastructurii: [headerele administrate de Vercel](https://vercel.com/docs/headers/request-headers), [publicare etapizată](https://vercel.com/docs/cli/deploying-from-cli), [protecția deploymenturilor](https://vercel.com/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication). Deciziile Next.js urmează ghidurile incluse în versiunea instalată.
