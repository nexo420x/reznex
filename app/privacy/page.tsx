"use client";

/**
 * app/confidentialitate/page.tsx
 * ─────────────────────────────────────────────────────────────────────────
 * Reznex — Politica de Confidențialitate (Privacy Policy).
 * Versiune extinsă, granulară și ultra-specifică pentru comunitatea tech, radio & AI.
 * Conformitate completă: GDPR (Regulamentul UE 2016/679), Directiva ePrivacy (2002/58/CE),
 * EU AI Act (Regulamentul UE 2024/1689), Legea 190/2018 & NIS2.
 * 
 * Operator de date: Petru Hârjabă (Persoană Fizică - Proiect Comunitard, Gratuit & Non-Comercial).
 * ─────────────────────────────────────────────────────────────────────────
 */

import React from "react";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useTranslations } from "@/context/LocaleContext";
import { 
  ShieldCheck, 
  Eye, 
  Database, 
  Server, 
  UserCheck, 
  Lock, 
  Cookie, 
  Globe,
  FileText,
  Bot,
  Mail,
  Trash2,
  ExternalLink,
  Radio,
  MapPin,
  Cpu,
  User,
  HeartHandshake
} from "lucide-react";

export default function PrivacyPolicyPage() {
  const t = useTranslations();
  const dataActualizare = t("privacy.updatedValue", "14 Septembrie 2026");

  return (
    <div className="min-h-screen bg-white text-gray-900 selection:bg-gray-100 flex flex-col justify-between">
      <Navbar />

      <main className="relative overflow-hidden pb-24 sm:pb-32">
        {/* HERO HEADER - STILIZAT IDENTIC CU PAGINA DE TERMENI */}
        <section className="px-6 pt-20 pb-12 text-center lg:px-8 bg-gradient-to-b from-gray-50/50 to-white border-b border-gray-100">
          <div className="mx-auto max-w-[900px]">
            <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-500 mb-4">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              {t("privacy.title", "Politica de Confidențialitate")}
            </h1>

            <p className="mx-auto mt-3 max-w-2xl text-sm text-gray-500">
              {t("privacy.subtitle", "Transparență totală privind modul în care colectăm, stocăm și protejăm datele dumneavoastră cu caracter personal în cadrul comunității Reznex.")}
            </p>

            <p className="mt-2 text-xs text-gray-400">
              {t("privacy.updated", "Ultima actualizare")}: {dataActualizare}
            </p>
          </div>
        </section>

        {/* CONȚINUT DOCUMENT EXPANDAT */}
        <div className="mx-auto max-w-[780px] px-6 mt-16 text-sm text-gray-600 leading-relaxed space-y-10">
          
          {/* NOTĂ DE CONFORMITATE GDPR & DIRECTIVE UE */}
          <div className="p-5 rounded-xl border border-emerald-100 bg-emerald-50/20 text-emerald-950 text-xs leading-relaxed space-y-2">
            <p className="font-bold uppercase tracking-wider text-emerald-900 flex items-center gap-1.5">
              <HeartHandshake className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>{t("privacy.gdpr", "NOTĂ DE CONFORMITATE GDPR, ePRIVACY, EU AI ACT, STATUT JURIDIC ȘI GRATUITATE:")}</span>
            </p>
            <p>
              {t("privacy.gdprText", "Prezenta Politică de Confidențialitate descrie practicile noastre în conformitate cu Regulamentul (UE) 2016/679 (GDPR), Directiva 2002/58/CE (Directiva ePrivacy), Regulamentul (UE) 2024/1689 (EU AI Act), Legea nr. 190/2018 și directivele europene privind securitatea rețelelor (NIS2).")}
            </p>
            <p>
              {t("privacy.gdprDescription", "Platforma Reznex.ro este un proiect independent, complet gratuit, educațional și de hobby, creat, deținut și administrat de Petru Hârjabă în calitate de persoană fizică (Operator de date personale conform Art. 4 pct. 7 GDPR). Reznex nu desfășoară activități economice sau comerciale, nu percepe taxe, nu afișează reclame plătite și nu generează venituri din datele utilizatorilor. Chiar dacă este un proiect personal, ne asumăm responsabilitatea de a vă proteja amprenta digitală cu aceeași strictețe și transparență ca o platformă profesională.")}
            </p>
          </div>

          {/* CAPITOLUL 1 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <Eye className="h-4 w-4 text-gray-800 shrink-0" />
              <span>{t("privacy.section1", "1. Datele pe care le colectăm și scopul colectării")}</span>
            </h2>
            <p>
              Nu colectăm date sensibile (cum ar fi CNP, detalii bancare, adrese de domiciliu sau locație geografică exactă). Colectăm doar datele strict necesare bunei funcționări tehnice a platformei și a comunității, împărțite în trei categorii:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-xs">
              <li>
                <strong>Date furnizate voluntar (Creare Cont/Comentarii):</strong> Când vă înregistrați pe site sau lăsați un comentariu tehnic, colectăm <strong>adresa de e-mail</strong>, <strong>numele de utilizator (username)</strong> ales și avatarul (dacă este cazul).
                <br />
                <span className="text-gray-400 italic">Scop:</span> Permiterea autentificării securizate, gestionarea profilului de membru și prevenirea atacurilor de tip bot/spam.
              </li>
              <li>
                <strong>Date transmise prin formulare de contact:</strong> Numele, adresa de e-mail și conținutul mesajului trimis prin pagina `/contact` sau direct la <code>contact@reznex.ro</code>.
                <br />
                <span className="text-gray-400 italic">Scop:</span> Răspunsul direct la solicitările, întrebările tehnice sau cererile GDPR primite de la utilizatori.
              </li>
              <li>
                <strong>Date colectate automat (Log-uri Tehnice și Securitate):</strong> La fiecare accesare a site-ului, serverele înregistrează automat date tehnice standard transmise de browser: <strong>adresa IP (anonimizată parțial unde este posibil)</strong>, tipul browserului, sistemul de operare, referrer-ul și paginile vizitate.
                <br />
                <span className="text-gray-400 italic">Scop:</span> Diagnosticarea erorilor de rețea, optimizarea performanței platformei Next.js, moderarea abuzurilor și blocarea adresei IP în caz de atac cibernetic (SQL Injection, XSS, Flood).
              </li>
            </ul>
          </section>

          {/* CAPITOLUL 1.1 - PROTECȚIA PROFILURILOR & PRIVACY BY DEFAULT */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <ShieldCheck className="h-4 w-4 text-amber-500 shrink-0" />
              <span>1.1. Protecția Profilurilor de Utilizator &amp; Politica „Privacy by Default” (Confidențialitate Prestabilită)</span>
            </h2>
            <p>
              Reznex aplică cu strictețe principiul <strong>„Privacy by Design and by Default” (Art. 25 GDPR)</strong> pentru toți membrii comunității. Protecția datelor dumneavoastră este garantată prin următoarele măsuri tehnice și organizatorice:
            </p>
            <div className="bg-amber-50/50 border border-amber-200/80 rounded-xl p-4 text-xs space-y-2.5 text-gray-800">
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Profiluri Private în mod Prestabilit (Default Safe Mode):</strong> La crearea oricărui cont nou pe Reznex, profilul dumneavoastră este setat automat pe starea <code>Privat (is_private = true)</code>. Nimeni altcineva din exterior sau din comunitate nu poate accesa, vizualiza sau interoga biografia, rețelele sociale, tehnologiile sau portofoliul dumneavoastră.
                </li>
                <li>
                  <strong>Opt-In Voluntar pentru Profil Public:</strong> Profilul dumneavoastră devine vizibil public <em>exclusiv dacă alegeți în mod activ și conștient</em> să comutați starea în „Public” din pagina <code>/account</code>. Puteți reveni în orice secundă la modul Privat printr-un simplu click, iar profilul redevine invizibil instantaneu.
                </li>
                <li>
                  <strong>Minimizarea Datelor Publice:</strong> Adresa de e-mail, datele de autentificare, cookie-urile și sesiunile <strong>nu sunt afișate niciodată public</strong>, indiferent dacă profilul dumneavoastră este Privat sau Public. Se afișează exclusiv informațiile pe care le completați voluntar pentru profilul de maker (biografie, indicativ radio, skill-uri și proiecte open-source).
                </li>
                <li>
                  <strong>Securitate la Nivel de Bază de Date (Row Level Security - RLS):</strong> Baza de date Supabase este protejată prin reguli RLS. Niciun alt utilizator nu poate modifica, șterge sau altera datele profilului dumneavoastră, accesul la editare fiind restricționat criptografic exclusiv proprietarului de drept (<code>auth.uid() = id</code>).
                </li>
              </ul>
            </div>
          </section>

          {/* CAPITOLUL 2 - AI SPECIFIC & EU AI ACT */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <Bot className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>2. Prelucrarea Datelor în Cadrul Serviciilor AI („RezAI” / Chatbot) & Conformitatea EU AI Act</span>
            </h2>
            <p>
              Platforma Reznex integrează funcționalități bazate pe modele de Inteligență Artificială (cum ar fi asistentul virtual <strong>RezAI</strong>) pentru a asista utilizatorii în înțelegerea schemelor tehnice, calculul RF și generarea de cod.
            </p>
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-xs space-y-2 text-gray-700">
              <p className="font-bold text-gray-900 uppercase tracking-wide text-[10px]">
                [TRANSPARENȚĂ ȘI PROTECȚIA DATELOR ÎN REZAI — ART. 50 EU AI ACT]:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Notificare privind conținutul generat de AI:</strong> În conformitate cu Regulamentul (UE) 2024/1689 (EU AI Act), vă informăm că interacționați cu un sistem de inteligență artificială automatizat, iar răspunsurile generate reprezintă conținut sintetic cu rol exclusiv consultativ și educațional.
                </li>
                <li>
                  <strong>Procesarea mesajelor:</strong> Întrebările și codurile introduse în caseta de chat sunt transmise securizat (prin conexiune criptată SSL/TLS) către API-urile furnizorilor de modele AI (cum ar fi OpenAI, Anthropic, Google Cloud sau modele auto-găzduite).
                </li>
                <li>
                  <strong>Dezactivarea antrenării pe datele dumneavoastră:</strong> Asigurăm utilizatorii că mesajele transmise prin intermediul integrărilor noastre folosesc canale oficiale Enterprise/API ce au dezactivată opțiunea de antrenare publică a modelelor terțe pe datele furnizate în mod curent.
                </li>
                <li>
                  <strong>Interdicție strictă privind Datele Confidențiale:</strong> Este strict interzisă introducerea în fereastra de dialog AI a unor date cu caracter personal, parole, chei private API, tokens de acces sau date comerciale confidențiale. Administratorul Petru Hârjabă nu își asumă nicio răspundere pentru datele confidențiale introduse din proprie inițiativă de către utilizator.
                </li>
              </ul>
            </div>
          </section>

          {/* CAPITOLUL 3 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <Database className="h-4 w-4 text-gray-800 shrink-0" />
              <span>3. Temeiul Juridic pentru Prelucrare</span>
            </h2>
            <p>
              În conformitate cu Articolul 6 din Regulamentul GDPR, prelucrăm datele dumneavoastră pe baza următoarelor temeiuri legally valabile:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs">
              <li>
                <strong>Consimțământul dumneavoastră (Art. 6 alin. 1 lit. a):</strong> Exprimat în mod activ prin bifarea căsuței de acord la crearea contului, la trimiterea unui mesaj pe contact sau la postarea unui comentariu. Aveți dreptul de a vă retrage consimțământul în orice moment (Art. 7 alin. 3 GDPR).
              </li>
              <li>
                <strong>Interesul legitim al administratorului (Art. 6 alin. 1 lit. f):</strong> Pentru a menține securitatea cibernetică a infrastructurii, a bloca IP-urile malițioase, a preveni frauda electronică și a garanta funcționarea optimă a platformei.
              </li>
              <li>
                <strong>Obligații legale de securitate (Art. 6 alin. 1 lit. c):</strong> Stocarea log-urilor de acces necesare pentru asigurarea securității cibernetice a infrastructurii conform normelor europene.
              </li>
            </ul>
          </section>

          {/* CAPITOLUL 4 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <Server className="h-4 w-4 text-gray-800 shrink-0" />
              <span>4. Locația Stocării, Transferuri Internaționale și Destinatarii Terți</span>
            </h2>
            <p>
              Reznex nu deține servere fizice proprii. Infrastructura noastră este modernă, cloud-native, apelând la furnizori de top mondial. Datele pot fi stocate sau procesate prin intermediul:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs">
              <li>
                <strong>Vercel Inc. / Netlify:</strong> Pentru găzduirea codului front-end, livrarea prin CDN și stocarea temporară a log-urilor tehnice de acces.
              </li>
              <li>
                <strong>Supabase / Firebase:</strong> Baza de date securizată unde sunt păstrate e-mailurile și parolele (stocate prin algoritmi avansați de hashing salt-and-hash ireversibili).
              </li>
              <li>
                <strong>Furnizorii de Servicii API AI (OpenAI / Anthropic / Google):</strong> Pentru procesarea solicitărilor transmise în mod direct în asistentul virtual.
              </li>
            </ul>
            <p className="text-xs">
              <strong>Transferul de Date în afara SEE:</strong> Furnizorii menționați pot procesa date în SUA în baza acordului internațional <em>EU-U.S. Data Privacy Framework (DPF)</em> sau prin <em>Clauze Contractuale Standard (SCCs)</em> aprobate de Comisia Europeană, garantând criptare completă la nivel de transport (SSL/TLS).
            </p>
            <p className="text-gray-900 font-medium text-xs">
              <strong>Clauza de non-înstrăinare:</strong> Nicio dată colectată (e-mail, nume sau adrese IP) NU va fi vândută, închiriată, partajată sau distribuită către companii de marketing, brokeri de date sau alte entități terțe în scopuri comerciale.
            </p>
          </section>

          {/* CAPITOLUL 5 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <UserCheck className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>5. Drepturile Dumneavoastră Legale Conform GDPR</span>
            </h2>
            <p>
              În calitate de utilizator vizat de legislația Uniunii Europene, dețineți drepturi depline asupra datelor dumneavoastră cu caracter personal. Puteți exercita aceste drepturi printr-o simplă solicitare adresată administratorului:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs my-4">
              <div className="p-3 rounded-lg border border-gray-100 bg-gray-50/50 space-y-1">
                <strong className="text-gray-900 block">Dreptul de acces și rectificare:</strong>
                <span>Puteți solicita o copie a datelor stocate sau modificarea e-mailului/username-ului asociat.</span>
              </div>
              <div className="p-3 rounded-lg border border-gray-100 bg-gray-50/50 space-y-1">
                <strong className="text-gray-900 block">Dreptul la ștergere („A fi uitat”):</strong>
                <span>Puteți cere oricând eliminarea definitivă a contului dumneavoastră și a datelor asociate.</span>
              </div>
              <div className="p-3 rounded-lg border border-gray-100 bg-gray-50/50 space-y-1">
                <strong className="text-gray-900 block">Dreptul la restricționare & retragere:</strong>
                <span>Puteți opri temporar procesarea sau retrage consimțământul acordat inițial fără costuri.</span>
              </div>
              <div className="p-3 rounded-lg border border-gray-100 bg-gray-50/50 space-y-1">
                <strong className="text-gray-900 block">Dreptul la portabilitatea datelor:</strong>
                <span>Primirea datelor personale furnizate într-un format structurat, lizibil automat (JSON/CSV).</span>
              </div>
            </div>
          </section>

          {/* CAPITOLUL 6 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <Cookie className="h-4 w-4 text-gray-800 shrink-0" />
              <span>6. Politica de Fișiere Cookie și Tehnologii de Stocare (Conform ePrivacy)</span>
            </h2>
            <p>
              Reznex folosește fișiere cookie și tehnologii de stocare locală (LocalStorage) strict funcționale (esențiale) pentru operarea site-ului:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs">
              <li><strong>Cookies de sesiune / autentificare:</strong> Mențin contul conectat în timpul navigării pe site, evitând reintroducerea credențialelor la fiecare pagină accesată.</li>
              <li><strong>Stocare Locală (LocalStorage):</strong> Salvează preferințele directe din browserul dumneavoastră, precum modul vizual (Dark/Light mode) sau starea notificărilor, fără ca aceste informații să fie transmise pe servere terțe.</li>
            </ul>
            <p className="text-xs">
              Site-ul <strong>nu integrează scripturi de tracking publicitar intruziv</strong> (precum Meta Pixel, Google Analytics publicitar sau rețele terțe de reclame). Puteți bloca sau șterge cookie-urile oricând direct din setările browserului dumneavoastră, însă acest lucru va dezactiva funcționalitatea de menținere conectat a contului.
            </p>
          </section>

          {/* CAPITOLUL 7 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <Cpu className="h-4 w-4 text-gray-800 shrink-0" />
              <span>7. Excluderea Deciziilor Automatizate și Profilării (Art. 22 GDPR)</span>
            </h2>
            <p>
              Reznex <strong>nu utilizează procese de decizie automatizată și nu efectuează profilarea utilizatorilor</strong> în baza datelor colectate. Modulele bazate pe AI au un rol exclusiv asistiv/educațional și nu generează decizii automate care să producă efecte juridice sau să vă afecteze în mod similar într-o măsură semnificativă.
            </p>
          </section>

          {/* CAPITOLUL 8 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <Lock className="h-4 w-4 text-gray-800 shrink-0" />
              <span>8. Perioada de Retenție a Datelor</span>
            </h2>
            <p>
              Păstrăm datele cu caracter personal doar atât timp cât este strict necesar pentru îndeplinirea scopurilor descrise:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs">
              <li>Datele aferente contului de utilizator și comentariile rămân active până la închiderea explicită a contului sau solicitarea de ștergere.</li>
              <li>Log-urile tehnice de server (adresele IP de acces) sunt suprascrise sau șterse automat de către furnizorii de găzduire într-un termen cuprins între <strong>30 și 90 de zile</strong>.</li>
              <li>Mesajele transmise prin formularul de contact sunt păstrate pe perioada necesară soluționării conversației, după care sunt arhivate sau șterse.</li>
            </ul>
          </section>

          {/* CAPITOLUL 9 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <Globe className="h-4 w-4 text-gray-800 shrink-0" />
              <span>9. Autoritatea de Supraveghere Competență</span>
            </h2>
            <p>
              Dacă apreciați că prelucrarea datelor dumneavoastră cu caracter personal încalcă dispozițiile Regulamentului GDPR, aveți dreptul legal de a depune o plângere oficială la autoritatea națională de supraveghere:
            </p>
            <div className="text-xs bg-gray-50 border border-gray-200 rounded-xl p-4 font-mono text-gray-700 leading-relaxed">
              <strong>ANSPDCP</strong> — Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal
              <br />
              Adresă: B-dul G-ral. Gheorghe Magheru 28-30, Sector 1, Cod poștal 010336, București, România.
              <br />
              Website oficial: <a href="https://www.dataprotection.ro" target="_blank" rel="noreferrer" className="underline hover:text-black">www.dataprotection.ro</a>
            </div>
          </section>

          {/* CAPITOLUL 10 */}
          <section className="space-y-3 pt-4">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <FileText className="h-4 w-4 text-gray-700 shrink-0" />
              <span>10. Procedura de Exercitare a Drepturilor și Solicitări GDPR</span>
            </h2>
            <p>
              Pentru exercitarea oricărui drept menționat (acces, modificare, ștergere cont sau blocare date), îl puteți contacta direct pe administrator. Toate cererile legate de datele personale sunt procesate gratuit, în termen de maximum 30 de zile.
            </p>

            <div className="mt-4 rounded-xl border border-gray-200 bg-gray-50/80 p-4 space-y-3">
              <p className="text-xs font-bold text-gray-900 flex items-center gap-2">
                <Trash2 className="h-4 w-4 text-red-600" />
                <span>Operator date personale: Petru Hârjabă (Administrator Reznex) — Cum solicitați ștergerea datelor:</span>
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 text-xs font-medium text-gray-700 pt-1">
                <Link 
                  href="/contact" 
                  className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-gray-900 shadow-xs hover:border-gray-400 transition-colors"
                >
                  <span>Formular Contact</span>
                  <ExternalLink className="h-3.5 w-3.5 text-gray-400" />
                </Link>
                <a 
                  href="mailto:contact@reznex.ro" 
                  className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-gray-900 shadow-xs hover:border-gray-400 transition-colors"
                >
                  <span>contact@reznex.ro</span>
                  <Mail className="h-3.5 w-3.5 text-gray-400" />
                </a>
              </div>
            </div>
          </section>

          {/* CAPITOLUL 11 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <Radio className="h-4 w-4 text-gray-800 shrink-0" />
              <span>11. Specificații Privind Secțiunea Radio, Radioamatorism și Examen ANCOM</span>
            </h2>
            <p>
              Secțiunea dedicată undelor radio, simulărilor de examene, grilelor de verificare și calculatoarelor RF oferă resurse pur educaționale, informative și de studiu individual.
            </p>
            
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 font-mono text-xs text-gray-700 space-y-3">
              <span className="font-bold text-gray-900 uppercase block tracking-wide text-[10px] text-red-700">
                [EXONERARE DE RĂSPUNDERE PRIVIND CORECTITUDINEA GRILELOR ȘI NORMELOR RF]:
              </span>
              <p>
                REZNEX NU GARANTEAZĂ CORECTITUDINEA, ACURATEȚEA, INTEGRITATEA SAU ACTUALITATEA ÎNTREBĂRILOR, VARIANTELOR DE RĂSPUNS SAU EXPLICAȚIILOR DIN SIMULĂRILE PENTRU EXAMENUL DE RADIOAMATOR (ANCOM). 
              </p>
              <p>
                BAZA DE DATE CU ÎNTREBĂRI ESTE OFERITĂ „AȘA CUM ESTE” („AS IS”). POT EXISTA ERORI DE EDITARE, GRILE ÎNVECHITE, TRADUCERI SAU FORMULĂRI ERONATE ORI MODIFICĂRI DE LEGISLAȚIE NEDETECTATE ÎN TIMP UTIL.
              </p>
            </div>

            <p>
              Utilizarea acestei secțiuni este supusă următoarelor clauze explicite:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-xs">
              <li>
                <strong>Lipsa garanției pentru promovare:</strong> Parcurgerea simulărilor de pe Reznex nu garantează promovarea examenului real organizat de ANCOM (Autoritatea Națională pentru Administrare și Reglementare în Comunicații). Utilizatorul are obligația de a consulta bibliografia oficială de pe site-ul autorității (ancom.ro).
              </li>
              <li>
                <strong>Excluderea răspunderii pentru insucces sau taxe:</strong> Administratorul Reznex nu poartă nicio răspundere financiară, juridică sau morală pentru nepromovarea examenelor, pierderea taxelor de examinare/reexaminare sau eventualele interpretări greșite ale normelor radio cauzate de eventuale erori din grilele noastre.
              </li>
              <li>
                <strong>Conformitatea cu Legislația ANCOM:</strong> Reznex promovează exclusiv operarea legală în spectrul radio. Emisia fără autorizație/licență valabilă de radioamator emisă de ANCOM constitue infracțiune și se pedepsește conform legislației în vigoare (Legea nr. 198/2022).
              </li>
              <li>
                <strong>Calculatoare de Antene și Formula RF:</strong> Uneltele online pentru calculul dipolilor, adaptoarelor (balun/unun) sau atenuărilor sunt aproximări teoretice. Reznex nu garantează funcționarea în parametri reali și nu este responsabil pentru arderea finalilor de emisie din stații în urma folosirii antenelor realizate pe baza acestor calcule.
              </li>
            </ul>
          </section>

          {/* CAPITOLUL 12 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <MapPin className="h-4 w-4 text-gray-800 shrink-0" />
              <span>12. Harta Repetoarelor Radio, Sursa Datelor și Declinarea de Răspundere</span>
            </h2>
            <p>
              Sistemul interactiv de afișare și filtrare a repetoarelor radio (VHF, UHF, DMR, C4FM, Tetra) integrat în platforma Reznex este un modul pur informativ, creat pentru facilitarea și sprijinirea traficului radio de amator din România.
            </p>
            
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-xs space-y-3 text-gray-700">
              <span className="font-bold text-gray-900 uppercase block tracking-wide text-[10px] text-gray-800">
                [CLAUZE SPECIFICE PRIVIND ORIGINEA ȘI PRELUCRAREA DATELOR DE REPETOARE]:
              </span>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Natura datelor tehnice brute:</strong> Datele afișate reprezintă exclusiv parametri tehnici din spectrul radio public (frecvențe de recepție/emisie, ecart/shift, subtonuri CTCSS/DCS, moduri de lucru și indicative radio). Aceste date nu au caracter personal (conform normelor GDPR) și nu conțin informații confidențiale.
                </li>
                <li>
                  <strong>Surse de verificare și atribuire:</strong> Datele sunt verificate, sintetizate și completate parțial prin intermediul informațiilor accesibile public pe portalul național de specialitate{" "}
                  <a 
                    href="https://www.radioamator.ro" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="font-bold text-gray-900 underline underline-offset-2 hover:text-black inline-flex items-center gap-1"
                  >
                    Radioamator.ro <ExternalLink className="h-3 w-3 text-gray-400" />
                  </a>{" "}
                  și pe platforme internaționale precum <strong>RepeaterBook</strong>.
                </li>
                <li>
                  <strong>Lipsa scraping-ului dinamic și a traficului dăunător:</strong> Reznex NU efectuează interogări în timp real (real-time scraping / API abuse), interogări automate repetate sau redirecționări de trafic de rețea care să încarce ori să afecteze performanța serverelor furnizorilor menționați. Baza de date este procesată static/intern și actualizată voluntar.
                </li>
                <li>
                  <strong>Protecția Proprietății Intelectuale Terțe:</strong> Platforma Reznex nu copiază elemente de design grafic, structuri CSS, interfețe vizuale, cod sursă sau texte editoriale specifice de pe platformele externe (Radioamator.ro sau RepeaterBook), limitându-se strict la procesarea parametrilor tehnici din spectrul public.
                </li>
                <li>
                  <strong>Statusul repetoarelor:</strong> Reznex nu garantează că repetoarele afișate sunt active 100% în timp real (pot exista repetoare oprite, în mentenanță sau QRT) și nu poartă nicio răspundere pentru erorile de acoperire sau neactualizarea operativă a frecvențelor de către deținătorii legali ai acestora.
                </li>
              </ul>
            </div>
          </section>

          {/* CAPITOLUL 13 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <ShieldCheck className="h-4 w-4 text-gray-800 shrink-0" />
              <span>13. Protecția Minorilor și Vârsta Minimă (Conform Legii 190/2018)</span>
            </h2>
            <p>
              Platforma Reznex este destinată utilizării de către persoane cu vârsta de cel puțin <strong>16 ani</strong> (vârsta minimă legală în România conform Legii nr. 190/2018 pentru exprimarea consimțământului privind serviciile societății informaționale). Nu colectăm cu bună știință date cu caracter personal de la minori sub 16 ani fără acordul tutorelui legal. În cazul în care descoperim că au fost colectate astfel de date, le vom șterge de îndată.
            </p>
          </section>

          {/* CAPITOLUL 14 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <FileText className="h-4 w-4 text-gray-800 shrink-0" />
              <span>14. Modificări ale Politicii de Confidențialitate</span>
            </h2>
            <p>
              Ne rezervăm dreptul de a actualiza sau modifica prezenta Politică de Confidențialitate pentru a reflecta schimbările legislative sau extinderea funcționalităților Reznex. Orice modificare va fi publicată pe această pagină, actualizând data de la începutul documentului. Continuarea utilizării platformei reprezintă acceptul dumneavoastră implicit față de versiunea revizuită.
            </p>
          </section>

        </div>
      </main>

      {/* FOOTER ADAUGAT CORECT SI DISTANȚAT */}
      <Footer />
    </div>
  );
}