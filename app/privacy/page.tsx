"use client";

/**
 * app/confidentialitate/page.tsx
 * ─────────────────────────────────────────────────────────────────────────
 * Reznex — Politica de Confidențialitate (Privacy Policy - Conform GDPR).
 * Document extins, granular și ultra-specific pentru comunitatea tech.
 * Administrator: Persoană Fizică (Proiect Non-Comercial / Comunitate).
 * ─────────────────────────────────────────────────────────────────────────
 */

import React from "react";
import Navbar from "@/src/components/Navbar";
import { 
  ShieldCheck, 
  Eye, 
  Database, 
  Server, 
  UserCheck, 
  Lock, 
  Cookie, 
  Globe,
  FileText
} from "lucide-react";

export default function PrivacyPolicyPage() {
  const dataActualizare = "4 Iulie 2026";

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-white text-gray-900 selection:bg-gray-100 pb-32">
        {/* HERO HEADER */}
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
          
          <div className="p-5 rounded-xl border border-emerald-100 bg-emerald-50/20 text-emerald-950 text-xs leading-relaxed">
            <strong>NOTĂ DE CONFORMITATE GDPR:</strong> 
            Prezenta Politică de Confidențialitate descrie practicile noastre în conformitate cu Regulamentul (UE) 2016/679 al Parlamentului European și al Consiliului (GDPR). Chiar dacă Reznex este un proiect personal, non-comercial, ne asumăm responsabilitatea de a vă proteja amprenta digitală cu aceeași strictețe ca o platformă profesională.
          </div>

          {/* CAPITOLUL 1 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <Eye className="h-4 w-4 text-gray-800 shrink-0" />
              1. Datele pe care le colectăm și scopul colectării
            </h2>
            <p>
              Nu colectăm date sensibile (cum ar fi CNP, detalii bancare sau locație geografică exactă). Colectăm doar datele strict necesare bunei funcționări tehnice a comunității, împărțite în două categorii:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-xs">
              <li>
                <strong>Date furnizate voluntar (Creare Cont/Comentarii):</strong> Când vă înregistrați pe site sau lăsați un comentariu tehnic, colectăm **adresa de e-mail**, **numele de utilizator (username)** ales de dumneavoastră și avatarul (dacă este cazul). 
                <br />
                <span className="text-gray-400 italic">Scop:</span> Permiterea autentificării securizate, gestionarea profilului de membru și prevenirea atacurilor de tip bot/spam.
              </li>
              <li>
                <strong>Date colectate automat (Log-uri Tehnice):</strong> La fiecare accesare a site-ului, serverele noastre înregistrează automat date tehnice standard transmise de browser: **adresa IP (anonimizată parțial unde este posibil)**, tipul browserului, sistemul de operare și paginile vizitate.
                <br />
                <span className="text-gray-400 italic">Scop:</span> Diagnosticarea erorilor de rețea, optimizarea performanței platformei Next.js și blocarea tentativelor de hacking (SQL Injection, XSS, Flood).
              </li>
            </ul>
          </section>

          {/* CAPITOLUL 2 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <Database className="h-4 w-4 text-gray-800 shrink-0" />
              2. Temeiul juridic pentru prelucrare
            </h2>
            <p>
              În conformitate cu Articolul 6 din GDPR, prelucrăm datele dumneavoastră pe baza următoarelor temeiuri legale:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs">
              <li>
                <strong>Consimțământul dumneavoastră (Art. 6 alin. 1 lit. a):</strong> Exprimat în mod activ în momentul în care bifați căsuța de acord la crearea contului sau la transmiterea unui comentariu.
              </li>
              <li>
                <strong>Interesul legitim al administratorului (Art. 6 alin. 1 lit. f):</strong> Pentru a menține securitatea cibernetică a serverelor, a bloca adresele IP malițioase și a asigura buna funcționare tehnică a platformei.
              </li>
            </ul>
          </section>

          {/* CAPITOLUL 3 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <Server className="h-4 w-4 text-gray-800 shrink-0" />
              3. Locația și securitatea stocării datelor (Destinatari Terți)
            </h2>
            <p>
              Reznex nu deține servere fizice proprii în sufragerie. Infrastructura noastră este modernă, serverless, apelând la furnizori cloud de top mondial. Datele dumneavoastră pot fi procesate de:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs">
              <li>
                <strong>Vercel / Netlify:</strong> Pentru găzduirea codului front-end și rutarea paginilor (stochează log-uri temporare de acces IP).
              </li>
              <li>
                <strong>Supabase / Firebase:</strong> Baza de date securizată unde sunt păstrate e-mailurile criptate și parolele (prin mecanisme de hashing salt-and-hash ireversibile).
              </li>
            </ul>
            <p>
              Toți acești furnizori au servere localizate în **Uniunea Europeană** sau sunt aliniați la acordurile internaționale de protecție a datelor (EU-US Data Privacy Framework), garantând un nivel ridicat de criptare la nivel de transport (SSL/TLS).
            </p>
            <p className="text-gray-900 font-medium">
              <strong>Clauza de non-înstrăinare:</strong> Niciun fel de dată colectată (e-mail sau username) NU va fi vândută, închiriată, partajată sau distribuită către companii de marketing, brokeri de date sau terțe entități comerciale.
            </p>
          </section>

          {/* CAPITOLUL 4 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <UserCheck className="h-4 w-4 text-emerald-600 shrink-0" />
              4. Drepturile dumneavoastră legale (Drepturi GDPR)
            </h2>
            <p>
              În calitate de utilizator localizat în Uniunea Europeană, dețineți drepturi depline și absolute asupra datelor dumneavoastră personale. Puteți exercita aceste drepturi printr-o simplă cerere trimisă administratorului:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs my-4">
              <div className="p-3 rounded-lg border border-gray-100 bg-gray-50/50">
                <strong>Dreptul de acces și rectificare:</strong> Puteți solicita o copie a datelor pe care le deținem despre dumneavoastră sau modificarea e-mailului/username-ului greșit.
              </div>
              <div className="p-3 rounded-lg border border-gray-100 bg-gray-50/50">
                <strong>Dreptul de ștergere („Dreptul de a fi uitat”):</strong> Puteți cere oricând eliminarea definitivă a contului dumneavoastră și a tuturor comentariilor asociate din baza noastră de date.
              </div>
              <div className="p-3 rounded-lg border border-gray-100 bg-gray-50/50">
                <strong>Dreptul la restricționare:</strong> Puteți solicita oprirea temporară a procesării datelor fără ca acestea să fie șterse definitiv.
              </div>
              <div className="p-3 rounded-lg border border-gray-100 bg-gray-50/50">
                <strong>Dreptul la portabilitatea datelor:</strong> Primirea datelor furnizate într-un format structurat, citibil digital (ex: JSON sau CSV).
              </div>
            </div>
          </section>

          {/* CAPITOLUL 5 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <Cookie className="h-4 w-4 text-gray-800 shrink-0" />
              5. Politica de fișiere Cookie
            </h2>
            <p>
              Reznex folosește module cookie strict funcționale (esențiale). Acestea sunt mici fișiere text salvate local în browserul dumneavoastră:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs">
              <li><strong>Cookies de sesiune / autentificare:</strong> Mențin contul conectat pe site pe parcursul navigării, evitând reintroducerea credențialelor la fiecare pagină deschisă.</li>
              <li><strong>Cookies de preferințe:</strong> Rețin opțiuni precum tema întunecată (Dark Mode) sau acceptarea anterioară a regulamentului.</li>
            </ul>
            <p>
              Site-ul nu integrează scripturi de tracking publicitar intruziv (cum ar fi Facebook Pixel). Puteți bloca sau șterge cookie-urile oricând direct din setările avansate ale browserului dumneavoastră (Chrome, Firefox, Safari etc.), însă acest lucru va dezactiva funcția de menținere conectat a contului.
            </p>
          </section>

          {/* CAPITOLUL 6 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <Lock className="h-4 w-4 text-gray-800 shrink-0" />
              6. Perioada de retenție a datelor
            </h2>
            <p>
              Păstrăm datele cu caracter personal doar atât timp cât este necesar pentru îndeplinirea scopurilor descrise:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs">
              <li>Datele contului dumneavoastră și comentariile rămân active pe site până când decideți să ștergeți contul sau să solicitați eliminarea lor explicită.</li>
              <li>Log-urile tehnice de server (adresele IP de acces) sunt suprascrise sau șterse automat de către furnizorii cloud (Vercel/Supabase) într-un termen ce variază între **30 și 90 de zile**, conform politicilor lor interne de securitate.</li>
            </ul>
          </section>

          {/* CAPITOLUL 7 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <Globe className="h-4 w-4 text-gray-800 shrink-0" />
              7. Autoritatea de Supraveghere
            </h2>
            <p>
              Dacă considerați că prelucrarea datelor dumneavoastră a încălcat normele europene GDPR, aveți dreptul legal de a depune o plângere oficială la autoritatea națională de supraveghere:
            </p>
            <p className="text-xs bg-gray-50 border border-gray-100 rounded-lg p-3 font-mono text-gray-700">
              <strong>ANSPDCP</strong> — Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal
              <br />
              B-dul G-ral. Gheorghe Magheru 28-30, Sector 1, Cod poștal 010336, București, România.
              <br />
              Website oficial: www.dataprotection.ro
            </p>
          </section>

          {/* CAPITOLUL 8 */}
          <section className="space-y-3 pt-4">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2">
              <FileText className="h-4 w-4 text-gray-700 shrink-0" />
              8. Solicitări și Contact GDPR
            </h2>
            <p>
              Pentru exercitarea oricărui drept menționat (cum ar fi modificarea datelor sau ștergerea totală a contului din sistem), îl puteți contacta direct pe administrator folosind adresa de e-mail a comunității sau formularul de contact. Toate cererile legate de datele personale sunt procesate gratuit în termen de maximum **30 de zile**.
            </p>
          </section>

        </div>
      </main>
    </>
  );
}