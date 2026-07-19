"use client";

/**
 * app/about/page.tsx
 * ─────────────────────────────────────────────────────────────────────────
 * Pagina "Despre Mine" (About) pentru platforma Reznex.
 * Design premium, luminos, minimalist, inspirat de Apple, Linear și Vercel.
 * Focus pe spațiu alb, tipografie aerisită și animații discrete.
 * ─────────────────────────────────────────────────────────────────────────
 */

import Link from "next/link";
import Navbar from "@/src/components/Navbar";
import { 
  Users, 
  Lightbulb, 
  BookOpen, 
  Heart, 
  ShieldCheck, 
  Compass, 
  ArrowRight,
  ExternalLink,
  Cpu,
  Sparkles
} from "lucide-react";

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-white text-gray-900 selection:bg-gray-100">
        
        {/* HERO SECTION */}
<section 
  className="relative px-6 pt-20 pb-16 text-center lg:px-8"
  style={{ animation: "fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) both" }}
>
  <div className="mx-auto max-w-[1100px]">
    {/* Imagine Centrală Mare */}
    <div className="relative mx-auto mb-8 h-56 w-56 sm:h-60 sm:w-60">
      <img
        src="/petru.png"
        alt="Petru Hârjabă"
        className="h-full w-full rounded-full border-4 border-white bg-gray-50 object-cover shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition duration-500 hover:scale-[1.02]"
      />
    </div>

    {/* Meta & Titluri */}
    <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
      Salut! Sunt Petru Hârjabă.
    </h1>
    <p className="mt-2 text-base font-medium text-gray-600">
      Fondator Reznex &amp; Tellnex
    </p>

    {/* Buton LinkedIn - Adăugat aici */}
    <div className="mt-4">
      <a
        href="https://www.linkedin.com/in/petru-h%C3%A2rjab%C4%83-319a05393/" 
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-1.5 text-xs font-semibold text-gray-700 shadow-sm transition duration-200 hover:bg-gray-50 hover:text-blue-600 hover:border-blue-200"
      >
        <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
        </svg>
        LinkedIn
      </a>
    </div>

    <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-gray-50 px-3 py-1 text-xs font-medium text-gray-500 ring-1 ring-inset ring-gray-200/60">
      <span>16 ani</span>
      <span className="text-gray-300">•</span>
      <span>România</span>
    </div>

    {/* Scurt citat / Manifest */}
    <p className="mx-auto mt-8 max-w-2xl text-lg font-normal leading-relaxed text-gray-500 sm:text-xl italic px-4">
      „Construiesc produse digitale pentru comunități și încerc să demonstrez că vârsta nu este o limită atunci când ai pasiune pentru tehnologie.”
    </p>
  </div>
</section>

        {/* CONTAINER PRINCIPAL (Lățime maximă 1100px) */}
        <div className="mx-auto max-w-[1100px] px-6 lg:px-8">
          
          {/* CINE SUNT & TELLNEX (Grid pe 2 Coloane) */}
          <section className="grid grid-cols-1 gap-12 pt-8 pb-16 lg:grid-cols-12 lg:gap-16 items-start">
            
            {/* Coloana Stângă: Cine Sunt? */}
            <div className="lg:col-span-7 space-y-6 text-base leading-relaxed text-gray-600">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                Cine sunt?
              </h2>
              <p>
                Mă numesc Petru Hârjabă, am 16 ani și sunt atras de tot ceea ce înseamnă inginerie și creație digitală. Domeniile care mă captivează cel mai mult includ electronica, electricitatea, rețelistica, undele radio, tehnologia în general, zona de software și dezvoltarea web.
              </p>
              <p>
                Încă de la o vârstă fragedă am simțit o curiozitate naturală față de domeniile tehnice. Mi-am dorit întotdeauna să înțeleg mecanismele acesteia de la modul în care electronii circulă printr-un circuit imprimat complex, până la arhitectura invizibilă a unei aplicații software moderne.
              </p>
              <p>
                Cred cu tărie că cel mai bun mod de a învăța este prin practică directă. De aceea, îmi place să construiesc proiecte reale, palpabile, transformând conceptele teoretice în soluții funcționale care pot aduce valoare.
              </p>
            </div>

            {/* Coloana Dreaptă: Cardul Tellnex */}
            <div className="lg:col-span-5">
              <div className="group rounded-2xl border border-gray-100 bg-gradient-to-b from-gray-50/40 to-white p-6 shadow-[0_2px_12px_rgba(0,0,0,0.02)] transition duration-300 hover:shadow-[0_8px_24px_rgba(0,0,0,0.04)] hover:border-gray-200/80">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-gray-800 shadow-sm ring-1 ring-gray-100">
                  <Cpu className="h-5 w-5" />
                </div>
                
                <h3 className="mt-4 text-xs font-semibold uppercase tracking-widest text-gray-400">
                  Proiect personal
                </h3>
                <h4 className="mt-1 text-lg font-bold text-gray-900 flex items-center gap-1.5">
                  Tellnex
                  <span className="inline-flex items-center rounded-md bg-gray-100 px-1.5 py-0.5 text-[10px] font-medium text-gray-600">
                    Martie 2026
                  </span>
                </h4>
                
                <p className="mt-3 text-sm leading-relaxed text-gray-500">
                  Tellnex este un proiect AI dezvoltat integral de mine și lansat în martie 2026. Reprezintă unul dintre cele mai importanti proiecte personale de până acum, fiind o aplicație practică prin care explorez inteligența artificială și dezvoltarea de produse software moderne.
                </p>

                {/* Buton vizită Tellnex */}
                <div className="mt-5">
                  <a
                    href="https://tellnex.site"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 bg-white px-4 py-2 text-xs font-semibold text-gray-700 shadow-sm transition duration-200 hover:bg-gray-50 hover:text-gray-950 hover:border-gray-300"
                  >
                    Vizitează Tellnex
                    <ExternalLink className="h-3.5 w-3.5 text-gray-400 group-hover:text-gray-600 transition-colors" />
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* POVESTEA REZNEX (Secțiunea Principală Full-Width) */}
          <section className="border-t border-gray-100 py-16">
            <div className="max-w-3xl">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-6">
                De ce am creat Reznex?
              </h2>
              <h3 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl mb-6">
                Nevoia unui spațiu modern pentru cei care creează fizic și digital.
              </h3>
              <div className="space-y-6 text-base leading-relaxed text-gray-600">
                <p>
                  Ideea din spatele Reznex a apărut dintr-o observație simplă: în spațiul digital actual există foarte puține comunități moderne dedicate pasionaților de electronică, electricitate, rețelistică și discipline conexe. Cei mai mulți dintre noi suntem nevoiți să căutăm informații răspândite pe forumuri vechi, neschimbate de zeci de ani, sau pe grupuri de social media unde discuțiile se pierd rapid și sunt greu de urmărit.
                </p>
                <p>
                  Mi-am dorit să schimb acest lucru. Am dorit să creez un loc modern, intuitiv și prietenos unde oamenii care împărtășesc aceleași interese să se poată aduna fără bariere. Un spațiu unde poți să-ți publici documentația proiectelor, să arăți codul sursă, să enumeri materialele folosite și să primești feedback constructiv.
                </p>
                <p className="font-medium text-gray-950">
                  Reznex nu este doar o platformă tehnică. Este o comunitate construită special pentru oamenii care creează.
                </p>
                <p>
                  Platforma se află într-o dezvoltare continuă. Nu o consider un produs finit, ci un organism viu care va crește, se va adapta și va deveni din ce în ce mai utilă pe măsură ce comunitatea își va exprima nevoile și ne va ajuta cu feedback-ul ei.
                </p>
              </div>
            </div>
          </section>

          {/* VIZIUNEA MEA */}
          <section className="border-t border-gray-100 py-16">
            <div className="max-w-3xl">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-6">
                Viziunea mea
              </h2>
              <div className="space-y-6 text-base leading-relaxed text-gray-600">
                <p>
                  Îmi doresc ca Reznex să fie un spațiu primitor, unde inclusiv oamenii aflați la început de drum, fără niciun fel de experiență prealabilă, să prindă curaj. Vreau ca această platformă să îi ajute să descopere domeniul, să învețe pas cu pas, să își găsească inspirația printre schițele altor creatori și să capete încrederea necesară pentru a-și dezvolta propriile proiecte.
                </p>
                <p>
                  Tehnologia, electronica și ingineria reprezintă domenii fascinante, cu un viitor extraordinar. Din punctul meu de vedere, oricine poate începe să construiască ceva, indiferent de studii sau vârstă, atâta timp cât există două ingrediente esențiale: pasiune și perseverență. Reznex este aici pentru a susține această călătorie într-o atmosferă pozitivă și constructivă.
                </p>
              </div>
            </div>
          </section>

          {/* APARIȚII ÎN PRESĂ */}
          <section className="border-t border-gray-100 py-16">
            <div className="rounded-2xl border border-gray-100 bg-gray-50/30 p-8 sm:p-10 shadow-[0_2px_12px_rgba(0,0,0,0.01)]">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">
                Recunoaștere
              </h2>
              <h3 className="text-xl font-bold text-gray-900 sm:text-2xl mb-6">
                Proiectele mele au fost prezentate în presa națională.
              </h3>
              
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://playtech.ro/2026/un-elev-de-16-ani-din-romania-a-creat-tellnex-propriul-asistent-ai-conversational-construit-de-la-zero/"
                  className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 shadow-sm transition duration-200 hover:bg-gray-50 hover:text-gray-900 hover:border-gray-300"
                >
                  Playtech
                  <ExternalLink className="h-3.5 w-3.5 text-gray-400" />
                </a>
                <a
                  href="https://ziare.com/tehnologie/licean-roman-chatbot-ai-1997803"
                  className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 shadow-sm transition duration-200 hover:bg-gray-50 hover:text-gray-900 hover:border-gray-300"
                >
                  Ziare.com
                  <ExternalLink className="h-3.5 w-3.5 text-gray-400" />
                </a>
                <a
                  href="https://www.bacau.net/un-elev-de-16-ani-din-bacau-a-lansat-propriul-asistent-ai-proiectul-tellnex-este-deja-online/"
                  className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 shadow-sm transition duration-200 hover:bg-gray-50 hover:text-gray-900 hover:border-gray-300"
                >
                  Bacau.Net
                  <ExternalLink className="h-3.5 w-3.5 text-gray-400" />
                </a>
              </div>
            </div>
          </section>

          {/* VALORI GRID (6 Carduri) */}
          <section className="border-t border-gray-100 py-16">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-10 text-center sm:text-left">
              Valorile după care dezvolt Reznex
            </h2>
            
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              
              {/* Valoare 1: Comunitate */}
              <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.01)] transition duration-200 hover:border-gray-200/80">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-50 text-gray-700 ring-1 ring-gray-100">
                  <Users className="h-4 w-4" />
                </div>
                <h3 className="mt-4 text-sm font-bold text-gray-900">Comunitate</h3>
                <p className="mt-2 text-xs leading-relaxed text-gray-500">
                  Punem oamenii pe primul loc. Construim un mediu unde creatorii se pot sprijini reciproc și pot evolua împreună.
                </p>
              </div>

              {/* Valoare 2: Inovație */}
              <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.01)] transition duration-200 hover:border-gray-200/80">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-50 text-gray-700 ring-1 ring-gray-100">
                  <Lightbulb className="h-4 w-4" />
                </div>
                <h3 className="mt-4 text-sm font-bold text-gray-900">Inovație</h3>
                <p className="mt-2 text-xs leading-relaxed text-gray-500">
                  Încurajăm ideile noi, experimentele tehnice și abordările neconvenționale în rezolvarea problemelor.
                </p>
              </div>

              {/* Valoare 3: Învățare continuă */}
              <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.01)] transition duration-200 hover:border-gray-200/80">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-50 text-gray-700 ring-1 ring-gray-100">
                  <BookOpen className="h-4 w-4" />
                </div>
                <h3 className="mt-4 text-sm font-bold text-gray-900">Învățare continuă</h3>
                <p className="mt-2 text-xs leading-relaxed text-gray-500">
                  Tehnologia evoluează constant, iar platforma oferă resursele necesare pentru acumularea permanentă de cunoștințe.
                </p>
              </div>

              {/* Valoare 4: Respect */}
              <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.01)] transition duration-200 hover:border-gray-200/80">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-50 text-gray-700 ring-1 ring-gray-100">
                  <Heart className="h-4 w-4" />
                </div>
                <h3 className="mt-4 text-sm font-bold text-gray-900">Respect</h3>
                <p className="mt-2 text-xs leading-relaxed text-gray-500">
                  Menținem o atmosferă constructivă și civilizată, valorificând opiniile fiecărui membru al comunității.
                </p>
              </div>

              {/* Valoare 5: Calitate */}
              <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.01)] transition duration-200 hover:border-gray-200/80">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-50 text-gray-700 ring-1 ring-gray-100">
                  <ShieldCheck className="h-4 w-4" />
                </div>
                <h3 className="mt-4 text-sm font-bold text-gray-900">Calitate</h3>
                <p className="mt-2 text-xs leading-relaxed text-gray-500">
                  Ne dorim ca informațiile, documentațiile și interacțiunile de pe platformă să păstreze un standard ridicat de utilitate.
                </p>
              </div>

              {/* Valoare 6: Simplitate */}
              <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.01)] transition duration-200 hover:border-gray-200/80">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-50 text-gray-700 ring-1 ring-gray-100">
                  <Compass className="h-4 w-4" />
                </div>
                <h3 className="mt-4 text-sm font-bold text-gray-900">Simplitate</h3>
                <p className="mt-2 text-xs leading-relaxed text-gray-500">
                  Design curat, interfețe clare și procese intuitive. Înlăturăm complexitatea inutilă din calea creației.
                </p>
              </div>

            </div>
          </section>

          {/* ULTIMA SECȚIUNE (CTA Centrat) */}
          <section className="border-t border-gray-100 pt-16 pb-24 text-center">
            <div className="mx-auto max-w-xl">
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gray-50 text-gray-400 mb-4 ring-1 ring-gray-100">
                <Sparkles className="h-4 w-4 text-amber-500" />
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                Mulțumesc că faci parte din această comunitate.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-gray-500">
                Fiecare utilizator care își creează un cont contribuie la construirea unei comunități mai puternice. Sper ca Reznex să îți fie util, indiferent dacă ești la început de drum sau ai deja experiență.
              </p>
              <div className="mt-8">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 rounded-xl bg-gray-950 px-5 py-3 text-sm font-semibold text-white shadow-md transition duration-200 hover:bg-gray-800 hover:-translate-y-0.5 active:translate-y-0"
                >
                  Explorează Reznex
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </section>

        </div>
      </main>

      {/* Animații discrete definite prin utilitare CSS standard injection */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(16px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </>
  );
}