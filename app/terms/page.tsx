"use client";

/**
 * app/termeni/page.tsx
 * ─────────────────────────────────────────────────────────────────────────
 * Reznex — Termeni și Condiții Contractuale, Politică AI, Radio/RF și GDPR.
 * Versiune extinsă, granulară și ultra-specifică pentru platforma Reznex.
 * Administrator: Persoană Fizică (Proiect Non-Comercial / Educațional).
 * ─────────────────────────────────────────────────────────────────────────
 */

import React from "react";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useTranslations } from "@/context/LocaleContext";
import { 
  Shield, 
  Scale, 
  AlertTriangle, 
  UserX, 
  Copyright, 
  MessageSquare, 
  Terminal, 
  Lock, 
  FileText,
  CheckCircle,
  Bot,
  Trash2,
  Mail,
  ExternalLink,
  Radio,
  MapPin,
  Award,
  Database,
  Globe,
  Briefcase,
  ShieldAlert,
  ArrowUpRight,
  Home,
  GraduationCap
} from "lucide-react";


function StrategicAntennaShieldIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M12 8v4" />
      <path d="M12 16h.01" />
      <path d="M9 18l3-3 3 3" />
    </svg>
  );
}

export default function TermsPage() {
  const t = useTranslations();
  const dataActualizare = t("terms.updatedValue", "14 septembrie 2026");

  return (
    <div className="min-h-screen bg-white text-gray-900 selection:bg-gray-100 pb-32">
      <Navbar />

      <main className="relative overflow-hidden">
        {/* HERO HEADER */}
        <section className="px-6 pt-20 pb-12 text-center lg:px-8 bg-gradient-to-b from-gray-50/50 to-white border-b border-gray-100">
          <div className="mx-auto max-w-[900px]">
            <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-500 mb-4">
              <Scale className="h-4 w-4 text-gray-700" />
            </div>
            
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              {t("terms.title", "Termeni și Condiții Contractuale")}
            </h1>
            
            <p className="mx-auto mt-3 max-w-2xl text-sm text-gray-500">
              {t("terms.subtitle", "Vă rugăm să citiți cu atenție acest document. Navigarea pe site, utilizarea sistemelor AI, crearea unui cont, accesarea hărților de repetoare, descărcarea portofoliului PDF sau aplicarea ghidurilor tehnice și radio reprezintă o acceptare deplină și necondiționată a prezentului acord juridic.")}
            </p>

            <p className="mt-2 text-xs text-gray-400">
              {t("terms.updated", "Ultima actualizare")}: {dataActualizare}
            </p>
          </div>
        </section>

        {/* CONȚINUT DOCUMENT */}
        <div className="mx-auto max-w-[780px] px-6 mt-16 text-sm text-gray-600 leading-relaxed space-y-10">
          
          {/* AVERTISMENT OBLIGATORIU */}
          <div className="p-5 rounded-xl border border-red-100 bg-red-50/30 text-red-950 text-xs leading-relaxed space-y-2">
            <p className="font-bold uppercase tracking-wider flex items-center gap-1.5 text-red-800">
              <AlertTriangle className="h-4 w-4 shrink-0 text-red-700" />
              <span>{t("terms.warning", "Avertisment privind caracterul obligatoriu:")}</span>
            </p>
            <p>
              {t("terms.warningText", "Prezentul document reprezintă un contract de adeziune încheiat între dumneavoastră (în calitate de Utilizator, Membru sau Vizitator) și deținătorul platformei Reznex. Orice act de navigare pe paginile site-ului, interacțiune cu modelele AI, utilizare a uneltelor radio, transmitere de date prin formulare, descărcare de fișiere sau înregistrare a unui cont constituie o acceptare necondiționată a clauzelor stipulate mai jos. Dacă nu sunteți de acord cu prezentele reguli, aveți obligația legală de a părăsi imediat site-ul și de a opri utilizarea resurselor sale.")}
            </p>
          </div>

          {/* CAPITOLUL 1 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <Shield className="h-4 w-4 text-gray-800 shrink-0" />
              <span>{t("terms.section1", "1. Statutul Juridic al Administratorului și Lipsa Activității Comerciale")}</span>
            </h2>
            <p>
              Platforma digitală Reznex (accesibilă la adresa URL curentă) este un proiect independent, non-profit, dezvoltat, finanțat și administrat exclusiv de către o <strong>Persoană Fizică</strong> rezidentă în România, Uniunea Europeană (Petru Hârjabă, contact: <code>contact@reznex.ro</code>), în scopuri strict hobbyiste, didactice, educaționale și de cercetare tehnică personală.
            </p>
            <p>
              <strong>Clauza de non-comercialitate:</strong> Reznex nu reprezintă o societate comercială (S.R.L., S.A.), nu este o asociație patrimonială sau o fundație și nu desfășoară activități economice aducătoare de profit direct sau indirect. Pe site nu se vând produse, nu se prestează servicii contra cost, nu se percep taxe de înscriere obligatorii și nu se rulează campanii publicitare plătite de terți.
            </p>
            <p>
              În consecință, utilizatorul recunoaște și acceptă că nu deține calitatea juridică de consumator comercial în raport cu această platformă. Legislația națională privind protecția consumatorilor (O.U.G. nr. 34/2014, Legea nr. 296/2004 privind Codul consumului, competențele ANPC sau ale platformelor de Soluționare Online a Litigiilor - SOL) nu are aplicabilitate juridică asupra interacțiunilor de pe acest site.
            </p>
          </section>

         {/* CAPITOLUL 2 - AI SPECIFIC & EU AI ACT */}
<section className="space-y-3">
  <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
    <Bot className="h-4 w-4 text-emerald-600 shrink-0" />
    <span>2. Prelucrarea și Stocarea Datelor în Cadrul Serviciilor AI („RezAI”) &amp; Conformitatea EU AI Act</span>
  </h2>
  <p>
    Platforma Reznex integrează funcționalități bazate pe modele de Inteligență Artificială (cum ar fi asistentul virtual <strong>RezAI</strong>) pentru a asista utilizatorii în înțelegerea schemelor tehnice, calculul RF, generarea de cod și suportul tehnic.
  </p>
  <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-xs space-y-2 text-gray-700">
    <p className="font-bold text-gray-900 uppercase tracking-wide text-[10px]">
      [TRANSPARENȚĂ, STOCARE ȘI PROTECȚIA DATELOR ÎN REZAI — ART. 50 EU AI ACT &amp; GDPR]:
    </p>
    <ul className="list-disc pl-5 space-y-2">
      <li>
        <strong>Notificare privind conținutul generat de AI:</strong> În conformitate cu Regulamentul (UE) 2024/1689 (EU AI Act), vă informăm că interacționați cu un sistem de inteligență artificială automatizat, iar răspunsurile generate reprezintă conținut sintetic cu rol exclusiv consultativ și educațional.
      </li>
      <li>
        <strong>Stocarea istoricului de chat (Database Logging):</strong> Pentru a vă oferi posibilitatea de a revedea conversațiile anterioare, pentru asigurarea continuității sesiunilor, moderarea securității și prevenirea abuzurilor, mesajele transmise (prompts) și răspunsurile generate de AI sunt stocate în baza noastră de date securizată (Supabase), fiind asociate contului dumneavoastră.
      </li>
      <li>
        <strong>Procesarea mesajelor prin API terț:</strong> Pentru generarea răspunsurilor, conținutul casetei de chat este transmis prin conexiune criptată (SSL/TLS) către furnizorii de modele AI (ex: OpenAI, Anthropic, Google Cloud).
      </li>
      <li>
        <strong>Dezactivarea antrenării pe datele dumneavoastră:</strong> Integrările noastre folosesc canale oficiale API/Enterprise ce au dezactivată opțiunea de antrenare publică a modelelor terțe pe datele sau mesajele furnizate de dumneavoastră.
      </li>
      <li>
        <strong>Dreptul la ștergere și anonimizare:</strong> Istoricul conversațiilor stocate beneficiază de toate drepturile GDPR (Capitolul 5). În cazul ștergerii contului de utilizator sau a sesiunilor de chat, mesajele asociate sunt eliminate definitiv din baza noastră de date.
      </li>
      <li>
        <strong>Interdicție strictă privind Datele Confidențiale:</strong> Este strict interzisă introducerea în fereastra de dialog AI a unor date cu caracter personal sensibil (CNP, date bancare, parole), chei private API sau tokens de acces. Administratorul nu își asumă răspunderea pentru datele confidențiale introduse din proprie inițiativă de utilizator.
      </li>
    </ul>
  </div>
</section>
        {/* CAPITOLUL 3 - SERVICII AI */}
<section className="space-y-3">
  <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
    <Bot className="h-4 w-4 text-gray-800 shrink-0" />
    <span>3. Serviciile AI, Stocarea Istoricului de Chat și Confidențialitatea Datelor</span>
  </h2>
  <p>
    Platforma Reznex integrează instrumente și asistenți bazați pe modele de <strong>Inteligență Artificială (AI)</strong> pentru a sprijini utilizatorii în înțelegerea documentației tehnice, generarea de cod sau rezolvarea de probleme electrotehnice.
  </p>
  
  <div className="p-3 rounded-lg border border-blue-100 bg-blue-50/50 text-blue-900 text-xs leading-relaxed space-y-1">
    <p className="font-bold">
      Notă obligatorie de transparență (Conform Art. 50 din EU AI Act / Regulamentul UE 2024/1689):
    </p>
    <p>
      Utilizatorii sunt informați în mod expres că interacțiunile din cadrul secțiunilor de chat, asistență tehnică sau generare de cod sunt intermediate direct și automatizat de către un sistem de Inteligență Artificială și nu constituie un dialog cu o persoană umană.
    </p>
  </div>

  <p>
    <strong>Clauze privind stocarea datelor, utilizarea și exonerarea sistemului AI:</strong>
  </p>
  <ul className="list-disc pl-5 space-y-2 text-xs">
    <li>
      <strong>Stocarea istoricului de conversație (Logging & Storage):</strong> Pentru a asigura funcționarea tehnică a chat-ului, prevenirea abuzurilor de securitate și moderarea conținutului, mesajele transmise către AI și răspunsurile generate de acesta sunt stocate în baza de date securizată a platformei (asociate ID-ului dvs. de utilizator).
    </li>
    <li>
      <strong>Dreptul la ștergerea istoricului (GDPR):</strong> Istoricul conversațiilor stocate este supus drepturilor GDPR stipulate la Capitolul 5. La solicitarea de ștergere a contului de utilizator sau a sesiunilor de chat, mesajele asociate vor fi șterse definitiv sau anonimizate din sistemele noastre.
    </li>
    <li>
      <strong>Natura răspunsurilor:</strong> Răspunsurile și fragmentele de cod generate de AI au caracter pur informativ și experimental. Acestea NU constituie consultanță tehnică, ingineriască sau de securitate profesională.
    </li>
    <li>
      <strong>Erori și „Halucinații” AI:</strong> Modelele generative pot produce erori sau recomandări de conexiuni electrice greșite. Utilizatorul are obligația de a verifica independent orice schemă sau cod înainte de încărcarea pe un hardware fizic.
    </li>
    <li>
      <strong>Interdicție privind datele sensibile (Confidențialitate):</strong> Este strict interzisă introducerea în fereastra de dialog a AI-ului a unor date cu caracter personal sensibil (CNP, date bancare, parole), chei de API private sau date confidențiale proprii ori terțe. Reznex nu poartă răspundere pentru datele confidențiale introduse voluntar de utilizatori în prompt-urile de chat.
    </li>
    <li>
      <strong>Servicii terțe de infrastructură AI:</strong> Procesarea cererilor de chat poate fi intermediată de furnizori de infrastructură AI (ex: OpenAI, Google Gemini, Anthropic) prin conexiuni securizate (API). Datele trimise către acești furnizori sunt limitate strict la conținutul prompt-ului trimis în fereastra de chat.
    </li>
  </ul>
</section>

          {/* CAPITOLUL 4 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <Lock className="h-4 w-4 text-gray-800 shrink-0" />
              <span>4. Politica de Securitate a Conturilor și Infrastructura de Date</span>
            </h2>
            <p>
              În situația în care platforma permite înregistrarea unui cont de utilizator pentru accesarea comunității sau salvarea preferințelor, se aplică următoarele reguli stricte:
            </p>
            <p>
              <strong>Responsabilitatea Credențialelor:</strong> Sunteți direct și unic responsabil pentru menținerea confidențialității parolei de acces și a numelui de utilizator. Orice activitate electronică desfășurată de pe contul dumneavoastră este considerată ca aparținându-vă în mod direct. Dacă suspectați că securitatea contului a fost compromisă, aveți obligația de a schimba credențialele imediat.
            </p>
            <p>
              <strong>Infrastructura Tehnică și Serviciile Terțe:</strong> Site-ul utilizează servicii terțe pentru găzduire, stocarea datelor, securitate WAF și autentificare (cum ar fi Vercel, Supabase, Cloudflare sau alte servicii cloud localizate în Uniunea Europeană). Administratorul nu garantează o disponibilitate tehnică continuă (uptime 100%) și nu poate fi tras la răspundere pentru întreruperi, suspendări automate ale resurselor terțe, breșe de securitate globale ale furnizorilor de infrastructură (data breaches) sau atacuri cibernetice de amploare.
            </p>
          </section>

          {/* CAPITOLUL 5 - PROCEDURA ȘTERGERE CONT */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <Trash2 className="h-4 w-4 text-red-500 shrink-0" />
              <span>5. Dreptul la Ștergerea Contului și Eliminarea Datelor (GDPR)</span>
            </h2>
            <p>
              În conformitate cu reglementările privind protecția datelor cu caracter personal (GDPR), orice utilizator înregistrat beneficiază de dreptul deplin de a solicita închiderea contului și anonimizarea sau ștergerea definitivă a datelor sale personale din sistemele noastre.
            </p>
            <p>
              <strong>Procedura oficială de solicitare a ștergerii contului:</strong>
            </p>
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 space-y-3 text-xs">
              <p className="font-semibold text-gray-900">
                Pentru a vă șterge contul de utilizator și datele asociate, puteți utiliza oricare dintre cele două opțiuni oficiale:
              </p>
              <ol className="list-decimal pl-5 space-y-2 text-gray-600">
                <li>
                  <strong>Formularul online de contact:</strong> Navigați la pagina oficială{" "}
                  <Link href="/contact" className="font-bold text-gray-900 underline underline-offset-2 hover:text-black">
                    /contact
                  </Link>{" "}
                  și trimiteți un mesaj specificând solicitarea de ștergere a contului (menționând adresa de e-mail asociată).
                </li>
                <li>
                  <strong>E-mail direct:</strong> Trimiteți un e-mail de pe adresa aferentă contului dumneavoastră la adresa oficială:{" "}
                  <a href="mailto:contact@reznex.ro" className="font-bold text-gray-900 underline underline-offset-2 hover:text-black">
                    contact@reznex.ro
                  </a>{" "}
                  cu subiectul <em>„Solicitare Ștergere Cont Reznex”</em>.
                </li>
              </ol>
            </div>
            <p className="text-xs text-gray-500">
              Cererile de ștergere sunt procesate manual în cel mai scurt timp posibil (de regulă în maxim 48-72 de ore de la confirmarea identității).
            </p>
          </section>
          {/* CAPITOLUL 5.1 - NOU: COOKIE-URI ȘI STOCARE LOCALĂ */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <Database className="h-4 w-4 text-gray-800 shrink-0" />
              <span>5.1. Stocarea Locală și Tehnologiile Conexe (Directivele ePrivacy)</span>
            </h2>
            <p>
              Platforma Reznex utilizează mecanisme de stocare tehnică locală (cum ar fi Local Storage, Session Storage și cookie-uri strict necesare) destinate exclusiv funcționării tehnice corecte a interfeței web.
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-gray-600">
              <li>
                <strong>Scop exclusiv tehnic:</strong> Aceste date sunt utilizate pentru menținerea sesiunii autentificate, salvarea preferințelor vizuale de interfață (ex. tema) și reținerea stării temporare a formularelor sau instrumentelor folosite.
              </li>
              <li>
                <strong>Absența Urmăririi Comerciale:</strong> Platforma NU utilizează cookie-uri de profilare comportamentală, cookie-uri analitice de la rețele terțe de publicitate și nu vinde/partajează datele de navigare către brokeri de date.
              </li>
            </ul>
          </section>

          {/* CAPITOLUL 6 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <MessageSquare className="h-4 w-4 text-gray-800 shrink-0" />
              <span>6. Reguli de Conduită Specifice, Conținut Generat și Raportare (DSA)</span>
            </h2>
            <p>
              Interacțiunea în secțiunile de comentarii, forumuri sau grupuri de chat trebuie să păstreze un standard academic, civilizat și exclusiv tehnic. Sunt strict interzise și vor fi eliminate de urgență:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs">
              <li><strong>Atacurile la persoană și injuriile:</strong> Insultarea, hărțuirea, defăimarea membrilor sau folosirea unui limbaj vulgar, licențios ori agresiv.</li>
              <li><strong>Sabotaj Hardware/Software:</strong> Postarea, partajarea sau încurajarea utilizării unor scripturi dăunătoare, coduri menite să suprascrie firmware-ul fără permisiune, atacuri de tip over-voltage prin cod software sau fișiere virusate.</li>
              <li><strong>Piratarea și Propagarea de Materiale Ilegale:</strong> Distribuirea de crack-uri pentru software-uri CAD de proiectare, scheme industriale licențiate sau link-uri spre torrente cu materiale protejate de drepturi de autor.</li>
              <li><strong>Spam și Activitate Comercială Ascunsă:</strong> Postarea repetată de link-uri de afiliere, promovarea magazinelor proprii de componente, servicii de asamblare PCB comerciale sau mesaje generate automat prin boți.</li>
            </ul>

            <div className="bg-gray-50 border border-gray-200 rounded-xl p-3 text-xs text-gray-700 space-y-1 mt-2">
              <p className="font-bold text-gray-900">
                Mecanism de Notificare și Acțiune (Conform Regulamentului UE 2022/2065 - DSA):
              </p>
              <p>
                Dacă identificați pe platformă conținut ilegal, defăimător, neautorizat sau care încalcă drepturile de autor, aveți posibilitatea de a trimite o notificare motivată la adresa <code>contact@reznex.ro</code>. Administratorul va analiza sesizarea în cel mai scurt timp posibil și va dispune eliminarea sau blocarea accesului la conținutul vizat în cazul în care cererea este fondată.
              </p>
            </div>
          </section>

          {/* CAPITOLUL 7 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <Copyright className="h-4 w-4 text-gray-800 shrink-0" />
              <span>7. Proprietate Intelectuală, Drepturi de Autor și Contribuții Voluntare</span>
            </h2>
            <p>
              Întregul conținut publicat pe platforma Reznex, incluzând textul articolelor tehnice, imaginile, designul grafic, codul sursă Next.js și structurile CSS, reprezintă proprietatea intelectuală exclusivă a administratorului site-ului și a autorilor desemnați (în speță, Petru Hârjabă).
            </p>
            <p>
              <strong>Reguli de preluare și licențierea conținutului generat de utilizatori:</strong>
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs">
              <li><strong>Preluarea conținutului Reznex:</strong> Copierea parțială este permisă în limita a maximum 500 de caractere, doar cu atașarea unui link direct, activ (fără <code>nofollow</code>) către sursă. Copierea integrală este interzisă.</li>
              <li><strong>Licența oferită de utilizatori:</strong> Prin postarea de proiecte, comentarii, imagini sau cod pe Reznex, utilizatorul acordă administratorului o licență gratuită, neexclusivă, perpetuă și mondială de a stoca, afișa, distribui și promova acel conținut în cadrul platformei. Utilizatorul garantează că deține toate drepturile asupra conținutului încărcat.</li>
            </ul>
          </section>

          {/* CAPITOLUL 8 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <UserX className="h-4 w-4 text-red-500 shrink-0" />
              <span>8. Dreptul de Moderare Unilaterală, Ban și Monitorizare IP</span>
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

          {/* CAPITOLUL 9 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <CheckCircle className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>9. Modificări ale Prezentului Contract de Utilizare</span>
            </h2>
            <p>
              Deoarece platforma se dezvoltă constant, ne rezervăm dreptul de a modifica textul acestor Termeni și Condiții fără o notificare individuală trimisă utilizatorilor pe e-mail. Modificările își produc efectele juridice din momentul publicării pe această pagină web, data fiind actualizată în antetul documentului. Continuarea accesării site-ului reprezintă dovada consimțământului dumneavoastră deplin privind noua versiune a regulamentului.
            </p>
          </section>

          {/* CAPITOLUL 10 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <Radio className="h-4 w-4 text-gray-800 shrink-0" />
              <span>10. Specificații Privind Secțiunea Radio, Radioamatorism și Examen ANCOM</span>
            </h2>
            <p>
              Secțiunea dedicată undelor radio, simulărilor de examene, grilelor de verificare și calculatoarelor RF oferă resurse pur educaționale, informative și de studiu individual.
            </p>
            
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 font-mono text-xs text-gray-700 space-y-3">
              <span className="font-bold uppercase block tracking-wide text-[10px] text-red-700">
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
                <strong>Conformitatea cu Legislația ANCOM:</strong> Reznex promovează exclusiv operarea legală în spectrul radio. Emisia fără autorizație/licență valabilă de radioamator emisă de ANCOM constituie infracțiune și se pedepsește conform legislației în vigoare (Legea nr. 198/2022).
              </li>
              <li>
                <strong>Calculatoare de Antene și Formula RF:</strong> Uneltele online pentru calculul dipolilor, adaptoarelor (balun/unun) sau atenuărilor sunt aproximări teoretice. Reznex nu garantează funcționarea în parametri reali și nu este responsabil pentru arderea finalilor de emisie din stații în urma folosirii antenelor realizate pe baza acestor calcule.
              </li>
            </ul>
          </section>

          {/* CAPITOLUL 11 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <MapPin className="h-4 w-4 text-gray-800 shrink-0" />
              <span>11. Harta Repetoarelor Radio, Sursa Datelor și Declinarea de Răspundere</span>
            </h2>
            <p>
              Sistemul interactiv de afișare și filtrare a repetoarelor radio (VHF, UHF, DMR, C4FM, Tetra) integrat în platforma Reznex este un modul pur informativ, creat pentru facilitarea și sprijinirea traficului radio de amator din România.
            </p>
            
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-xs space-y-3 text-gray-700">
              <span className="font-bold uppercase block tracking-wide text-[10px] text-gray-800">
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

          {/* CAPITOLUL 12 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <Award className="h-4 w-4 text-gray-800 shrink-0" />
              <span>12. Generarea Portofoliului PDF, Atestarea Activității și Statutul Juridic</span>
            </h2>
            <p>
              Platforma Reznex oferă utilizatorilor înregistrați posibilitatea de a genera și descărca un raport/document în format PDF ce include un sumar al proiectelor publicate, numărul total al lucrărilor tehnice create, experiența acumulată în comunitate și un cod/element de verificare (ex. marcaje de securitate sau sintagma <em>„VERIFIABLE”</em>).
            </p>

            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 font-mono text-xs text-gray-700 space-y-3">
              <span className="font-bold uppercase block tracking-wide text-[10px] text-gray-800">
                [CLAUZĂ EXPLICITĂ PRIVIND LIMITAREA VALORII JURIDICE A PORTOFOLIULUI PDF]:
              </span>
              <p>
                DOCUMENTUL PDF GENERAT DE PLATFORMĂ ATESTĂ EXCLUSIV ACTIVITATEA INTERNĂ A UTILIZATORULUI PE SITE-UL REZNEX (NUMĂRUL DE PROIECTE, COPII ALE ARTICOLELOR SAU EXPERIENȚA ÎNREGISTRATĂ ÎN BAZA DE DATE PROPRIE).
              </p>
              <p>
                ACEST DOCUMENT NU CONSTITUIE O DIPLOMĂ ACADEMICĂ, O CERTIFICARE PROFESIONALĂ OFICIALĂ, UN CERTIFICAT DE CALIFICARE, O ACREDITARE DE STAT SAU UN TITLU RECUNOSCUT DE MINISTERUL EDUCAȚIEI, ANCOM SAU ALTE AUTORITĂȚI GUVERNAMENTALE SAU UNIVERSITARE.
              </p>
            </div>

            <p>
              Condițiile de utilizare și interpretare ale portofoliului PDF:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-xs">
              <li>
                <strong>Scopul documentului:</strong> Fișierul generat servește exclusiv ca portofoliu personal digital, CV tehnic neoficial sau fișă de sinteză pentru uz informativ individual.
              </li>
              <li>
                <strong>Atestarea „VERIFIABLE” / Verificabilitate:</strong> Marcajele de autenticitate sau codurile de verificare prezente pe document atestă strict faptele tehnice stocate în baza de date Reznex (adică faptul că proiectele respective aparțin contului indicat și au fost create în data specificată pe platformă). Sintagma <em>„VERIFIABLE”</em> nu oferă vreo valoare juridică ori academică terță.
              </li>
              <li>
                <strong>Răspunderea privind conținutul proiectelor:</strong> Reznex atestă doar existența și numărul proiectelor încărcate pe platformă, nu și acuratețea ingineriască, securitatea sau originalitatea absolută a proiectelor create de utilizatori.
              </li>
              <li>
                <strong>Recunoașterea de către terți:</strong> Administratorul Reznex nu garantează că angajatorii, instituțiile publice, universitățile sau terțe entități comerciale vor recunoaște ori accepta acest portofoliu ca dovadă de calificare profesională.
              </li>
            </ul>
          </section>

          {/* CAPITOLUL 13 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <Database className="h-4 w-4 text-gray-800 shrink-0" />
              <span>13. Colectarea Automată de Date (Scraping Etic), Limitele de Acces și Securitatea Infrastructurii</span>
            </h2>
            <p>
              Platforma Reznex încurajează deschiderea tehnică și permite utilizatorilor, cercetătorilor sau dezvoltatorilor colectarea și indexarea informațiilor publice (articole, proiecte, ghiduri), cu condiția ca aceste acțiuni să respecte normele unui scraping etic și să nu afecteze disponibilitatea sau performanța platformei pentru ceilalți membri ai comunității.
            </p>

            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 font-mono text-xs text-gray-700 space-y-3">
              <span className="font-bold uppercase block tracking-wide text-[10px] text-gray-800">
                [INTERDICȚIE ABSOLUTĂ PRIVIND ATACURILE ȘI SUPRAÎNCĂRCAREA SERVERELOR]:
              </span>
              <p>
                ESTE STRICT INTERZISĂ UTILIZAREA ORICĂROR MIJLOACE AUTOMATE (BOTS, SPIDERS, SCRAPERS, SCRIPTE CUSTOM) CARE GENEREAZĂ UN VOLUM DE CERERI (REQUESTS) DE NATURĂ SĂ INGREGUNEZE, SĂ INCETINEASCĂ SAU SĂ BLANCHEZE INFRASTRUCTURA REZNEX.
              </p>
              <p>
                ORICE TENTATIVĂ SAU ACȚIUNE DE TIP DENIAL OF SERVICE (DOS), DISTRIBUTED DENIAL OF SERVICE (DDOS), BRUTE-FORCE SAU BOMBARDARE CU CERERI AUTOMATIZATE FĂRĂ LIMITARE DE RATĂ (RATE LIMITING) VA FI CONSIDERATĂ ATAC CIBERNETIC ȘI VA ATRAGE BLOCAREA IMEDIATĂ A IP-URILOR, ŞTERGEREA CONTURILOR ȘI SESIZAREA AUTORITĂȚILOR COMPETENTE CONFORM LEGISLAȚIEI ÎN VIGOARE.
              </p>
            </div>

            <p>
              Reguli și condiții privind culegerea de date și utilizarea bot-ilor pe Reznex:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-xs">
              <li>
                <strong>Politica de Scraping Etic:</strong> Colectarea automată a datelor publice este permisă doar dacă scripturile sau utilitarele folosite implementează o pauză adecvată între cereri (delay de cel puțin 1-2 secunde per request), respectând Directiva <em>robots.txt</em> și fără a ocoli mecanismele de autentificare.
              </li>
              <li>
                <strong>Protecția Datelor cu Caracter Personal:</strong> Este strict interzisă colectarea automată (scraping) a adreselor de e-mail, numărelor de telefon, token-urilor de autentificare sau a altor date cu caracter personal ale utilizatorilor publicate în cadrul comunității.
              </li>
              <li>
                <strong>Păstrarea Integrității Serviciilor:</strong> Administratorii Reznex își rezervă dreptul de a aplica măsuri automate de securitate (cum ar fi Cloudflare Rate Limiting, WAF, CAPTCHA sau blocări de clase IP) în momentul în care un bot sau un script depășește pragurile de toleranță ale serverului.
              </li>
              <li>
                <strong>Extragerea de Proiecte și proprietate intelectuală:</strong> Datele colectate pot fi utilizate exclusiv în scop personal, educațional, de indexare sau analiză tehnică non-comercială. Republicarea în masă a conținutului de pe Reznex pe alte platforme comerciale fără menționarea sursei și a autorului original este interzisă.
              </li>
            </ul>
          </section>

          {/* CAPITOLUL 14 - NOU: LINK-URI EXTERNE, FORȚĂ MAJORĂ, DIVIZIBILITATE ȘI ABSENȚA RAPORTULUI DE MUNCĂ */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <Globe className="h-4 w-4 text-gray-800 shrink-0" />
              <span>14. Link-uri Externe, Forță Majoră, Divizibilitate și Clauze Finale de Imunitate</span>
            </h2>
            <p>
              Pentru garantarea securității juridice complete a administratorului, se aplică următoarele clauze finale de protecție:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-xs">
              <li>
                <strong>Exonerare privind Link-urile Terțe:</strong> Platforma poate conține legături (hyperlinks) către site-uri externe (GitHub, magazine de componente, forumuri, instrumente terțe). Administratorul nu exercită niciun control asupra conținutului, politicilor de securitate sau practicilor acelor site-uri și este total exonerat de răspundere pentru eventualele daune sau infecții malware cauzate de accesarea lor.
              </li>
              <li>
                <strong>Forță Majoră și Cazul Fortuit:</strong> Administratorul nu va fi tras la răspundere pentru nefuncționarea, indisponibilitatea sau pierderea datelor cauzată de evenimente de forță majoră, cum ar fi: căderi majore ale centrelor de date (Vercel, Supabase, Cloudflare), atacuri cibernetice globale, pandemii, calamități naturale, avarii ale rețelelor de energie/internet sau modificări legislative restrictive.
              </li>
              <li>
                <strong>Absența Raporturilor de Muncă sau Parteneriat:</strong> Nicio prevedere din prezentul contract, și niciun act de contribuție voluntară pe site (postare de cod, articole, comentarii) nu creează o relație de muncă, un contract de furnizare servicii, o societate în participațiune, un parteneriat sau o agenție între utilizator și administratorul Reznex.
              </li>
              <li>
                <strong>Clauza de Divizibilitate (Severability):</strong> Dacă orice clauză din prezentul document va fi declarată de o instanță judecătorească competentă ca fiind nulă, nevalidă sau inaplicabilă, această nulitate nu va afecta valabilitatea celorlalte clauze, care vor rămâne în continuare în deplină vigoare și își vor produce efectele juridice.
              </li>
            </ul>
          </section>

          {/* CAPITOLUL 16 - NOU: COSTURI COMPONENTE, PREȚURI ORIENTATIVE ȘI LINK-URI DE ACHIZIȚIE */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <Briefcase className="h-4 w-4 text-gray-800 shrink-0" />
              <span>16. Lista Componentelor, Prețurile Estimative și Proveniența Materialelor (UGC)</span>
            </h2>
            <p>
              În cadrul publicării sau editării proiectelor tehnice, utilizatorii au posibilitatea opțională de a specifica lista componentelor hardware utilizate, furnizorul/magazinul de unde au fost achiziționate, precum și costul/prețul aferent acestora.
            </p>

            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 font-mono text-xs text-gray-700 space-y-3">
              <span className="font-bold uppercase block tracking-wide text-[10px] text-red-700">
                [EXONERARE PRIVIND PREȚURILE ȘI DISPONIBILITATEA COMPONENTELOR]:
              </span>
              <p>
                TOATE PREȚURILE, COSTURILE TOTALIZATE SAU INFORMAȚIILE DESPRE FURNIZORI AFISATE ÎN CADRUL PROIECTELOR AU CARACTER STRICT ORIENTATIV, ESTIMATIV ȘI INFORMATIV.
              </p>
              <p>
                PREȚUL AFIȘAT REFLECTĂ EXCLUSIV SUMA SPECIFICATĂ DE AUTOR LA MOMENTUL REDACTĂRII SAU ULTIMEI EDITĂRI A PROIECTULUI. ADMINISTRATORUL REZNEX NU GARANTEAZĂ CĂ ACELE PREȚURI MAI SUNT DE ACTUALITATE, EXACTE SAU DISPONIBILE ÎN MAGAZINELE RESPECTIVE.
              </p>
            </div>

            <p>
              Utilizarea și interpretarea datelor despre componente sunt supuse următoarelor reguli:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-xs">
              <li>
                <strong>Absența Ofertei Comerciale:</strong> Afișarea titlului unei componente, a prețului și a magazinului de achiziție NU constituie o ofertă comercială fermă, o listă oficială de prețuri sau o promisiune de vânzare din partea Reznex ori a autorului proiectului. Reznex nu vinde și nu intermediază vânzarea de componente hardware.
              </li>
              <li>
                <strong>Fluctuațiile de Piață:</strong> Prețurile componentelor electronice (microcontrolere, senzori, PCB-uri etc.) fluctuează constant în funcție de stocuri, curs valutar, taxe vamale, modificări ale furnizorilor terți sau promoții temporare.
              </li>
              <li>
                <strong>Răspunderea pentru Conținutul Generat de Utilizatori (UGC):</strong> Datele referitoare la prețuri și magazine sunt introduse direct de către utilizatorii platformei. Administratorul Reznex nu verifică manual bonurile, facturile sau exactitatea cifrelor introduse de membri și este total exonerat de orice răspundere pentru erori de dactilografiere, prețuri eronate sau reclame mascate introduse de terți.
              </li>
              <li>
                <strong>Lipsa Afilierii Directe:</strong> Menționarea numelui unui magazin sau furnizor de componente de către un utilizator nu implică existența unui parteneriat comercial, sponsorship sau legătură de afiliere contractuală între Reznex și magazinul respectiv, cu excepția cazului în care acest lucru este marcat în mod expres.
              </li>
            </ul>
          </section>
          
          {/* CAPITOLUL 17 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <ShieldAlert className="h-4 w-4 text-amber-500 shrink-0" />
              <span>17. Clauză Specială: Materiale de Securitate Cibernetică, Hardware & Dual-Use</span>
            </h2>
            <p>
              Toate resursele, articolele, scenariile practice, codul sursă și schemele electronice aferente secțiunii de <strong>Cybersecurity</strong> (inclusiv analizele privind atacurile de tip Wi-Fi Deauth, Man-in-the-Middle, BadUSB, DDoS, Phishing sau recepționarea semnalelor RF) sunt puse la dispoziție în regim <strong>exclusiv educațional, defensiv și de cercetare</strong>.
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs">
              <li>
                <strong>Natura Tehnologiilor cu Dublă Utilizare (Dual-Use):</strong> Utilizatorul ia la cunoștință faptul că conceptele și uneltele prezentate (ex: plăcile ESP32, dispozitivele BadUSB/Rubber Ducky, receptoarele RTL-SDR) au o natură neutră din punct de vedere tehnic. Ele sunt destinate înțelegerii mecanismelor de funcționare a rețelelor, identificării vulnerabilităților proprii și auditării defensive a sistemelor informatice personale (Ethical Hacking / Red Teaming autorizat).
              </li>
              <li>
                <strong>Absența Răspunderii pentru Utilizarea Abuzivă:</strong> Platforma Reznex, fondatorii și autorii materialelor nu își asumă nicio răspundere juridică, materială, civilă sau penală pentru acțiunile, daunele materiale sau prejudiciile de securitate provocate de utilizatori care aplică informațiile prezentate în afara unui mediu izolat de testare sau fără acordul explicit al proprietarului de rețea.
              </li>
              <li>
                <strong>Obligația Absolută de Autorizare Prealabilă:</strong> Interceptarea traficului de date, blocarea semnalelor de rețea, clonarea accesului radio sau executarea de scripturi dăunătoare pe echipamente care nu aparțin utilizatorului este strict interzisă. Utilizarea acestor tehnici este permisă doar în medii de laborator proprii (ex: rețeaua personală de acasă) sau pe baza unui acord contractual scris (Penetration Testing Agreement).
              </li>
              <li>
                <strong>Încălcarea Cadrului Legal Național și European:</strong> Utilizatorul este avertizat de mod explicit că utilizarea neautorizată a uneltelor și tehnicilor descrise pe Reznex atrage răspunderea penală conform <strong>Legii nr. 161/2003</strong> și <strong>Codului Penal Român</strong> (Titlul VII):
                <ul className="list-[circle] pl-5 mt-1 space-y-1 text-[11px] text-gray-600">
                  <li><strong>Art. 360 Cod Penal:</strong> Accesul ilegal la un sistem informatic (pedeapsă cu închisoare de la 3 luni la 3 ani sau amendă).</li>
                  <li><strong>Art. 361 Cod Penal:</strong> Interceptarea ilegală a unei transmisii de date informatice (pedeapsă cu închisoare de la 1 la 5 ani).</li>
                  <li><strong>Art. 362 Cod Penal:</strong> Alterarea integrității datelor informatice (pedeapsă cu închisoare de la 1 la 5 ani).</li>
                  <li><strong>Art. 363 Cod Penal:</strong> Perturbarea funcționării sistemelor informatice (inclusiv atacuri DDoS sau Deautentificare Wi-Fi – pedeapsă cu închisoare de la 2 la 7 ani).</li>
                  <li><strong>Art. 365 Cod Penal:</strong> Operațiuni ilegale cu dispozitive sau programe informatice concepute sau adaptate în scopul comiterii de atacuri (pedeapsă cu închisoare de la 3 luni la 2 ani sau amendă).</li>
                </ul>
              </li>
              <li>
                <strong>Aliniere la Directivele UE și NIS2:</strong> Toate materialele sunt redactate în conformitate cu dispozițiile <em>Directivei 2013/40/UE</em> privind atacurile împotriva sistemelor informatice și sprijină principiile de reziliență cibernetică promovate de <em>Directiva (UE) 2022/2555 (NIS2)</em>. Reznex activează strict ca mediu de informare și nu oferă sprijin tehnic, servicii sau asistență pentru desfășurarea de atacuri cibernetice neautorizate.
              </li>
            </ul>
          </section>
{/* CAPITOLUL 18 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <ShieldAlert className="h-4 w-4 text-amber-500 shrink-0" />
              <span>18. Politica de Conținut: Secțiunea Memes și Toleranță Zero pentru Materiale Explicite</span>
            </h2>
            <p>
              Secțiunea <strong>Memes</strong> este destinată exclusiv divertismentului și umorului specific comunității tehnice, de hardware, programare și radioamatorism. Încărcarea, distribuirea sau promovarea de conținut care încalcă bunele moravuri sau normele legale este strict interzisă.
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs">
              <li>
                <strong>Protecție Antivirală și Anti-NSFW:</strong> Platforma Reznex utilizează sisteme automate și manuale de filtrare și securitate împotriva materialelor de tip NSFW (Not Safe For Work), a imaginilor cu caracter explicit, violent, pornografic, discriminatoriu sau ofensator.
              </li>
              <li>
                <strong>Toleranță Zero și Suspendare Definitivă:</strong> În cazul în care un utilizator încarcă sau încearcă să publice imagini explicite, ilegale sau interzise, contul acestuia va fi <strong>suspendat definitiv</strong> în cel mai scurt timp posibil, fără a fi necesară o avertizare prealabilă.
              </li>
              <li>
                <strong>Interdicție Permanentă (IP/Identitate):</strong> Măsura de suspendare se aplică în regim de toleranță zero. Orice încercare ulterioară a utilizatorului sancționat de a reveni pe platformă sub o altă denumire, prin crearea unui cont nou sau prin ocolirea sancțiunilor va duce la ștergerea automată a oricăror conturi asociate.
              </li>
              <li>
                <strong>Sesizări și Raportare:</strong> Orice sesizare, plângere sau raportare cu privire la conținutul neadecvat, abuzuri sau încălcări ale regulilor din secțiunea Memes se va face exclusiv prin intermediul paginii oficiale de{" "}
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900/5 hover:bg-amber-500/10 text-zinc-900 hover:text-amber-600 text-[11px] font-black transition-all duration-300 border border-zinc-900/10 hover:border-amber-500/30 shadow-2xs backdrop-blur-xs align-middle"
                >
                  <span>Contact</span>
                  <ArrowUpRight size={11} className="stroke-[2.5]" />
                </Link>
              </li>
            </ul>
          </section>
          
{/* CAPITOLUL 19 */}
<section className="space-y-3">
  <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
    <Home className="h-4 w-4 text-cyan-500 shrink-0" />
    <span>19. Utilizarea Secțiunii Smart Home, Măsuri de Siguranță și Diplome Simbolice</span>
  </h2>
  <p>
    Secțiunea <strong>Smart Home</strong> și modulele practice aferente sunt destinate exclusiv scopurilor educaționale, de învățare și dezvoltare personală. Implementarea soluțiilor hardware, a automatizărilor și lucrul cu instalațiile electrice necesită atenție sporită și respectarea strictă a normelor de siguranță.
  </p>
  <ul className="list-disc pl-5 space-y-1.5 text-xs">
    <li>
      <strong>Siguranță Electrică și Declinarea Responsabilității:</strong> Toate tutorialele, ghidurile și schemele din modulele Smart Home (inclusiv instalarea de relee în doze, senzori sau modificări la rețeaua electrică) au caracter informativ. Lucrul cu tensiuni periculoase (230V) prezintă risc de <strong>electrocutare, scurtcircuit sau incendiu</strong>. Utilizatorii sunt unicii responsabili pentru propria siguranță; platforma Reznex nu își asumă nicio răspundere legală sau materială pentru daune provocate echipamentelor, bunurilor sau sănătății.
    </li>
    <li>
      <strong>Lucrul în Condiții de Siguranță:</strong> Se recomandă cu fermitate ca orice intervenție la rețeaua electrică de înaltă tensiune să fie efectuată doar după întreruperea alimentării de la tabloul general sau, după caz, de către un electrician autorizat ANRE.
    </li>
    <li>
      <strong>Natura Diplomei / Certificatului de Finalizare:</strong> Diploma sau certificatul oferit la finalizarea celor 10 module Smart Home reprezintă un <strong>cadou simbolic și o recunoaștere morală</strong> oferită de comunitatea Reznex pentru parcurgerea conținutului educațional. Aceasta nu reprezintă o diplomă acreditată de stat, o certificare profesională sau o calificare oficială în domeniul instalațiilor electrice ori automatizărilor.
    </li>
    <li>
      <strong>Preluarea și Reutilizarea Materialelor:</strong> Materialele didactice, ghidurile și resursele pot fi preluate, distribuite sau folosite în alte materiale/proiecte, cu condiția obligatorie de a include <strong>credite directe și mențiunea clară către platforma Reznex</strong> (cu link direct către <a href="https://www.reznex.ro/" target="_blank" rel="noopener noreferrer" className="underline font-semibold hover:text-cyan-600">https://www.reznex.ro/</a>) și notificarea în prealabil prin adresa de e-mail <a href="mailto:contact@reznex.ro" className="underline font-semibold hover:text-cyan-600">contact@reznex.ro</a> sau prin intermediul paginii de{" "}
      <Link
        href="/contact"
        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900/5 hover:bg-cyan-500/10 text-zinc-900 hover:text-cyan-600 text-[11px] font-black transition-all duration-300 border border-zinc-900/10 hover:border-cyan-500/30 shadow-2xs backdrop-blur-xs align-middle"
      >
        <span>Contact</span>
        <ArrowUpRight size={11} className="stroke-[2.5]" />
      </Link>
    </li>
  </ul>
</section>
{/* CAPITOLUL 20 - NOU: LINK-URI EXTERNE, DEZVĂLUIRE AFILIERE (AFFILIATE DISCLOSURE) ȘI INTEGRITATEA TRIMITERILOR COMERCIALE */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <ExternalLink className="h-4 w-4 text-gray-800 shrink-0" />
              <span>20. Politica Link-urilor Externe, Transparența Afilierii și Siguranța Trimiterilor Terțe</span>
            </h2>
            <p>
              În cadrul articolelor, proiectelor hardware sau comentariilor, pot exista legături hipertext (hyperlinks) către site-uri terțe (magazine de componente, depozite de cod, fișe tehnice / datasheets sau documentații externe).
            </p>

            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 font-mono text-xs text-gray-700 space-y-3">
              <span className="font-bold uppercase block tracking-wide text-[10px] text-amber-700">
                [DEZVĂLUIRE PRIVIND AFILIEREA ȘI RESPONSABILITATEA REDIRECȚIONĂRILOR (DISCLOSURE)]:
              </span>
              <p>
                REZNEX NU GARANTEAZĂ, NU APROBĂ ȘI NU ÎȘI ASUMĂ RESPONSABILITATEA PENTRU CONȚINUTUL, POLITICILE DE CONFIDENȚIALITATE, SECURITATEA CIBERNETICĂ SAU PRACTICILE COMERCIALE ALE SITE-URILOR TERȚE SPRE CARE EXISTĂ LINK-URI PE PLATFORMĂ.
              </p>
              <p>
                ACCESAREA ORICĂRUI LINK EXTERN SE FACE PE PROPRIUL RISC AL UTILIZATORULUI. REZNEX NU ESTE PARTE ÎN NICIO TRANZACȚIE SAU CONTRACT ÎNCHEIAT ÎNTRE UTILIZATOR ȘI MAGAZINELE SAU PLATFORMELE REDIRECȚIONATE.
              </p>
            </div>

            <p>
              Ghidul de conduită privind trimiterile externe și politica de marketing afiliat sunt guvernate de următoarele reguli stricte:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-xs">
              <li>
                <strong>Transparența Link-urilor de Afiliere (Conform Directivelor UE privind Practicile Comerciale):</strong> În situația în care un link inclus de administrator în cadrul unui articol conține un cod de afiliat (prin care Reznex poate primi un mic comision la o eventuală achiziție, fără niciun cost suplimentar pentru utilizator), acest lucru va fi marcat explicit și lizibil în proximitatea link-ului (ex: <em>[Link Afiliat]</em>, <em>[Ad]</em> sau prin notă explicativă dedicată).
              </li>
              <li>
                <strong>Interdicția Link-urilor Spam/Afiliate introduse de Utilizatori:</strong> Membrilor comunității le este strict interzisă introducerea de link-uri de afiliere personale, link-uri de redirecționare mascată (shorteners obscure), reclame comerciale sau campanii SEO de tip "backlink spam" în descrierea proiectelor sau în comentarii. Administratorul își rezervă dreptul de a stripa (elimina) codurile de urmărire/afiliere sau de a șterge complet postarea.
              </li>
              <li>
                <strong>Securitatea Trimiterilor (Anti-Malware & Phishing):</strong> Reznex depune eforturi rezonabile pentru a bloca trimiterile către domenii malițioase. Cu toate acestea, din cauza dinamicii domeniilor de internet, Reznex nu poate fi tras la răspundere dacă un link terț extern este compromis ulterior, reorientat către conținut de tip phishing sau infectat cu software dăunător.
              </li>
              <li>
                <strong>Integritatea Fișelor Tehnice (Datasheets) și Licențelor Externe:</strong> Orice link către fișe tehnice ale producătorilor (TI, Microchip, STMicroelectronics etc.) are scop exclusiv de documentare tehnică. Reznex nu pretinde niciun drept de proprietate asupra mărcilor, schemelor sau documentațiilor oficiale aparținând respectivelor companii terțe.
              </li>
            </ul>
          </section>
          {/* CAPITOLUL 21 - NOU: CURSUL EDUCAȚIONAL RFID & NFC, EXONERAREA DE RĂSPUNDERE ȘI STATUTUL DIPLOMEI SIMBOLICE */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <GraduationCap className="h-4 w-4 text-gray-800 shrink-0" />
              <span>21. Cursul Educațional RFID & NFC, Exonerarea de Răspundere și Statutul Diplomei Simbolice</span>
            </h2>
            <p>
              Toate resursele, ghidurile, lecțiile text, analizele de protocoale radio și demonstrațiile tehnice prezentate în cadrul Cursului RFID & NFC Architecture (și în secțiunile conexe de Cybersecurity / Smart Home) sunt create și puse la dispoziție în scop exclusiv educațional, informativ și de conștientizare privind securitatea cibernetică.
            </p>

            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 font-mono text-xs text-gray-700 space-y-3">
              <span className="font-bold uppercase block tracking-wide text-[10px] text-red-700">
                [EXONERARE PRIVIND SCOPUL EDUCAȚIONAL ȘI STATUTUL DIPLOMEI]:
              </span>
              <p>
                TOATE INFORMAȚIILE, SCHEMELE TEHNICE, EXEMPLELE DE CLONARE, ANALIZA VULNERABILITĂȚILOR (EX. MIFARE CLASSIC, CRYPTO1, RELAY ATTACKS) ȘI METODELE DE AUDIT HARDWARE AU CARACTER STRICT DEMONSTRATIV, TEORETIC ȘI DIDACTIC (WHITE-HAT / DEFENSIVE SECURITY).
              </p>
              <p>
                DIPLOMA / CERTIFICATUL DE ABSOLVIRE ÎN FORMAT PDF GENERAT AUTOMAT LA FINALUL CURSULUI REPREZINTĂ UN CADOU ONOARIC ȘI O CONFIRMARE RECOMPENSATORIE STRICT SIMBOLICĂ A PARCURGERII MATERIALELOR TEXT DE PE PLATFORMĂ. DIPLOMA NU ARE VALOARE JURIDICĂ, NU CONSTITUIE O DIPLOMĂ DE STAT, NU ESTE ACREDITATĂ DE MINISTERUL EDUCAȚIEI, ANCOM SAU DE ALTE INSTITUȚII OFICIALE ȘI NU ATESTĂ O CALIFICARE PROFESIONALĂ RECUNOSCUTĂ LEGAL.
              </p>
            </div>

            <p>
              Parcurgerea materialelor educaționale și utilizarea diplomei simbolic generate pe Reznex sunt supuse următoarelor condiții imperative:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-xs">
              <li>
                <strong>Absența Acreditării Oficiale:</strong> Certificatul PDF descărcabil este o atestare simbolică internă oferită de Reznex ca bonus/cadou pentru parcurgerea modulelor. Utilizatorul înțelege și acceptă că acest document nu poate fi folosit ca calificare profesională oficială în raport cu angajatorii, autoritățile de stat sau instituțiile de învățământ acreditate.
              </li>
              <li>
                <strong>Utilizare Etică și Legală (Ethical Hacking):</strong> Informațiile despre modul de funcționare și vulnerabilitățile tagurilor RFID/NFC sunt destinate înțelegerii arhitecturii de protecție și securizării propriilor sisteme. Este strict interzisă utilizarea cunoștințelor dobândite pentru clonarea neautorizată a cartelelor terților, accesul ilegal în spații private, alterarea sistemelor de control acces sau orice altă activitate infracțională.
              </li>
              <li>
                <strong>Absența Răspunderii pentru Utilizarea Abuzivă:</strong> Administratorul Reznex nu poartă nicio răspundere legală, materială sau penală pentru acțiunile ilegale, daunele materiale sau prejudiciile cauzate de utilizatorii care încearcă să replice sau să aplice abuziv metodele prezentate în curs pe echipamente sau proprietăți care nu le aparțin.
              </li>
              <li>
                <strong>Responsabilitatea Privind Echipamentele Hardware:</strong> Utilizarea uneltelor de audit radio sau emulare (cum ar fi Flipper Zero, Proxmark3, cititoare USB sau plăci ESP32) se face pe propria răspundere a utilizatorului, acesta având obligația de a respecta legislația națională și europeană privind spectrul radio și proprietatea privată.
              </li>
              <li>
                <strong>Natura Cadourilor și Bonusurilor de Final:</strong> Eventualele cadouri, materiale descărcabile, diplome simbolice sau resurse oferite la finalizarea cursului reprezintă atenții acordate gratuit din partea Reznex și pot fi modificate, actualizate sau retrase oricând fără o notificare prealabilă și fără a crea obligații contractuale.
              </li>
            </ul>
          </section>

{/* CAPITOLUL 21 - NOU: CURSURI ONLINE, MATERIALE EDUCAȚIONALE ȘI CERTIFICATE SIMBOLICE */}
<section className="space-y-3">
  <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
    <GraduationCap className="h-4 w-4 text-gray-800 shrink-0" />
    <span>21.1. Cursurile Educaționale (RFID), Materialele Didactice și Certificatele Fără Valoare Oficială</span>
  </h2>
  <p>
    Platforma Reznex pune la dispoziția utilizatorilor module de învățare și cursuri tehnice interactive (cum ar fi cursul dedicat tehnologiei RFID). Accesarea și parcurgerea acestor materiale sunt destinate exclusiv dezvoltării personale, stimulării pasiunii pentru electronică și scopurilor informativ-educaționale.
  </p>

  <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 font-mono text-xs text-gray-700 space-y-3">
    <span className="font-bold uppercase block tracking-wide text-[10px] text-amber-700">
      [DISCLAIMER PRIVIND CARACTERUL EDUCAȚIONAL ȘI DIPLOMELE SIMBOLICE]:
    </span>
    <p>
      TOATE MATERIALELE DIN CADRUL CURSURILOR (INCLUSIV CURSUL RFID) AU CARACTER STRICT INFORMATIV ȘI EDUCAȚIONAL. ACESTEA NU CONSTITUIE FORMARE PROFESIONALĂ ACREDITATĂ.
    </p>
    <p>
      DIPLOMA SAU CERTIFICATUL DE FINALIZARE GENERAT DE PLATFORMĂ REPREZINTĂ EXCLUSIV UN CADOU SIMBOLIC, O CONFIRMARE A PARCURGERII MATERIALULUI ȘI NU ARE NICIO VALOARE ACADEMICĂ, JURIDICĂ SAU OFICIALĂ.
    </p>
  </div>

  <p>
    Parcurgerea cursurilor și utilizarea certificatelor acordate se supun următoarelor condiții:
  </p>
  <ul className="list-disc pl-5 space-y-2 text-xs">
    <li>
      <strong>Caracter Informativ și Didactic:</strong> Informațiile prezentate în cursuri (scheme, explicații teoretice, exemple de cod) sunt structurate pentru învățare individuală. Administratorul Reznex nu garantează că aplicarea acestor cunoștințe în medii industriale sau comerciale este lipsită de riscuri sau adecvată fără o certificare profesională prealabilă.
    </li>
    <li>
      <strong>Lipsa Acreditării Statale sau Academice:</strong> Cursurile oferite pe platformă nu sunt acreditate de Ministerul Educației, Ministerul Muncii sau de alte organisme naționale ori internaționale de calificare profesională. Platforma Reznex nu este o instituție de învățământ acreditată.
    </li>
    <li>
      <strong>Valoarea Certificatei/Diplomei:</strong> Certificatele sau diplomele obținute în urma completării modulelor de curs (ex. Cursul RFID) au un caracter pur simbolic, fiind concepute ca o recompensă digitală și un element de motivare (gamification). Acestea nu atestă o calificare profesională, nu pot fi folosite pentru echivalarea de studii și nu au valoare juridică în fața angajatorilor sau a instituțiilor publice.
    </li>
    <li>
      <strong>Exonerarea de Răspundere pentru Implementare:</strong> Reznex nu își asumă răspunderea pentru eventualele pagube materiale, defecțiuni de componente sau prejudicii cauzate de punerea în practică incorectă a experimentelor, codurilor sau schemelor prezentate în cadrul cursurilor.
    </li>
  </ul>
</section>


          {/* CAPITOLUL 22 - NOU: ANTENE, FOTOGRAFIA DE TEREN ȘI OBIECTIVE STRATEGIC/MILITARE */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <StrategicAntennaShieldIcon className="h-4 w-4 text-red-700 shrink-0" />
              <span>
                22. Fotografia de Teren, Antenele Radio și Interdicția Fotografierii Obiectivelor Strategice sau Militare
              </span>
            </h2>

            <p>
              Secțiunea dedicată antenelor și infrastructurilor radio din cadrul platformei Reznex are un scop strict tehnic, didactic și educativ, adresat exclusiv comunității de radioamatori și pasionaților de inginerie RF.
            </p>

            <div className="bg-red-50/80 border border-red-200/80 rounded-xl p-4 font-mono text-xs text-red-950 space-y-3 shadow-xs">
              <span className="font-bold uppercase block tracking-wide text-[10px] text-red-700 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
                [INTERDICȚIE STRICTĂ PRIVIND OBIECTIVELE MILITARE ȘI STRATEGICE]:
              </span>
              <p className="font-extrabold uppercase">
                REZNEX INTERZICE CU DESĂVÂRȘIRE FOTOGRAFIEREA, FILMAREA, HARTA RASTER SAU PUBLICAREA PE PLATFORMĂ A ORICĂROR MATERIALE REPREZENTÂND ANTENE, TURNURI RF, STAȚII DE RADIONAVIGAȚIE SAU ECHIPAMENTE AFLATE ÎN CADRUL SAU ÎN STRUCTURA BAZELOR MILITARE, UNITĂȚILOR DE APĂRARE SAU OBIECTIVELOR STRATEGICE ALE STATULUI.
              </p>
              <p className="text-[11px] font-semibold text-red-900">
                Reznex nu susține, nu încurajează și dezavuează ferm orice încercare de culegere nedestinată de date vizuale sau geospațiale aferente infrastructurilor de siguranță națională.
              </p>
            </div>

            <p>
              Utilizatorii care încarcă fotografii, coordonate sau specificații privind antene radio își asumă integral responsabilitatea legală, cu respectarea strictă a următoarelor dispoziții:
            </p>

            <ul className="list-disc pl-5 space-y-2 text-xs text-gray-700">
              <li>
                <strong>Cadrul Legal Aplicabil în România:</strong> Utilizatorul este direct răspunzător de respectarea prevederilor <strong>Legii nr. 182/2002</strong> privind protecția informațiilor clasificate, ale <strong>Legii nr. 45/2023</strong> privind apărarea națională, ale <strong>Legii nr. 59/2006</strong> privind securitatea infrastructurilor critice, precum și ale <strong>Art. 403 din Codul Penal</strong> (Informații secrete de stat) și <strong>Art. 136 din Legea nr. 297/2018</strong> (Codul Aerian), referitoare la interdicția fotografierii infrastructurilor aeronautice sau de apărare fără autorizație prealabilă.
              </li>
              <li>
                <strong>Exclusivitatea Spațiului Public și Civil:</strong> Sunt permise doar imaginile și datele referitoare la echipamente radio cu caracter strict civil: stații portabile SOTA/POTA, antene directive Yagi/Dipol de construcție proprie, sisteme comerciale de radioamatori (ex. QO-100) sau turnuri de telecomunicații civile accesibile publicului larg fără restricții de securitate.
              </li>
              <li>
                <strong>Eliminarea Imediată și Raportarea la Autorități:</strong> Reznex își rezervă dreptul de a șterge direct, fără preaviz, orice postare ce conține cadre vizuale din interiorul sau proximitatea zonelor de protecție militară (marcate conform legii cu indicatoare de interdicție) și de a transmite datele de identificare ale utilizatorului organelor de urmărire penală sau instituțiilor de siguranță națională, la solicitarea oficială a acestora.
              </li>
              <li>
                <strong>Exonerarea Totală a Platformei (UGC):</strong> Conținutul media este generat în întregime de utilizatori (User Generated Content). Administratorul Reznex nu efectuează inspecții fizice în teren pentru veridicitatea zonelor și nu poate fi tras la răspundere juridică, civilă sau penală pentru faptele ilicite ale utilizatorilor care încalcă regimul zonelor militare sau de siguranță publică.
              </li>
            </ul>
          </section>


          {/* CAPITOLUL 23 */}
          <section className="space-y-3 pt-4">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <FileText className="h-4 w-4 text-gray-700 shrink-0" />
              <span>23. Soluționarea Neînțelegerilor și Legea Aplicabilă</span>
            </h2>
            <p>
              Prezenții termeni sunt guvernați de legislația materială și procesuală în vigoare pe teritoriul României. Orice neînțelegere, dispută sau reclamație apărută în legătură cu utilizarea site-ului, conținutul lui sau funcționarea comunității va fi analizată și rezolvată pe cale amiabilă, prin intermediul unei comunicări civilizate.
            </p>

            <div className="mt-4 rounded-xl border border-gray-200 bg-gray-50/80 p-4 space-y-2">
              <p className="text-xs font-bold text-gray-900 flex items-center gap-2">
                <Mail className="h-4 w-4 text-gray-700" />
                <span>Canale oficiale de suport și sesizări:</span>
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

        </div>
     </main>

      {/* FOOTER */}
      <Footer /> 
    </div>
  );
}