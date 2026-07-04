"use client";

/**
 * app/termeni/page.tsx
 * ─────────────────────────────────────────────────────────────────────────
 * Reznex — Contract Juridic Oficial și Regulament de Ordine Interioară.
 * Versiune extinsă, granulară și ultra-specifică pentru comunitatea tech.
 * Administrator: Persoană Fizică (Proiect Non-Comercial / Educațional).
 * ─────────────────────────────────────────────────────────────────────────
 */

import React from "react";
import Navbar from "@/src/components/Navbar";
import { 
  Shield, 
  Scale, 
  AlertTriangle, 
  UserX, 
  Copyright, 
  MessageSquare, 
  Terminal, 
  Server, 
  Lock, 
  FileText,
  CheckCircle
} from "lucide-react";

export default function TermsPage() {
  const dataActualizare = "4 Iulie 2026";

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-white text-gray-900 selection:bg-gray-100 pb-32">
        {/* HERO HEADER */}
        <section className="px-6 pt-20 pb-12 text-center lg:px-8 bg-gradient-to-b from-gray-50/50 to-white border-b border-gray-100">
          <div className="mx-auto max-w-[900px]">
            <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-500 mb-4">
              <Scale className="h-4 w-4 text-gray-700" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Termeni și Condiții Contractuale
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-gray-500">
              Citiți cu atenție acest document. Utilizarea site-ului, crearea unui cont sau aplicarea schemelor tehnice reprezintă semnarea digitală a acestui acord juridic obligatoriu.
            </p>
            <p className="mt-2 text-xs text-gray-400">
              Ultima revizie oficială: {dataActualizare}
            </p>
          </div>
        </section>

        {/* CONȚINUT DOCUMENT EXPANDAT */}
        <div className="mx-auto max-w-[780px] px-6 mt-16 text-sm text-gray-600 leading-relaxed space-y-10">
          
          <div className="p-5 rounded-xl border border-red-100 bg-red-50/30 text-red-950 text-xs leading-relaxed space-y-2">
            <p className="font-bold uppercase tracking-wider flex items-center gap-1.5 text-red-800">
              <AlertTriangle className="h-4 w-4" />
              Avertisment privind caracterul obligatoriu:
            </p>
            <p>
              Prezentul document reprezintă un contract de adeziune încheiat între dumneavoastră (în calitate de Utilizator, Membru sau Vizitator) și deținătorul platformei Reznex. Orice act de navigare pe paginile site-ului, transmitere de date prin formulare, descărcare de fișiere sau înregistrare a unui cont de utilizator constituie o acceptare necondiționată a clauzelor stipulate mai jos. Dacă nu sunteți de acord cu prezentele reguli, aveți obligația legală de a părăsi imediat site-ul și de a nu folosi resursele sale.
            </p>
          </div>

          {/* CAPITOLUL 1 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <Shield className="h-4 w-4 text-gray-800 shrink-0" />
              1. Statutul Juridic al Administratorului și Lipsa Activității Comerciale
            </h2>
            <p>
              Platforma digitală Reznex (disponibilă la adresa URL curentă) este un proiect independent, non-profit, dezvoltat, finanțat și administrat exclusiv de către o <strong>Persoană Fizică</strong> în scopuri strict hobbyiste, didactice și de cercetare tehnică personală.
            </p>
            <p>
              <strong>Clauza de non-comercialitate:</strong> Reznex nu reprezintă o societate comercială (S.R.L., S.A.), nu este o asociație patrimonială sau o fundație și nu desfășoară activități economice aducătoare de profit direct sau indirect. Pe site nu se vând produse, nu se prestează servicii contra cost, nu se percep taxe de înscriere și nu se rulează campanii publicitare plătite de terți. 
            </p>
            <p>
              În consecință, utilizatorul recunoaște și acceptă că nu deține calitatea juridică de consumer comercial în raport cu acest site. Legislația națională privind protecția consumatorilor (O.U.G. nr. 34/2014, Legea nr. 296/2004 privind Codul consumului, competențele ANPC sau ale platformelor de Soluționare Online a Litigiilor - SOL) nu are aplicabilitate juridică asupra interacțiunilor de pe această platformă.
            </p>
          </section>

          {/* CAPITOLUL 2 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <Terminal className="h-4 w-4 text-red-600 shrink-0" />
              2. EXCLUDEREA TOTALĂ A RĂSPUNDERII PENTRU RISC HARDWARE ȘI SOFTWARE
            </h2>
            <p>
              Toate articolele tehnice, schemele electrice bloc, diagramele de conexiune, fișierele de rutare a circuitelor imprimate (Gerber, proiecte KiCad/EasyEDA), precum și codurile sursă (C++, Python, linii de terminal bash) sunt publicate cu titlu pur experimental.
            </p>
            
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 font-mono text-xs text-gray-700 space-y-3">
              <span className="font-bold text-gray-900 uppercase block tracking-wide text-[10px] text-red-700">
                [CLAUZĂ DE LIMITARE MAXIMĂ A RĂSPUNDERII CIVILE ȘI MATERIALE]:
              </span>
              <p>
                ADMINISTRATORUL SITE-ULUI ȘI AUTORII CONȚINUTULUI (INCLUSIV PETRU HÂRJABĂ) NU ÎȘI ASUMĂ NICIO RESPONSABILITATE PENTRU SUCCESUL, ACURATEȚEA, FUNCȚIONALITATEA SAU SECURITATEA PROIECTELOR EXPUSARE.
              </p>
              <p>
                APLICAREA ÎN PRACTICĂ A GHIDURILOR (EX: FABRICAREA DE PCB-uri, LIPIREA COMPONENTELOR, ALIMENTAREA MODULELOR, MODIFICAREA TRASEELOR DE TENSIUNE, CALCULUL LĂȚIMILOR DE CUPRU, MANAGEMENTUL ACUMULATORILOR LITIU-POLIMER SAU SETĂRILE DE NETWORK MODEM/VLAN) SE REALIZEAZĂ PE PROPRIUL RISC ȘI PE RESPONSABILITATEA FINANCIARĂ ȘI JURIDICĂ EXCLUSIVĂ A UTILIZATORULUI.
              </p>
            </div>

            <p>
              Utilizatorul declară în mod expres că înțelege riscurile manipulării echipamentelor electrice și hardware. Reznex nu va fi ținut responsabil pentru:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs">
              <li>Distrugerea, arderea sau degradarea componentelor hardware proprii (microcontrolere, senzori, computere de dezvoltare, osciloscoape etc.).</li>
              <li>Scurtcircuite, șocuri electrice, incendii, explozii de acumulatori sau vătămări corporale derivate din asamblarea defectuoasă ori interpretarea eronată a informațiilor de pe site.</li>
              <li>Pierderi de date computerizate, coruperea cardurilor SD sau compromiterea securității rețelelor locale în urma configurării defectuoase a parametrilor descriși în articole.</li>
            </ul>
          </section>

          {/* CAPITOLUL 3 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <Lock className="h-4 w-4 text-gray-800 shrink-0" />
              3. Politica de Securitate a Conturilor și Infrastructura de Date
            </h2>
            <p>
              În situația în care platforma permite înregistrarea unui cont de utilizator pentru accesarea comunității, se aplică următoarele reguli stricte:
            </p>
            <p>
              <strong>Responsabilitatea Credențialelor:</strong> Sunteți direct și unic responsabil pentru menținerea confidențialității parolei de acces și a numelui de utilizator. Orice activitate electronică desfășurată de pe contul dumneavoastră este considerată ca aparținându-vă în mod direct. Dacă suspectați că securitatea contului a fost compromisă, aveți obligația de a schimba credențialele imediat.
            </p>
            <p>
              <strong>Infrastructura Tehnică a Datelor:</strong> Site-ul utilizează servicii terțe pentru găzduire, stocarea datelor și autentificare (cum ar fi Vercel, Supabase, Firebase sau alte servicii cloud localizate în Uniunea Europeană). Administratorul nu poate fi tras la răspundere pentru breșe de securitate globale ale acestor furnizori de infrastructură, atacuri informatice de amploare (data breaches) sau perioade de nefuncționare tehnică (downtime).
            </p>
          </section>

          {/* CAPITOLUL 4 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <MessageSquare className="h-4 w-4 text-gray-800 shrink-0" />
              4. Reguli de Conduită Specifice și Conținutul Generat de Utilizatori
            </h2>
            <p>
              Interacțiunea în secțiunile de comentarii, forumuri sau grupuri de chat trebuie să păstreze un standard academic, civilizat și exclusiv tehnic. Sunt strict interzise și vor fi eliminate de urgență:
            </p>
            <ul className="list-group pl-5 space-y-2 text-xs list-decimal">
              <li><strong>Atacurile la persoană și injuriile:</strong> Insultarea, hărțuirea, defăimarea membrilor sau folosirea unui limbaj vulgar, licențios ori agresiv.</li>
              <li><strong>Sabotaj Hardware/Software:</strong> Postarea, partajarea sau încurajarea utilizării unor scripturi dăunătoare, coduri menite să suprascrie firmware-ul fără permisiune, atacuri de tip over-voltage prin cod software sau fișiere virusate.</li>
              <li><strong>Piratarea și Propagarea de Materiale Ilegale:</strong> Distribuirea de crack-uri pentru software-uri CAD de proiectare, scheme industriale licențiate sau link-uri spre torrente cu materiale protejate de drepturi de autor.</li>
              <li><strong>Spam și Activitate Comercială Ascunsă:</strong> Postarea repetată de link-uri de afiliere, promovarea magazinelor proprii de componente, servicii de asamblare PCB comerciale sau mesaje generate automat prin boți.</li>
            </ul>
          </section>

          {/* CAPITOLUL 5 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <Copyright className="h-4 w-4 text-gray-800 shrink-0" />
              5. Proprietate Intelectuală și Drepturi de Autor
            </h2>
            <p>
              Întregul conținut publicat pe platforma Reznex, incluzând dar fără a se limita la: textul extins al articolelor tehnice, imaginile explicate, designul grafic minimalist, codul sursă al paginilor web Next.js și structurile CSS/Tailwind, reprezintă proprietatea intelectuală exclusivă a administratorului site-ului și a autorilor desemnați (în speță, articolele redactate de Petru Hârjabă).
            </p>
            <p>
              <strong>Reguli stricte de preluare:</strong> 
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs">
              <li>Este interzisă copierea, oglindirea (scraping/scraping bots) sau republicarea integrală a textelor pe alte pagini de internet, forumuri, bloguri sau grupuri de social media.</li>
              <li>Copierea parțială este permisă într-un volum de maximum **două paragrafe (sau 500 de caractere)**, fiind obligatorie atașarea imediată și vizibilă a unui hyperlink direct (link activ, fără atributul <code>nofollow</code>) către sursa originală din platforma Reznex.</li>
            </ul>
          </section>

          {/* CAPITOLUL 6 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <UserX className="h-4 w-4 text-red-500 shrink-0" />
              6. Dreptul de Moderare Unilaterală, Ban și Monitorizare IP
            </h2>
            <p>
              În calitate de platformă administrată în regim privat și bazată pe voluntariat, administratorul își rezervă dreptul absolut, inalienabil și unilateral de a lua măsuri administrative imediate fără obligația de a justifica decizia și fără avertisment prealabil. Aceste măsuri includ:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs">
              <li>Ștergerea sau modificarea parțială a comentariilor ce încalcă regulamentul sau deviază de la subiectul tehnic al articolului.</li>
              <li>Suspendarea temporară sau ștergerea definitivă a conturilor de utilizator.</li>
              <li><strong>Blocarea la nivel de IP (IP Banning):</strong> Filtrarea și respingerea cererilor HTTP de la adrese IP sau clase de IP-uri asociate cu atacuri cibernetice, tentative de SQL Injection, Cross-Site Scripting (XSS) sau spam masiv.</li>
            </ul>
          </section>

          {/* CAPITOLUL 7 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <CheckCircle className="h-4 w-4 text-emerald-600 shrink-0" />
              7. Modificări ale Prezentului Contract de Utilizare
            </h2>
            <p>
              Deoarece platforma se dezvoltă constant, ne rezervăm dreptul de a modifica textul acestor Termeni și Condiții fără o notificare individuală trimisă utilizatorilor pe e-mail. Modificările își produc efectele juridice din momentul publicării pe această pagină web, data fiind actualizată în antetul documentului. Continuarea accesării site-ului reprezintă dovada consimțământului dumneavoastră deplin privind noua versiune a regulamentului.
            </p>
          </section>

          {/* CAPITOLUL 8 */}
          <section className="space-y-3 pt-4">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2">
              <FileText className="h-4 w-4 text-gray-700 shrink-0" />
              8. Soluționarea Neînțelegerilor și Legea Aplicabilă
            </h2>
            <p>
              Prezenții termeni sunt guvernați de legislația materială și procesuală în vigoare pe teritoriul României. Orice neînțelegere, dispută sau reclamație apărută în legătură cu utilizarea site-ului, conținutul lui sau funcționarea comunității va fi analizată și rezolvată pe **cale amiabilă**, prin intermediul unei comunicări civilizate pe adresa de e-mail pusă la dispoziție în secțiunea de Contact.
            </p>
          </section>

        </div>
      </main>
    </>
  );
}