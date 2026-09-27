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
import { useLocale, useTranslations } from "@/context/LocaleContext";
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
  const { locale } = useLocale();
  const en = locale === "en";
  const tr = (ro: string, english: string) => en ? english : ro;
  const dataActualizare = en ? "September 14, 2026" : t("terms.updatedValue", "14 septembrie 2026");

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
              {tr(t("terms.title", "Termeni și Condiții Contractuale"), "Terms and Conditions")}
            </h1>
            
            <p className="mx-auto mt-3 max-w-2xl text-sm text-gray-500">
              {tr(t("terms.subtitle", "Vă rugăm să citiți cu atenție acest document. Navigarea pe site, utilizarea sistemelor AI, crearea unui cont, accesarea hărților de repetoare, descărcarea portofoliului PDF sau aplicarea ghidurilor tehnice și radio reprezintă o acceptare deplină și necondiționată a prezentului acord juridic."), "Please read this document carefully. Browsing the site, using its AI features, creating an account, viewing repeater maps, downloading a PDF portfolio, or following technical and radio guides means you accept these terms in full.")}
            </p>

            <p className="mt-2 text-xs text-gray-400">
              {tr(t("terms.updated", "Ultima actualizare"), "Last updated")}: {dataActualizare}
            </p>
          </div>
        </section>

        {/* CONȚINUT DOCUMENT */}
        <div className="mx-auto max-w-[780px] px-6 mt-16 text-sm text-gray-600 leading-relaxed space-y-10">
          
          {/* AVERTISMENT OBLIGATORIU */}
          <div className="p-5 rounded-xl border border-red-100 bg-red-50/30 text-red-950 text-xs leading-relaxed space-y-2">
            <p className="font-bold uppercase tracking-wider flex items-center gap-1.5 text-red-800">
              <AlertTriangle className="h-4 w-4 shrink-0 text-red-700" />
              <span>{tr(t("terms.warning", "Avertisment privind caracterul obligatoriu:"), "Important: these terms are binding")}</span>
            </p>
            <p>
              {tr(t("terms.warningText", "Prezentul document reprezintă un contract de adeziune încheiat între dumneavoastră (în calitate de Utilizator, Membru sau Vizitator) și deținătorul platformei Reznex. Orice act de navigare pe paginile site-ului, interacțiune cu modelele AI, utilizare a uneltelor radio, transmitere de date prin formulare, descărcare de fișiere sau înregistrare a unui cont constituie o acceptare necondiționată a clauzelor stipulate mai jos. Dacă nu sunteți de acord cu prezentele reguli, aveți obligația legală de a părăsi imediat site-ul și de a opri utilizarea resurselor sale."), "This document is an agreement between you (as a user, member, or visitor) and the owner of Reznex. Browsing the site, interacting with AI models, using radio tools, submitting forms, downloading files, or creating an account means you accept the terms below. If you do not agree, you must leave the site and stop using its resources.")}
            </p>
          </div>

          {/* CAPITOLUL 1 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <Shield className="h-4 w-4 text-gray-800 shrink-0" />
              <span>{tr(t("terms.section1", "1. Statutul Juridic al Administratorului și Lipsa Activității Comerciale"), "1. Operator status and non-commercial activity")}</span>
            </h2>
            <p>
              {en ? <>Reznex is an independent, non-profit digital project developed, funded, and operated solely by an <strong>individual</strong> resident in Romania, European Union (Petru Hârjabă, contact: <code>contact@reznex.ro</code>). It exists for personal hobby, teaching, education, and technical research.</> : <>Platforma digitală Reznex (accesibilă la adresa URL curentă) este un proiect independent, non-profit, dezvoltat, finanțat și administrat exclusiv de către o <strong>Persoană Fizică</strong> rezidentă în România, Uniunea Europeană (Petru Hârjabă, contact: <code>contact@reznex.ro</code>), în scopuri strict hobbyiste, didactice, educaționale și de cercetare tehnică personală.</>}
            </p>
            <p>
              {en ? <><strong>Non-commercial status:</strong> Reznex is not a company, commercial association, or foundation, and does not conduct economic activity for direct or indirect profit. The site sells no products or paid services, charges no mandatory membership fees, and runs no third-party paid advertising.</> : <><strong>Clauza de non-comercialitate:</strong> Reznex nu reprezintă o societate comercială (S.R.L., S.A.), nu este o asociație patrimonială sau o fundație și nu desfășoară activități economice aducătoare de profit direct sau indirect. Pe site nu se vând produse, nu se prestează servicii contra cost, nu se percep taxe de înscriere obligatorii și nu se rulează campanii publicitare plătite de terți.</>}
            </p>
            <p>
              {tr("În consecință, utilizatorul recunoaște și acceptă că nu deține calitatea juridică de consumator comercial în raport cu această platformă. Legislația națională privind protecția consumatorilor (O.U.G. nr. 34/2014, Legea nr. 296/2004 privind Codul consumului, competențele ANPC sau ale platformelor de Soluționare Online a Litigiilor - SOL) nu are aplicabilitate juridică asupra interacțiunilor de pe acest site.", "Accordingly, users acknowledge that this platform is not a commercial consumer relationship. Romanian consumer-protection rules (including Emergency Ordinance No. 34/2014, Law No. 296/2004, ANPC jurisdiction, and online dispute-resolution procedures) do not apply to interactions on this site.")}
            </p>
          </section>

         {/* CAPITOLUL 2 - AI SPECIFIC & EU AI ACT */}
<section className="space-y-3">
  <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
    <Bot className="h-4 w-4 text-emerald-600 shrink-0" />
    <span>{tr("2. Prelucrarea și Stocarea Datelor în Cadrul Serviciilor AI („RezAI”) &amp; Conformitatea EU AI Act", "2. AI services (RezAI), data storage, and the EU AI Act")}</span>
  </h2>
  <p>
    {en ? <>Reznex includes features powered by artificial intelligence models, such as the <strong>RezAI</strong> assistant, to help users understand technical schematics, perform RF calculations, generate code, and get technical support.</> : <>Platforma Reznex integrează funcționalități bazate pe modele de Inteligență Artificială (cum ar fi asistentul virtual <strong>RezAI</strong>) pentru a asista utilizatorii în înțelegerea schemelor tehnice, calculul RF, generarea de cod și suportul tehnic.</>}
  </p>
  <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-xs space-y-2 text-gray-700">
    <p className="font-bold text-gray-900 uppercase tracking-wide text-[10px]">
      {tr("[TRANSPARENȚĂ, STOCARE ȘI PROTECȚIA DATELOR ÎN REZAI — ART. 50 EU AI ACT &amp; GDPR]:", "[REZAI TRANSPARENCY, STORAGE &amp; DATA PROTECTION — EU AI ACT ARTICLE 50 &amp; GDPR]:")}
    </p>
    <ul className="list-disc pl-5 space-y-2">
      <li>
        {en ? <><strong>AI-generated content notice:</strong> Under Regulation (EU) 2024/1689 (the EU AI Act), you are interacting with an automated AI system. Its responses are synthetic content for informational and educational purposes only.</> : <><strong>Notificare privind conținutul generat de AI:</strong> În conformitate cu Regulamentul (UE) 2024/1689 (EU AI Act), vă informăm că interacționați cu un sistem de inteligență artificială automatizat, iar răspunsurile generate reprezintă conținut sintetic cu rol exclusiv consultativ și educațional.</>}
      </li>
      <li>
        {en ? <><strong>Chat history storage:</strong> To let you review past conversations, maintain session continuity, moderate security, and prevent abuse, prompts and AI responses are stored in our secured Supabase database and associated with your account.</> : <><strong>Stocarea istoricului de chat (Database Logging):</strong> Pentru a vă oferi posibilitatea de a revedea conversațiile anterioare, pentru asigurarea continuității sesiunilor, moderarea securității și prevenirea abuzurilor, mesajele transmise (prompts) și răspunsurile generate de AI sunt stocate în baza noastră de date securizată (Supabase), fiind asociate contului dumneavoastră.</>}
      </li>
      <li>
        {en ? <><strong>Third-party API processing:</strong> To generate a response, chat content is sent over an encrypted SSL/TLS connection to AI model providers such as OpenAI, Anthropic, or Google Cloud.</> : <><strong>Procesarea mesajelor prin API terț:</strong> Pentru generarea răspunsurilor, conținutul casetei de chat este transmis prin conexiune criptată (SSL/TLS) către furnizorii de modele AI (ex: OpenAI, Anthropic, Google Cloud).</>}
      </li>
      <li>
        {en ? <><strong>No public model training on your data:</strong> Our integrations use official API or Enterprise channels that disable public training of third-party models on the data or messages you provide.</> : <><strong>Dezactivarea antrenării pe datele dumneavoastră:</strong> Integrările noastre folosesc canale oficiale API/Enterprise ce au dezactivată opțiunea de antrenare publică a modelelor terțe pe datele sau mesajele furnizate de dumneavoastră.</>}
      </li>
      <li>
        {en ? <><strong>Erasure and anonymization:</strong> Stored conversation history is covered by the GDPR rights described in Section 5. If you delete your account or chat sessions, the associated messages are permanently removed from our database.</> : <><strong>Dreptul la ștergere și anonimizare:</strong> Istoricul conversațiilor stocate beneficiază de toate drepturile GDPR (Capitolul 5). În cazul ștergerii contului de utilizator sau a sesiunilor de chat, mesajele asociate sunt eliminate definitiv din baza noastră de date.</>}
      </li>
      <li>
        {en ? <><strong>Do not enter confidential information:</strong> Never enter sensitive personal information (national ID or bank details), passwords, private API keys, access tokens, or confidential business data into the AI chat. The administrator is not responsible for confidential information users choose to submit.</> : <><strong>Interdicție strictă privind Datele Confidențiale:</strong> Este strict interzisă introducerea în fereastra de dialog AI a unor date cu caracter personal sensibil (CNP, date bancare, parole), chei private API sau tokens de acces. Administratorul nu își asumă răspunderea pentru datele confidențiale introduse din proprie inițiativă de utilizator.</>}
      </li>
    </ul>
  </div>
</section>
        {/* CAPITOLUL 3 - SERVICII AI */}
<section className="space-y-3">
  <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
    <Bot className="h-4 w-4 text-gray-800 shrink-0" />
    <span>{tr("3. Serviciile AI, Stocarea Istoricului de Chat și Confidențialitatea Datelor", "3. AI services, chat history, and data privacy")}</span>
  </h2>
  <p>
    {en ? <>Reznex uses <strong>artificial intelligence (AI)</strong> tools and assistants to help users understand technical documentation, generate code, and troubleshoot electrical engineering problems.</> : <>Platforma Reznex integrează instrumente și asistenți bazați pe modele de <strong>Inteligență Artificială (AI)</strong> pentru a sprijini utilizatorii în înțelegerea documentației tehnice, generarea de cod sau rezolvarea de probleme electrotehnice.</>}
  </p>
  
  <div className="p-3 rounded-lg border border-blue-100 bg-blue-50/50 text-blue-900 text-xs leading-relaxed space-y-1">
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
      {tr("Dreptul la ștergerea istoricului (GDPR): Istoricul conversațiilor stocate este supus drepturilor GDPR stipulate la Capitolul 5. La solicitarea de ștergere a contului de utilizator sau a sesiunilor de chat, mesajele asociate vor fi șterse definitiv sau anonimizate din sistemele noastre.", "Right to erasure: Stored conversations are covered by the GDPR rights in Section 5. If you request deletion of your account or chat sessions, associated messages will be permanently deleted or anonymized in our systems.")}
    </li>
    <li>
      {tr("Natura răspunsurilor: Răspunsurile și fragmentele de cod generate de AI au caracter pur informativ și experimental. Acestea NU constituie consultanță tehnică, inginerească sau de securitate profesională.", "Nature of responses: AI-generated answers and code are for informational and experimental purposes only. They are not professional technical, engineering, or security advice.")}
    </li>
    <li>
      {tr("Erori și „halucinații” AI: Modelele generative pot produce erori sau recomandări de conexiuni electrice greșite. Utilizatorul are obligația de a verifica independent orice schemă sau cod înainte de încărcarea pe un hardware fizic.", "AI errors and hallucinations: Generative models can make mistakes, including unsafe wiring suggestions. You must independently verify every schematic and code sample before using it on physical hardware.")}
    </li>
    <li>
      {tr("Interdicție privind datele sensibile (Confidențialitate): Este strict interzisă introducerea în fereastra de dialog a AI-ului a unor date cu caracter personal sensibil (CNP, date bancare, parole), chei de API private sau date confidențiale proprii ori terțe. Reznex nu poartă răspundere pentru datele confidențiale introduse voluntar de utilizatori în prompt-urile de chat.", "Do not submit sensitive information: Never enter sensitive personal data (such as national ID or bank details), passwords, private API keys, or confidential information belonging to you or someone else. Reznex is not responsible for confidential information users choose to include in chat prompts.")}
    </li>
    <li>
      {tr("Servicii terțe de infrastructură AI: Procesarea cererilor de chat poate fi intermediată de furnizori de infrastructură AI (ex: OpenAI, Google Gemini, Anthropic) prin conexiuni securizate (API). Datele trimise către acești furnizori sunt limitate strict la conținutul prompt-ului trimis în fereastra de chat.", "Third-party AI infrastructure: Chat requests may be processed by AI providers such as OpenAI, Google Gemini, or Anthropic over secure API connections. The information sent is limited to the prompt submitted in the chat.")}
    </li>
  </ul>
</section>

          {/* CAPITOLUL 4 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2"><Lock className="h-4 w-4 text-gray-800 shrink-0" /><span>{tr("4. Securitatea conturilor și infrastructura de date", "4. Account Security and Data Infrastructure")}</span></h2>
            <p>{tr("Dacă platforma vă permite să creați un cont pentru a participa la comunitate sau a vă salva preferințele, se aplică următoarele reguli:", "If the platform lets you create an account to join the community or save preferences, the following rules apply:")}</p>
            <p>{tr("Responsabilitatea datelor de autentificare: Sunteți singurul responsabil pentru păstrarea confidențialității parolei și a numelui de utilizator. Activitatea desfășurată prin contul dumneavoastră vă este atribuită. Dacă suspectați că securitatea contului a fost compromisă, schimbați imediat datele de autentificare.", "Account credentials: You are solely responsible for keeping your password and username confidential. Activity carried out through your account is attributed to you. If you suspect your account has been compromised, change your credentials immediately.")}</p>
            <p>{tr("Infrastructură și servicii terțe: Site-ul folosește servicii externe pentru găzduire, stocarea datelor, protecție WAF și autentificare, precum Vercel, Supabase sau Cloudflare. Administratorul nu garantează disponibilitate neîntreruptă și nu răspunde pentru întreruperi ori incidente cauzate de furnizori terți sau atacuri cibernetice de amploare.", "Infrastructure and third-party services: The site relies on external providers for hosting, data storage, WAF security, and authentication, including Vercel, Supabase, and Cloudflare. The administrator does not guarantee uninterrupted availability and is not responsible for outages or incidents caused by third-party providers or large-scale cyberattacks.")}</p>
          </section>
          {/* CAPITOLUL 5 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2"><Trash2 className="h-4 w-4 text-red-500 shrink-0" /><span>{tr("5. Ștergerea contului și eliminarea datelor (GDPR)", "5. Account and Data Deletion (GDPR)")}</span></h2>
            <p>{tr("Conform legislației privind protecția datelor (GDPR), orice utilizator înregistrat poate solicita închiderea contului și ștergerea sau anonimizarea definitivă a datelor personale din sistemele noastre.", "Under data protection law (GDPR), any registered user may request account closure and the permanent deletion or anonymization of their personal data from our systems.")}</p>
            <p><strong>{tr("Cum solicitați ștergerea contului:", "How to request account deletion:")}</strong></p>
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 space-y-3 text-xs">
              <p className="font-semibold text-gray-900">{tr("Alegeți una dintre cele două metode oficiale:", "Choose either of these two official methods:")}</p>
              <ol className="list-decimal pl-5 space-y-2 text-gray-600">
                <li><strong>{tr("Formularul de contact:", "Contact form:")}</strong> {tr("Accesați", "Visit")} <Link href="/contact" className="font-bold text-gray-900 underline underline-offset-2 hover:text-black">/contact</Link> {tr("și trimiteți o solicitare de ștergere a contului, menționând adresa de e-mail asociată.", "and request account deletion, including the email address linked to your account.")}</li>
                <li><strong>{tr("E-mail direct:", "Email:")}</strong> {tr("Trimiteți un mesaj de la adresa asociată contului la", "Send a message from the email address linked to your account to")} <a href="mailto:contact@reznex.ro" className="font-bold text-gray-900 underline underline-offset-2 hover:text-black">contact@reznex.ro</a> {tr("cu subiectul", "with the subject line")} <em>{tr("Solicitare de ștergere a contului Reznex", "Reznex account deletion request")}</em>.</li>
              </ol>
            </div>
            <p className="text-xs text-gray-500">{tr("Solicitările sunt procesate manual cât mai curând posibil, de regulă în 48–72 de ore de la confirmarea identității.", "Requests are handled manually as soon as possible, usually within 48–72 hours after your identity is confirmed.")}</p>
          </section>
          {/* CAPITOLUL 5.1 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2"><Database className="h-4 w-4 text-gray-800 shrink-0" /><span>{tr("5.1. Stocare locală și tehnologii conexe (ePrivacy)", "5.1. Local Storage and Related Technologies (ePrivacy)")}</span></h2>
            <p>{tr("Reznex folosește stocare locală (inclusiv Local Storage, Session Storage și cookie-uri strict necesare) numai pentru funcționarea tehnică a interfeței web.", "Reznex uses local storage (including Local Storage, Session Storage, and strictly necessary cookies) only to make the web interface work properly.")}</p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-gray-600"><li>{tr("Scop tehnic: Aceste date mențin sesiunea autentificată, salvează preferințe de interfață, precum tema, și păstrează temporar starea formularelor sau a instrumentelor folosite.", "Technical purpose: This data keeps you signed in, saves interface preferences such as your theme, and temporarily preserves the state of forms or tools you use.")}</li><li>{tr("Fără urmărire comercială: Platforma nu folosește cookie-uri pentru profilare comportamentală ori analiză publicitară și nu vinde sau partajează istoricul de navigare cu brokeri de date.", "No commercial tracking: The platform does not use cookies for behavioral profiling or advertising analytics, and does not sell or share browsing data with data brokers.")}</li></ul>
          </section>
          {/* CAPITOLUL 6 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2"><MessageSquare className="h-4 w-4 text-gray-800 shrink-0" /><span>{tr("6. Conduită, conținut publicat și raportări (DSA)", "6. Community Conduct, User Content, and Reports (DSA)")}</span></h2>
            <p>{tr("Păstrați discuțiile din comentarii, forumuri și grupuri de chat civilizate, relevante și axate pe subiecte tehnice. Următoarele sunt interzise și pot fi eliminate:", "Keep discussions in comments, forums, and chat groups civil, relevant, and focused on technical topics. The following are prohibited and may be removed:")}</p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs"><li>{tr("Atacuri și insulte: Hărțuirea, defăimarea membrilor sau folosirea unui limbaj vulgar ori agresiv.", "Abuse and insults: Harassing or defaming members, or using vulgar or aggressive language.")}</li><li>{tr("Sabotaj hardware sau software: Distribuirea ori încurajarea scripturilor dăunătoare, a codului care suprascrie firmware fără permisiune, a atacurilor software de supratensiune sau a fișierelor infectate.", "Hardware or software sabotage: Sharing or encouraging malicious scripts, code that overwrites firmware without permission, software-based overvoltage attacks, or infected files.")}</li><li>{tr("Piraterie și materiale ilegale: Distribuirea de software CAD piratat, scheme industriale licențiate fără permisiune sau materiale protejate de drepturi de autor.", "Piracy and illegal materials: Sharing pirated CAD software, industrial schematics without permission, or other copyrighted material.")}</li><li>{tr("Spam și promovare comercială ascunsă: Postarea repetată de linkuri afiliate, promovarea magazinelor ori serviciilor proprii sau publicarea de mesaje generate automat.", "Spam and undisclosed promotion: Repeatedly posting affiliate links, promoting your own store or services, or posting automated messages.")}</li></ul>
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-3 text-xs text-gray-700 space-y-1 mt-2"><p className="font-bold text-gray-900">{tr("Notificare și acțiune (Regulamentul UE 2022/2065 — DSA):", "Notice and action (EU Regulation 2022/2065 — DSA):")}</p><p>{tr("Dacă găsiți conținut ilegal, defăimător, neautorizat sau care încalcă drepturile de autor, trimiteți o notificare motivată la", "If you find content that is illegal, defamatory, unauthorized, or infringes copyright, send a reasoned notice to")} <code>contact@reznex.ro</code>. {tr("Administratorul va analiza notificarea cât mai curând și poate elimina conținutul ori bloca accesul la acesta dacă sesizarea este întemeiată.", "The administrator will review the notice as soon as possible and may remove the content or restrict access to it if the report is substantiated.")}</p></div>
          </section>
          {/* CAPITOLUL 7 */}
          <section className="space-y-3"><h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2"><Copyright className="h-4 w-4 text-gray-800 shrink-0" /><span>{tr("7. Proprietate intelectuală, drepturi de autor și contribuții", "7. Intellectual Property, Copyright, and Contributions")}</span></h2><p>{tr("Conținutul publicat pe Reznex, inclusiv articolele tehnice, imaginile, designul grafic, codul sursă Next.js și stilurile CSS, aparține administratorului și autorilor indicați, inclusiv Petru Hârjabă.", "Content published on Reznex—including technical articles, images, graphic design, Next.js source code, and CSS—belongs to the administrator and credited authors, including Petru Hârjabă.")}</p><p><strong>{tr("Reguli de preluare și licența pentru conținutul utilizatorilor:", "Reuse rules and the license for user content:")}</strong></p><ul className="list-disc pl-5 space-y-1.5 text-xs"><li>{tr("Preluarea conținutului Reznex: Puteți reproduce cel mult 500 de caractere dacă includeți un link direct și activ către sursă. Copierea integrală nu este permisă.", "Reusing Reznex content: You may reproduce up to 500 characters if you include a direct, active link to the source. Reproducing an entire work is not permitted.")}</li><li>{tr("Licența pentru conținutul publicat de utilizatori: Când postați proiecte, comentarii, imagini sau cod, acordați administratorului o licență gratuită, neexclusivă, perpetuă și mondială de a stoca, afișa, distribui și promova acel conținut pe platformă. Garantați că dețineți drepturile necesare asupra materialelor încărcate.", "License for user-submitted content: By posting projects, comments, images, or code, you grant the administrator a free, non-exclusive, perpetual, worldwide license to store, display, distribute, and promote that content on the platform. You confirm that you hold the necessary rights to the material you upload.")}</li></ul></section>
          {/* CAPITOLUL 8 */}
          <section className="space-y-3"><h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2"><UserX className="h-4 w-4 text-red-500 shrink-0" /><span>{tr("8. Moderare, suspendarea conturilor și monitorizarea IP", "8. Moderation, Account Suspension, and IP Monitoring")}</span></h2><p>{tr("Administratorul unei platforme private, administrate voluntar, poate lua măsuri administrative fără notificare prealabilă, inclusiv:", "The administrator of this privately operated, volunteer-run platform may take administrative action without prior notice, including:")}</p><ul className="list-disc pl-5 space-y-1.5 text-xs"><li>{tr("Ștergerea sau editarea comentariilor care încalcă regulile ori se îndepărtează de subiectul tehnic al articolului.", "Removing or editing comments that break these rules or stray from the article's technical topic.")}</li><li>{tr("Suspendarea temporară sau închiderea definitivă a conturilor.", "Temporarily suspending or permanently closing accounts.")}</li><li>{tr("Blocarea adreselor IP: Filtrarea și respingerea solicitărilor HTTP de la adrese sau intervale IP asociate cu atacuri cibernetice, tentative de SQL injection, XSS ori spam masiv.", "IP blocking: Filtering and rejecting HTTP requests from IP addresses or ranges associated with cyberattacks, SQL injection attempts, XSS, or large-scale spam.")}</li></ul></section>
          {/* CAPITOLUL 9 */}
          <section className="space-y-3"><h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2"><CheckCircle className="h-4 w-4 text-emerald-600 shrink-0" /><span>{tr("9. Modificarea acestor termeni", "9. Changes to These Terms")}</span></h2><p>{tr("Platforma evoluează constant, astfel că putem modifica acești Termeni și Condiții fără să trimitem fiecărui utilizator o notificare individuală prin e-mail. Modificările intră în vigoare când sunt publicate pe această pagină, iar data actualizării apare în antet. Dacă continuați să folosiți site-ul după publicare, acceptați versiunea actualizată.", "As the platform evolves, we may update these Terms and Conditions without emailing each user individually. Changes take effect when posted on this page, and the updated date appears in the header. If you continue using the site after a change is posted, you accept the updated terms.")}</p></section>

                    {/* CAPITOLUL 10 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2"><Radio className="h-4 w-4 text-gray-800 shrink-0" /><span>{tr("10. Radioamatorism și examenul ANCOM", "10. Amateur Radio and the ANCOM Exam")}</span></h2>
            <p>{tr("Secțiunea despre unde radio, simulări de examen, teste grilă și calculatoare RF oferă resurse pentru studiu individual, cu scop educațional și informativ.", "The radio section, including exam simulations, multiple-choice quizzes, and RF calculators, provides resources for independent study and educational purposes.")}</p>
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 font-mono text-xs text-gray-700 space-y-3"><span className="font-bold uppercase block tracking-wide text-[10px] text-red-700">{tr("[EXONERARE PRIVIND CORECTITUDINEA TESTELOR ȘI A NORMELOR RF]:", "[DISCLAIMER: ACCURACY OF PRACTICE QUESTIONS AND RF RULES]")}</span><p>{tr("REZNEX NU GARANTEAZĂ CORECTITUDINEA, ACURATEȚEA, COMPLETITUDINEA SAU ACTUALITATEA ÎNTREBĂRILOR, RĂSPUNSURILOR ȘI EXPLICAȚIILOR DIN SIMULĂRILE EXAMENULUI DE RADIOAMATOR ANCOM.", "REZNEX DOES NOT GUARANTEE THE ACCURACY, COMPLETENESS, OR TIMELINESS OF QUESTIONS, ANSWERS, OR EXPLANATIONS IN ITS ANCOM AMATEUR-RADIO EXAM SIMULATIONS.")}</p><p>{tr("ÎNTREBĂRILE SUNT OFERITE „CA ATARE”. POT EXISTA ERORI DE EDITARE, ÎNTREBĂRI ÎNVECHITE, TRADUCERI SAU FORMULĂRI GREȘITE ȘI MODIFICĂRI LEGISLATIVE CARE NU AU FOST ÎNCĂ INCLUSE.", "QUESTIONS ARE PROVIDED “AS IS.” THEY MAY CONTAIN EDITING ERRORS, OUTDATED MATERIAL, TRANSLATION OR WORDING ISSUES, OR LEGISLATIVE CHANGES THAT HAVE NOT YET BEEN INCORPORATED.")}</p></div>
            <p>{tr("Folosirea acestei secțiuni este supusă următoarelor condiții:", "Use of this section is subject to the following terms:")}</p>
            <ul className="list-disc pl-5 space-y-2 text-xs"><li>{tr("Fără garanția promovării: Simulările Reznex nu garantează promovarea examenului ANCOM. Consultați bibliografia oficială pe ancom.ro.", "No guarantee of passing: Reznex practice tests do not guarantee that you will pass the ANCOM exam. Check the official study materials at ancom.ro.")}</li><li>{tr("Fără răspundere pentru rezultate sau taxe: Administratorul nu răspunde pentru nepromovarea examenului, taxe de examinare pierdute sau interpretări greșite cauzate de erori din teste.", "No liability for results or fees: The administrator is not responsible for failing an exam, lost exam fees, or incorrect interpretations caused by errors in practice questions.")}</li><li>{tr("Respectarea legislației ANCOM: Reznex susține utilizarea legală a spectrului radio. Emisia fără o autorizație sau licență de radioamator valabilă poate constitui infracțiune și se sancționează conform legii.", "Follow ANCOM rules: Reznex supports lawful use of the radio spectrum. Transmitting without a valid amateur-radio authorization or license may be a criminal offense under applicable law.")}</li><li>{tr("Calculatoare de antene și formule RF: Calculele pentru dipoli, balunuri/ununuri și atenuatoare sunt estimări teoretice. Reznex nu garantează performanța reală și nu răspunde pentru deteriorarea echipamentelor cauzată de antene construite pe baza lor.", "Antenna calculators and RF formulas: Calculations for dipoles, baluns/ununs, and attenuators are theoretical estimates. Reznex does not guarantee real-world performance or accept responsibility for equipment damage caused by antennas built from them.")}</li></ul>
          </section>

          {/* CAPITOLUL 11 */}
          <section className="space-y-3"><h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2"><MapPin className="h-4 w-4 text-gray-800 shrink-0" /><span>{tr("11. Harta repetoarelor radio: surse și limitarea răspunderii", "11. Radio Repeater Map: Sources and Disclaimer")}</span></h2><p>{tr("Harta Reznex afișează și filtrează repetoare radio (VHF, UHF, DMR, C4FM și TETRA) ca resursă informativă pentru radioamatorii din România.", "The Reznex map displays and filters radio repeaters (VHF, UHF, DMR, C4FM, and TETRA) as an informational resource for amateur-radio operators in Romania.")}</p><div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-xs space-y-3 text-gray-700"><span className="font-bold uppercase block tracking-wide text-[10px] text-gray-800">{tr("[SURSA ȘI PRELUCRAREA DATELOR DESPRE REPETOARE]:", "[REPEATER DATA SOURCES AND PROCESSING]")}</span><ul className="list-disc pl-5 space-y-2"><li>{tr("Date tehnice publice: Informațiile afișate sunt parametri radio disponibili public, cum ar fi frecvențele de recepție și emisie, offset, tonuri CTCSS/DCS, moduri și indicative. Nu sunt date personale sau confidențiale.", "Public technical data: Displayed information consists of publicly available radio parameters, such as receive and transmit frequencies, offsets, CTCSS/DCS tones, modes, and callsigns. It is not personal or confidential data.")}</li><li>{tr("Surse: Datele sunt verificate și completate parțial folosind informații publice de pe", "Sources: Data is checked and partly supplemented using publicly available information from")} <a href="https://www.radioamator.ro" target="_blank" rel="noopener noreferrer" className="font-bold text-gray-900 underline underline-offset-2 hover:text-black">Radioamator.ro</a> {tr("și platforme internaționale precum", "and international platforms such as")} <strong>RepeaterBook</strong>.</li><li>{tr("Fără scraping dinamic dăunător: Reznex nu face interogări repetate, abuz de API sau redirecționări de trafic care ar încărca serverele acestor servicii. Datele sunt procesate intern și actualizate voluntar.", "No harmful dynamic scraping: Reznex does not make repeated queries, abuse APIs, or redirect traffic in a way that could burden these services. Data is processed internally and updated on a volunteer basis.")}</li><li>{tr("Proprietate intelectuală terță: Nu copiem designul, interfețele, codul sursă sau textele editoriale ale serviciilor menționate; folosim doar parametri tehnici din spectrul public.", "Third-party intellectual property: We do not copy the design, interfaces, source code, or editorial text of these services; we use only technical parameters from the public radio spectrum.")}</li><li>{tr("Starea repetoarelor: Nu garantăm că repetoarele afișate sunt active. Unele pot fi oprite, în mentenanță sau QRT, iar datele pot să nu reflecte schimbări recente făcute de operatori. Nu răspundem pentru erori de acoperire sau informații neactualizate.", "Repeater status: We do not guarantee that listed repeaters are active. Some may be offline, under maintenance, or QRT, and the data may not reflect recent operator updates. We are not responsible for coverage errors or outdated information.")}</li></ul></div></section>
          {/* CAPITOLUL 12 */}
          <section className="space-y-3"><h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2"><Award className="h-4 w-4 text-gray-800 shrink-0" /><span>{tr("12. Portofoliul PDF și statutul său juridic", "12. PDF Portfolio and Its Legal Status")}</span></h2><p>{tr("Utilizatorii înregistrați pot genera și descărca un raport PDF cu un rezumat al proiectelor publicate, numărul lucrărilor tehnice, activitatea în comunitate și un cod sau marcaj de verificare, precum „VERIFIABLE”.", "Registered users can generate and download a PDF report summarizing their published projects, technical work, community activity, and a verification code or mark such as “VERIFIABLE.”")}</p><div className="bg-gray-50 border border-gray-200 rounded-xl p-4 font-mono text-xs text-gray-700 space-y-3"><span className="font-bold uppercase block tracking-wide text-[10px] text-gray-800">{tr("[LIMITAREA EXPLICITĂ A VALORII JURIDICE A PORTOFOLIULUI PDF]:", "[IMPORTANT: THE PDF PORTFOLIO HAS NO OFFICIAL LEGAL OR ACADEMIC STATUS]")}</span><p>{tr("PDF-UL ATESTĂ DOAR ACTIVITATEA ÎNREGISTRATĂ ÎN INTERIORUL REZNEX, PRECUM NUMĂRUL PROIECTELOR SAU AL ARTICOLELOR ȘI ACTIVITATEA ÎNREGISTRATĂ ÎN BAZA NOASTRĂ DE DATE.", "THE PDF RECORDS ONLY ACTIVITY WITHIN REZNEX, SUCH AS PROJECT OR ARTICLE COUNTS and activity stored in our database.")}</p><p>{tr("DOCUMENTUL NU ESTE DIPLOMĂ ACADEMICĂ, CERTIFICARE PROFESIONALĂ, CALIFICARE, ACREDITARE DE STAT SAU TITLU RECUNOSCUT DE MINISTERUL EDUCAȚIEI, ANCOM ORI ALTĂ AUTORITATE SAU UNIVERSITATE.", "THIS DOCUMENT IS NOT AN ACADEMIC DIPLOMA, PROFESSIONAL CERTIFICATION, QUALIFICATION, STATE ACCREDITATION, OR CREDENTIAL RECOGNIZED BY THE MINISTRY OF EDUCATION, ANCOM, OR ANOTHER GOVERNMENT OR UNIVERSITY BODY.")}</p></div><p>{tr("Se aplică următoarele condiții de utilizare:", "The following terms apply to the portfolio:")}</p><ul className="list-disc pl-5 space-y-2 text-xs"><li>{tr("Scop: Fișierul este un portofoliu digital personal, un CV tehnic neoficial sau un rezumat informativ pentru uz individual.", "Purpose: The file is a personal digital portfolio, an unofficial technical résumé, or an informational summary for individual use.")}</li><li>{tr("Marcajul VERIFIABLE: Marcajele și codurile de verificare confirmă doar informațiile tehnice stocate în Reznex, precum faptul că proiectele sunt asociate contului indicat și data înregistrată pe platformă. Ele nu conferă documentului valoare juridică sau academică în afara Reznex.", "VERIFIABLE mark: Verification marks and codes confirm only technical information stored in Reznex, such as whether projects are linked to the specified account and the date recorded on the platform. They do not give the document legal or academic status outside Reznex.")}</li><li>{tr("Conținutul proiectelor: Reznex poate confirma existența și numărul proiectelor încărcate, dar nu certifică exactitatea inginerească, siguranța sau originalitatea lor absolută.", "Project content: Reznex may confirm that projects exist and how many were uploaded, but does not certify their engineering accuracy, safety, or originality.")}</li><li>{tr("Recunoașterea de către terți: Nu garantăm că angajatorii, instituțiile publice, universitățile sau alte entități vor accepta portofoliul ca dovadă a unei calificări profesionale.", "Third-party recognition: We do not guarantee that employers, public institutions, universities, or other organizations will accept the portfolio as proof of a professional qualification.")}</li></ul></section>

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
