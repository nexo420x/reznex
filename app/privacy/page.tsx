"use client";

/**
 * app/confidentialitate/page.tsx
 * ─────────────────────────────────────────────────────────────────────────
 * Reznex — Politica de Confidențialitate (Privacy Policy - Conform GDPR).
 * Versiune extinsă, granulară și ultra-specifică pentru comunitatea tech & AI.
 * Administrator: Persoană Fizică (Proiect Non-Comercial / Educațional).
 * ─────────────────────────────────────────────────────────────────────────
 */

import React from "react";
import Navbar from "@/src/components/Navbar";
import Link from "next/link";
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
  ExternalLink
} from "lucide-react";

export default function PrivacyPolicyPage() {
  const dataActualizare = "1 August 2026";

  return (
    <div className="min-h-screen bg-white text-gray-900 selection:bg-gray-100 pb-32">
      <Navbar />

      <main className="relative overflow-hidden">
        {/* HERO HEADER - STILIZAT IDENTIC CU PAGINA DE TERMENI */}
        <section className="px-6 pt-20 pb-12 text-center lg:px-8 bg-gradient-to-b from-gray-50/50 to-white border-b border-gray-100">
          <div className="mx-auto max-w-[900px]">
            <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-500 mb-4">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Politica de Confidențialitate
            </h1>

            <p className="mx-auto mt-3 max-w-2xl text-sm text-gray-500">
              Transparență totală privind modul în care colectăm, stocăm și protejăm datele dumneavoastră cu caracter personal în cadrul comunității Reznex.
            </p>

            <p className="mt-2 text-xs text-gray-400">
              Ultima actualizare oficială: {dataActualizare}
            </p>
          </div>
        </section>

        {/* CONȚINUT DOCUMENT EXPANDAT */}
        <div className="mx-auto max-w-[780px] px-6 mt-16 text-sm text-gray-600 leading-relaxed space-y-10">
          
          {/* NOTĂ DE CONFORMITATE GDPR */}
          <div className="p-5 rounded-xl border border-emerald-100 bg-emerald-50/20 text-emerald-950 text-xs leading-relaxed space-y-1">
            <p className="font-bold uppercase tracking-wider text-emerald-900">
              NOTĂ DE CONFORMITATE GDPR & STATUT JURIDIC:
            </p>
            <p>
              Prezenta Politică de Confidențialitate descrie practicile noastre în conformitate cu Regulamentul (UE) 2016/679 al Parlamentului European și al Consiliului (GDPR). Chiar dacă Reznex este un proiect independent, non-comercial, administrat de o persoană fizică în scop didactic și hobbyist, ne asumăm responsabilitatea de a vă proteja amprenta digitală cu aceeași Strictețe și transparență ca o platformă profesională.
            </p>
          </div>

          {/* CAPITOLUL 1 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <Eye className="h-4 w-4 text-gray-800 shrink-0" />
              <span>1. Datele pe care le colectăm și scopul colectării</span>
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
                <strong>Date transmise prin formulare de contact:</strong> Numele, adresa de e-mail și conținutul mesajului trimis prin pagina `/contact`.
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

          {/* CAPITOLUL 2 - AI ASSISTANT DATA PROCESSING */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <Bot className="h-4 w-4 text-gray-800 shrink-0" />
              <span>2. Prelucrarea Datelor în Cadrul Serviciilor AI (Asistent Virtual / Chatbot)</span>
            </h2>
            <p>
              Platforma Reznex integrează funcționalități bazate pe modele de Inteligență Artificială pentru a asista utilizatorii în înțelegerea schemelor tehnice și generarea de cod.
            </p>
            <p>
              <strong>Reguli de confidențialitate specifice modulelor AI:</strong>
            </p>
            <ul className="list-disc pl-5 space-y-2 text-xs">
              <li>
                <strong>Procesarea mesajelor:</strong> Întrebările și codurile introduse în caseta de chat sunt transmise securizat (prin conexiune criptată SSL/TLS) către API-urile furnizorilor de modele AI (cum ar fi OpenAI, Anthropic, Google sau modele open-source auto-găzduite).
              </li>
              <li>
                <strong>Interdicție privind Datele Confidențiale:</strong> Este strict interzisă introducerea în fereastra de dialog AI a unor date cu caracter personal, parole, chei private API, tokens de acces sau date comerciale confidențiale. Administratorul nu își asumă nicio răspundere pentru datele confidențiale introduse din proprie inițiativă de către utilizator.
              </li>
              <li>
                <strong>Antrenarea modelelor:</strong> Asigurăm utilizatorii că mesajele transmise prin intermediul integrărilor noastre folosesc canale oficiale Enterprise/API ce au dezactivată opțiunea de antrenare publică a modelelor terțe pe datele furnizate în mod curent.
              </li>
            </ul>
          </section>

          {/* CAPITOLUL 3 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <Database className="h-4 w-4 text-gray-800 shrink-0" />
              <span>3. Temeiul Juridic pentru Prelucrare</span>
            </h2>
            <p>
              În conformitate cu Articolul 6 din Regulamentul GDPR, prelucrăm datele dumneavoastră pe baza următoarelor temeiuri legale:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs">
              <li>
                <strong>Consimțământul dumneavoastră (Art. 6 alin. 1 lit. a):</strong> Exprimat în mod activ prin bifarea căsuței de acord la crearea contului, la trimiterea unui mesaj pe contact sau la postarea unui comentariu.
              </li>
              <li>
                <strong>Interesul legitim al administratorului (Art. 6 alin. 1 lit. f):</strong> Pentru a menține securitatea cibernetică a infrastructurii, a bloca IP-urile malițioase, a preveni frauda electronică și a garanta funcționarea optimă a platformei.
              </li>
            </ul>
          </section>

          {/* CAPITOLUL 4 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <Server className="h-4 w-4 text-gray-800 shrink-0" />
              <span>4. Locația Stocării și Destinatarii Terți ai Datelor</span>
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
            <p>
              Acești furnizori au servere localizate în Uniunea Europeană sau sunt aliniați la acordurile internaționale privind protecția datelor (EU-US Data Privacy Framework), garantând criptare completă la nivel de transport (SSL/TLS).
            </p>
            <p className="text-gray-900 font-medium">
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
                <strong className="text-gray-900 block">Dreptul la ștergere („Dreptul de a fi uitat”):</strong>
                <span>Puteți cere oricând eliminarea definitivă a contului dumneavoastră și a datelor asociate.</span>
              </div>
              <div className="p-3 rounded-lg border border-gray-100 bg-gray-50/50 space-y-1">
                <strong className="text-gray-900 block">Dreptul la restricționarea prelucrării:</strong>
                <span>Puteți solicita oprirea temporară a procesării datelor fără ca acestea să fie șterse definitiv.</span>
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
              <span>6. Politica de Fișiere Cookie și Tehnologii de Stocare</span>
            </h2>
            <p>
              Reznex folosește fișiere cookie și tehnologii de stocare locală (LocalStorage) strict funcționale (esențiale) pentru operarea site-ului:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs">
              <li><strong>Cookies de sesiune / autentificare:</strong> Mențin contul conectat în timpul navigării pe site, evitând reintroducerea credențialelor la fiecare pagină accesată.</li>
              <li><strong>Cookies de preferințe:</strong> Salvează preferințe precum modul vizual (Dark/Light mode) sau starea de acceptare a notificărilor din platformă.</li>
            </ul>
            <p>
              Site-ul <strong>nu integrează scripturi de tracking publicitar intruziv</strong> (precum Meta Pixel sau rețele terțe de reclame). Puteți bloca sau șterge cookie-urile oricând direct din setările browserului dumneavoastră, însă acest lucru va dezactiva funcționalitatea de menținere conectat a contului.
            </p>
          </section>

          {/* CAPITOLUL 7 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <Lock className="h-4 w-4 text-gray-800 shrink-0" />
              <span>7. Perioada de Retenție a Datelor</span>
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

          {/* CAPITOLUL 8 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <Globe className="h-4 w-4 text-gray-800 shrink-0" />
              <span>8. Autoritatea de Supraveghere Competență</span>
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

          {/* CAPITOLUL 9 - SOLICITĂRI ȘI CONTACT GDPR */}
          <section className="space-y-3 pt-4">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <FileText className="h-4 w-4 text-gray-700 shrink-0" />
              <span>9. Procedura de Exercitare a Drepturilor și Solicitări GDPR</span>
            </h2>
            <p>
              Pentru exercitarea oricărui drept menționat (acces, modificare, ștergere cont sau blocare date), îl puteți contacta direct pe administrator. Toate cererile legate de datele personale sunt procesate gratuit, în termen de maximum 30 de zile.
            </p>

            <div className="mt-4 rounded-xl border border-gray-200 bg-gray-50/80 p-4 space-y-3">
              <p className="text-xs font-bold text-gray-900 flex items-center gap-2">
                <Trash2 className="h-4 w-4 text-red-600" />
                <span>Cum puteți solicita ștergerea datelor sau închiderea contului:</span>
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 text-xs font-medium text-gray-700 pt-1">
                <Link 
                  href="/contact" 
                  className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-gray-900 shadow-xs hover:border-gray-400 transition-colors"
                >
                  <span>Formular Contact /contact</span>
                  <ExternalLink className="h-3.5 w-3.5 text-gray-400" />
                </Link>
                <a 
                  href="mailto:reznex.contact@gmail.com" 
                  className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-gray-900 shadow-xs hover:border-gray-400 transition-colors"
                >
                  <span>reznex.contact@gmail.com</span>
                  <Mail className="h-3.5 w-3.5 text-gray-400" />
                </a>
              </div>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}