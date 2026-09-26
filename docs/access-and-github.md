# Acces gratuit și import GitHub

`/login` și `/register` folosesc același ecran. Google, GitHub, email fără parolă,
parola existentă și passkey păstrează destinația locală `next`. Destinațiile externe,
API și buclele spre paginile de autentificare sunt respinse.

## Configurarea emailului în Supabase găzduit

În Authentication → Email Templates, folosește `supabase/templates/access.html`
pentru **Confirm signup** și **Magic Link**. Prima conectare cu email poate folosi
șablonul de confirmare, iar conectările ulterioare pe cel de magic link. Șablonul
include numai codul `{{ .Token }}`, fără buton sau link de autentificare directă.
Logo-ul folosește varianta optimizată publică a imaginii `/logo.png`:
`https://www.reznex.ro/_next/image?url=%2Flogo.png&w=640&q=75`.

În URL Configuration, permite callback-ul cu parametri pentru originile folosite,
inclusiv `http://localhost:3000/auth/callback**` la dezvoltare și
`https://www.reznex.ro/auth/callback**` în producție. Configurează SMTP pentru
livrarea emailurilor către utilizatori reali. Nu dezactiva confirmarea emailului.
Schimbarea fișierului local nu actualizează automat șabloanele proiectului găzduit.
Până la aplicarea șablonului, ecranul acceptă și linkul existent din email.

Documentație: https://supabase.com/docs/guides/auth/auth-email-passwordless
și https://supabase.com/docs/guides/auth/auth-email-templates

## Ciorne și continuare

- Salvarea cerută înainte de login este păstrată în sessionStorage 30 de minute,
  apoi adăugată idempotent în favoritele contului după autentificare.
- Comentariul început este recuperat; publicarea sa cere apăsarea butonului.
- Textele formularului de proiect se păstrează în filă, separat pentru fiecare
  utilizator. Fișierele și imaginile trebuie reselectate după reîncărcare.
- Profilurile existente nu sunt suprascrise. Profilurile noi au username automat,
  pot fi personalizate în `/account` și rămân private implicit.

## Import GitHub

`POST /api/projects/import-github` necesită autentificare și acceptă numai URL-uri
HTTPS de repository public pe github.com. Endpointul folosește API-ul public GitHub,
fără acces la repository-uri private. Include limită per utilizator în memorie,
timeout și limită de dimensiune; limitele globale GitHub pot cere reîncercarea mai târziu.

Importul extrage titlul, un rezumat de maximum 800 de caractere și linkul README.
README-ul sursă apare ca text în previzualizare; nu se execută HTML sau cod importat.
Utilizatorul aplică explicit datele doar în câmpurile goale și publică separat.
Nu sunt necesare tabele sau migrări de baze de date noi.

API de referință: https://docs.github.com/en/rest/repos/contents#get-a-repository-readme

## Verificare manuală cu un cont de test

1. Pe mobil și desktop, verifică Google/GitHub, email nou/existent, cod greșit,
   retrimitere, link expirat, parola existentă și passkey existent.
2. Salvează o lecție/proiect ca vizitator; confirmă revenirea și o singură salvare.
3. Scrie un comentariu ca vizitator; verifică recuperarea fără publicare automată.
4. Intră din CTA-ul de publicare; formularul trebuie deschis. Importă un repository
   public, apoi unul fără README și unul invalid. Câmpurile existente rămân intacte.
5. Reîncarcă ciorna și verifică textele; publică numai un proiect de test intenționat.
6. Schimbă contul și verifică izolarea favoritelor și a ciornelor.
