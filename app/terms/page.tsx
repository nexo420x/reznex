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
              <span>{en ? "13. Automated Data Collection (Ethical Scraping), Access Limits, and Infrastructure Security" : <>13. Colectarea Automată de Date (Scraping Etic), Limitele de Acces și Securitatea Infrastructurii</>}</span>
            </h2>
            <p>
              {en ? "Reznex supports technical openness and allows users, researchers, and developers to collect and index public information (articles, projects, and guides), provided they follow ethical scraping practices and do not affect the platform's availability or performance for other community members." : <>Platforma Reznex încurajează deschiderea tehnică și permite utilizatorilor, cercetătorilor sau dezvoltatorilor colectarea și indexarea informațiilor publice (articole, proiecte, ghiduri), cu condiția ca aceste acțiuni să respecte normele unui scraping etic și să nu afecteze disponibilitatea sau performanța platformei pentru ceilalți membri ai comunității.
            </>}</p>

            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 font-mono text-xs text-gray-700 space-y-3">
              <span className="font-bold uppercase block tracking-wide text-[10px] text-gray-800">
                {en ? "[STRICT BAN ON ATTACKS AND SERVER OVERLOAD]" : <>[INTERDICȚIE ABSOLUTĂ PRIVIND ATACURILE ȘI SUPRAÎNCĂRCAREA SERVERELOR]:
              </>}</span>
              <p>
                {en ? "AUTOMATED TOOLS (BOTS, SPIDERS, SCRAPERS, OR CUSTOM SCRIPTS) MUST NOT GENERATE REQUEST VOLUMES THAT OVERLOAD, SLOW DOWN, OR DISRUPT REZNEX INFRASTRUCTURE." : <>ESTE STRICT INTERZISĂ UTILIZAREA ORICĂROR MIJLOACE AUTOMATE (BOTS, SPIDERS, SCRAPERS, SCRIPTE CUSTOM) CARE GENEREAZĂ UN VOLUM DE CERERI (REQUESTS) DE NATURĂ SĂ INGREGUNEZE, SĂ INCETINEASCĂ SAU SĂ BLANCHEZE INFRASTRUCTURA REZNEX.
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
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <Globe className="h-4 w-4 text-gray-800 shrink-0" />
              <span>{en ? "14. External Links, Force Majeure, Severability, and Final Liability Clauses" : <>14. Link-uri Externe, Forță Majoră, Divizibilitate și Clauze Finale de Imunitate</>}</span>
            </h2>
            <p>
              {en ? "The following clauses are intended to protect the administrator's legal position:" : <>Pentru garantarea securității juridice complete a administratorului, se aplică următoarele clauze finale de protecție:
            </>}</p>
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
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <Briefcase className="h-4 w-4 text-gray-800 shrink-0" />
              <span>{en ? "16. Component Lists, Estimated Prices, and User-Provided Supplier Information (UGC)" : <>16. Lista Componentelor, Prețurile Estimative și Proveniența Materialelor (UGC)</>}</span>
            </h2>
            <p>
              {en ? "When publishing or editing a technical project, users may optionally list the hardware components used, the supplier or shop where they purchased them, and the associated cost or price." : <>În cadrul publicării sau editării proiectelor tehnice, utilizatorii au posibilitatea opțională de a specifica lista componentelor hardware utilizate, furnizorul/magazinul de unde au fost achiziționate, precum și costul/prețul aferent acestora.
            </>}</p>

            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 font-mono text-xs text-gray-700 space-y-3">
              <span className="font-bold uppercase block tracking-wide text-[10px] text-red-700">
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
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <ShieldAlert className="h-4 w-4 text-amber-500 shrink-0" />
              <span>{en ? "17. Special Clause: Cybersecurity Materials, Hardware, and Dual Use" : <>17. Clauză Specială: Materiale de Securitate Cibernetică, Hardware & Dual-Use</>}</span>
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
                </>}<ul className="list-[circle] pl-5 mt-1 space-y-1 text-[11px] text-gray-600">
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
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <ShieldAlert className="h-4 w-4 text-amber-500 shrink-0" />
              <span>{en ? "18. Content Policy: Memes and Zero Tolerance for Explicit Material" : <>18. Politica de Conținut: Secțiunea Memes și Toleranță Zero pentru Materiale Explicite</>}</span>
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
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900/5 hover:bg-amber-500/10 text-zinc-900 hover:text-amber-600 text-[11px] font-black transition-all duration-300 border border-zinc-900/10 hover:border-amber-500/30 shadow-2xs backdrop-blur-xs align-middle"
                >
                  <span>{en ? "Contact" : <>Contact</>}</span>
                  <ArrowUpRight size={11} className="stroke-[2.5]" />
                </Link>
              </li>
            </ul>
          </section>
          
{/* CAPITOLUL 19 */}
<section className="space-y-3">
  <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
    <Home className="h-4 w-4 text-cyan-500 shrink-0" />
    <span>{en ? "19. Smart Home Section, Safety Measures, and Symbolic Certificates" : <>19. Utilizarea Secțiunii Smart Home, Măsuri de Siguranță și Diplome Simbolice</>}</span>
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
      <strong>{en ? "Reproduction and Reuse of Materials:" : <>Preluarea și Reutilizarea Materialelor:</>}</strong> {en ? "Educational materials, guides, and resources may be reproduced, shared, or used in other materials or projects, provided that " : <>Materialele didactice, ghidurile și resursele pot fi preluate, distribuite sau folosite în alte materiale/proiecte, cu condiția obligatorie de a include </>}<strong>{en ? "direct credit is given and the Reznex platform is clearly acknowledged" : <>credite directe și mențiunea clară către platforma Reznex</>}</strong> {en ? " (with a direct link to " : <>(cu link direct către </>}<a href="https://www.reznex.ro/" target="_blank" rel="noopener noreferrer" className="underline font-semibold hover:text-cyan-600">{en ? "https://www.reznex.ro/" : <>https://www.reznex.ro/</>}</a>{en ? "), and advance notice is sent to " : <>) și notificarea în prealabil prin adresa de e-mail </>}<a href="mailto:contact@reznex.ro" className="underline font-semibold hover:text-cyan-600">{en ? "contact@reznex.ro" : <>contact@reznex.ro</>}</a> {en ? " or through the page for " : <>sau prin intermediul paginii de</>}{" "}
      <Link
        href="/contact"
        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900/5 hover:bg-cyan-500/10 text-zinc-900 hover:text-cyan-600 text-[11px] font-black transition-all duration-300 border border-zinc-900/10 hover:border-cyan-500/30 shadow-2xs backdrop-blur-xs align-middle"
      >
        <span>{en ? "Contact" : <>Contact</>}</span>
        <ArrowUpRight size={11} className="stroke-[2.5]" />
      </Link>
    </li>
  </ul>
</section>
{/* CAPITOLUL 20 - NOU: LINK-URI EXTERNE, DEZVĂLUIRE AFILIERE (AFFILIATE DISCLOSURE) ȘI INTEGRITATEA TRIMITERILOR COMERCIALE */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <ExternalLink className="h-4 w-4 text-gray-800 shrink-0" />
              <span>{en ? "20. External Links, Affiliate Transparency, and Third-Party Link Safety" : <>20. Politica Link-urilor Externe, Transparența Afilierii și Siguranța Trimiterilor Terțe</>}</span>
            </h2>
            <p>
              {en ? "Articles, hardware projects, and comments may contain hyperlinks to third-party websites, such as component stores, code repositories, datasheets, or external documentation." : <>În cadrul articolelor, proiectelor hardware sau comentariilor, pot exista legături hipertext (hyperlinks) către site-uri terțe (magazine de componente, depozite de cod, fișe tehnice / datasheets sau documentații externe).
            </>}</p>

            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 font-mono text-xs text-gray-700 space-y-3">
              <span className="font-bold uppercase block tracking-wide text-[10px] text-amber-700">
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
                <strong>{en ? "User-Added Spam and Affiliate Links Are Prohibited:" : <>Interdicția Link-urilor Spam/Afiliate introduse de Utilizatori:</>}</strong> {en ? "Community members may not add personal affiliate links, disguised redirects (obscure URL shorteners), commercial advertising, or SEO backlink spam to project descriptions or comments. The administrator may remove tracking or affiliate codes, or delete the post entirely." : <>Membrilor comunității le este strict interzisă introducerea de link-uri de afiliere personale, link-uri de redirecționare mascată (shorteners obscure), reclame comerciale sau campanii SEO de tip "backlink spam" în descrierea proiectelor sau în comentarii. Administratorul își rezervă dreptul de a stripa (elimina) codurile de urmărire/afiliere sau de a șterge complet postarea.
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
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <GraduationCap className="h-4 w-4 text-gray-800 shrink-0" />
              <span>{en ? "21. RFID & NFC Educational Course, Disclaimer, and Status of the Symbolic Certificate" : <>21. Cursul Educațional RFID & NFC, Exonerarea de Răspundere și Statutul Diplomei Simbolice</>}</span>
            </h2>
            <p>
              {en ? "All resources, guides, written lessons, radio-protocol analyses, and technical demonstrations in the RFID & NFC Architecture course (and related Cybersecurity / Smart Home sections) are provided solely for educational, informational, and cybersecurity-awareness purposes." : <>Toate resursele, ghidurile, lecțiile text, analizele de protocoale radio și demonstrațiile tehnice prezentate în cadrul Cursului RFID & NFC Architecture (și în secțiunile conexe de Cybersecurity / Smart Home) sunt create și puse la dispoziție în scop exclusiv educațional, informativ și de conștientizare privind securitatea cibernetică.
            </>}</p>

            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 font-mono text-xs text-gray-700 space-y-3">
              <span className="font-bold uppercase block tracking-wide text-[10px] text-red-700">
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
  <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
    <GraduationCap className="h-4 w-4 text-gray-800 shrink-0" />
    <span>{en ? "21.1. Educational Courses (RFID), Learning Materials, and Certificates Without Official Recognition" : <>21.1. Cursurile Educaționale (RFID), Materialele Didactice și Certificatele Fără Valoare Oficială</>}</span>
  </h2>
  <p>
    {en ? "Reznex provides users with learning modules and interactive technical courses, including a course on RFID technology. These materials are intended solely for personal development, encouraging an interest in electronics, and informational and educational purposes." : <>Platforma Reznex pune la dispoziția utilizatorilor module de învățare și cursuri tehnice interactive (cum ar fi cursul dedicat tehnologiei RFID). Accesarea și parcurgerea acestor materiale sunt destinate exclusiv dezvoltării personale, stimulării pasiunii pentru electronică și scopurilor informativ-educaționale.
  </>}</p>

  <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 font-mono text-xs text-gray-700 space-y-3">
    <span className="font-bold uppercase block tracking-wide text-[10px] text-amber-700">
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
      <strong>{en ? "Value of the Certificate / Diploma:" : <>Valoarea Certificatei/Diplomei:</>}</strong> {en ? "Certificates or diplomas awarded after completing course modules, such as the RFID course, are purely symbolic digital rewards designed to encourage learning through gamification. They do not certify a professional qualification, cannot be used for academic credit, and have no legal standing with employers or public institutions." : <>Certificatele sau diplomele obținute în urma completării modulelor de curs (ex. Cursul RFID) au un caracter pur simbolic, fiind concepute ca o recompensă digitală și un element de motivare (gamification). Acestea nu atestă o calificare profesională, nu pot fi folosite pentru echivalarea de studii și nu au valoare juridică în fața angajatorilor sau a instituțiilor publice.
    </>}</li>
    <li>
      <strong>{en ? "Disclaimer for Practical Implementation:" : <>Exonerarea de Răspundere pentru Implementare:</>}</strong> {en ? "Reznex accepts no liability for property damage, component failures, or other harm caused by incorrectly carrying out experiments or implementing code or diagrams presented in the courses." : <>Reznex nu își asumă răspunderea pentru eventualele pagube materiale, defecțiuni de componente sau prejudicii cauzate de punerea în practică incorectă a experimentelor, codurilor sau schemelor prezentate în cadrul cursurilor.
    </>}</li>
  </ul>
</section>


          {/* CAPITOLUL 22 - NOU: ANTENE, FOTOGRAFIA DE TEREN ȘI OBIECTIVE STRATEGIC/MILITARE */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <StrategicAntennaShieldIcon className="h-4 w-4 text-red-700 shrink-0" />
              <span>
                {en ? "22. Field Photography, Radio Antennas, and Restrictions on Photographing Strategic or Military Sites" : <>22. Fotografia de Teren, Antenele Radio și Interdicția Fotografierii Obiectivelor Strategice sau Militare
              </>}</span>
            </h2>

            <p>
              {en ? "The antenna and radio-infrastructure section of Reznex is strictly technical and educational, and is intended for radio amateurs and RF engineering enthusiasts." : <>Secțiunea dedicată antenelor și infrastructurilor radio din cadrul platformei Reznex are un scop strict tehnic, didactic și educativ, adresat exclusiv comunității de radioamatori și pasionaților de inginerie RF.
            </>}</p>

            <div className="bg-red-50/80 border border-red-200/80 rounded-xl p-4 font-mono text-xs text-red-950 space-y-3 shadow-xs">
              <span className="font-bold uppercase block tracking-wide text-[10px] text-red-700 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
                {en ? "[STRICT BAN ON MILITARY AND STRATEGIC SITES]:" : <>[INTERDICȚIE STRICTĂ PRIVIND OBIECTIVELE MILITARE ȘI STRATEGICE]:
              </>}</span>
              <p className="font-extrabold uppercase">
                {en ? "REZNEX STRICTLY PROHIBITS PHOTOGRAPHING, FILMING, MAPPING, OR PUBLISHING ANY MATERIAL SHOWING ANTENNAS, RF TOWERS, RADIO-NAVIGATION STATIONS, OR EQUIPMENT located within or forming part of military bases, defense units, or the state?s strategic sites." : <>REZNEX INTERZICE CU DESĂVÂRȘIRE FOTOGRAFIEREA, FILMAREA, HARTA RASTER SAU PUBLICAREA PE PLATFORMĂ A ORICĂROR MATERIALE REPREZENTÂND ANTENE, TURNURI RF, STAȚII DE RADIONAVIGAȚIE SAU ECHIPAMENTE AFLATE ÎN CADRUL SAU ÎN STRUCTURA BAZELOR MILITARE, UNITĂȚILOR DE APĂRARE SAU OBIECTIVELOR STRATEGICE ALE STATULUI.
              </>}</p>
              <p className="text-[11px] font-semibold text-red-900">
                {en ? "Reznex does not support or encourage, and strongly condemns, any attempt to collect visual or geospatial data about national-security infrastructure without authorization." : <>Reznex nu susține, nu încurajează și dezavuează ferm orice încercare de culegere nedestinată de date vizuale sau geospațiale aferente infrastructurilor de siguranță națională.
              </>}</p>
            </div>

            <p>
              {en ? "Users who upload photographs, coordinates, or specifications about radio antennas assume full legal responsibility and must strictly comply with the following provisions:" : <>Utilizatorii care încarcă fotografii, coordonate sau specificații privind antene radio își asumă integral responsabilitatea legală, cu respectarea strictă a următoarelor dispoziții:
            </>}</p>

            <ul className="list-disc pl-5 space-y-2 text-xs text-gray-700">
              <li>
                <strong>{en ? "Applicable Romanian Law:" : <>Cadrul Legal Aplicabil în România:</>}</strong> {en ? "Users are directly responsible for complying with " : <>Utilizatorul este direct răspunzător de respectarea prevederilor </>}<strong>{en ? "Law No. 182/2002" : <>Legii nr. 182/2002</>}</strong> {en ? " on the protection of classified information; " : <>privind protecția informațiilor clasificate, ale </>}<strong>{en ? "Law No. 45/2023" : <>Legii nr. 45/2023</>}</strong> {en ? " on national defense; " : <>privind apărarea națională, ale </>}<strong>{en ? "Law No. 59/2006" : <>Legii nr. 59/2006</>}</strong> {en ? " on critical infrastructure security; " : <>privind securitatea infrastructurilor critice, precum și ale </>}<strong>{en ? "Article 403 of the Criminal Code" : <>Art. 403 din Codul Penal</>}</strong> {en ? " (state secrets); and " : <>(Informații secrete de stat) și </>}<strong>{en ? "Article 136 of Law No. 297/2018" : <>Art. 136 din Legea nr. 297/2018</>}</strong> {en ? " (the Air Code), concerning the ban on photographing aviation or defense infrastructure without prior authorization." : <>(Codul Aerian), referitoare la interdicția fotografierii infrastructurilor aeronautice sau de apărare fără autorizație prealabilă.
              </>}</li>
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
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <FileText className="h-4 w-4 text-gray-700 shrink-0" />
              <span>{en ? "23. Dispute Resolution and Governing Law" : <>23. Soluționarea Neînțelegerilor și Legea Aplicabilă</>}</span>
            </h2>
            <p>
              {en ? "These terms are governed by the substantive and procedural laws in force in Romania. Any disagreement, dispute, or complaint relating to use of the website, its content, or the community?s operation will be addressed amicably through respectful communication." : <>Prezenții termeni sunt guvernați de legislația materială și procesuală în vigoare pe teritoriul României. Orice neînțelegere, dispută sau reclamație apărută în legătură cu utilizarea site-ului, conținutul lui sau funcționarea comunității va fi analizată și rezolvată pe cale amiabilă, prin intermediul unei comunicări civilizate.
            </>}</p>

            <div className="mt-4 rounded-xl border border-gray-200 bg-gray-50/80 p-4 space-y-2">
              <p className="text-xs font-bold text-gray-900 flex items-center gap-2">
                <Mail className="h-4 w-4 text-gray-700" />
                <span>{en ? "Official support and reporting channels:" : <>Canale oficiale de suport și sesizări:</>}</span>
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 text-xs font-medium text-gray-700 pt-1">
                <Link 
                  href="/contact" 
                  className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-gray-900 shadow-xs hover:border-gray-400 transition-colors"
                >
                  <span>{en ? "Contact form" : <>Formular Contact</>}</span>
                  <ExternalLink className="h-3.5 w-3.5 text-gray-400" />
                </Link>
                <a 
                  href="mailto:contact@reznex.ro" 
                  className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-gray-900 shadow-xs hover:border-gray-400 transition-colors"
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
