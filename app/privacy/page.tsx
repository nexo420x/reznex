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
import { useLocale, useTranslations } from "@/context/LocaleContext";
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
  const { locale } = useLocale();
  const en = locale === "en";
  const tr = (ro: string, english: string) => en ? english : ro;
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
              {tr(t("privacy.title", "Politica de Confidențialitate"), "Privacy Policy")}
            </h1>

            <p className="mx-auto mt-3 max-w-2xl text-sm text-gray-500">
              {tr(t("privacy.subtitle", "Transparență totală privind modul în care colectăm, stocăm și protejăm datele dumneavoastră cu caracter personal în cadrul comunității Reznex."), "A clear explanation of how Reznex collects, stores, and protects your personal data.")}
            </p>

            <p className="mt-2 text-xs text-gray-400">
              {tr(t("privacy.updated", "Ultima actualizare"), "Last updated")}: {en ? "September 14, 2026" : dataActualizare}
            </p>
          </div>
        </section>

        {/* CONȚINUT DOCUMENT EXPANDAT */}
        <div className="mx-auto max-w-[780px] px-6 mt-16 text-sm text-gray-600 leading-relaxed space-y-10">
          
          {/* NOTĂ DE CONFORMITATE GDPR & DIRECTIVE UE */}
          <div className="p-5 rounded-xl border border-emerald-100 bg-emerald-50/20 text-emerald-950 text-xs leading-relaxed space-y-2">
            <p className="font-bold uppercase tracking-wider text-emerald-900 flex items-center gap-1.5">
              <HeartHandshake className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>{tr(t("privacy.gdpr", "NOTĂ DE CONFORMITATE GDPR, ePRIVACY, EU AI ACT, STATUT JURIDIC ȘI GRATUITATE:"), "GDPR, ePrivacy, EU AI Act, legal status & free access:")}</span>
            </p>
            <p>
              {tr(t("privacy.gdprText", "Prezenta Politică de Confidențialitate descrie practicile noastre în conformitate cu Regulamentul (UE) 2016/679 (GDPR), Directiva 2002/58/CE (Directiva ePrivacy), Regulamentul (UE) 2024/1689 (EU AI Act), Legea nr. 190/2018 și directivele europene privind securitatea rețelelor (NIS2)."), "This Privacy Policy describes our practices under Regulation (EU) 2016/679 (GDPR), Directive 2002/58/EC (ePrivacy Directive), Regulation (EU) 2024/1689 (EU AI Act), Romanian Law No. 190/2018, and European network-security rules (NIS2).")}
            </p>
            <p>
              {tr(t("privacy.gdprDescription", "Platforma Reznex.ro este un proiect independent, complet gratuit, educațional și de hobby, creat, deținut și administrat de Petru Hârjabă în calitate de persoană fizică (Operator de date personale conform Art. 4 pct. 7 GDPR). Reznex nu desfășoară activități economice sau comerciale, nu percepe taxe, nu afișează reclame plătite și nu generează venituri din datele utilizatorilor. Chiar dacă este un proiect personal, ne asumăm responsabilitatea de a vă proteja amprenta digitală cu aceeași strictețe și transparență ca o platformă profesională."), "Reznex.ro is an independent, free educational hobby project created, owned, and operated by Petru Hârjabă as an individual (the data controller under Article 4(7) GDPR). Reznex does not conduct commercial activity, charge fees, display paid advertising, or generate revenue from user data. Although this is a personal project, we take responsibility for protecting your digital footprint with the care and transparency you should expect from a professional platform.")}
            </p>
          </div>

          {/* CAPITOLUL 1 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <Eye className="h-4 w-4 text-gray-800 shrink-0" />
              <span>{tr(t("privacy.section1", "1. Datele pe care le colectăm și scopul colectării"), "1. What data we collect and why")}</span>
            </h2>
            <p>
              {tr("Nu colectăm date sensibile (cum ar fi CNP, detalii bancare, adrese de domiciliu sau locație geografică exactă). Colectăm doar datele strict necesare bunei funcționări tehnice a platformei și a comunității, împărțite în trei categorii:", "We do not collect sensitive data such as national ID numbers, bank details, home addresses, or precise location. We collect only the data needed to run the platform and community, grouped into three categories:")}
            </p>
            <ul className="list-disc pl-5 space-y-2 text-xs">
              <li>
                {en ? <><strong>Data you provide voluntarily (account creation/comments):</strong> When you register or leave a technical comment, we collect your <strong>email address</strong>, chosen <strong>username</strong>, and avatar, if provided.<br /><span className="text-gray-400 italic">Purpose:</span> Secure sign-in, member profile management, and bot/spam prevention.</> : <><strong>Date furnizate voluntar (Creare Cont/Comentarii):</strong> Când vă înregistrați pe site sau lăsați un comentariu tehnic, colectăm <strong>adresa de e-mail</strong>, <strong>numele de utilizator (username)</strong> ales și avatarul (dacă este cazul).<br /><span className="text-gray-400 italic">Scop:</span> Permiterea autentificării securizate, gestionarea profilului de membru și prevenirea atacurilor de tip bot/spam.</>}
              </li>
              <li>
                {en ? <><strong>Contact form submissions:</strong> Your name, email address, and message sent through <code>/contact</code> or directly to <code>contact@reznex.ro</code>.<br /><span className="text-gray-400 italic">Purpose:</span> To respond to requests, technical questions, and GDPR inquiries.</> : <><strong>Date transmise prin formulare de contact:</strong> Numele, adresa de e-mail și conținutul mesajului trimis prin pagina `/contact` sau direct la <code>contact@reznex.ro</code>.<br /><span className="text-gray-400 italic">Scop:</span> Răspunsul direct la solicitările, întrebările tehnice sau cererile GDPR primite de la utilizatori.</>}
              </li>
              <li>
                {en ? <><strong>Automatically collected technical and security logs:</strong> Each visit creates standard technical records sent by your browser: your <strong>IP address (partially anonymized where possible)</strong>, browser type, operating system, referrer, and pages visited.<br /><span className="text-gray-400 italic">Purpose:</span> Diagnose network errors, improve platform performance, moderate abuse, and block IP addresses during attacks such as SQL injection, XSS, or flooding.</> : <><strong>Date colectate automat (Log-uri Tehnice și Securitate):</strong> La fiecare accesare a site-ului, serverele înregistrează automat date tehnice standard transmise de browser: <strong>adresa IP (anonimizată parțial unde este posibil)</strong>, tipul browserului, sistemul de operare, referrer-ul și paginile vizitate.<br /><span className="text-gray-400 italic">Scop:</span> Diagnosticarea erorilor de rețea, optimizarea performanței platformei Next.js, moderarea abuzurilor și blocarea adresei IP în caz de atac cibernetic (SQL Injection, XSS, Flood).</>}
              </li>
            </ul>
          </section>

          {/* CAPITOLUL 1.1 - PROTECȚIA PROFILURILOR & PRIVACY BY DEFAULT */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <ShieldCheck className="h-4 w-4 text-amber-500 shrink-0" />
              <span>{tr("1.1. Protecția Profilurilor de Utilizator &amp; Politica „Privacy by Default” (Confidențialitate Prestabilită)", "1.1. User profile protection &amp; privacy by default")}</span>
            </h2>
            <p>
              {en ? <>Reznex follows the <strong>“Privacy by Design and by Default” principle (GDPR Article 25)</strong> for all community members. We protect your data through the following technical and organizational measures:</> : <>Reznex aplică cu strictețe principiul <strong>„Privacy by Design and by Default” (Art. 25 GDPR)</strong> pentru toți membrii comunității. Protecția datelor dumneavoastră este garantată prin următoarele măsuri tehnice și organizatorice:</>}
            </p>
            <div className="bg-amber-50/50 border border-amber-200/80 rounded-xl p-4 text-xs space-y-2.5 text-gray-800">
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  {en ? <><strong>Private profiles by default:</strong> Every new Reznex account is automatically set to <code>Private (is_private = true)</code>. Other people cannot access or view your bio, social links, technologies, or portfolio.</> : <><strong>Profiluri Private în mod Prestabilit (Default Safe Mode):</strong> La crearea oricărui cont nou pe Reznex, profilul dumneavoastră este setat automat pe starea <code>Privat (is_private = true)</code>. Nimeni altcineva din exterior sau din comunitate nu poate accesa, vizualiza sau interoga biografia, rețelele sociale, tehnologiile sau portofoliul dumneavoastră.</>}
                </li>
                <li>
                  {en ? <><strong>Optional public profile:</strong> Your profile becomes public only if you actively switch it to “Public” on <code>/account</code>. You can switch back to Private at any time, and your profile will immediately become hidden again.</> : <><strong>Opt-In Voluntar pentru Profil Public:</strong> Profilul dumneavoastră devine vizibil public <em>exclusiv dacă alegeți în mod activ și conștient</em> să comutați starea în „Public” din pagina <code>/account</code>. Puteți reveni în orice secundă la modul Privat printr-un simplu click, iar profilul redevine invizibil instantaneu.</>}
                </li>
                <li>
                  {en ? <><strong>Public data minimization:</strong> Your email address, login details, cookies, and sessions are <strong>never shown publicly</strong>, whether your profile is Private or Public. Only information you choose to add to your maker profile—such as your bio, radio callsign, skills, and open-source projects—is displayed.</> : <><strong>Minimizarea Datelor Publice:</strong> Adresa de e-mail, datele de autentificare, cookie-urile și sesiunile <strong>nu sunt afișate niciodată public</strong>, indiferent dacă profilul dumneavoastră este Privat sau Public. Se afișează exclusiv informațiile pe care le completați voluntar pentru profilul de maker (biografie, indicativ radio, skill-uri și proiecte open-source).</>}
                </li>
                <li>
                  {en ? <><strong>Database security (Row Level Security, RLS):</strong> Supabase protects the database with RLS policies. Only the account owner can edit or delete their profile data (<code>auth.uid() = id</code>).</> : <><strong>Securitate la Nivel de Bază de Date (Row Level Security - RLS):</strong> Baza de date Supabase este protejată prin reguli RLS. Niciun alt utilizator nu poate modifica, șterge sau altera datele profilului dumneavoastră, accesul la editare fiind restricționat criptografic exclusiv proprietarului de drept (<code>auth.uid() = id</code>).</>}
                </li>
              </ul>
            </div>
          </section>

          {/* CAPITOLUL 2 - AI SPECIFIC & EU AI ACT */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <Bot className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>{tr("2. Prelucrarea Datelor în Cadrul Serviciilor AI („RezAI” / Chatbot) & Conformitatea EU AI Act", "2. How RezAI processes data under the EU AI Act")}</span>
            </h2>
            <p>
              {en ? <>Reznex includes features powered by artificial intelligence models, including the <strong>RezAI</strong> assistant, to help users understand technical schematics, perform RF calculations, and generate code.</> : <>Platforma Reznex integrează funcționalități bazate pe modele de Inteligență Artificială (cum ar fi asistentul virtual <strong>RezAI</strong>) pentru a asista utilizatorii în înțelegerea schemelor tehnice, calculul RF și generarea de cod.</>}
            </p>
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-xs space-y-2 text-gray-700">
              <p className="font-bold text-gray-900 uppercase tracking-wide text-[10px]">
                {tr("[TRANSPARENȚĂ ȘI PROTECȚIA DATELOR ÎN REZAI — ART. 50 EU AI ACT]:", "[REZAI TRANSPARENCY &amp; DATA PROTECTION — EU AI ACT ARTICLE 50]:")}
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  {en ? <><strong>AI-generated content notice:</strong> Under Regulation (EU) 2024/1689 (the EU AI Act), you are interacting with an automated AI system. Its responses are synthetic content for informational and educational purposes only.</> : <><strong>Notificare privind conținutul generat de AI:</strong> În conformitate cu Regulamentul (UE) 2024/1689 (EU AI Act), vă informăm că interacționați cu un sistem de inteligență artificială automatizat, iar răspunsurile generate reprezintă conținut sintetic cu rol exclusiv consultativ și educațional.</>}
                </li>
                <li>
                  {en ? <><strong>Message processing:</strong> Questions and code entered in the chat are sent over an encrypted SSL/TLS connection to AI model provider APIs, such as OpenAI, Anthropic, Google Cloud, or self-hosted models.</> : <><strong>Procesarea mesajelor:</strong> Întrebările și codurile introduse în caseta de chat sunt transmise securizat (prin conexiune criptată SSL/TLS) către API-urile furnizorilor de modele AI (cum ar fi OpenAI, Anthropic, Google Cloud sau modele auto-găzduite).</>}
                </li>
                <li>
                  {en ? <><strong>No public model training on your data:</strong> Our integrations use official API or Enterprise channels that disable public training of third-party models on the data you provide.</> : <><strong>Dezactivarea antrenării pe datele dumneavoastră:</strong> Asigurăm utilizatorii că mesajele transmise prin intermediul integrărilor noastre folosesc canale oficiale Enterprise/API ce au dezactivată opțiunea de antrenare publică a modelelor terțe pe datele furnizate în mod curent.</>}
                </li>
                <li>
                  {en ? <><strong>Do not enter confidential information:</strong> Never enter personal information, passwords, private API keys, access tokens, or confidential business data in the AI chat. Administrator Petru Hârjabă is not responsible for confidential data users choose to submit.</> : <><strong>Interdicție strictă privind Datele Confidențiale:</strong> Este strict interzisă introducerea în fereastra de dialog AI a unor date cu caracter personal, parole, chei private API, tokens de acces sau date comerciale confidențiale. Administratorul Petru Hârjabă nu își asumă nicio răspundere pentru datele confidențiale introduse din proprie inițiativă de către utilizator.</>}
                </li>
              </ul>
            </div>
          </section>

          {/* CAPITOLUL 3 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <Database className="h-4 w-4 text-gray-800 shrink-0" />
              <span>{tr("3. Temeiul Juridic pentru Prelucrare", "3. Legal basis for processing")}</span>
            </h2>
            <p>
              {tr("În conformitate cu Articolul 6 din Regulamentul GDPR, prelucrăm datele dumneavoastră pe baza următoarelor temeiuri legally valabile:", "Under Article 6 GDPR, we process your data on the following legal bases:")}
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs">
              <li>
                {tr("Consimțământul dumneavoastră (Art. 6 alin. 1 lit. a): Exprimat în mod activ prin bifarea căsuței de acord la crearea contului, la trimiterea unui mesaj pe contact sau la postarea unui comentariu. Aveți dreptul de a vă retrage consimțământul în orice moment (Art. 7 alin. 3 GDPR).", "Your consent (GDPR Article 6(1)(a)): Given when you actively tick the consent box during account creation, send a contact message, or post a comment. You can withdraw consent at any time (GDPR Article 7(3)).")}
              </li>
              <li>
                {tr("Interesul legitim al administratorului (Art. 6 alin. 1 lit. f): Pentru a menține securitatea cibernetică a infrastructurii, a bloca IP-urile malițioase, a preveni frauda electronică și a garanta funcționarea optimă a platformei.", "The controller’s legitimate interests (GDPR Article 6(1)(f)): Maintaining infrastructure security, blocking malicious IP addresses, preventing fraud, and keeping the platform running reliably.")}
              </li>
              <li>
                {tr("Obligații legale de securitate (Art. 6 alin. 1 lit. c): Stocarea log-urilor de acces necesare pentru asigurarea securității cibernetice a infrastructurii conform normelor europene.", "Legal security obligations (GDPR Article 6(1)(c)): Retaining access logs required to protect infrastructure under applicable European rules.")}
              </li>
            </ul>
          </section>

          {/* CAPITOLUL 4 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <Server className="h-4 w-4 text-gray-800 shrink-0" />
              <span>{tr("4. Locația Stocării, Transferuri Internaționale și Destinatarii Terți", "4. Data storage, international transfers, and service providers")}</span>
            </h2>
            <p>
              {tr("Reznex nu deține servere fizice proprii. Infrastructura noastră este modernă, cloud-native, apelând la furnizori de top mondial. Datele pot fi stocate sau procesate prin intermediul:", "Reznex does not operate its own physical servers. We use cloud infrastructure from established providers. Data may be stored or processed by:")}
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs">
              <li>
                {tr("Vercel Inc. / Netlify: Pentru găzduirea codului front-end, livrarea prin CDN și stocarea temporară a log-urilor tehnice de acces.", "Vercel Inc. / Netlify: For hosting the front end, CDN delivery, and temporary storage of technical access logs.")}
              </li>
              <li>
                {tr("Supabase / Firebase: Baza de date securizată unde sunt păstrate e-mailurile și parolele (stocate prin algoritmi avansați de hashing salt-and-hash ireversibili).", "Supabase / Firebase: The secured database that stores account emails and password hashes. Passwords are protected using salted, one-way hashing.")}
              </li>
              <li>
                {tr("Furnizorii de Servicii API AI (OpenAI / Anthropic / Google): Pentru procesarea solicitărilor transmise în mod direct în asistentul virtual.", "AI API providers (OpenAI / Anthropic / Google): For processing requests submitted to the virtual assistant.")}
              </li>
            </ul>
            <p className="text-xs">
              {en ? <><strong>Transfers outside the EEA:</strong> These providers may process data in the United States under the <em>EU–U.S. Data Privacy Framework (DPF)</em> or through <em>Standard Contractual Clauses (SCCs)</em> approved by the European Commission. Data is encrypted in transit using SSL/TLS.</> : <><strong>Transferul de Date în afara SEE:</strong> Furnizorii menționați pot procesa date în SUA în baza acordului internațional <em>EU-U.S. Data Privacy Framework (DPF)</em> sau prin <em>Clauze Contractuale Standard (SCCs)</em> aprobate de Comisia Europeană, garantând criptare completă la nivel de transport (SSL/TLS).</>}
            </p>
            <p className="text-gray-900 font-medium text-xs">
              {tr("Clauza de non-înstrăinare: Nicio dată colectată (e-mail, nume sau adrese IP) NU va fi vândută, închiriată, partajată sau distribuită către companii de marketing, brokeri de date sau alte entități terțe în scopuri comerciale.", "No sale or commercial sharing: Collected data, including email addresses, names, and IP addresses, will not be sold, rented, or shared with marketing companies, data brokers, or other third parties for commercial purposes.")}
            </p>
          </section>

          {/* CAPITOLUL 5 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
              <UserCheck className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>{tr("5. Drepturile Dumneavoastră Legale Conform GDPR", "5. Your rights under the GDPR")}</span>
            </h2>
            <p>
              {tr("În calitate de utilizator vizat de legislația Uniunii Europene, dețineți drepturi depline asupra datelor dumneavoastră cu caracter personal. Puteți exercita aceste drepturi printr-o simplă solicitare adresată administratorului:", "As a person covered by EU data-protection law, you have rights over your personal data. You can exercise them by contacting the administrator:")}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs my-4">
              <div className="p-3 rounded-lg border border-gray-100 bg-gray-50/50 space-y-1">
                <strong className="text-gray-900 block">{tr("Dreptul de acces și rectificare:", "Right to access and correct your data:")}</strong>
                <span>{tr("Puteți solicita o copie a datelor stocate sau modificarea e-mailului/username-ului asociat.", "You can request a copy of your stored data or ask us to update your email or username.")}</span>
              </div>
              <div className="p-3 rounded-lg border border-gray-100 bg-gray-50/50 space-y-1">
                <strong className="text-gray-900 block">{tr("Dreptul la ștergere („A fi uitat”):", "Right to erasure (“right to be forgotten”):")}</strong>
                <span>{tr("Puteți cere oricând eliminarea definitivă a contului dumneavoastră și a datelor asociate.", "You can request permanent deletion of your account and associated data at any time.")}</span>
              </div>
              <div className="p-3 rounded-lg border border-gray-100 bg-gray-50/50 space-y-1">
                <strong className="text-gray-900 block">{tr("Dreptul la restricționare & retragere:", "Right to restrict processing or withdraw consent:")}</strong>
                <span>{tr("Puteți opri temporar procesarea sau retrage consimțământul acordat inițial fără costuri.", "You can temporarily restrict processing or withdraw your consent at no cost.")}</span>
              </div>
              <div className="p-3 rounded-lg border border-gray-100 bg-gray-50/50 space-y-1">
                <strong className="text-gray-900 block">{tr("Dreptul la portabilitatea datelor:", "Right to data portability:")}</strong>
                <span>{tr("Primirea datelor personale furnizate într-un format structurat, lizibil automat (JSON/CSV).", "You can receive the personal data you provided in a structured, machine-readable format such as JSON or CSV.")}</span>
              </div>
            </div>
          </section>

          {/* CAPITOLUL 6 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2"><Cookie className="h-4 w-4 text-gray-800 shrink-0" /><span>{tr("6. Politica privind cookie-urile și stocarea locală (ePrivacy)", "6. Cookies and Local Storage (ePrivacy)")}</span></h2>
            <p>{tr("Reznex folosește cookie-uri și stocare locală pentru funcțiile esențiale și, numai după acceptarea analizelor, pentru măsurarea anonimă a traficului:", "Reznex uses cookies and local storage for essential site functions and, only after analytics are accepted, for anonymous traffic measurement:")}</p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs">
              <li><strong>{tr("Cookie-uri de sesiune și autentificare:", "Session and authentication cookies:")}</strong> {tr("Păstrează sesiunea activă cât timp navigați, fără să fie nevoie să vă introduceți datele de autentificare pe fiecare pagină.", "Keep you signed in as you browse, so you do not have to re-enter your credentials on every page.")}</li>
              <li><strong>{tr("Stocare locală:", "Local storage:")}</strong> {tr("Salvează preferințe în browser, precum tema vizuală sau setările notificărilor, fără a trimite aceste informații către servere terțe.", "Stores preferences in your browser, such as your display theme or notification settings, without sending them to third-party servers.")}</li>
              <li><strong>{tr("Analize anonime de trafic:", "Anonymous traffic analytics:")}</strong> {tr("Dacă accepți analizele, Reznex salvează un identificator aleator în browser și înregistrează paginile vizitate, sursa de acces, tipul dispozitivului și o regiune derivată din fusul orar. Refuzul oprește înregistrarea vizitelor.", "If you accept analytics, Reznex stores a random identifier in your browser and records pages visited, referral source, device type, and a region derived from timezone. Declining stops visit recording.")}</li>
            </ul>
            <p className="text-xs">{tr("Site-ul nu folosește instrumente intruzive de urmărire publicitară, precum Meta Pixel, Google Analytics pentru publicitate sau rețele terțe de reclame. Puteți bloca ori șterge cookie-urile din setările browserului; acest lucru poate împiedica păstrarea sesiunii conectate.", "The site does not use intrusive advertising trackers such as Meta Pixel, advertising Google Analytics, or third-party ad networks. You can block or delete cookies in your browser settings, but doing so may prevent your account from staying signed in.")}</p>
          </section>
          {/* CAPITOLUL 7 */}
          <section className="space-y-3"><h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2"><Cpu className="h-4 w-4 text-gray-800 shrink-0" /><span>{tr("7. Decizii automatizate și profilare (Art. 22 GDPR)", "7. Automated Decisions and Profiling (GDPR Article 22)")}</span></h2><p>{tr("Reznex nu ia decizii exclusiv automatizate și nu creează profiluri ale utilizatorilor pe baza datelor colectate. Funcțiile AI au rol de asistență și educație; ele nu iau decizii automate cu efecte juridice sau cu un impact similar semnificativ asupra dumneavoastră.", "Reznex does not make decisions about users solely by automated means or profile users based on collected data. AI features are for assistance and education; they do not make automated decisions that produce legal effects or similarly significantly affect you.")}</p></section>
          {/* CAPITOLUL 8 */}
          <section className="space-y-3"><h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2"><Lock className="h-4 w-4 text-gray-800 shrink-0" /><span>{tr("8. Perioada de păstrare a datelor", "8. How Long We Keep Data")}</span></h2><p>{tr("Păstrăm datele personale doar atât timp cât este necesar pentru scopurile descrise:", "We keep personal data only for as long as needed for the purposes described here:")}</p><ul className="list-disc pl-5 space-y-1.5 text-xs"><li>{tr("Datele contului și comentariile rămân active până când închideți contul sau solicitați ștergerea lor.", "Account data and comments remain active until you close your account or request their deletion.")}</li><li>{tr("Furnizorii de găzduire suprascriu sau șterg automat jurnalele tehnice de server, inclusiv adresele IP, în termen de", "Hosting providers overwrite or automatically delete technical server logs, including IP addresses, within")} <strong>{tr("30–90 de zile", "30–90 days")}</strong>.</li><li>{tr("Păstrăm mesajele din formularul de contact cât timp soluționăm solicitarea, apoi le arhivăm sau le ștergem.", "Contact form messages are kept while we handle your request, then archived or deleted.")}</li></ul></section>
          {/* CAPITOLUL 9 */}
          <section className="space-y-3"><h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2"><Globe className="h-4 w-4 text-gray-800 shrink-0" /><span>{tr("9. Autoritatea de supraveghere", "9. Data Protection Authority")}</span></h2><p>{tr("Dacă apreciați că prelucrarea datelor dumneavoastră personale încalcă GDPR, puteți depune o plângere la autoritatea națională de supraveghere:", "If you believe that our processing of your personal data violates the GDPR, you may lodge a complaint with Romania's national data protection authority:")}</p><div className="text-xs bg-gray-50 border border-gray-200 rounded-xl p-4 font-mono text-gray-700 leading-relaxed"><strong>ANSPDCP</strong> — {tr("Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal", "Romanian National Supervisory Authority for Personal Data Processing")}<br />{tr("Adresa:", "Address:")} B-dul G-ral. Gheorghe Magheru 28-30, Sector 1, {tr("cod poștal", "postal code")} 010336, {tr("București, România", "Bucharest, Romania")}.<br />{tr("Website oficial:", "Official website:")} <a href="https://www.dataprotection.ro" target="_blank" rel="noreferrer" className="underline hover:text-black">www.dataprotection.ro</a></div></section>

                    {/* CAPITOLUL 10 */}
          <section className="space-y-3 pt-4"><h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2"><FileText className="h-4 w-4 text-gray-700 shrink-0" /><span>{tr("10. Exercitarea drepturilor și solicitări GDPR", "10. Exercising Your GDPR Rights")}</span></h2><p>{tr("Pentru a vă exercita drepturile, inclusiv accesul, rectificarea, ștergerea sau restricționarea datelor, contactați administratorul. Solicitările privind datele personale sunt procesate gratuit, în cel mult 30 de zile.", "To exercise your rights—including access, correction, erasure, or restriction of your data—contact the administrator. Personal-data requests are handled free of charge within 30 days at the latest.")}</p><div className="mt-4 rounded-xl border border-gray-200 bg-gray-50/80 p-4 space-y-3"><p className="text-xs font-bold text-gray-900 flex items-center gap-2"><Trash2 className="h-4 w-4 text-red-600" /><span>{tr("Operator de date: Petru Hârjabă (administrator Reznex) — cum solicitați ștergerea datelor:", "Data controller: Petru Hârjabă (Reznex administrator) — how to request data deletion:")}</span></p><div className="flex flex-col sm:flex-row sm:items-center gap-3 text-xs font-medium text-gray-700 pt-1"><Link href="/contact" className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-gray-900 shadow-xs hover:border-gray-400 transition-colors"><span>{tr("Formular de contact", "Contact form")}</span><ExternalLink className="h-3.5 w-3.5 text-gray-400" /></Link><a href="mailto:contact@reznex.ro" className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-gray-900 shadow-xs hover:border-gray-400 transition-colors"><span>contact@reznex.ro</span><Mail className="h-3.5 w-3.5 text-gray-400" /></a></div></div></section>
          {/* CAPITOLUL 11 */}
          <section className="space-y-3"><h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2"><Radio className="h-4 w-4 text-gray-800 shrink-0" /><span>{tr("11. Radio, radioamatorism și examenul ANCOM", "11. Radio, Amateur Radio, and the ANCOM Exam")}</span></h2><p>{tr("Secțiunea despre unde radio, simulări de examen, teste grilă și calculatoare RF oferă resurse cu scop educațional și informativ, pentru studiu individual.", "The radio section, including exam simulations, multiple-choice quizzes, and RF calculators, provides resources for education, information, and independent study.")}</p><div className="bg-gray-50 border border-gray-200 rounded-xl p-4 font-mono text-xs text-gray-700 space-y-3"><span className="font-bold uppercase block tracking-wide text-[10px] text-red-700">{tr("[EXONERARE PRIVIND CORECTITUDINEA TESTELOR ȘI A NORMELOR RF]:", "[DISCLAIMER: ACCURACY OF PRACTICE QUESTIONS AND RF RULES]")}</span><p>{tr("REZNEX NU GARANTEAZĂ CORECTITUDINEA, ACURATEȚEA, COMPLETITUDINEA SAU ACTUALITATEA ÎNTREBĂRILOR, RĂSPUNSURILOR ȘI EXPLICAȚIILOR DIN SIMULĂRILE EXAMENULUI DE RADIOAMATOR ANCOM.", "REZNEX DOES NOT GUARANTEE THE ACCURACY, COMPLETENESS, OR TIMELINESS OF QUESTIONS, ANSWERS, OR EXPLANATIONS IN ITS ANCOM AMATEUR-RADIO EXAM SIMULATIONS.")}</p><p>{tr("ÎNTREBĂRILE SUNT OFERITE „CA ATARE”. POT EXISTA ERORI DE EDITARE, ÎNTREBĂRI ÎNVECHITE, TRADUCERI SAU FORMULĂRI GREȘITE ȘI MODIFICĂRI LEGISLATIVE CARE NU AU FOST ÎNCĂ INCLUSE.", "QUESTIONS ARE PROVIDED “AS IS.” THEY MAY CONTAIN EDITING ERRORS, OUTDATED MATERIAL, TRANSLATION OR WORDING ISSUES, OR LEGISLATIVE CHANGES THAT HAVE NOT YET BEEN INCORPORATED.")}</p></div><p>{tr("Folosirea acestei secțiuni este supusă următoarelor condiții:", "Use of this section is subject to the following terms:")}</p><ul className="list-disc pl-5 space-y-2 text-xs"><li>{tr("Fără garanția promovării: Simulările Reznex nu garantează promovarea examenului ANCOM. Consultați bibliografia oficială pe ancom.ro.", "No guarantee of passing: Reznex practice tests do not guarantee that you will pass the ANCOM exam. Check the official study materials at ancom.ro.")}</li><li>{tr("Fără răspundere pentru rezultate sau taxe: Administratorul nu răspunde pentru nepromovarea examenului, taxele de examinare pierdute sau interpretările greșite cauzate de erori din teste.", "No liability for results or fees: The administrator is not responsible for failing an exam, lost exam fees, or incorrect interpretations caused by errors in practice questions.")}</li><li>{tr("Respectarea legislației ANCOM: Reznex susține utilizarea legală a spectrului radio. Emisia fără o autorizație sau licență de radioamator valabilă poate constitui infracțiune și se sancționează conform legislației.", "Follow ANCOM rules: Reznex supports lawful use of the radio spectrum. Transmitting without a valid amateur-radio authorization or license may be a criminal offense under applicable law.")}</li><li>{tr("Calculatoare de antene și formule RF: Calculele pentru dipoli, balunuri/ununuri și atenuatoare sunt estimări teoretice. Reznex nu garantează performanța în condiții reale și nu răspunde pentru deteriorarea echipamentelor cauzată de antene construite pe baza lor.", "Antenna calculators and RF formulas: Calculations for dipoles, baluns/ununs, and attenuators are theoretical estimates. Reznex does not guarantee real-world performance or accept responsibility for equipment damage caused by antennas built from them.")}</li></ul></section>
          {/* CAPITOLUL 12 */}
          <section className="space-y-3"><h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2"><MapPin className="h-4 w-4 text-gray-800 shrink-0" /><span>{tr("12. Harta repetoarelor radio, sursele datelor și limitarea răspunderii", "12. Radio Repeater Map, Data Sources, and Disclaimer")}</span></h2><p>{tr("Harta interactivă Reznex afișează și filtrează repetoare radio (VHF, UHF, DMR, C4FM și TETRA) ca resursă informativă pentru radioamatorii din România.", "The Reznex interactive map displays and filters radio repeaters (VHF, UHF, DMR, C4FM, and TETRA) as an informational resource for amateur-radio operators in Romania.")}</p><div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-xs space-y-3 text-gray-700"><span className="font-bold uppercase block tracking-wide text-[10px] text-gray-800">{tr("[SURSA ȘI PRELUCRAREA DATELOR DESPRE REPETOARE]:", "[REPEATER DATA SOURCES AND PROCESSING]")}</span><ul className="list-disc pl-5 space-y-2"><li>{tr("Date tehnice publice: Informațiile afișate sunt parametri tehnici publici, precum frecvențe de recepție și emisie, offset, tonuri CTCSS/DCS, moduri de lucru și indicative. Nu sunt date personale și nu conțin informații confidențiale.", "Public technical data: Displayed information consists of public radio parameters such as receive and transmit frequencies, offsets, CTCSS/DCS tones, modes, and callsigns. It is not personal or confidential data.")}</li><li>{tr("Surse și atribuire: Datele sunt verificate și completate parțial din surse publice, inclusiv", "Sources and attribution: Data is checked and partly supplemented using public sources, including")} <a href="https://www.radioamator.ro" target="_blank" rel="noopener noreferrer" className="font-bold text-gray-900 underline underline-offset-2 hover:text-black">Radioamator.ro</a> {tr("și platforme internaționale precum", "and international platforms such as")} <strong>RepeaterBook</strong>.</li><li>{tr("Fără scraping dinamic dăunător: Reznex nu face scraping în timp real, abuz de API, interogări repetate sau redirecționări care ar afecta serverele surselor. Setul de date este procesat intern și actualizat voluntar.", "No harmful dynamic scraping: Reznex does not scrape in real time, abuse APIs, repeatedly automate queries, or redirect traffic in a way that could affect source servers. The dataset is processed internally and updated on a volunteer basis.")}</li><li>{tr("Drepturile terților: Reznex nu copiază designul, codul, interfețele ori textele editoriale ale site-urilor externe; prelucrează doar parametri tehnici din spectrul public.", "Third-party rights: Reznex does not copy the design, code, interfaces, or editorial text of external sites; it processes only public technical radio parameters.")}</li><li>{tr("Starea repetoarelor: Nu garantăm că repetoarele sunt active în timp real; unele pot fi oprite, în mentenanță sau QRT. Nu răspundem pentru erori de acoperire sau frecvențe neactualizate de operatori.", "Repeater status: We do not guarantee that repeaters are currently active; some may be offline, under maintenance, or QRT. We are not responsible for coverage errors or frequencies that operators have not updated.")}</li></ul></div></section>
                    {/* CAPITOLUL 13 */}
          <section className="space-y-3"><h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2"><ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" /><span>{tr("13. Protecția minorilor și vârsta minimă", "13. Children and Minimum Age")}</span></h2><p>{tr("Reznex este destinat persoanelor cu vârsta de cel puțin 16 ani. Nu colectăm cu bună știință date personale de la persoane sub 16 ani fără acordul tutorelui legal. Dacă aflăm că au fost colectate astfel de date, le vom șterge fără întârziere.", "Reznex is intended for people aged 16 or older. We do not knowingly collect personal data from anyone under 16 without a legal guardian's consent. If we learn that such data has been collected, we will delete it promptly.")}</p></section>
          {/* CAPITOLUL 14 */}
          <section className="space-y-3"><h2 className="text-base font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2"><FileText className="h-4 w-4 text-gray-700 shrink-0" /><span>{tr("14. Modificări ale Politicii de confidențialitate", "14. Changes to This Privacy Policy")}</span></h2><p>{tr("Putem actualiza această Politică de confidențialitate pentru a reflecta modificări legislative sau funcții noi ale Reznex. Publicăm orice modificare pe această pagină și actualizăm data din antet. Dacă folosiți în continuare platforma, acceptați versiunea revizuită.", "We may update this Privacy Policy to reflect changes in the law or new Reznex features. We will post changes on this page and update the date in the header. If you continue using the platform, you accept the revised policy.")}</p></section>

</div>
      </main>

      {/* FOOTER ADAUGAT CORECT SI DISTANȚAT */}
      <Footer />
    </div>
  );
}
