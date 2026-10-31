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
import legalHero from "../legal-hero.module.css";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useLocale, useTranslations } from "@/context/LocaleContext";
import { 
  Shield, 
  Scale, 
  AlertTriangle, 
  UserX, 
  Copyright, 
  MessageSquare, 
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
  const { locale } = useLocale();
  const en = locale === "en";
  const tr = (ro: string, english: string) => en ? english : ro;
  const dataActualizare = en ? "October 31, 2026" : t("terms.updatedValue", "31 octombrie 2026");

  return (
    <div className="min-h-screen bg-white dark:bg-[#121215] text-gray-900 dark:text-white dark:text-zinc-100 selection:bg-gray-100 pb-32">
      <Navbar />

      <main className="relative overflow-hidden">
        {/* HERO HEADER */}
        <section className={`${legalHero.hero} px-6 pt-20 pb-12 text-center lg:px-8`}>
          <div className="mx-auto max-w-[900px]">
            <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-500 dark:text-zinc-400 mb-4 dark:bg-zinc-800">
              <Scale className="h-4 w-4 text-gray-700 dark:text-zinc-300" />
            </div>
            
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white dark:text-white sm:text-4xl">
              {tr(t("terms.title", "Termeni și Condiții Contractuale"), "Terms and Conditions")}
            </h1>
            
            <p className="mx-auto mt-3 max-w-2xl text-sm text-gray-500 dark:text-zinc-400">
              {t("legal.review.intro", "Acest document explică regulile de utilizare Reznex. Crearea contului și utilizarea funcțiilor care cer acceptarea termenilor presupun acordul cu regulile aplicabile. Simpla navigare nu reprezintă consimțământ pentru analize, newsletter sau alte prelucrări opționale.")}
            </p>

            <p className="mt-2 text-xs text-gray-400">
              {tr(t("terms.updated", "Ultima actualizare"), "Last updated")}: {dataActualizare}
            </p>
          </div>
        </section>

        {/* CONȚINUT DOCUMENT */}
        <div className="mx-auto max-w-[780px] px-6 mt-16 text-sm text-gray-600 dark:text-zinc-400 leading-relaxed space-y-10">
          <p className="rounded-xl border border-gray-200 dark:border-white/[0.08] p-4 text-sm font-medium">
            {t("legal.review.liability", "Toate limitările de răspundere din acest document se aplică numai în măsura permisă de lege. Nu exclud răspunderea pentru intenție, culpă gravă sau prejudicii aduse vieții, sănătății ori integrității pentru care legea nu permite excluderea, obligațiile GDPR sau alte drepturi imperative. Această regulă prevalează asupra oricărei formulări generale de exonerare din secțiunile tehnice.")}
          </p>
          
          {/* AVERTISMENT OBLIGATORIU */}
          <div className="p-5 rounded-xl border border-red-100 bg-red-50/30 text-red-950 text-xs leading-relaxed space-y-2 dark:border-red-400/25 dark:bg-red-950/30 dark:text-red-300 ">
            <p className="font-bold uppercase tracking-wider flex items-center gap-1.5 text-red-800 dark:text-red-300 ">
              <AlertTriangle className="h-4 w-4 shrink-0 text-red-700 dark:text-red-300 " />
              <span>{tr(t("terms.warning", "Avertisment privind caracterul obligatoriu:"), "Important: these terms are binding")}</span>
            </p>
            <p>
              {t("legal.review.acceptance", "Acceptarea termenilor este distinctă de consimțământul GDPR. Puteți refuza analizele și newsletterul fără a pierde accesul la funcțiile esențiale. Nicio clauză nu înlătură drepturile imperative prevăzute de lege.")}
            </p>
          </div>

          {/* CAPITOLUL 1 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-white/[0.08] pb-2">
              <Shield className="h-4 w-4 text-gray-800 shrink-0 dark:text-zinc-200" />
              <span>{tr(t("terms.section1", "1. Statutul Juridic al Administratorului și Lipsa Activității Comerciale"), "1. Operator status and non-commercial activity")}</span>
            </h2>
            <p>
              {t("legal.review.operatorIntro", "Reznex este un proiect educațional independent administrat de Petru Hârjabă, România. Contact: contact@reznex.ro. Regulile se aplică funcțiilor efectiv utilizate, cu respectarea drepturilor prevăzute de lege.")}
            </p>
            <p>
              {t("legal.review.nonCommercial", "Accesul la Reznex este gratuit; potrivit administratorului, proiectul nu generează venituri, nu solicită donații și nu furnizează servicii plătite. Unele colaborări sunt prin barter sau ajutor reciproc. Aceste colaborări trebuie prezentate transparent; gratuitatea nu stabilește singură încadrarea juridică a activității.")}
            </p>
            <p>
              {t("legal.review.consumer", "Încadrarea juridică a serviciului depinde de activitatea efectivă, nu doar de caracterul gratuit sau de statutul de persoană fizică al administratorului. Dacă sunt îndeplinite condițiile legale pentru protecția consumatorilor, drepturile respective și competența autorităților nu sunt excluse prin acești termeni.")}
            </p>
          </section>

         {/* CAPITOLUL 2 - AI SPECIFIC & EU AI ACT */}
<section className="space-y-3">
  <h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-white/[0.08] pb-2">
    <Bot className="h-4 w-4 text-emerald-600 shrink-0 dark:text-emerald-300 " />
    <span>{tr("2. Prelucrarea și Stocarea Datelor în Cadrul Serviciilor AI („RezAI”) & Conformitatea EU AI Act", "2. AI services (RezAI), data storage, and the EU AI Act")}</span>
  </h2>
  <p>
    {en ? <>Reznex includes features powered by artificial intelligence models, such as the <strong>RezAI</strong> assistant, to help users understand technical schematics, perform RF calculations, generate code, and get technical support.</> : <>Platforma Reznex integrează funcționalități bazate pe modele de Inteligență Artificială (cum ar fi asistentul virtual <strong>RezAI</strong>) pentru a asista utilizatorii în înțelegerea schemelor tehnice, calculul RF, generarea de cod și suportul tehnic.</>}
  </p>
  <div className="bg-gray-50 dark:bg-[#18181b] border border-gray-200 dark:border-white/[0.08] rounded-xl p-4 text-xs space-y-2 text-gray-700 dark:text-zinc-300">
    <p className="font-bold text-gray-900 dark:text-white uppercase tracking-wide text-[10px]">
      {tr("[TRANSPARENȚĂ, STOCARE ȘI PROTECȚIA DATELOR ÎN REZAI — ART. 50 EU AI ACT & GDPR]:", "[REZAI TRANSPARENCY, STORAGE & DATA PROTECTION — EU AI ACT ARTICLE 50 & GDPR]:")}
    </p>
    <ul className="list-disc pl-5 space-y-2">
      <li>
        {en ? <><strong>AI-generated content notice:</strong> Under Regulation (EU) 2024/1689 (the EU AI Act), you are interacting with an automated AI system. Its responses are synthetic content for informational and educational purposes only.</> : <><strong>Notificare privind conținutul generat de AI:</strong> În conformitate cu Regulamentul (UE) 2024/1689 (EU AI Act), vă informăm că interacționați cu un sistem de inteligență artificială automatizat, iar răspunsurile generate reprezintă conținut sintetic cu rol exclusiv consultativ și educațional.</>}
      </li>
      <li>
        {en ? <><strong>Chat history storage:</strong> To let you review past conversations, maintain session continuity, moderate security, and prevent abuse, prompts and AI responses are stored in our secured Supabase database and associated with your account.</> : <><strong>Stocarea istoricului de chat (Database Logging):</strong> Pentru a vă oferi posibilitatea de a revedea conversațiile anterioare, pentru asigurarea continuității sesiunilor, moderarea securității și prevenirea abuzurilor, mesajele transmise (prompts) și răspunsurile generate de AI sunt stocate în baza noastră de date securizată (Supabase), fiind asociate contului dumneavoastră.</>}
      </li>
      <li>
        {t("legal.review.aiTransfer", "Procesarea AI: solicitările sunt transmise prin serviciul API llmapi.ai; conținutul transmis poate include mesajul curent, istoricul conversației și contextul necesar răspunsului. Modelele disponibile depind de configurația serviciului. Evitați transmiterea datelor sensibile sau confidențiale.")}
      </li>
      <li>
        {t("legal.review.aiTraining", "LLM API Inc. declară că nu folosește conținutul pentru antrenare și nu îl păstrează implicit, dar poate păstra metadate și conținut dacă este activat All Data Mode. Pentru RezAI, furnizorul de model indicat de operator este OpenAI. Regulile din aval și setările contractuale trebuie verificate separat; nu promitem absența oricărei păstrări a datelor.")}
      </li>
      <li>
        {t("legal.review.aiErasure", "Ștergerea conversațiilor: puteți șterge sesiunile de chat sau solicita ștergerea datelor asociate. Se aplică limitele legale ale dreptului la ștergere și ciclurile de păstrare ale copiilor de siguranță și furnizorilor; nu garantăm ștergerea instantanee din toate sistemele externe.")}
      </li>
      <li>
        {t("legal.review.confidential", "Nu introduceți parole, chei API, documente de identitate, date medicale, date bancare sau informații confidențiale ale altor persoane în funcțiile AI. Această recomandare nu înlătură obligațiile legale ale operatorului privind protecția datelor.")}
      </li>
    </ul>
  </div>
</section>
        {/* CAPITOLUL 3 - SERVICII AI */}
<section className="space-y-3">
  <h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-white/[0.08] pb-2">
    <Bot className="h-4 w-4 text-gray-800 shrink-0 dark:text-zinc-200" />
    <span>{tr("3. Serviciile AI, Stocarea Istoricului de Chat și Confidențialitatea Datelor", "3. AI services, chat history, and data privacy")}</span>
  </h2>
  <p>
    {en ? <>Reznex uses <strong>artificial intelligence (AI)</strong> tools and assistants to help users understand technical documentation, generate code, and troubleshoot electrical engineering problems.</> : <>Platforma Reznex integrează instrumente și asistenți bazați pe modele de <strong>Inteligență Artificială (AI)</strong> pentru a sprijini utilizatorii în înțelegerea documentației tehnice, generarea de cod sau rezolvarea de probleme electrotehnice.</>}
  </p>
  
  <div className="p-3 rounded-lg border border-blue-100 bg-blue-50/50 text-blue-900 text-xs leading-relaxed space-y-1 dark:border-blue-400/25 dark:bg-blue-950/30 dark:text-blue-300 ">
    <p className="font-bold">
      {tr("Notă obligatorie de transparență (Conform Art. 50 din EU AI Act / Regulamentul UE 2024/1689):", "Transparency notice (EU AI Act Article 50 / Regulation (EU) 2024/1689):")}
    </p>
    <p>
      {tr("Utilizatorii sunt informați în mod expres că interacțiunile din cadrul secțiunilor de chat, asistență tehnică sau generare de cod sunt intermediate direct și automatizat de către un sistem de Inteligență Artificială și nu constituie un dialog cu o persoană umană.", "Chat, technical support, and code-generation interactions are handled automatically by an AI system; you are not speaking with a human.")}
    </p>
  </div>

  <p>
    {tr("Clauze privind stocarea datelor, utilizarea și exonerarea sistemului AI:", "AI data storage, use, and limitations:")}
  </p>
  <ul className="list-disc pl-5 space-y-2 text-xs">
    <li>
      {tr("Stocarea istoricului de conversație (Logging & Storage): Pentru a asigura funcționarea tehnică a chat-ului, prevenirea abuzurilor de securitate și moderarea conținutului, mesajele transmise către AI și răspunsurile generate de acesta sunt stocate în baza de date securizată a platformei (asociate ID-ului dvs. de utilizator).", "Chat history storage: To operate the chat, prevent abuse, and moderate content, messages sent to AI and its responses are stored in the platform's secure database and associated with your user ID.")}
    </li>
    <li>
      {t("legal.review.erasure", "Ștergerea istoricului: puteți solicita ștergerea conversațiilor și a contului. Dreptul la ștergere se exercită în condițiile GDPR; pot exista excepții legale și copii de siguranță cu acces restricționat până la expirarea ciclului lor de păstrare. Ștergerea din aplicație nu dovedește automat ștergerea copiilor deținute de furnizori.")}
    </li>
    <li>
      {tr("Natura răspunsurilor: Răspunsurile și fragmentele de cod generate de AI au caracter pur informativ și experimental. Acestea NU constituie consultanță tehnică, inginerească sau de securitate profesională.", "Nature of responses: AI-generated answers and code are for informational and experimental purposes only. They are not professional technical, engineering, or security advice.")}
    </li>
    <li>
      {tr("Erori și „halucinații” AI: Modelele generative pot produce erori sau recomandări de conexiuni electrice greșite. Utilizatorul are obligația de a verifica independent orice schemă sau cod înainte de încărcarea pe un hardware fizic.", "AI errors and hallucinations: Generative models can make mistakes, including unsafe wiring suggestions. You must independently verify every schematic and code sample before using it on physical hardware.")}
    </li>
    <li>
      {t("legal.review.confidential2", "Nu transmiteți date sensibile sau secrete în conversațiile AI. Dacă le-ați transmis din greșeală, contactați operatorul pentru evaluarea măsurilor necesare. Responsabilitățile legale ale operatorului rămân aplicabile.")}
    </li>
    <li>
      {t("legal.review.aiContext", "Infrastructura AI: serviciul intermediar llmapi.ai primește conținutul necesar funcției, inclusiv mesajele și istoricul trimis pentru context. Datele transmise nu se limitează întotdeauna la ultimul mesaj. Consultați Politica de confidențialitate înainte de utilizare.")}
    </li>
  </ul>
</section>

          {/* CAPITOLUL 4 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-white/[0.08] pb-2"><Lock className="h-4 w-4 text-gray-800 shrink-0 dark:text-zinc-200" /><span>{tr("4. Securitatea conturilor și infrastructura de date", "4. Account Security and Data Infrastructure")}</span></h2>
            <p>{tr("Dacă platforma vă permite să creați un cont pentru a participa la comunitate sau a vă salva preferințele, se aplică următoarele reguli:", "If the platform lets you create an account to join the community or save preferences, the following rules apply:")}</p>
            <p>{tr("Responsabilitatea datelor de autentificare: Sunteți singurul responsabil pentru păstrarea confidențialității parolei și a numelui de utilizator. Activitatea desfășurată prin contul dumneavoastră vă este atribuită. Dacă suspectați că securitatea contului a fost compromisă, schimbați imediat datele de autentificare.", "Account credentials: You are solely responsible for keeping your password and username confidential. Activity carried out through your account is attributed to you. If you suspect your account has been compromised, change your credentials immediately.")}</p>
            <p>{tr("Infrastructură și servicii terțe: Site-ul folosește servicii externe pentru găzduire, stocarea datelor, protecție WAF și autentificare, precum Vercel, Supabase sau Cloudflare. Administratorul nu garantează disponibilitate neîntreruptă și nu răspunde pentru întreruperi ori incidente cauzate de furnizori terți sau atacuri cibernetice de amploare.", "Infrastructure and third-party services: The site relies on external providers for hosting, data storage, WAF security, and authentication, including Vercel, Supabase, and Cloudflare. The administrator does not guarantee uninterrupted availability and is not responsible for outages or incidents caused by third-party providers or large-scale cyberattacks.")}</p>
          </section>
          {/* CAPITOLUL 5 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-white/[0.08] pb-2"><Trash2 className="h-4 w-4 text-red-500 shrink-0" /><span>{tr("5. Ștergerea contului și eliminarea datelor (GDPR)", "5. Account and Data Deletion (GDPR)")}</span></h2>
            <p>{tr("Conform legislației privind protecția datelor (GDPR), orice utilizator înregistrat poate solicita închiderea contului și ștergerea sau anonimizarea definitivă a datelor personale din sistemele noastre.", "Under data protection law (GDPR), any registered user may request account closure and the permanent deletion or anonymization of their personal data from our systems.")}</p>
            <p><strong>{tr("Cum solicitați ștergerea contului:", "How to request account deletion:")}</strong></p>
            <div className="bg-gray-50 dark:bg-[#18181b] border border-gray-200 dark:border-white/[0.08] rounded-xl p-4 space-y-3 text-xs">
              <p className="font-semibold text-gray-900 dark:text-white">{tr("Alegeți una dintre cele două metode oficiale:", "Choose either of these two official methods:")}</p>
              <ol className="list-decimal pl-5 space-y-2 text-gray-600 dark:text-zinc-400">
                <li><strong>{tr("Formularul de contact:", "Contact form:")}</strong> {tr("Accesați", "Visit")} <Link href="/contact" className="font-bold text-gray-900 dark:text-white underline underline-offset-2 hover:text-black">/contact</Link> {tr("și trimiteți o solicitare de ștergere a contului, menționând adresa de e-mail asociată.", "and request account deletion, including the email address linked to your account.")}</li>
                <li><strong>{tr("E-mail direct:", "Email:")}</strong> {tr("Trimiteți un mesaj de la adresa asociată contului la", "Send a message from the email address linked to your account to")} <a href="mailto:contact@reznex.ro" className="font-bold text-gray-900 dark:text-white underline underline-offset-2 hover:text-black">contact@reznex.ro</a> {tr("cu subiectul", "with the subject line")} <em>{tr("Solicitare de ștergere a contului Reznex", "Reznex account deletion request")}</em>.</li>
              </ol>
            </div>
            <p className="text-xs text-gray-500 dark:text-zinc-400">{tr("Solicitările sunt procesate manual cât mai curând posibil, de regulă în 48–72 de ore de la confirmarea identității.", "Requests are handled manually as soon as possible, usually within 48–72 hours after your identity is confirmed.")}</p>
          </section>
          {/* CAPITOLUL 5.1 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-white/[0.08] pb-2"><Database className="h-4 w-4 text-gray-800 shrink-0 dark:text-zinc-200" /><span>{tr("5.1. Stocare locală și tehnologii conexe (ePrivacy)", "5.1. Local Storage and Related Technologies (ePrivacy)")}</span></h2>
            <p>{t("legal.review.termsStorage", "Reznex folosește stocare necesară pentru sesiune și preferințele solicitate și, numai cu acord, identificatori pentru analize. Refuzul analizelor nu împiedică folosirea funcțiilor esențiale. Detaliile și retragerea acordului sunt descrise în Politica de confidențialitate și în Setări cookie.")}</p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-gray-600 dark:text-zinc-400"><li>{tr("Scop tehnic: Aceste date mențin sesiunea autentificată, salvează preferințe de interfață, precum tema, și păstrează temporar starea formularelor sau a instrumentelor folosite.", "Technical purpose: This data keeps you signed in, saves interface preferences such as your theme, and temporarily preserves the state of forms or tools you use.")}</li><li>{tr("Fără urmărire comercială: Platforma nu folosește cookie-uri pentru profilare comportamentală ori analiză publicitară și nu vinde sau partajează istoricul de navigare cu brokeri de date.", "No commercial tracking: The platform does not use cookies for behavioral profiling or advertising analytics, and does not sell or share browsing data with data brokers.")}</li></ul>
          </section>
          {/* CAPITOLUL 6 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-white/[0.08] pb-2"><MessageSquare className="h-4 w-4 text-gray-800 shrink-0 dark:text-zinc-200" /><span>{tr("6. Conduită, conținut publicat și raportări (DSA)", "6. Community Conduct, User Content, and Reports (DSA)")}</span></h2>
            <p>{tr("Păstrați discuțiile din comentarii, forumuri și grupuri de chat civilizate, relevante și axate pe subiecte tehnice. Următoarele sunt interzise și pot fi eliminate:", "Keep discussions in comments, forums, and chat groups civil, relevant, and focused on technical topics. The following are prohibited and may be removed:")}</p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs"><li>{tr("Atacuri și insulte: Hărțuirea, defăimarea membrilor sau folosirea unui limbaj vulgar ori agresiv.", "Abuse and insults: Harassing or defaming members, or using vulgar or aggressive language.")}</li><li>{tr("Sabotaj hardware sau software: Distribuirea ori încurajarea scripturilor dăunătoare, a codului care suprascrie firmware fără permisiune, a atacurilor software de supratensiune sau a fișierelor infectate.", "Hardware or software sabotage: Sharing or encouraging malicious scripts, code that overwrites firmware without permission, software-based overvoltage attacks, or infected files.")}</li><li>{tr("Piraterie și materiale ilegale: Distribuirea de software CAD piratat, scheme industriale licențiate fără permisiune sau materiale protejate de drepturi de autor.", "Piracy and illegal materials: Sharing pirated CAD software, industrial schematics without permission, or other copyrighted material.")}</li><li>{tr("Spam și promovare comercială ascunsă: Postarea repetată de linkuri afiliate, promovarea magazinelor ori serviciilor proprii sau publicarea de mesaje generate automat.", "Spam and undisclosed promotion: Repeatedly posting affiliate links, promoting your own store or services, or posting automated messages.")}</li></ul>
            <div className="bg-gray-50 dark:bg-[#18181b] border border-gray-200 dark:border-white/[0.08] rounded-xl p-3 text-xs text-gray-700 dark:text-zinc-300 space-y-1 mt-2"><p className="font-bold text-gray-900 dark:text-white">{tr("Notificare și acțiune (Regulamentul UE 2022/2065 — DSA):", "Notice and action (EU Regulation 2022/2065 — DSA):")}</p><p>{t("legal.review.noticeStart", "Raportați conținutul posibil ilegal prin /contact sau e-mail, cu URL-ul exact, explicația motivelor, dovezile relevante, numele și adresa de e-mail, precum și declarația că informațiile sunt exacte și complete, după cunoștința dumneavoastră. Excepțiile legale privind identificarea rămân aplicabile. Canal de contact pentru utilizatori și autorități, în română sau engleză:")} <code>contact@reznex.ro</code>. {t("legal.review.noticeEnd", "Sesizările sunt evaluate obiectiv și fără întârzieri nejustificate. Dacă furnizați date de contact, vă comunicăm primirea și decizia, precum și căile de contestare aplicabile. Cererile de reanalizare nu împiedică sesizarea autorităților competente sau a instanțelor.")}</p></div>
          </section>
          {/* CAPITOLUL 7 */}
          <section className="space-y-3"><h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-white/[0.08] pb-2"><Copyright className="h-4 w-4 text-gray-800 shrink-0 dark:text-zinc-200" /><span>{tr("7. Proprietate intelectuală, drepturi de autor și contribuții", "7. Intellectual Property, Copyright, and Contributions")}</span></h2><p>{tr("Conținutul publicat pe Reznex, inclusiv articolele tehnice, imaginile, designul grafic, codul sursă Next.js și stilurile CSS, aparține administratorului și autorilor indicați, inclusiv Petru Hârjabă.", "Content published on Reznex—including technical articles, images, graphic design, Next.js source code, and CSS—belongs to the administrator and credited authors, including Petru Hârjabă.")}</p><p><strong>{tr("Reguli de preluare și licența pentru conținutul utilizatorilor:", "Reuse rules and the license for user content:")}</strong></p><ul className="list-disc pl-5 space-y-1.5 text-xs"><li>{tr("Preluarea conținutului Reznex: Puteți reproduce cel mult 500 de caractere dacă includeți un link direct și activ către sursă. Copierea integrală nu este permisă.", "Reusing Reznex content: You may reproduce up to 500 characters if you include a direct, active link to the source. Reproducing an entire work is not permitted.")}</li><li>{t("legal.review.license", "Licența contribuțiilor: autorul își păstrează drepturile și acordă Reznex o licență gratuită, neexclusivă, mondială, limitată la stocarea, afișarea și distribuirea conținutului pentru funcțiile solicitate. Licența încetează la eliminarea conținutului, cu excepția copiilor de siguranță temporare sau a păstrării cerute de lege. Licențele open-source explicite și excepțiile legale de reutilizare rămân aplicabile. Promovarea în afara funcțiilor solicitate necesită o bază distinctă.")}</li></ul></section>
          {/* CAPITOLUL 8 */}
          <section className="space-y-3"><h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-white/[0.08] pb-2"><UserX className="h-4 w-4 text-red-500 shrink-0" /><span>{tr("8. Moderare, suspendarea conturilor și monitorizarea IP", "8. Moderation, Account Suspension, and IP Monitoring")}</span></h2><p>{t("legal.review.moderation", "Pentru conținut ilegal, spam, hărțuire, încălcarea drepturilor sau atacuri de securitate putem lua măsurile de mai jos, proporțional cu gravitatea. Urgențele pot necesita intervenție imediată; motivarea și informarea se furnizează în condițiile legii. Puteți cere reanalizarea umană la contact@reznex.ro, fără a pierde dreptul de a sesiza autoritățile sau instanțele. Filtrarea automată a imaginilor utilizează Sightengine și poate produce erori.")}</p><ul className="list-disc pl-5 space-y-1.5 text-xs"><li>{tr("Ștergerea sau editarea comentariilor care încalcă regulile ori se îndepărtează de subiectul tehnic al articolului.", "Removing or editing comments that break these rules or stray from the article's technical topic.")}</li><li>{tr("Suspendarea temporară sau închiderea definitivă a conturilor.", "Temporarily suspending or permanently closing accounts.")}</li><li>{tr("Blocarea adreselor IP: Filtrarea și respingerea solicitărilor HTTP de la adrese sau intervale IP asociate cu atacuri cibernetice, tentative de SQL injection, XSS ori spam masiv.", "IP blocking: Filtering and rejecting HTTP requests from IP addresses or ranges associated with cyberattacks, SQL injection attempts, XSS, or large-scale spam.")}</li></ul></section>
          {/* CAPITOLUL 9 */}
          <section className="space-y-3"><h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-white/[0.08] pb-2"><CheckCircle className="h-4 w-4 text-emerald-600 shrink-0 dark:text-emerald-300 " /><span>{tr("9. Modificarea acestor termeni", "9. Changes to These Terms")}</span></h2><p>{t("legal.review.termsChanges", "Publicăm modificările termenilor și data lor. Pentru modificări semnificative informăm utilizatorii prin mijloace adecvate și solicităm o nouă acceptare atunci când este necesară. Modificările nu elimină retroactiv drepturi și nu înlocuiesc consimțământul pentru prelucrări opționale.")}</p></section>

                    {/* CAPITOLUL 10 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-white/[0.08] pb-2"><Radio className="h-4 w-4 text-gray-800 shrink-0 dark:text-zinc-200" /><span>{tr("10. Radioamatorism și examenul ANCOM", "10. Amateur Radio and the ANCOM Exam")}</span></h2>
            <p>{tr("Secțiunea despre unde radio, simulări de examen, teste grilă și calculatoare RF oferă resurse pentru studiu individual, cu scop educațional și informativ.", "The radio section, including exam simulations, multiple-choice quizzes, and RF calculators, provides resources for independent study and educational purposes.")}</p>
            <div className="bg-gray-50 dark:bg-[#18181b] border border-gray-200 dark:border-white/[0.08] rounded-xl p-4 font-mono text-xs text-gray-700 dark:text-zinc-300 space-y-3"><span className="font-bold uppercase block tracking-wide text-[10px] text-red-700 dark:text-red-300 ">{tr("[EXONERARE PRIVIND CORECTITUDINEA TESTELOR ȘI A NORMELOR RF]:", "[DISCLAIMER: ACCURACY OF PRACTICE QUESTIONS AND RF RULES]")}</span><p>{tr("REZNEX NU GARANTEAZĂ CORECTITUDINEA, ACURATEȚEA, COMPLETITUDINEA SAU ACTUALITATEA ÎNTREBĂRILOR, RĂSPUNSURILOR ȘI EXPLICAȚIILOR DIN SIMULĂRILE EXAMENULUI DE RADIOAMATOR ANCOM.", "REZNEX DOES NOT GUARANTEE THE ACCURACY, COMPLETENESS, OR TIMELINESS OF QUESTIONS, ANSWERS, OR EXPLANATIONS IN ITS ANCOM AMATEUR-RADIO EXAM SIMULATIONS.")}</p><p>{tr("ÎNTREBĂRILE SUNT OFERITE „CA ATARE”. POT EXISTA ERORI DE EDITARE, ÎNTREBĂRI ÎNVECHITE, TRADUCERI SAU FORMULĂRI GREȘITE ȘI MODIFICĂRI LEGISLATIVE CARE NU AU FOST ÎNCĂ INCLUSE.", "QUESTIONS ARE PROVIDED “AS IS.” THEY MAY CONTAIN EDITING ERRORS, OUTDATED MATERIAL, TRANSLATION OR WORDING ISSUES, OR LEGISLATIVE CHANGES THAT HAVE NOT YET BEEN INCORPORATED.")}</p></div>
            <p>{tr("Folosirea acestei secțiuni este supusă următoarelor condiții:", "Use of this section is subject to the following terms:")}</p>
            <ul className="list-disc pl-5 space-y-2 text-xs"><li>{tr("Fără garanția promovării: Simulările Reznex nu garantează promovarea examenului ANCOM. Consultați bibliografia oficială pe ancom.ro.", "No guarantee of passing: Reznex practice tests do not guarantee that you will pass the ANCOM exam. Check the official study materials at ancom.ro.")}</li><li>{tr("Fără răspundere pentru rezultate sau taxe: Administratorul nu răspunde pentru nepromovarea examenului, taxe de examinare pierdute sau interpretări greșite cauzate de erori din teste.", "No liability for results or fees: The administrator is not responsible for failing an exam, lost exam fees, or incorrect interpretations caused by errors in practice questions.")}</li><li>{tr("Respectarea legislației ANCOM: Reznex susține utilizarea legală a spectrului radio. Emisia fără o autorizație sau licență de radioamator valabilă poate constitui infracțiune și se sancționează conform legii.", "Follow ANCOM rules: Reznex supports lawful use of the radio spectrum. Transmitting without a valid amateur-radio authorization or license may be a criminal offense under applicable law.")}</li><li>{tr("Calculatoare de antene și formule RF: Calculele pentru dipoli, balunuri/ununuri și atenuatoare sunt estimări teoretice. Reznex nu garantează performanța reală și nu răspunde pentru deteriorarea echipamentelor cauzată de antene construite pe baza lor.", "Antenna calculators and RF formulas: Calculations for dipoles, baluns/ununs, and attenuators are theoretical estimates. Reznex does not guarantee real-world performance or accept responsibility for equipment damage caused by antennas built from them.")}</li></ul>
          </section>

          {/* CAPITOLUL 10.1 - GHID DE PROPAGARE RADIO */}
          <section className="space-y-4" aria-labelledby="radio-propagation-terms">
            <h2 id="radio-propagation-terms" className="flex items-center gap-2 border-b border-gray-100 pb-2 text-base font-bold text-gray-900 dark:border-white/[0.08] dark:text-white">
              <Radio className="h-4 w-4 shrink-0 text-gray-800 dark:text-zinc-200" />
              <span>{tr("10.1. Ghidul de propagare radio: scop, surse și limite", "10.1. Radio Propagation Guide: Purpose, Sources, and Limits")}</span>
            </h2>
            <p>{tr("Ghidul Reznex despre propagare radio, disponibil la", "The Reznex radio propagation guide, available at")} <Link href="/radio/propagare" className="font-semibold text-gray-900 underline underline-offset-2 dark:text-white">/radio/propagare</Link> {tr("este un material educațional pentru înțelegerea undelor radio, a propagării HF/VHF/UHF, antenelor, liniilor de alimentare, SWR, bugetelor de legătură, receptorului, squelch-ului, tonurilor și repetoarelor. Lecțiile, exemplele și exercițiile sunt materiale de studiu; nu reprezintă curs acreditat, serviciu de proiectare RF, consultanță profesională sau autorizare de operare.", "is an educational resource covering radio waves, HF/VHF/UHF propagation, antennas, feed lines, SWR, link budgets, receivers, squelch, tones, and repeaters. Lessons, examples, and exercises are study materials; they are not accredited training, RF design services, professional advice, or operating authorization.")}</p>

            <div className="space-y-3 rounded-xl border border-sky-200 bg-sky-50/60 p-4 text-xs text-sky-950 dark:border-sky-400/20 dark:bg-sky-950/20 dark:text-sky-100">
              <p className="font-bold uppercase tracking-wide">{tr("Surse și atribuire", "Sources and attribution")}</p>
              <p>{tr("Lecțiile fac trimitere la documentație tehnică și de reglementare relevantă pentru subiect. Sursele de mai jos sunt repere, nu o listă exhaustivă; fiecare lecție poate avea referințe suplimentare. Documentele externe aparțin autorilor sau instituțiilor care le publică, iar citarea lor nu implică afilierea ori aprobarea Reznex de către acestea.", "Lessons link to technical and regulatory material relevant to each topic. The references below are starting points, not an exhaustive list; individual lessons may cite additional material. External documents remain the property of their authors or publishing organizations, and their citation does not imply affiliation with or endorsement of Reznex.")}</p>
              <ul className="grid gap-x-5 gap-y-2 sm:grid-cols-2">
                <li><a href="https://www.itu.int/rec/R-REC-V.573" target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">ITU-R V.573 - Radiocommunication vocabulary</a></li>
                <li><a href="https://www.itu.int/rec/R-REC-P.525/en" target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">ITU-R P.525 - Free-space attenuation</a></li>
                <li><a href="https://www.itu.int/rec/R-REC-P.526/en" target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">ITU-R P.526 - Diffraction</a></li>
                <li><a href="https://www.itu.int/rec/R-REC-P.533/en" target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">ITU-R P.533 - HF circuit prediction</a></li>
                <li><a href="https://www.arrl.org/feed-lines" target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">ARRL - Feed lines and SWR</a></li>
                <li><a href="https://www.arrl.org/distance-records" target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">ARRL - VHF/UHF propagation modes</a></li>
                <li><a href="https://www.ancom.ro/category/autorizare-ro/radioamatori/" target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">ANCOM - Radioamatori and current documents</a></li>
                <li><a href="https://www.yaesu.com/Files/4CB893D7-1018-01AF-FA97E9E9AD48B50C/FT-991A_OM_ENG_EH067M205_2111A-KS-1.pdf" target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">Yaesu - FT-991A operating manual</a></li>
              </ul>
            </div>

            <p>{tr("Sursele și condițiile tehnice se pot schimba. Reznex încearcă să indice referințe potrivite și să corecteze erorile semnalate, dar nu garantează că fiecare explicație, traducere, exemplu, calcul sau legătură externă este completă, fără erori ori actualizată în orice moment. O recomandare ITU poate descrie o metodă sau un model; rezultatul unei estimări depinde de parametrii introduși și nu este o măsurătoare a traseului tău.", "Sources and technical conditions can change. Reznex aims to cite relevant references and correct reported errors, but does not guarantee that every explanation, translation, example, calculation, or external link is complete, error-free, or current at all times. An ITU recommendation may describe a method or model; an estimate depends on its input parameters and is not a measurement of your path.")}</p>
            <p>{tr("Propagarea reală depinde, între altele, de frecvență, traseu, relief, clădiri, atmosferă, antene, instalare, cablu, interferențe și receptor. Exemplele și calculele simplificate nu garantează acoperirea, inteligibilitatea, lipsa interferențelor sau funcționarea unui repetor. Verifică manualul echipamentului și datele publicate de administratorul repetorului înainte să folosești setări concrete.", "Real propagation depends, among other things, on frequency, path, terrain, buildings, atmosphere, antennas, installation, feed line, interference, and receiver. Simplified examples and calculations do not guarantee coverage, intelligibility, freedom from interference, or repeater operation. Check the equipment manual and the repeater owner’s published information before using specific settings.")}</p>
            <p>{tr("Înainte de orice emisie, verifică cerințele actuale ale autorității competente pentru locul și serviciul radio folosit, autorizația și limitele aplicabile clasei tale, benzile și parametrii permiși, precum și procedura locală. În România, consultă documentele curente publicate de ANCOM. Publicarea unei frecvențe, a unui ton sau a unei configurații în ghid nu acordă dreptul de a emite și nu înlocuiește autorizarea cerută de reglementări.", "Before transmitting, check the current requirements of the competent authority for your location and radio service, your authorization and applicable class limits, permitted bands and parameters, and local operating procedures. In Romania, consult ANCOM’s current documents. Publishing a frequency, tone, or configuration in the guide does not grant permission to transmit or replace any authorization required by regulation.")}</p>
            <p>{tr("Montarea sau reglarea unei antene poate implica lucru la înălțime, instalații electrice, fulgere, expunere RF și riscuri pentru structuri ori persoane. Evaluează condițiile reale, respectă manualele, cerințele de siguranță și regulile locului; nu lucra lângă linii electrice și nu face reglaje la emisie fără echipamente și proceduri adecvate. Nicio clauză din această secțiune nu limitează drepturile imperative sau răspunderea care nu poate fi exclusă potrivit legii.", "Installing or adjusting an antenna may involve working at height, electrical systems, lightning, RF exposure, and risks to structures or people. Assess the real conditions and follow manuals, safety requirements, and site rules; do not work near power lines or make transmitting adjustments without suitable equipment and procedures. Nothing in this section limits mandatory rights or liability that cannot be excluded by law.")}</p>
          </section>

          {/* CAPITOLUL 11 */}
          <section className="space-y-3"><h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-white/[0.08] pb-2"><MapPin className="h-4 w-4 text-gray-800 shrink-0 dark:text-zinc-200" /><span>{tr("11. Harta repetoarelor radio: surse și limitarea răspunderii", "11. Radio Repeater Map: Sources and Disclaimer")}</span></h2><p>{tr("Harta Reznex afișează și filtrează repetoare radio (VHF, UHF, DMR, C4FM și TETRA) ca resursă informativă pentru radioamatorii din România.", "The Reznex map displays and filters radio repeaters (VHF, UHF, DMR, C4FM, and TETRA) as an informational resource for amateur-radio operators in Romania.")}</p><div className="bg-gray-50 dark:bg-[#18181b] border border-gray-200 dark:border-white/[0.08] rounded-xl p-4 text-xs space-y-3 text-gray-700 dark:text-zinc-300"><span className="font-bold uppercase block tracking-wide text-[10px] text-gray-800 dark:text-zinc-200">{tr("[SURSA ȘI PRELUCRAREA DATELOR DESPRE REPETOARE]:", "[REPEATER DATA SOURCES AND PROCESSING]")}</span><ul className="list-disc pl-5 space-y-2"><li>{t("legal.review.publicData", "Date radio din surse publice: frecvențele și alți parametri tehnici sunt folosiți pentru informare. Un indicativ, o fotografie sau o locație poate identifica o persoană și poate reprezenta dată personală, chiar dacă este disponibilă public. Puteți solicita corectarea ori analiza eliminării datelor care vă privesc.")}</li><li>{tr("Surse: Datele sunt verificate și completate parțial folosind informații publice de pe", "Sources: Data is checked and partly supplemented using publicly available information from")} <a href="https://www.radioamator.ro" target="_blank" rel="noopener noreferrer" className="font-bold text-gray-900 dark:text-white underline underline-offset-2 hover:text-black">Radioamator.ro</a> {tr("și platforme internaționale precum", "and international platforms such as")} <strong>RepeaterBook</strong>.</li><li>{tr("Fără scraping dinamic dăunător: Reznex nu face interogări repetate, abuz de API sau redirecționări de trafic care ar încărca serverele acestor servicii. Datele sunt procesate intern și actualizate voluntar.", "No harmful dynamic scraping: Reznex does not make repeated queries, abuse APIs, or redirect traffic in a way that could burden these services. Data is processed internally and updated on a volunteer basis.")}</li><li>{tr("Proprietate intelectuală terță: Nu copiem designul, interfețele, codul sursă sau textele editoriale ale serviciilor menționate; folosim doar parametri tehnici din spectrul public.", "Third-party intellectual property: We do not copy the design, interfaces, source code, or editorial text of these services; we use only technical parameters from the public radio spectrum.")}</li><li>{tr("Starea repetoarelor: Nu garantăm că repetoarele afișate sunt active. Unele pot fi oprite, în mentenanță sau QRT, iar datele pot să nu reflecte schimbări recente făcute de operatori. Nu răspundem pentru erori de acoperire sau informații neactualizate.", "Repeater status: We do not guarantee that listed repeaters are active. Some may be offline, under maintenance, or QRT, and the data may not reflect recent operator updates. We are not responsible for coverage errors or outdated information.")}</li></ul></div></section>
          {/* CAPITOLUL 12 */}
          <section className="space-y-3"><h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-white/[0.08] pb-2"><Award className="h-4 w-4 text-gray-800 shrink-0 dark:text-zinc-200" /><span>{tr("12. Portofoliul PDF și statutul său juridic", "12. PDF Portfolio and Its Legal Status")}</span></h2><p>{tr("Utilizatorii înregistrați pot genera și descărca un raport PDF cu un rezumat al proiectelor publicate, numărul lucrărilor tehnice, activitatea în comunitate și un cod sau marcaj de verificare, precum „VERIFIABLE”.", "Registered users can generate and download a PDF report summarizing their published projects, technical work, community activity, and a verification code or mark such as “VERIFIABLE.”")}</p><div className="bg-gray-50 dark:bg-[#18181b] border border-gray-200 dark:border-white/[0.08] rounded-xl p-4 font-mono text-xs text-gray-700 dark:text-zinc-300 space-y-3"><span className="font-bold uppercase block tracking-wide text-[10px] text-gray-800 dark:text-zinc-200">{tr("[LIMITAREA EXPLICITĂ A VALORII JURIDICE A PORTOFOLIULUI PDF]:", "[IMPORTANT: THE PDF PORTFOLIO HAS NO OFFICIAL LEGAL OR ACADEMIC STATUS]")}</span><p>{tr("PDF-UL ATESTĂ DOAR ACTIVITATEA ÎNREGISTRATĂ ÎN INTERIORUL REZNEX, PRECUM NUMĂRUL PROIECTELOR SAU AL ARTICOLELOR ȘI ACTIVITATEA ÎNREGISTRATĂ ÎN BAZA NOASTRĂ DE DATE.", "THE PDF RECORDS ONLY ACTIVITY WITHIN REZNEX, SUCH AS PROJECT OR ARTICLE COUNTS and activity stored in our database.")}</p><p>{tr("DOCUMENTUL NU ESTE DIPLOMĂ ACADEMICĂ, CERTIFICARE PROFESIONALĂ, CALIFICARE, ACREDITARE DE STAT SAU TITLU RECUNOSCUT DE MINISTERUL EDUCAȚIEI, ANCOM ORI ALTĂ AUTORITATE SAU UNIVERSITATE.", "THIS DOCUMENT IS NOT AN ACADEMIC DIPLOMA, PROFESSIONAL CERTIFICATION, QUALIFICATION, STATE ACCREDITATION, OR CREDENTIAL RECOGNIZED BY THE MINISTRY OF EDUCATION, ANCOM, OR ANOTHER GOVERNMENT OR UNIVERSITY BODY.")}</p></div><p>{tr("Se aplică următoarele condiții de utilizare:", "The following terms apply to the portfolio:")}</p><ul className="list-disc pl-5 space-y-2 text-xs"><li>{tr("Scop: Fișierul este un portofoliu digital personal, un CV tehnic neoficial sau un rezumat informativ pentru uz individual.", "Purpose: The file is a personal digital portfolio, an unofficial technical résumé, or an informational summary for individual use.")}</li><li>{tr("Marcajul VERIFIABLE: Marcajele și codurile de verificare confirmă doar informațiile tehnice stocate în Reznex, precum faptul că proiectele sunt asociate contului indicat și data înregistrată pe platformă. Ele nu conferă documentului valoare juridică sau academică în afara Reznex.", "VERIFIABLE mark: Verification marks and codes confirm only technical information stored in Reznex, such as whether projects are linked to the specified account and the date recorded on the platform. They do not give the document legal or academic status outside Reznex.")}</li><li>{tr("Conținutul proiectelor: Reznex poate confirma existența și numărul proiectelor încărcate, dar nu certifică exactitatea inginerească, siguranța sau originalitatea lor absolută.", "Project content: Reznex may confirm that projects exist and how many were uploaded, but does not certify their engineering accuracy, safety, or originality.")}</li><li>{tr("Recunoașterea de către terți: Nu garantăm că angajatorii, instituțiile publice, universitățile sau alte entități vor accepta portofoliul ca dovadă a unei calificări profesionale.", "Third-party recognition: We do not guarantee that employers, public institutions, universities, or other organizations will accept the portfolio as proof of a professional qualification.")}</li></ul></section>

{/* CAPITOLUL 13 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-white/[0.08] pb-2">
              <Database className="h-4 w-4 text-gray-800 shrink-0 dark:text-zinc-200" />
              <span>{en ? "13. Automated Data Collection (Ethical Scraping), Access Limits, and Infrastructure Security" : <>13. Colectarea Automată de Date (Scraping Etic), Limitele de Acces și Securitatea Infrastructurii</>}</span>
            </h2>
            <p>
              {en ? "Reznex supports technical openness and allows users, researchers, and developers to collect and index public information (articles, projects, and guides), provided they follow ethical scraping practices and do not affect the platform's availability or performance for other community members." : <>Platforma Reznex încurajează deschiderea tehnică și permite utilizatorilor, cercetătorilor sau dezvoltatorilor colectarea și indexarea informațiilor publice (articole, proiecte, ghiduri), cu condiția ca aceste acțiuni să respecte normele unui scraping etic și să nu afecteze disponibilitatea sau performanța platformei pentru ceilalți membri ai comunității.
            </>}</p>

            <div className="bg-gray-50 dark:bg-[#18181b] border border-gray-200 dark:border-white/[0.08] rounded-xl p-4 font-mono text-xs text-gray-700 dark:text-zinc-300 space-y-3">
              <span className="font-bold uppercase block tracking-wide text-[10px] text-gray-800 dark:text-zinc-200">
                {en ? "[STRICT BAN ON ATTACKS AND SERVER OVERLOAD]" : <>[INTERDICȚIE ABSOLUTĂ PRIVIND ATACURILE ȘI SUPRAÎNCĂRCAREA SERVERELOR]:
              </>}</span>
              <p>
                {en ? "AUTOMATED TOOLS (BOTS, SPIDERS, SCRAPERS, OR CUSTOM SCRIPTS) MUST NOT GENERATE REQUEST VOLUMES THAT OVERLOAD, SLOW DOWN, OR DISRUPT REZNEX INFRASTRUCTURE." : <>ESTE STRICT INTERZISĂ UTILIZAREA ORICĂROR MIJLOACE AUTOMATE (BOTS, SPIDERS, SCRAPERS, SCRIPTE CUSTOM) CARE GENEREAZĂ UN VOLUM DE CERERI (REQUESTS) DE NATURĂ SĂ ÎNGREUNEZE, SĂ ÎNCETINEASCĂ SAU SĂ BLOCHEZE INFRASTRUCTURA REZNEX.
              </>}</p>
              <p>
                {en ? "ANY ATTEMPT OR ACTION INVOLVING DENIAL OF SERVICE (DOS), DISTRIBUTED DENIAL OF SERVICE (DDOS), BRUTE-FORCE, OR UNLIMITED AUTOMATED REQUESTS WITHOUT RATE LIMITING WILL BE TREATED AS A CYBERATTACK AND MAY RESULT IN IMMEDIATE IP BLOCKING, ACCOUNT DELETION, AND REFERRAL TO THE COMPETENT AUTHORITIES UNDER APPLICABLE LAW." : <>ORICE TENTATIVĂ SAU ACȚIUNE DE TIP DENIAL OF SERVICE (DOS), DISTRIBUTED DENIAL OF SERVICE (DDOS), BRUTE-FORCE SAU BOMBARDARE CU CERERI AUTOMATIZATE FĂRĂ LIMITARE DE RATĂ (RATE LIMITING) VA FI CONSIDERATĂ ATAC CIBERNETIC ȘI VA ATRAGE BLOCAREA IMEDIATĂ A IP-URILOR, ŞTERGEREA CONTURILOR ȘI SESIZAREA AUTORITĂȚILOR COMPETENTE CONFORM LEGISLAȚIEI ÎN VIGOARE.
              </>}</p>
            </div>

            <p>
              {en ? "Rules for collecting data and using bots on Reznex:" : <>Reguli și condiții privind culegerea de date și utilizarea bot-ilor pe Reznex:
            </>}</p>
            <ul className="list-disc pl-5 space-y-2 text-xs">
              <li>
                <strong>{en ? "Ethical Scraping Policy:" : <>Politica de Scraping Etic:</>}</strong> {en ? "Automated collection of public data is allowed only when scripts or tools use an appropriate delay between requests (at least 1-2 seconds per request), follow the " : <>Colectarea automată a datelor publice este permisă doar dacă scripturile sau utilitarele folosite implementează o pauză adecvată între cereri (delay de cel puțin 1-2 secunde per request), respectând Directiva </>}<em>{en ? "robots.txt" : <>robots.txt</>}</em> {en ? " policy, and do not bypass authentication." : <>și fără a ocoli mecanismele de autentificare.
              </>}</li>
              <li>
                <strong>{en ? "Personal Data Protection:" : <>Protecția Datelor cu Caracter Personal:</>}</strong> {en ? "Automated collection (scraping) of users' published email addresses, phone numbers, authentication tokens, or other personal data is strictly prohibited." : <>Este strict interzisă colectarea automată (scraping) a adreselor de e-mail, numărelor de telefon, token-urilor de autentificare sau a altor date cu caracter personal ale utilizatorilor publicate în cadrul comunității.
              </>}</li>
              <li>
                <strong>{en ? "Preserving Service Integrity:" : <>Păstrarea Integrității Serviciilor:</>}</strong> {en ? "Reznex administrators may apply automated security measures (including Cloudflare Rate Limiting, WAF, CAPTCHA, or IP-range blocking) if a bot or script exceeds the server's tolerance thresholds." : <>Administratorii Reznex își rezervă dreptul de a aplica măsuri automate de securitate (cum ar fi Cloudflare Rate Limiting, WAF, CAPTCHA sau blocări de clase IP) în momentul în care un bot sau un script depășește pragurile de toleranță ale serverului.
              </>}</li>
              <li>
                <strong>{en ? "Project Extraction and Intellectual Property:" : <>Extragerea de Proiecte și proprietate intelectuală:</>}</strong> {en ? "Collected data may be used only for personal, educational, indexing, or non-commercial technical analysis. Bulk republication of Reznex content on commercial platforms without crediting the source and original author is prohibited." : <>Datele colectate pot fi utilizate exclusiv în scop personal, educațional, de indexare sau analiză tehnică non-comercială. Republicarea în masă a conținutului de pe Reznex pe alte platforme comerciale fără menționarea sursei și a autorului original este interzisă.
              </>}</li>
            </ul>
          </section>

          {/* CAPITOLUL 14 - NOU: LINK-URI EXTERNE, FORȚĂ MAJORĂ, DIVIZIBILITATE ȘI ABSENȚA RAPORTULUI DE MUNCĂ */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-white/[0.08] pb-2">
              <Globe className="h-4 w-4 text-gray-800 shrink-0 dark:text-zinc-200" />
              <span>{en ? "14. External Links, Force Majeure, Severability, and Final Liability Clauses" : <>14. Link-uri Externe, Forță Majoră, Divizibilitate și Clauze Finale de Răspundere</>}</span>
            </h2>
            <p>
              {t("legal.review.limitsIntro", "Clauzele următoare descriu limitele serviciului, sub rezerva drepturilor și obligațiilor care nu pot fi înlăturate prin contract.")}</p>
            <ul className="list-disc pl-5 space-y-2 text-xs">
              <li>
                <strong>{en ? "Third-Party Links:" : <>Exonerare privind Link-urile Terțe:</>}</strong> {en ? "The platform may link to external websites (including GitHub, component shops, forums, and third-party tools). The administrator does not control those sites' content, security policies, or practices and is not responsible for damage or malware infections resulting from their use." : <>Platforma poate conține legături (hyperlinks) către site-uri externe (GitHub, magazine de componente, forumuri, instrumente terțe). Administratorul nu exercită niciun control asupra conținutului, politicilor de securitate sau practicilor acelor site-uri și este total exonerat de răspundere pentru eventualele daune sau infecții malware cauzate de accesarea lor.
              </>}</li>
              <li>
                <strong>{en ? "Force Majeure and Unforeseen Events:" : <>Forță Majoră și Cazul Fortuit:</>}</strong> {en ? "The administrator is not liable for service interruptions, unavailability, or data loss caused by force majeure, such as major outages at data centres (Vercel, Supabase, Cloudflare), global cyberattacks, pandemics, natural disasters, power or internet failures, or restrictive legal changes." : <>Administratorul nu va fi tras la răspundere pentru nefuncționarea, indisponibilitatea sau pierderea datelor cauzată de evenimente de forță majoră, cum ar fi: căderi majore ale centrelor de date (Vercel, Supabase, Cloudflare), atacuri cibernetice globale, pandemii, calamități naturale, avarii ale rețelelor de energie/internet sau modificări legislative restrictive.
              </>}</li>
              <li>
                <strong>{en ? "No Employment or Partnership:" : <>Absența Raporturilor de Muncă sau Parteneriat:</>}</strong> {en ? "Nothing in these terms, or in any voluntary contribution to the site (such as code, articles, or comments), creates an employment relationship, services contract, joint venture, partnership, or agency between the user and the Reznex administrator." : <>Nicio prevedere din prezentul contract, și niciun act de contribuție voluntară pe site (postare de cod, articole, comentarii) nu creează o relație de muncă, un contract de furnizare servicii, o societate în participațiune, un parteneriat sau o agenție între utilizator și administratorul Reznex.
              </>}</li>
              <li>
                <strong>{en ? "Severability:" : <>Clauza de Divizibilitate (Severability):</>}</strong> {en ? "If a competent court finds any clause in this document invalid or unenforceable, that finding will not affect the validity of the remaining clauses, which will remain in full force and effect." : <>Dacă orice clauză din prezentul document va fi declarată de o instanță judecătorească competentă ca fiind nulă, nevalidă sau inaplicabilă, această nulitate nu va afecta valabilitatea celorlalte clauze, care vor rămâne în continuare în deplină vigoare și își vor produce efectele juridice.
              </>}</li>
            </ul>
          </section>

          {/* CAPITOLUL 16 - NOU: COSTURI COMPONENTE, PREȚURI ORIENTATIVE ȘI LINK-URI DE ACHIZIȚIE */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-white/[0.08] pb-2">
              <Briefcase className="h-4 w-4 text-gray-800 shrink-0 dark:text-zinc-200" />
              <span>{en ? "15. Component Lists, Estimated Prices, and User-Provided Supplier Information (UGC)" : <>15. Lista Componentelor, Prețurile Estimative și Proveniența Materialelor (UGC)</>}</span>
            </h2>
            <p>
              {en ? "When publishing or editing a technical project, users may optionally list the hardware components used, the supplier or shop where they purchased them, and the associated cost or price." : <>În cadrul publicării sau editării proiectelor tehnice, utilizatorii au posibilitatea opțională de a specifica lista componentelor hardware utilizate, furnizorul/magazinul de unde au fost achiziționate, precum și costul/prețul aferent acestora.
            </>}</p>

            <div className="bg-gray-50 dark:bg-[#18181b] border border-gray-200 dark:border-white/[0.08] rounded-xl p-4 font-mono text-xs text-gray-700 dark:text-zinc-300 space-y-3">
              <span className="font-bold uppercase block tracking-wide text-[10px] text-red-700 dark:text-red-300 ">
                {en ? "[DISCLAIMER: COMPONENT PRICES AND AVAILABILITY]" : <>[EXONERARE PRIVIND PREȚURILE ȘI DISPONIBILITATEA COMPONENTELOR]:
              </>}</span>
              <p>
                {en ? "ALL PRICES, TOTAL COSTS, AND SUPPLIER INFORMATION SHOWN IN PROJECTS ARE ESTIMATES PROVIDED FOR GENERAL INFORMATION ONLY." : <>TOATE PREȚURILE, COSTURILE TOTALIZATE SAU INFORMAȚIILE DESPRE FURNIZORI AFISATE ÎN CADRUL PROIECTELOR AU CARACTER STRICT ORIENTATIV, ESTIMATIV ȘI INFORMATIV.
              </>}</p>
              <p>
                {en ? "THE DISPLAYED PRICE IS THE AMOUNT ENTERED BY THE AUTHOR WHEN THE PROJECT WAS WRITTEN OR LAST EDITED. REZNEX DOES NOT GUARANTEE THAT PRICES ARE CURRENT, ACCURATE, OR AVAILABLE FROM THE LISTED SHOPS." : <>PREȚUL AFIȘAT REFLECTĂ EXCLUSIV SUMA SPECIFICATĂ DE AUTOR LA MOMENTUL REDACTĂRII SAU ULTIMEI EDITĂRI A PROIECTULUI. ADMINISTRATORUL REZNEX NU GARANTEAZĂ CĂ ACELE PREȚURI MAI SUNT DE ACTUALITATE, EXACTE SAU DISPONIBILE ÎN MAGAZINELE RESPECTIVE.
              </>}</p>
            </div>

            <p>
              {en ? "The following rules apply to component information:" : <>Utilizarea și interpretarea datelor despre componente sunt supuse următoarelor reguli:
            </>}</p>
            <ul className="list-disc pl-5 space-y-2 text-xs">
              <li>
                <strong>{en ? "No Commercial Offer:" : <>Absența Ofertei Comerciale:</>}</strong> {en ? "A component name, price, or shop listing is not a binding commercial offer, official price list, or promise to sell from Reznex or the project author. Reznex does not sell or broker hardware components." : <>Afișarea titlului unei componente, a prețului și a magazinului de achiziție NU constituie o ofertă comercială fermă, o listă oficială de prețuri sau o promisiune de vânzare din partea Reznex ori a autorului proiectului. Reznex nu vinde și nu intermediază vânzarea de componente hardware.
              </>}</li>
              <li>
                <strong>{en ? "Market Fluctuations:" : <>Fluctuațiile de Piață:</>}</strong> {en ? "Prices for electronic components (including microcontrollers, sensors, and PCBs) change with stock levels, exchange rates, customs duties, supplier updates, and temporary promotions." : <>Prețurile componentelor electronice (microcontrolere, senzori, PCB-uri etc.) fluctuează constant în funcție de stocuri, curs valutar, taxe vamale, modificări ale furnizorilor terți sau promoții temporare.
              </>}</li>
              <li>
                <strong>{en ? "User-Generated Information (UGC):" : <>Răspunderea pentru Conținutul Generat de Utilizatori (UGC):</>}</strong> {en ? "Users enter prices and shop details themselves. Reznex does not manually verify receipts, invoices, or figures submitted by members and is not responsible for typing errors, inaccurate prices, or undisclosed advertising submitted by third parties." : <>Datele referitoare la prețuri și magazine sunt introduse direct de către utilizatorii platformei. Administratorul Reznex nu verifică manual bonurile, facturile sau exactitatea cifrelor introduse de membri și este total exonerat de orice răspundere pentru erori de dactilografiere, prețuri eronate sau reclame mascate introduse de terți.
              </>}</li>
              <li>
                <strong>{en ? "No Direct Affiliation:" : <>Lipsa Afilierii Directe:</>}</strong> {en ? "A user's mention of a component shop or supplier does not imply a commercial partnership, sponsorship, or contractual affiliate relationship between Reznex and that shop unless this is explicitly disclosed." : <>Menționarea numelui unui magazin sau furnizor de componente de către un utilizator nu implică existența unui parteneriat comercial, sponsorship sau legătură de afiliere contractuală între Reznex și magazinul respectiv, cu excepția cazului în care acest lucru este marcat în mod expres.
              </>}</li>
            </ul>
          </section>
          
          {/* CAPITOLUL 17 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-white/[0.08] pb-2">
              <ShieldAlert className="h-4 w-4 text-amber-500 shrink-0" />
              <span>{en ? "16. Special Clause: Cybersecurity Materials, Hardware, and Dual Use" : <>16. Clauză Specială: Materiale de Securitate Cibernetică, Hardware & Dual-Use</>}</span>
            </h2>
            <p>
              {en ? "All resources, articles, hands-on scenarios, source code, and electronic schematics in the " : <>Toate resursele, articolele, scenariile practice, codul sursă și schemele electronice aferente secțiunii de </>}<strong>{en ? "Cybersecurity" : <>Cybersecurity</>}</strong> {en ? " section (including analysis of Wi-Fi deauthentication, man-in-the-middle, BadUSB, DDoS, phishing, and RF signal reception) are provided for " : <>(inclusiv analizele privind atacurile de tip Wi-Fi Deauth, Man-in-the-Middle, BadUSB, DDoS, Phishing sau recepționarea semnalelor RF) sunt puse la dispoziție în regim </>}<strong>{en ? "educational, defensive, and research purposes only" : <>exclusiv educațional, defensiv și de cercetare</>}</strong>{en ? "." : <>.
            </>}</p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs">
              <li>
                <strong>{en ? "Dual-Use Technologies:" : <>Natura Tehnologiilor cu Dublă Utilizare (Dual-Use):</>}</strong> {en ? "Users acknowledge that the concepts and tools presented (e.g., ESP32 boards, BadUSB/Rubber Ducky devices, and RTL-SDR receivers) are technically neutral. They are intended to help users understand how networks work, identify vulnerabilities in systems they own, and conduct defensive audits of their personal IT systems (authorized ethical hacking / red teaming)." : <>Utilizatorul ia la cunoștință faptul că conceptele și uneltele prezentate (ex: plăcile ESP32, dispozitivele BadUSB/Rubber Ducky, receptoarele RTL-SDR) au o natură neutră din punct de vedere tehnic. Ele sunt destinate înțelegerii mecanismelor de funcționare a rețelelor, identificării vulnerabilităților proprii și auditării defensive a sistemelor informatice personale (Ethical Hacking / Red Teaming autorizat).
              </>}</li>
              <li>
                <strong>{en ? "No Liability for Misuse:" : <>Absența Răspunderii pentru Utilizarea Abuzivă:</>}</strong> {en ? "Reznex, its founders, and the authors of its materials accept no legal, financial, civil, or criminal liability for actions, property damage, or security incidents caused by users who apply the information outside an isolated testing environment or without the network owner?s explicit consent." : <>Platforma Reznex, fondatorii și autorii materialelor nu își asumă nicio răspundere juridică, materială, civilă sau penală pentru acțiunile, daunele materiale sau prejudiciile de securitate provocate de utilizatori care aplică informațiile prezentate în afara unui mediu izolat de testare sau fără acordul explicit al proprietarului de rețea.
              </>}</li>
              <li>
                <strong>{en ? "Prior Authorization Is Mandatory:" : <>Obligația Absolută de Autorizare Prealabilă:</>}</strong> {en ? "Intercepting data traffic, disrupting network signals, cloning radio access, or running harmful scripts on equipment the user does not own is strictly prohibited. These techniques may be used only in a lab the user owns (e.g., their home network) or under a written contractual agreement (Penetration Testing Agreement)." : <>Interceptarea traficului de date, blocarea semnalelor de rețea, clonarea accesului radio sau executarea de scripturi dăunătoare pe echipamente care nu aparțin utilizatorului este strict interzisă. Utilizarea acestor tehnici este permisă doar în medii de laborator proprii (ex: rețeaua personală de acasă) sau pe baza unui acord contractual scris (Penetration Testing Agreement).
              </>}</li>
              <li>
                <strong>{en ? "Violations of Romanian and European Law:" : <>Încălcarea Cadrului Legal Național și European:</>}</strong> {en ? "Users are expressly warned that unauthorized use of the tools and techniques described on Reznex may result in criminal liability under " : <>Utilizatorul este avertizat de mod explicit că utilizarea neautorizată a uneltelor și tehnicilor descrise pe Reznex atrage răspunderea penală conform </>}<strong>{en ? "Law No. 161/2003" : <>Legii nr. 161/2003</>}</strong> {en ? " and the " : <>și </>}<strong>{en ? "Romanian Criminal Code" : <>Codului Penal Român</>}</strong> {en ? " (Title VII):" : <>(Titlul VII):
                </>}<ul className="list-[circle] pl-5 mt-1 space-y-1 text-[11px] text-gray-600 dark:text-zinc-400">
                  <li><strong>{en ? "Article 360 of the Criminal Code:" : <>Art. 360 Cod Penal:</>}</strong> {en ? "Illegal access to a computer system (punishable by 3 months to 3 years in prison or a fine)." : <>Accesul ilegal la un sistem informatic (pedeapsă cu închisoare de la 3 luni la 3 ani sau amendă).</>}</li>
                  <li><strong>{en ? "Article 361 of the Criminal Code:" : <>Art. 361 Cod Penal:</>}</strong> {en ? "Illegal interception of a computer data transmission (punishable by 1 to 5 years in prison)." : <>Interceptarea ilegală a unei transmisii de date informatice (pedeapsă cu închisoare de la 1 la 5 ani).</>}</li>
                  <li><strong>{en ? "Article 362 of the Criminal Code:" : <>Art. 362 Cod Penal:</>}</strong> {en ? "Tampering with the integrity of computer data (punishable by 1 to 5 years in prison)." : <>Alterarea integrității datelor informatice (pedeapsă cu închisoare de la 1 la 5 ani).</>}</li>
                  <li><strong>{en ? "Article 363 of the Criminal Code:" : <>Art. 363 Cod Penal:</>}</strong> {en ? "Disrupting the operation of computer systems, including DDoS or Wi-Fi deauthentication attacks (punishable by 2 to 7 years in prison)." : <>Perturbarea funcționării sistemelor informatice (inclusiv atacuri DDoS sau Deautentificare Wi-Fi – pedeapsă cu închisoare de la 2 la 7 ani).</>}</li>
                  <li><strong>{en ? "Article 365 of the Criminal Code:" : <>Art. 365 Cod Penal:</>}</strong> {en ? "Illegal operations involving devices or software designed or adapted to carry out attacks (punishable by 3 months to 2 years in prison or a fine)." : <>Operațiuni ilegale cu dispozitive sau programe informatice concepute sau adaptate în scopul comiterii de atacuri (pedeapsă cu închisoare de la 3 luni la 2 ani sau amendă).</>}</li>
                </ul>
              </li>
              <li>
                <strong>{en ? "Alignment with EU Directives and NIS2:" : <>Aliniere la Directivele UE și NIS2:</>}</strong> {en ? "All materials are prepared in accordance with the provisions of " : <>Toate materialele sunt redactate în conformitate cu dispozițiile </>}<em>{en ? "Directive 2013/40/EU" : <>Directivei 2013/40/UE</>}</em> {en ? " on attacks against information systems and support the cyber-resilience principles promoted by " : <>privind atacurile împotriva sistemelor informatice și sprijină principiile de reziliență cibernetică promovate de </>}<em>{en ? "Directive (EU) 2022/2555 (NIS2)" : <>Directiva (UE) 2022/2555 (NIS2)</>}</em>{en ? ". Reznex operates solely as an information resource and does not provide technical support, services, or assistance for carrying out unauthorized cyberattacks." : <>. Reznex activează strict ca mediu de informare și nu oferă sprijin tehnic, servicii sau asistență pentru desfășurarea de atacuri cibernetice neautorizate.
              </>}</li>
            </ul>
          </section>
{/* CAPITOLUL 18 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-white/[0.08] pb-2">
              <ShieldAlert className="h-4 w-4 text-amber-500 shrink-0" />
              <span>{en ? "17. Content Policy: Memes and Zero Tolerance for Explicit Material" : <>17. Politica de Conținut: Secțiunea Memes și Toleranță Zero pentru Materiale Explicite</>}</span>
            </h2>
            <p>
              {en ? "The " : <>Secțiunea </>}<strong>{en ? "Memes" : <>Memes</>}</strong> {en ? " section is for entertainment and humor specific to the technical, hardware, programming, and amateur-radio community. Uploading, sharing, or promoting content that violates community standards or the law is strictly prohibited." : <>este destinată exclusiv divertismentului și umorului specific comunității tehnice, de hardware, programare și radioamatorism. Încărcarea, distribuirea sau promovarea de conținut care încalcă bunele moravuri sau normele legale este strict interzisă.
            </>}</p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs">
              <li>
                <strong>{en ? "Anti-Virus and Anti-NSFW Protection:" : <>Protecție Antivirală și Anti-NSFW:</>}</strong> {en ? "Reznex uses automated and manual filtering and security systems to block NSFW (Not Safe For Work) material, including explicit, violent, pornographic, discriminatory, or offensive imagery." : <>Platforma Reznex utilizează sisteme automate și manuale de filtrare și securitate împotriva materialelor de tip NSFW (Not Safe For Work), a imaginilor cu caracter explicit, violent, pornografic, discriminatoriu sau ofensator.
              </>}</li>
              <li>
                <strong>{en ? "Zero Tolerance and Permanent Suspension:" : <>Toleranță Zero și Suspendare Definitivă:</>}</strong> {en ? "If a user uploads or attempts to publish explicit, illegal, or otherwise prohibited images, their account will be " : <>În cazul în care un utilizator încarcă sau încearcă să publice imagini explicite, ilegale sau interzise, contul acestuia va fi </>}<strong>{en ? "permanently suspended" : <>suspendat definitiv</>}</strong> {en ? " as soon as possible, without prior warning." : <>în cel mai scurt timp posibil, fără a fi necesară o avertizare prealabilă.
              </>}</li>
              <li>
                <strong>{en ? "Permanent Ban (IP/Identity):" : <>Interdicție Permanentă (IP/Identitate):</>}</strong> {en ? "Suspension is enforced under a zero-tolerance policy. Any attempt by a sanctioned user to return under another name, create a new account, or evade the sanctions will result in the automatic deletion of any associated accounts." : <>Măsura de suspendare se aplică în regim de toleranță zero. Orice încercare ulterioară a utilizatorului sancționat de a reveni pe platformă sub o altă denumire, prin crearea unui cont nou sau prin ocolirea sancțiunilor va duce la ștergerea automată a oricăror conturi asociate.
              </>}</li>
              <li>
                <strong>{en ? "Reports and Complaints:" : <>Sesizări și Raportare:</>}</strong> {en ? "Any report or complaint about inappropriate content, abuse, or violations of the Memes section rules must be submitted exclusively through the official " : <>Orice sesizare, plângere sau raportare cu privire la conținutul neadecvat, abuzuri sau încălcări ale regulilor din secțiunea Memes se va face exclusiv prin intermediul paginii oficiale de</>}{" "}
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900/5 dark:bg-white/5 hover:bg-amber-500/10 dark:hover:bg-amber-500/20 text-zinc-900 dark:text-zinc-200 hover:text-amber-600 dark:hover:text-amber-400 text-[11px] font-black transition-all duration-300 border border-zinc-900/10 dark:border-white/10 hover:border-amber-500/30 shadow-2xs backdrop-blur-xs align-middle"
                >
                  <span>{en ? "Contact" : <>Contact</>}</span>
                  <ArrowUpRight size={11} className="stroke-[2.5]" />
                </Link>
              </li>
            </ul>
          </section>
          
{/* CAPITOLUL 19 */}
<section className="space-y-3">
  <h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-white/[0.08] pb-2">
    <Home className="h-4 w-4 text-cyan-500 shrink-0" />
    <span>{en ? "18. Smart Home Section, Safety Measures, and Symbolic Certificates" : <>18. Utilizarea Secțiunii Smart Home, Măsuri de Siguranță și Diplome Simbolice</>}</span>
  </h2>
  <p>
    {en ? "The " : <>Secțiunea </>}<strong>{en ? "Smart Home" : <>Smart Home</>}</strong> {en ? " section and its hands-on modules are intended solely for education, learning, and personal development. Building hardware solutions and automations or working with electrical installations requires extra care and strict compliance with safety standards." : <>și modulele practice aferente sunt destinate exclusiv scopurilor educaționale, de învățare și dezvoltare personală. Implementarea soluțiilor hardware, a automatizărilor și lucrul cu instalațiile electrice necesită atenție sporită și respectarea strictă a normelor de siguranță.
  </>}</p>
  <ul className="list-disc pl-5 space-y-1.5 text-xs">
    <li>
      <strong>{en ? "Electrical Safety and Disclaimer:" : <>Siguranță Electrică și Declinarea Responsabilității:</>}</strong> {en ? "All tutorials, guides, and schematics in the Smart Home modules, including installing relays in wall boxes, sensors, or modifying electrical wiring, are for informational purposes only. Working with hazardous voltage (230 V) carries a risk of " : <>Toate tutorialele, ghidurile și schemele din modulele Smart Home (inclusiv instalarea de relee în doze, senzori sau modificări la rețeaua electrică) au caracter informativ. Lucrul cu tensiuni periculoase (230V) prezintă risc de </>}<strong>{en ? "electric shock, short circuits, or fire" : <>electrocutare, scurtcircuit sau incendiu</>}</strong>{en ? ". Users are solely responsible for their own safety. Reznex accepts no legal or financial liability for damage to equipment, property, or health." : <>. Utilizatorii sunt unicii responsabili pentru propria siguranță; platforma Reznex nu își asumă nicio răspundere legală sau materială pentru daune provocate echipamentelor, bunurilor sau sănătății.
    </>}</li>
    <li>
      <strong>{en ? "Working Safely:" : <>Lucrul în Condiții de Siguranță:</>}</strong> {en ? "We strongly recommend that any work on high-voltage wiring be done only after switching off the power at the main breaker, or, where appropriate, by an ANRE-licensed electrician." : <>Se recomandă cu fermitate ca orice intervenție la rețeaua electrică de înaltă tensiune să fie efectuată doar după întreruperea alimentării de la tabloul general sau, după caz, de către un electrician autorizat ANRE.
    </>}</li>
    <li>
      <strong>{en ? "Nature of the Diploma / Certificate of Completion:" : <>Natura Diplomei / Certificatului de Finalizare:</>}</strong> {en ? "The diploma or certificate awarded after completing the 10 Smart Home modules is a " : <>Diploma sau certificatul oferit la finalizarea celor 10 module Smart Home reprezintă un </>}<strong>{en ? "symbolic gift and a token of appreciation" : <>cadou simbolic și o recunoaștere morală</>}</strong> {en ? " from the Reznex community for completing the educational content. It is not a state-accredited diploma, professional certification, or official qualification in electrical installations or automation." : <>oferită de comunitatea Reznex pentru parcurgerea conținutului educațional. Aceasta nu reprezintă o diplomă acreditată de stat, o certificare profesională sau o calificare oficială în domeniul instalațiilor electrice ori automatizărilor.
    </>}</li>
    <li>
      <strong>{en ? "Reproduction and Reuse of Materials:" : <>Preluarea și Reutilizarea Materialelor:</>}</strong> {en ? "Educational materials, guides, and resources may be reproduced, shared, or used in other materials or projects, provided that " : <>Materialele didactice, ghidurile și resursele pot fi preluate, distribuite sau folosite în alte materiale/proiecte, cu condiția obligatorie de a include </>}<strong>{en ? "direct credit is given and the Reznex platform is clearly acknowledged" : <>credite directe și mențiunea clară către platforma Reznex</>}</strong> {en ? " (with a direct link to " : <>(cu link direct către </>}<a href="https://www.reznex.ro/" target="_blank" rel="noopener noreferrer" className="underline font-semibold hover:text-cyan-600 dark:hover:text-cyan-300 ">{en ? "https://www.reznex.ro/" : <>https://www.reznex.ro/</>}</a>{en ? "), and advance notice is sent to " : <>) și notificarea în prealabil prin adresa de e-mail </>}<a href="mailto:contact@reznex.ro" className="underline font-semibold hover:text-cyan-600 dark:hover:text-cyan-300 ">{en ? "contact@reznex.ro" : <>contact@reznex.ro</>}</a> {en ? " or through the page for " : <>sau prin intermediul paginii de</>}{" "}
      <Link
        href="/contact"
        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900/5 dark:bg-white/5 hover:bg-cyan-500/10 text-zinc-900 dark:text-white hover:text-cyan-600 dark:hover:text-cyan-400 text-[11px] font-black transition-all duration-300 border border-zinc-900/10 dark:border-white/10 hover:border-cyan-500/30 shadow-2xs backdrop-blur-xs align-middle"
      >
        <span>{en ? "Contact" : <>Contact</>}</span>
        <ArrowUpRight size={11} className="stroke-[2.5]" />
      </Link>
    </li>
  </ul>
</section>
{/* CAPITOLUL 20 - NOU: LINK-URI EXTERNE, DEZVĂLUIRE AFILIERE (AFFILIATE DISCLOSURE) ȘI INTEGRITATEA TRIMITERILOR COMERCIALE */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-white/[0.08] pb-2">
              <ExternalLink className="h-4 w-4 text-gray-800 shrink-0 dark:text-zinc-200" />
              <span>{en ? "19. External Links, Affiliate Transparency, and Third-Party Link Safety" : <>19. Politica Link-urilor Externe, Transparența Afilierii și Siguranța Trimiterilor Terțe</>}</span>
            </h2>
            <p>
              {en ? "Articles, hardware projects, and comments may contain hyperlinks to third-party websites, such as component stores, code repositories, datasheets, or external documentation." : <>În cadrul articolelor, proiectelor hardware sau comentariilor, pot exista legături hipertext (hyperlinks) către site-uri terțe (magazine de componente, depozite de cod, fișe tehnice / datasheets sau documentații externe).
            </>}</p>

            <div className="bg-gray-50 dark:bg-[#18181b] border border-gray-200 dark:border-white/[0.08] rounded-xl p-4 font-mono text-xs text-gray-700 dark:text-zinc-300 space-y-3">
              <span className="font-bold uppercase block tracking-wide text-[10px] text-amber-700 dark:text-amber-300 ">
                {en ? "[AFFILIATE AND REDIRECT LIABILITY DISCLOSURE]:" : <>[DEZVĂLUIRE PRIVIND AFILIEREA ȘI RESPONSABILITATEA REDIRECȚIONĂRILOR (DISCLOSURE)]:
              </>}</span>
              <p>
                {en ? "REZNEX DOES NOT GUARANTEE OR ENDORSE THIRD-PARTY WEBSITES LINKED ON THE PLATFORM, AND ACCEPTS NO RESPONSIBILITY FOR THEIR CONTENT, PRIVACY POLICIES, CYBERSECURITY, OR BUSINESS PRACTICES." : <>REZNEX NU GARANTEAZĂ, NU APROBĂ ȘI NU ÎȘI ASUMĂ RESPONSABILITATEA PENTRU CONȚINUTUL, POLITICILE DE CONFIDENȚIALITATE, SECURITATEA CIBERNETICĂ SAU PRACTICILE COMERCIALE ALE SITE-URILOR TERȚE SPRE CARE EXISTĂ LINK-URI PE PLATFORMĂ.
              </>}</p>
              <p>
                {en ? "YOU OPEN ANY EXTERNAL LINK AT YOUR OWN RISK. REZNEX IS NOT A PARTY TO ANY TRANSACTION OR CONTRACT BETWEEN A USER AND A LINKED STORE OR PLATFORM." : <>ACCESAREA ORICĂRUI LINK EXTERN SE FACE PE PROPRIUL RISC AL UTILIZATORULUI. REZNEX NU ESTE PARTE ÎN NICIO TRANZACȚIE SAU CONTRACT ÎNCHEIAT ÎNTRE UTILIZATOR ȘI MAGAZINELE SAU PLATFORMELE REDIRECȚIONATE.
              </>}</p>
            </div>

            <p>
              {en ? "The following rules govern external links and affiliate marketing:" : <>Ghidul de conduită privind trimiterile externe și politica de marketing afiliat sunt guvernate de următoarele reguli stricte:
            </>}</p>
            <ul className="list-disc pl-5 space-y-2 text-xs">
              <li>
                <strong>{en ? "Affiliate Link Transparency (in accordance with EU commercial practices rules):" : <>Transparența Link-urilor de Afiliere (Conform Directivelor UE privind Practicile Comerciale):</>}</strong> {en ? "If a link added by an administrator to an article contains an affiliate code, meaning Reznex may earn a small commission from a purchase at no extra cost to the user, this will be clearly labelled next to the link, for example: " : <>În situația în care un link inclus de administrator în cadrul unui articol conține un cod de afiliat (prin care Reznex poate primi un mic comision la o eventuală achiziție, fără niciun cost suplimentar pentru utilizator), acest lucru va fi marcat explicit și lizibil în proximitatea link-ului (ex: </>}<em>{en ? "[Affiliate Link]" : <>[Link Afiliat]</>}</em>{en ? ", " : <>, </>}<em>{en ? "[Ad]" : <>[Ad]</>}</em> {en ? " or a dedicated explanatory note." : <>sau prin notă explicativă dedicată).
              </>}</li>
              <li>
                <strong>{en ? "User-Added Spam and Affiliate Links Are Prohibited:" : <>Interdicția Link-urilor Spam/Afiliate introduse de Utilizatori:</>}</strong> {en ? "Community members may not add personal affiliate links, disguised redirects (obscure URL shorteners), commercial advertising, or SEO backlink spam to project descriptions or comments. The administrator may remove tracking or affiliate codes, or delete the post entirely." : <>Membrilor comunității le este strict interzisă introducerea de link-uri de afiliere personale, link-uri de redirecționare mascată (shorteners obscure), reclame comerciale sau campanii SEO de tip &quot;backlink spam&quot; în descrierea proiectelor sau în comentarii. Administratorul își rezervă dreptul de a stripa (elimina) codurile de urmărire/afiliere sau de a șterge complet postarea.
              </>}</li>
              <li>
                <strong>{en ? "Link Safety (Anti-Malware and Anti-Phishing):" : <>Securitatea Trimiterilor (Anti-Malware & Phishing):</>}</strong> {en ? "Reznex makes reasonable efforts to block links to malicious domains. However, because internet domains can change, Reznex cannot be held responsible if a third-party link is later compromised, redirected to phishing content, or infected with malware." : <>Reznex depune eforturi rezonabile pentru a bloca trimiterile către domenii malițioase. Cu toate acestea, din cauza dinamicii domeniilor de internet, Reznex nu poate fi tras la răspundere dacă un link terț extern este compromis ulterior, reorientat către conținut de tip phishing sau infectat cu software dăunător.
              </>}</li>
              <li>
                <strong>{en ? "Integrity of External Datasheets and Licences:" : <>Integritatea Fișelor Tehnice (Datasheets) și Licențelor Externe:</>}</strong> {en ? "Links to manufacturers? datasheets (TI, Microchip, STMicroelectronics, etc.) are provided solely for technical reference. Reznex claims no ownership of the trademarks, schematics, or official documentation belonging to those third-party companies." : <>Orice link către fișe tehnice ale producătorilor (TI, Microchip, STMicroelectronics etc.) are scop exclusiv de documentare tehnică. Reznex nu pretinde niciun drept de proprietate asupra mărcilor, schemelor sau documentațiilor oficiale aparținând respectivelor companii terțe.
              </>}</li>
            </ul>
          </section>
          {/* CAPITOLUL 21 - NOU: CURSUL EDUCAȚIONAL RFID & NFC, EXONERAREA DE RĂSPUNDERE ȘI STATUTUL DIPLOMEI SIMBOLICE */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-white/[0.08] pb-2">
              <GraduationCap className="h-4 w-4 text-gray-800 shrink-0 dark:text-zinc-200" />
              <span>{en ? "20. RFID & NFC Educational Course, Disclaimer, and Status of the Symbolic Certificate" : <>20. Cursul Educațional RFID & NFC, Exonerarea de Răspundere și Statutul Diplomei Simbolice</>}</span>
            </h2>
            <p>
              {en ? "All resources, guides, written lessons, radio-protocol analyses, and technical demonstrations in the RFID & NFC Architecture course (and related Cybersecurity / Smart Home sections) are provided solely for educational, informational, and cybersecurity-awareness purposes." : <>Toate resursele, ghidurile, lecțiile text, analizele de protocoale radio și demonstrațiile tehnice prezentate în cadrul Cursului RFID & NFC Architecture (și în secțiunile conexe de Cybersecurity / Smart Home) sunt create și puse la dispoziție în scop exclusiv educațional, informativ și de conștientizare privind securitatea cibernetică.
            </>}</p>

            <div className="bg-gray-50 dark:bg-[#18181b] border border-gray-200 dark:border-white/[0.08] rounded-xl p-4 font-mono text-xs text-gray-700 dark:text-zinc-300 space-y-3">
              <span className="font-bold uppercase block tracking-wide text-[10px] text-red-700 dark:text-red-300 ">
                {en ? "[DISCLAIMER: EDUCATIONAL PURPOSE AND STATUS OF THE CERTIFICATE]" : <>[EXONERARE PRIVIND SCOPUL EDUCAȚIONAL ȘI STATUTUL DIPLOMEI]:
              </>}</span>
              <p>
                {en ? "ALL INFORMATION, TECHNICAL DIAGRAMS, CLONING EXAMPLES, VULNERABILITY ANALYSES (E.G., MIFARE CLASSIC, CRYPTO1, RELAY ATTACKS), AND HARDWARE AUDIT METHODS ARE STRICTLY DEMONSTRATIVE, THEORETICAL, AND EDUCATIONAL (WHITE-HAT / DEFENSIVE SECURITY)." : <>TOATE INFORMAȚIILE, SCHEMELE TEHNICE, EXEMPLELE DE CLONARE, ANALIZA VULNERABILITĂȚILOR (EX. MIFARE CLASSIC, CRYPTO1, RELAY ATTACKS) ȘI METODELE DE AUDIT HARDWARE AU CARACTER STRICT DEMONSTRATIV, TEORETIC ȘI DIDACTIC (WHITE-HAT / DEFENSIVE SECURITY).
              </>}</p>
              <p>
                {en ? "THE PDF DIPLOMA / CERTIFICATE AUTOMATICALLY GENERATED AT THE END OF THE COURSE IS AN HONORARY GIFT AND A STRICTLY SYMBOLIC REWARD FOR COMPLETING THE PLATFORM?S WRITTEN MATERIALS. IT HAS NO LEGAL VALUE, IS NOT A STATE DIPLOMA, IS NOT ACCREDITED BY THE MINISTRY OF EDUCATION, ANCOM, OR ANY OTHER OFFICIAL BODY, AND DOES NOT CERTIFY A LEGALLY RECOGNIZED PROFESSIONAL QUALIFICATION." : <>DIPLOMA / CERTIFICATUL DE ABSOLVIRE ÎN FORMAT PDF GENERAT AUTOMAT LA FINALUL CURSULUI REPREZINTĂ UN CADOU ONOARIC ȘI O CONFIRMARE RECOMPENSATORIE STRICT SIMBOLICĂ A PARCURGERII MATERIALELOR TEXT DE PE PLATFORMĂ. DIPLOMA NU ARE VALOARE JURIDICĂ, NU CONSTITUIE O DIPLOMĂ DE STAT, NU ESTE ACREDITATĂ DE MINISTERUL EDUCAȚIEI, ANCOM SAU DE ALTE INSTITUȚII OFICIALE ȘI NU ATESTĂ O CALIFICARE PROFESIONALĂ RECUNOSCUTĂ LEGAL.
              </>}</p>
            </div>

            <p>
              {en ? "Access to the educational materials and use of the symbolic certificate generated by Reznex are subject to the following mandatory conditions:" : <>Parcurgerea materialelor educaționale și utilizarea diplomei simbolic generate pe Reznex sunt supuse următoarelor condiții imperative:
            </>}</p>
            <ul className="list-disc pl-5 space-y-2 text-xs">
              <li>
                <strong>{en ? "No Official Accreditation:" : <>Absența Acreditării Oficiale:</>}</strong> {en ? "The downloadable PDF certificate is an internal symbolic award from Reznex, offered as a bonus for completing the modules. Users understand and accept that it cannot be used as an official professional qualification with employers, government authorities, or accredited educational institutions." : <>Certificatul PDF descărcabil este o atestare simbolică internă oferită de Reznex ca bonus/cadou pentru parcurgerea modulelor. Utilizatorul înțelege și acceptă că acest document nu poate fi folosit ca calificare profesională oficială în raport cu angajatorii, autoritățile de stat sau instituțiile de învățământ acreditate.
              </>}</li>
              <li>
                <strong>{en ? "Ethical and Lawful Use (Ethical Hacking):" : <>Utilizare Etică și Legală (Ethical Hacking):</>}</strong> {en ? "Information about how RFID/NFC tags work and their vulnerabilities is intended to explain security architecture and help users secure their own systems. It is strictly prohibited to use this knowledge to clone third-party cards without authorization, gain unlawful access to private premises, tamper with access-control systems, or engage in any other criminal activity." : <>Informațiile despre modul de funcționare și vulnerabilitățile tagurilor RFID/NFC sunt destinate înțelegerii arhitecturii de protecție și securizării propriilor sisteme. Este strict interzisă utilizarea cunoștințelor dobândite pentru clonarea neautorizată a cartelelor terților, accesul ilegal în spații private, alterarea sistemelor de control acces sau orice altă activitate infracțională.
              </>}</li>
              <li>
                <strong>{en ? "No Liability for Misuse:" : <>Absența Răspunderii pentru Utilizarea Abuzivă:</>}</strong> {en ? "The Reznex administrator accepts no legal, financial, or criminal liability for illegal actions, property damage, or other harm caused by users who attempt to reproduce or misuse the methods in this course on equipment or property they do not own." : <>Administratorul Reznex nu poartă nicio răspundere legală, materială sau penală pentru acțiunile ilegale, daunele materiale sau prejudiciile cauzate de utilizatorii care încearcă să replice sau să aplice abuziv metodele prezentate în curs pe echipamente sau proprietăți care nu le aparțin.
              </>}</li>
              <li>
                <strong>{en ? "Responsibility for Hardware Equipment:" : <>Responsabilitatea Privind Echipamentele Hardware:</>}</strong> {en ? "Users operate radio-audit or emulation tools, such as Flipper Zero, Proxmark3, USB readers, or ESP32 boards, at their own risk and must comply with Romanian and European laws on the radio spectrum and private property." : <>Utilizarea uneltelor de audit radio sau emulare (cum ar fi Flipper Zero, Proxmark3, cititoare USB sau plăci ESP32) se face pe propria răspundere a utilizatorului, acesta având obligația de a respecta legislația națională și europeană privind spectrul radio și proprietatea privată.
              </>}</li>
              <li>
                <strong>{en ? "Nature of End-of-Course Gifts and Bonuses:" : <>Natura Cadourilor și Bonusurilor de Final:</>}</strong> {en ? "Any gifts, downloadable materials, symbolic certificates, or resources offered upon course completion are provided free of charge by Reznex. They may be changed, updated, or withdrawn at any time without prior notice and without creating contractual obligations." : <>Eventualele cadouri, materiale descărcabile, diplome simbolice sau resurse oferite la finalizarea cursului reprezintă atenții acordate gratuit din partea Reznex și pot fi modificate, actualizate sau retrase oricând fără o notificare prealabilă și fără a crea obligații contractuale.
              </>}</li>
            </ul>
          </section>

{/* CAPITOLUL 21 - NOU: CURSURI ONLINE, MATERIALE EDUCAȚIONALE ȘI CERTIFICATE SIMBOLICE */}
<section className="space-y-3">
  <h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-white/[0.08] pb-2">
    <GraduationCap className="h-4 w-4 text-gray-800 shrink-0 dark:text-zinc-200" />
    <span>{en ? "20.1. Educational Courses (RFID), Learning Materials, and Certificates Without Official Recognition" : <>20.1. Cursurile Educaționale (RFID), Materialele Didactice și Certificatele Fără Valoare Oficială</>}</span>
  </h2>
  <p>
    {en ? "Reznex provides users with learning modules and interactive technical courses, including a course on RFID technology. These materials are intended solely for personal development, encouraging an interest in electronics, and informational and educational purposes." : <>Platforma Reznex pune la dispoziția utilizatorilor module de învățare și cursuri tehnice interactive (cum ar fi cursul dedicat tehnologiei RFID). Accesarea și parcurgerea acestor materiale sunt destinate exclusiv dezvoltării personale, stimulării pasiunii pentru electronică și scopurilor informativ-educaționale.
  </>}</p>

  <div className="bg-gray-50 dark:bg-[#18181b] border border-gray-200 dark:border-white/[0.08] rounded-xl p-4 font-mono text-xs text-gray-700 dark:text-zinc-300 space-y-3">
    <span className="font-bold uppercase block tracking-wide text-[10px] text-amber-700 dark:text-amber-300 ">
      {en ? "[DISCLAIMER: EDUCATIONAL CONTENT AND SYMBOLIC CERTIFICATES]" : <>[DISCLAIMER PRIVIND CARACTERUL EDUCAȚIONAL ȘI DIPLOMELE SIMBOLICE]:
    </>}</span>
    <p>
      {en ? "ALL COURSE MATERIALS, INCLUDING THE RFID COURSE, ARE STRICTLY INFORMATIONAL AND EDUCATIONAL. THEY DO NOT CONSTITUTE ACCREDITED PROFESSIONAL TRAINING." : <>TOATE MATERIALELE DIN CADRUL CURSURILOR (INCLUSIV CURSUL RFID) AU CARACTER STRICT INFORMATIV ȘI EDUCAȚIONAL. ACESTEA NU CONSTITUIE FORMARE PROFESIONALĂ ACREDITATĂ.
    </>}</p>
    <p>
      {en ? "ANY DIPLOMA OR CERTIFICATE OF COMPLETION GENERATED BY THE PLATFORM IS A SYMBOLIC GIFT AND ACKNOWLEDGEMENT THAT THE MATERIAL HAS BEEN COMPLETED. IT HAS NO ACADEMIC, LEGAL, OR OFFICIAL VALUE." : <>DIPLOMA SAU CERTIFICATUL DE FINALIZARE GENERAT DE PLATFORMĂ REPREZINTĂ EXCLUSIV UN CADOU SIMBOLIC, O CONFIRMARE A PARCURGERII MATERIALULUI ȘI NU ARE NICIO VALOARE ACADEMICĂ, JURIDICĂ SAU OFICIALĂ.
    </>}</p>
  </div>

  <p>
    {en ? "Taking courses and using the certificates awarded are subject to the following conditions:" : <>Parcurgerea cursurilor și utilizarea certificatelor acordate se supun următoarelor condiții:
  </>}</p>
  <ul className="list-disc pl-5 space-y-2 text-xs">
    <li>
      <strong>{en ? "Informational and Educational Nature:" : <>Caracter Informativ și Didactic:</>}</strong> {en ? "Course information, including diagrams, theoretical explanations, and code examples, is structured for independent learning. Reznex does not guarantee that applying this knowledge in industrial or commercial environments is risk-free or appropriate without prior professional certification." : <>Informațiile prezentate în cursuri (scheme, explicații teoretice, exemple de cod) sunt structurate pentru învățare individuală. Administratorul Reznex nu garantează că aplicarea acestor cunoștințe în medii industriale sau comerciale este lipsită de riscuri sau adecvată fără o certificare profesională prealabilă.
    </>}</li>
    <li>
      <strong>{en ? "No State or Academic Accreditation:" : <>Lipsa Acreditării Statale sau Academice:</>}</strong> {en ? "Courses offered on the platform are not accredited by the Ministry of Education, the Ministry of Labour, or any other national or international professional-qualification body. Reznex is not an accredited educational institution." : <>Cursurile oferite pe platformă nu sunt acreditate de Ministerul Educației, Ministerul Muncii sau de alte organisme naționale ori internaționale de calificare profesională. Platforma Reznex nu este o instituție de învățământ acreditată.
    </>}</li>
    <li>
      <strong>{en ? "Value of the Certificate / Diploma:" : <>Valoarea Certificatului/Diplomei:</>}</strong> {en ? "Certificates or diplomas awarded after completing course modules, such as the RFID course, are purely symbolic digital rewards designed to encourage learning through gamification. They do not certify a professional qualification, cannot be used for academic credit, and have no legal standing with employers or public institutions." : <>Certificatele sau diplomele obținute în urma completării modulelor de curs (ex. Cursul RFID) au un caracter pur simbolic, fiind concepute ca o recompensă digitală și un element de motivare (gamification). Acestea nu atestă o calificare profesională, nu pot fi folosite pentru echivalarea de studii și nu au valoare juridică în fața angajatorilor sau a instituțiilor publice.
    </>}</li>
    <li>
      <strong>{en ? "Disclaimer for Practical Implementation:" : <>Exonerarea de Răspundere pentru Implementare:</>}</strong> {en ? "Reznex accepts no liability for property damage, component failures, or other harm caused by incorrectly carrying out experiments or implementing code or diagrams presented in the courses." : <>Reznex nu își asumă răspunderea pentru eventualele pagube materiale, defecțiuni de componente sau prejudicii cauzate de punerea în practică incorectă a experimentelor, codurilor sau schemelor prezentate în cadrul cursurilor.
    </>}</li>
  </ul>
</section>


          {/* CAPITOLUL 22 - NOU: ANTENE, FOTOGRAFIA DE TEREN ȘI OBIECTIVE STRATEGIC/MILITARE */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-white/[0.08] pb-2">
              <StrategicAntennaShieldIcon className="h-4 w-4 text-red-700 shrink-0 dark:text-red-300 " />
              <span>
                {en ? "21. Field Photography, Radio Antennas, and Restrictions on Photographing Strategic or Military Sites" : <>21. Fotografia de Teren, Antenele Radio și Interdicția Fotografierii Obiectivelor Strategice sau Militare
              </>}</span>
            </h2>

            <p>
              {en ? "The antenna and radio-infrastructure section of Reznex is strictly technical and educational, and is intended for radio amateurs and RF engineering enthusiasts." : <>Secțiunea dedicată antenelor și infrastructurilor radio din cadrul platformei Reznex are un scop strict tehnic, didactic și educativ, adresat exclusiv comunității de radioamatori și pasionaților de inginerie RF.
            </>}</p>

            <div className="bg-red-50/80 border border-red-200/80 rounded-xl p-4 font-mono text-xs text-red-950 space-y-3 shadow-xs dark:bg-red-950/30 dark:border-red-400/25 dark:text-red-300 ">
              <span className="font-bold uppercase block tracking-wide text-[10px] text-red-700 flex items-center gap-1.5 dark:text-red-300 ">
                <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
                {en ? "[STRICT BAN ON MILITARY AND STRATEGIC SITES]:" : <>[INTERDICȚIE STRICTĂ PRIVIND OBIECTIVELE MILITARE ȘI STRATEGICE]:
              </>}</span>
              <p className="font-extrabold uppercase">
                {en ? "REZNEX STRICTLY PROHIBITS PHOTOGRAPHING, FILMING, MAPPING, OR PUBLISHING ANY MATERIAL SHOWING ANTENNAS, RF TOWERS, RADIO-NAVIGATION STATIONS, OR EQUIPMENT located within or forming part of military bases, defense units, or the state?s strategic sites." : <>REZNEX INTERZICE CU DESĂVÂRȘIRE FOTOGRAFIEREA, FILMAREA, HARTA RASTER SAU PUBLICAREA PE PLATFORMĂ A ORICĂROR MATERIALE REPREZENTÂND ANTENE, TURNURI RF, STAȚII DE RADIONAVIGAȚIE SAU ECHIPAMENTE AFLATE ÎN CADRUL SAU ÎN STRUCTURA BAZELOR MILITARE, UNITĂȚILOR DE APĂRARE SAU OBIECTIVELOR STRATEGICE ALE STATULUI.
              </>}</p>
              <p className="text-[11px] font-semibold text-red-900 dark:text-red-300 ">
                {en ? "Reznex does not support or encourage, and strongly condemns, any attempt to collect visual or geospatial data about national-security infrastructure without authorization." : <>Reznex nu susține, nu încurajează și dezavuează ferm orice încercare de culegere nedestinată de date vizuale sau geospațiale aferente infrastructurilor de siguranță națională.
              </>}</p>
            </div>

            <p>
              {en ? "Users who upload photographs, coordinates, or specifications about radio antennas assume full legal responsibility and must strictly comply with the following provisions:" : <>Utilizatorii care încarcă fotografii, coordonate sau specificații privind antene radio își asumă integral responsabilitatea legală, cu respectarea strictă a următoarelor dispoziții:
            </>}</p>

            <ul className="list-disc pl-5 space-y-2 text-xs text-gray-700 dark:text-zinc-300">
              <li>
                {t("legal.review.photography", "Respectați restricțiile legale de acces și fotografiere, indicatoarele de interdicție, dreptul la viață privată și protecția informațiilor clasificate. Obțineți autorizațiile cerute pentru zona și activitatea concretă; vizibilitatea unui obiectiv din spațiul public nu reprezintă automat permisiune de fotografiere sau publicare.")}</li>
              <li>
                <strong>{en ? "Public and Civilian Areas Only:" : <>Exclusivitatea Spațiului Public și Civil:</>}</strong> {en ? "Only images and data relating to strictly civilian radio equipment are permitted: portable SOTA/POTA stations, privately built Yagi/dipole antennas, commercial amateur-radio systems (e.g., QO-100), or civilian telecommunications towers accessible to the public without security restrictions." : <>Sunt permise doar imaginile și datele referitoare la echipamente radio cu caracter strict civil: stații portabile SOTA/POTA, antene directive Yagi/Dipol de construcție proprie, sisteme comerciale de radioamatori (ex. QO-100) sau turnuri de telecomunicații civile accesibile publicului larg fără restricții de securitate.
              </>}</li>
              <li>
                <strong>{en ? "Immediate Removal and Reporting to Authorities:" : <>Eliminarea Imediată și Raportarea la Autorități:</>}</strong> {en ? "Reznex reserves the right to remove without notice any post showing images from inside or near military-protection zones marked with legal prohibition signs. At the official request of the authorities, Reznex may also provide the user?s identifying information to law-enforcement or national-security agencies." : <>Reznex își rezervă dreptul de a șterge direct, fără preaviz, orice postare ce conține cadre vizuale din interiorul sau proximitatea zonelor de protecție militară (marcate conform legii cu indicatoare de interdicție) și de a transmite datele de identificare ale utilizatorului organelor de urmărire penală sau instituțiilor de siguranță națională, la solicitarea oficială a acestora.
              </>}</li>
              <li>
                <strong>{en ? "Platform Disclaimer (User-Generated Content):" : <>Exonerarea Totală a Platformei (UGC):</>}</strong> {en ? "Media content is entirely user-generated. Reznex administrators do not conduct on-site inspections to verify locations and cannot be held legally, civilly, or criminally liable for users? unlawful acts in military or public-safety zones." : <>Conținutul media este generat în întregime de utilizatori (User Generated Content). Administratorul Reznex nu efectuează inspecții fizice în teren pentru veridicitatea zonelor și nu poate fi tras la răspundere juridică, civilă sau penală pentru faptele ilicite ale utilizatorilor care încalcă regimul zonelor militare sau de siguranță publică.
              </>}</li>
            </ul>
          </section>


          {/* CAPITOLUL 23 */}
          <section className="space-y-3 pt-4">
            <h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-white/[0.08] pb-2">
              <FileText className="h-4 w-4 text-gray-700 dark:text-zinc-300 shrink-0" />
              <span>{en ? "22. Dispute Resolution and Governing Law" : <>22. Soluționarea Neînțelegerilor și Legea Aplicabilă</>}</span>
            </h2>
            <p>
              {en ? "These terms are governed by the substantive and procedural laws in force in Romania. Any disagreement, dispute, or complaint relating to use of the website, its content, or the community?s operation will be addressed amicably through respectful communication." : <>Prezenții termeni sunt guvernați de legislația materială și procesuală în vigoare pe teritoriul României. Orice neînțelegere, dispută sau reclamație apărută în legătură cu utilizarea site-ului, conținutul lui sau funcționarea comunității va fi analizată și rezolvată pe cale amiabilă, prin intermediul unei comunicări civilizate.
            </>}</p>

            <div className="mt-4 rounded-xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-[#18181b]/80 p-4 space-y-2">
              <p className="text-xs font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <Mail className="h-4 w-4 text-gray-700 dark:text-zinc-300" />
                <span>{en ? "Official support and reporting channels:" : <>Canale oficiale de suport și sesizări:</>}</span>
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 text-xs font-medium text-gray-700 dark:text-zinc-300 pt-1">
                <Link 
                  href="/contact" 
                  className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-[#121215] px-3 py-1.5 text-gray-900 dark:text-white shadow-xs hover:border-gray-400 transition-colors"
                >
                  <span>{en ? "Contact form" : <>Formular Contact</>}</span>
                  <ExternalLink className="h-3.5 w-3.5 text-gray-400" />
                </Link>
                <a 
                  href="mailto:contact@reznex.ro" 
                  className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-[#121215] px-3 py-1.5 text-gray-900 dark:text-white shadow-xs hover:border-gray-400 transition-colors"
                >
                  <span>{en ? "contact@reznex.ro" : <>contact@reznex.ro</>}</span>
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
