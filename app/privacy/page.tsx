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
import legalHero from "../legal-hero.module.css";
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
  HeartHandshake
} from "lucide-react";

export default function PrivacyPolicyPage() {
  const t = useTranslations();
  const { locale } = useLocale();
  const en = locale === "en";
  const tr = (ro: string, english: string) => en ? english : ro;
  const dataActualizare = t("privacy.updatedValue", "11 octombrie 2026");

  return (
    <div className="min-h-screen bg-white dark:bg-[#121215] text-gray-900 dark:text-white dark:text-zinc-100 selection:bg-gray-100 flex flex-col justify-between">
      <Navbar />

      <main className="relative overflow-hidden pb-24 sm:pb-32">
        {/* HERO HEADER - STILIZAT IDENTIC CU PAGINA DE TERMENI */}
        <section className={`${legalHero.hero} ${legalHero.privacy} px-6 pt-20 pb-12 text-center lg:px-8`}>
          <div className="mx-auto max-w-[900px]">
            <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-500 dark:text-zinc-400 mb-4 dark:bg-zinc-800">
              <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-300 " />
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white dark:text-white sm:text-4xl">
              {tr(t("privacy.title", "Politica de Confidențialitate"), "Privacy Policy")}
            </h1>

            <p className="mx-auto mt-3 max-w-2xl text-sm text-gray-500 dark:text-zinc-400">
              {tr(t("privacy.subtitle", "Transparență totală privind modul în care colectăm, stocăm și protejăm datele dumneavoastră cu caracter personal în cadrul comunității Reznex."), "A clear explanation of how Reznex collects, stores, and protects your personal data.")}
            </p>

            <p className="mt-2 text-xs text-gray-400">
              {tr(t("privacy.updated", "Ultima actualizare"), "Last updated")}: {en ? "October 11, 2026" : dataActualizare}
            </p>
          </div>
        </section>

        {/* CONȚINUT DOCUMENT EXPANDAT */}
        <div className="mx-auto max-w-[780px] px-6 mt-16 text-sm text-gray-600 dark:text-zinc-400 leading-relaxed space-y-10">
          
          {/* NOTĂ DE CONFORMITATE GDPR & DIRECTIVE UE */}
          <div className="p-5 rounded-xl border border-emerald-100 dark:border-emerald-500/20 bg-emerald-50/20 dark:bg-emerald-950/20 text-emerald-950 dark:text-emerald-200 text-xs leading-relaxed space-y-2">
            <p className="font-bold uppercase tracking-wider text-emerald-900 dark:text-emerald-300 flex items-center gap-1.5">
              <HeartHandshake className="h-4 w-4 text-emerald-600 shrink-0 dark:text-emerald-300 " />
              <span>{tr(t("privacy.gdpr", "NOTĂ DE CONFORMITATE GDPR, ePRIVACY, EU AI ACT, STATUT JURIDIC ȘI GRATUITATE:"), "GDPR, ePrivacy, EU AI Act, legal status & free access:")}</span>
            </p>
            <p>
              {t("legal.review.scope", "Această informare descrie prelucrarea datelor potrivit GDPR, Legii nr. 190/2018 și regulilor privind stocarea și comunicările electronice din Legea nr. 506/2004. Obligațiile AI și celelalte norme sectoriale se aplică în funcție de serviciul concret. Documentul nu reprezintă o certificare de conformitate.")}
            </p>
            <p>
              {t("legal.review.controller", "Operatorul datelor este Petru Hârjabă, administratorul proiectului educațional Reznex, România. Contact pentru confidențialitate și exercitarea drepturilor: contact@reznex.ro sau formularul /contact. Caracterul personal sau gratuit al proiectului nu înlătură obligațiile de protecție a datelor.")}
            </p>
          </div>

          {/* CAPITOLUL 1 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-white/[0.08] pb-2">
              <Eye className="h-4 w-4 text-gray-800 shrink-0 dark:text-zinc-200" />
              <span>{tr(t("privacy.section1", "1. Datele pe care le colectăm și scopul colectării"), "1. What data we collect and why")}</span>
            </h2>
            <p>
              {t("legal.review.dataScope", "Nu solicităm CNP, date medicale sau bancare pentru folosirea obișnuită a platformei. Conținutul trimis voluntar poate totuși include date personale. Prelucrăm date de cont, contribuții, mesaje, activitate de învățare, abonări, preferințe, notificări și date tehnice în funcție de serviciile pe care le folosiți.")}
            </p>
            <ul className="list-disc pl-5 space-y-2 text-xs">
              <li>{t("legal.review.newsletter", "Newsletter: prelucrăm adresa de e-mail, datele abonării și confirmării și starea abonamentului pe baza înscrierii voluntare separate. Abonarea se confirmă prin e-mail; puteți retrage acordul prin linkul de dezabonare din newsletter. Dezabonarea oprește mesajele viitoare, dar nu șterge automat înregistrarea de excludere utilizată pentru respectarea alegerii.")}</li>
              <li>{t("legal.review.requiredData", "Adresa de e-mail și datele de autentificare sunt necesare pentru crearea și protejarea contului. Fără ele nu putem furniza funcțiile de cont. Detaliile profilului public, abonarea la newsletter și acceptarea analizelor sunt opționale. Nu trimiteți datele personale ale altora fără temei și permisiunile necesare.")}</li>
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
            <h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-white/[0.08] pb-2">
              <ShieldCheck className="h-4 w-4 text-amber-500 shrink-0" />
              <span>{tr("1.1. Protecția Profilurilor de Utilizator & Politica „Privacy by Default” (Confidențialitate Prestabilită)", "1.1. User profile protection & privacy by default")}</span>
            </h2>
            <p>
              {en ? <>Reznex follows the <strong>“Privacy by Design and by Default” principle (GDPR Article 25)</strong> for all community members. We protect your data through the following technical and organizational measures:</> : <>Reznex aplică cu strictețe principiul <strong>„Privacy by Design and by Default” (Art. 25 GDPR)</strong> pentru toți membrii comunității. Protecția datelor dumneavoastră este garantată prin următoarele măsuri tehnice și organizatorice:</>}
            </p>
            <div className="bg-amber-50/50 border border-amber-200/80 rounded-xl p-4 text-xs space-y-2.5 text-gray-800 dark:text-zinc-200 dark:bg-amber-950/30 dark:border-amber-400/25 ">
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
            <h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-white/[0.08] pb-2">
              <Bot className="h-4 w-4 text-emerald-600 shrink-0 dark:text-emerald-300 " />
              <span>{tr("2. Prelucrarea Datelor în Cadrul Serviciilor AI („RezAI” / Chatbot) & Conformitatea EU AI Act", "2. How RezAI processes data under the EU AI Act")}</span>
            </h2>
            <p>
              {en ? <>Reznex includes features powered by artificial intelligence models, including the <strong>RezAI</strong> assistant, to help users understand technical schematics, perform RF calculations, and generate code.</> : <>Platforma Reznex integrează funcționalități bazate pe modele de Inteligență Artificială (cum ar fi asistentul virtual <strong>RezAI</strong>) pentru a asista utilizatorii în înțelegerea schemelor tehnice, calculul RF și generarea de cod.</>}
            </p>
            <div className="bg-gray-50 dark:bg-[#18181b] border border-gray-200 dark:border-white/[0.08] rounded-xl p-4 text-xs space-y-2 text-gray-700 dark:text-zinc-300">
              <p className="font-bold text-gray-900 dark:text-white uppercase tracking-wide text-[10px]">
                {tr("[TRANSPARENȚĂ ȘI PROTECȚIA DATELOR ÎN REZAI — ART. 50 EU AI ACT]:", "[REZAI TRANSPARENCY & DATA PROTECTION — EU AI ACT ARTICLE 50]:")}
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  {en ? <><strong>AI-generated content notice:</strong> Under Regulation (EU) 2024/1689 (the EU AI Act), you are interacting with an automated AI system. Its responses are synthetic content for informational and educational purposes only.</> : <><strong>Notificare privind conținutul generat de AI:</strong> În conformitate cu Regulamentul (UE) 2024/1689 (EU AI Act), vă informăm că interacționați cu un sistem de inteligență artificială automatizat, iar răspunsurile generate reprezintă conținut sintetic cu rol exclusiv consultativ și educațional.</>}
                </li>
                <li>
                  {t("legal.review.aiOtherUses", "Procesarea AI: mesajele și istoricul necesar pentru RezAI și titlurile conversațiilor sunt transmise către LLM API Inc. (SUA), prin llmapi.ai, pentru rutare către modelul OpenAI configurat. Unele contribuții sunt transmise aceluiași intermediar pentru traducere automată. Imaginile supuse moderării sunt transmise către Sightengine, un serviciu distinct.")}
                </li>
                <li>
                  {t("legal.review.aiTraining", "LLM API Inc. declară că nu folosește conținutul pentru antrenare și nu îl păstrează implicit, dar poate păstra metadate și conținut dacă este activat All Data Mode. Pentru RezAI, furnizorul de model indicat de operator este OpenAI. Regulile din aval și setările contractuale trebuie verificate separat; nu promitem absența oricărei păstrări a datelor.")}
                </li>
                <li>
                  {t("legal.review.confidential", "Nu introduceți parole, chei API, documente de identitate, date medicale, date bancare sau informații confidențiale ale altor persoane în funcțiile AI. Această recomandare nu înlătură obligațiile legale ale operatorului privind protecția datelor.")}
                </li>
              </ul>
            </div>
          </section>

          {/* CAPITOLUL 3 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-white/[0.08] pb-2">
              <Database className="h-4 w-4 text-gray-800 shrink-0 dark:text-zinc-200" />
              <span>{tr("3. Temeiul Juridic pentru Prelucrare", "3. Legal basis for processing")}</span>
            </h2>
            <p>
              {t("legal.review.basisIntro", "Temeiul prelucrării este stabilit pentru fiecare scop; nu folosim acceptarea globală a politicii drept temei pentru toate datele:")}
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs">
              <li>
                {t("legal.review.basisConsent", "Consimțământ — art. 6 alin. (1) lit. (a) GDPR: analize opționale și abonarea voluntară la newsletter. Refuzul nu împiedică funcțiile esențiale. Acceptarea termenilor sau citirea politicii nu constituie acord pentru aceste scopuri; retragerea nu afectează prelucrarea legală anterioară.")}
              </li>
              <li>
                {tr("Interesul legitim al administratorului (Art. 6 alin. 1 lit. f): Pentru a menține securitatea cibernetică a infrastructurii, a bloca IP-urile malițioase, a preveni frauda electronică și a garanta funcționarea optimă a platformei.", "The controller’s legitimate interests (GDPR Article 6(1)(f)): Maintaining infrastructure security, blocking malicious IP addresses, preventing fraud, and keeping the platform running reliably.")}
              </li>
              <li>
                {t("legal.review.basisService", "Executarea serviciului solicitat — art. 6 alin. (1) lit. (b) GDPR, în măsura necesității: cont, autentificare, publicarea contribuțiilor, progres educațional și conversații AI solicitate. Pentru securitate și soluționarea mesajelor generale se evaluează interesul legitim. Art. 6 alin. (1) lit. (c) se aplică numai unei obligații legale concrete, nu automat tuturor logurilor.")}
              </li>
            </ul>
          </section>

          {/* CAPITOLUL 4 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-white/[0.08] pb-2">
              <Server className="h-4 w-4 text-gray-800 shrink-0 dark:text-zinc-200" />
              <span>{tr("4. Locația Stocării, Transferuri Internaționale și Destinatarii Terți", "4. Data storage, international transfers, and service providers")}</span>
            </h2>
            <p>
              {tr("Reznex nu deține servere fizice proprii. Infrastructura noastră este modernă, cloud-native, apelând la furnizori de top mondial. Datele pot fi stocate sau procesate prin intermediul:", "Reznex does not operate its own physical servers. We use cloud infrastructure from established providers. Data may be stored or processed by:")}
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs">
              <li>
                {t("legal.review.hosting", "Vercel: găzduire și livrare a aplicației, jurnale tehnice și, numai cu acord, Vercel Analytics și Speed Insights. Google: Google Analytics numai cu acord și autentificare Google atunci când o solicitați.")}
              </li>
              <li>
                {t("legal.review.supabase", "Supabase: autentificare, date de cont, baza de date și fișierele încărcate. Pentru autentificarea cu parolă sunt utilizate mecanisme de hashing; parola nu este publicată.")}
              </li>
              <li>
                {t("legal.review.aiRecipient", "LLM API Inc. (SUA), llmapi.ai: intermediar pentru chat și traduceri; OpenAI este furnizorul de model indicat pentru RezAI. Contractele și garanțiile aplicabile fiecărei verigi trebuie evaluate separat.")}
              </li>
            </ul>
            <p className="text-xs">
              {t("legal.review.transfers", "Transferuri în afara SEE: locația infrastructurii și accesul furnizorilor pot implica transferuri internaționale. DPF este relevant doar pentru entitatea și serviciul acoperite de o certificare valabilă; în alte cazuri sunt necesare garanții aplicabile, precum SCC, și evaluarea transferului. Criptarea transportului nu înlocuiește aceste condiții. Puteți cere operatorului informații și o copie a garanțiilor aplicabile.")}
            </p>
            <p className="text-gray-900 dark:text-white font-medium text-xs">
              {tr("Clauza de non-înstrăinare: Nicio dată colectată (e-mail, nume sau adrese IP) NU va fi vândută, închiriată, partajată sau distribuită către companii de marketing, brokeri de date sau alte entități terțe în scopuri comerciale.", "No sale or commercial sharing: Collected data, including email addresses, names, and IP addresses, will not be sold, rented, or shared with marketing companies, data brokers, or other third parties for commercial purposes.")}
            </p>
          </section>

          {/* CAPITOLUL 5 */}
          <p>{t("legal.review.otherRecipients", "Resend livrează mesajele de contact și newsletterele. Sightengine primește imaginile trimise la moderare automată. VirusTotal primește hashuri de fișiere pentru verificarea reputației; integrarea curentă nu încarcă la VirusTotal conținutul fișierelor. Contribuțiile publice pot fi văzute de vizitatori și indexate de motoare de căutare; un profil privat nu face automat private contribuțiile publicate separat.")}</p>
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-white/[0.08] pb-2">
              <UserCheck className="h-4 w-4 text-emerald-600 shrink-0 dark:text-emerald-300 " />
              <span>{tr("5. Drepturile Dumneavoastră Legale Conform GDPR", "5. Your rights under the GDPR")}</span>
            </h2>
            <p>
              {tr("În calitate de utilizator vizat de legislația Uniunii Europene, dețineți drepturi depline asupra datelor dumneavoastră cu caracter personal. Puteți exercita aceste drepturi printr-o simplă solicitare adresată administratorului:", "As a person covered by EU data-protection law, you have rights over your personal data. You can exercise them by contacting the administrator:")}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs my-4">
              <div className="p-3 rounded-lg border border-gray-100 dark:border-white/[0.08] bg-gray-50 dark:bg-[#18181b]/50 dark:bg-[#18181b] space-y-1">
                <strong className="text-gray-900 dark:text-white block">{tr("Dreptul de acces și rectificare:", "Right to access and correct your data:")}</strong>
                <span>{tr("Puteți solicita o copie a datelor stocate sau modificarea e-mailului/username-ului asociat.", "You can request a copy of your stored data or ask us to update your email or username.")}</span>
              </div>
              <div className="p-3 rounded-lg border border-gray-100 dark:border-white/[0.08] bg-gray-50 dark:bg-[#18181b]/50 dark:bg-[#18181b] space-y-1">
                <strong className="text-gray-900 dark:text-white block">{tr("Dreptul la ștergere („A fi uitat”):", "Right to erasure (“right to be forgotten”):")}</strong>
                <span>{tr("Puteți cere oricând eliminarea definitivă a contului dumneavoastră și a datelor asociate.", "You can request permanent deletion of your account and associated data at any time.")}</span>
              </div>
              <div className="p-3 rounded-lg border border-gray-100 dark:border-white/[0.08] bg-gray-50 dark:bg-[#18181b]/50 dark:bg-[#18181b] space-y-1">
                <strong className="text-gray-900 dark:text-white block">{tr("Dreptul la restricționare & retragere:", "Right to restrict processing or withdraw consent:")}</strong>
                <span>{tr("Puteți opri temporar procesarea sau retrage consimțământul acordat inițial fără costuri.", "You can temporarily restrict processing or withdraw your consent at no cost.")}</span>
              </div>
              <div className="p-3 rounded-lg border border-gray-100 dark:border-white/[0.08] bg-gray-50 dark:bg-[#18181b]/50 dark:bg-[#18181b] space-y-1">
                <strong className="text-gray-900 dark:text-white block">{t("legal.review.portabilityTitle", "Dreptul la portabilitate:")}</strong>
                <span>{t("legal.review.portability", "În condițiile art. 20 GDPR, puteți primi datele furnizate într-un format structurat, utilizat curent și lizibil automat, când prelucrarea automatizată se bazează pe consimțământ sau contract.")}</span>
              </div>
            </div>
          </section>

          {/* CAPITOLUL 6 */}
          <p>{t("legal.review.objection", "Dreptul la opoziție: vă puteți opune prelucrării bazate pe interes legitim din motive legate de situația dumneavoastră și oricând marketingului direct. Retragerea consimțământului nu afectează legalitatea prelucrării anterioare. Ștergerea și restricționarea se aplică în condițiile și cu excepțiile prevăzute de lege.")}</p>
          <section className="space-y-3">
            <h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-white/[0.08] pb-2"><Cookie className="h-4 w-4 text-gray-800 shrink-0 dark:text-zinc-200" /><span>{tr("6. Politica privind cookie-urile și stocarea locală (ePrivacy)", "6. Cookies and Local Storage (ePrivacy)")}</span></h2>
            <p>{tr("Reznex folosește cookie-uri și stocare locală pentru funcțiile esențiale și, numai după acceptarea analizelor, pentru statistici de trafic și performanță:", "Reznex uses cookies and local storage for essential site functions and, only after analytics are accepted, for traffic and performance statistics:")}</p>
            <p>{tr("Instrumentele opționale sunt Reznex Analytics, Google Analytics (Google), Vercel Analytics și Speed Insights (Vercel). Pot procesa identificatori online, paginile vizitate și informații despre dispozitiv; un identificator aleator persistent nu reprezintă anonimizare completă. Alegerea și data ei sunt păstrate în browser cel mult 12 luni. Puteți retrage acordul prin «Setări cookie» din subsol, apoi «Doar esențiale». Retragerea reîncarcă pagina și oprește colectarea viitoare; nu șterge automat datele deja trimise furnizorilor. Pentru ștergerea datelor deja colectate, contactați operatorul.", "Optional tools are Reznex Analytics, Google Analytics (Google), Vercel Analytics and Speed Insights (Vercel). They may process online identifiers, visited pages and device information; a persistent random identifier does not provide complete anonymization. Your choice and its timestamp are stored in your browser for up to 12 months. You can withdraw consent through Cookie settings in the footer, then Essential only. Withdrawal reloads the page and stops future collection; it does not automatically delete data already sent to providers. Contact the controller to request deletion of collected data.")}</p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs">
              <li><strong>{tr("Cookie-uri de sesiune și autentificare:", "Session and authentication cookies:")}</strong> {tr("Păstrează sesiunea activă cât timp navigați, fără să fie nevoie să vă introduceți datele de autentificare pe fiecare pagină.", "Keep you signed in as you browse, so you do not have to re-enter your credentials on every page.")}</li>
              <li><strong>{tr("Stocare locală:", "Local storage:")}</strong> {tr("Salvează preferințe în browser, precum tema vizuală sau setările notificărilor, fără a trimite aceste informații către servere terțe.", "Stores preferences in your browser, such as your display theme or notification settings, without sending them to third-party servers.")}</li>
              <li><strong>{tr("Statistici de trafic:", "Traffic statistics:")}</strong> {tr("Dacă accepți analizele, Reznex salvează un identificator aleator în browser și înregistrează paginile vizitate, sursa de acces, tipul dispozitivului și o regiune derivată din fusul orar. Refuzul oprește înregistrarea vizitelor.", "If you accept analytics, Reznex stores a random identifier in your browser and records pages visited, referral source, device type, and a region derived from timezone. Declining stops visit recording.")}</li>
            </ul>
            <p className="text-xs">{tr("Site-ul nu folosește instrumente intruzive de urmărire publicitară, precum Meta Pixel, Google Analytics pentru publicitate sau rețele terțe de reclame. Puteți bloca ori șterge cookie-urile din setările browserului; acest lucru poate împiedica păstrarea sesiunii conectate.", "The site does not use intrusive advertising trackers such as Meta Pixel, advertising Google Analytics, or third-party ad networks. You can block or delete cookies in your browser settings, but doing so may prevent your account from staying signed in.")}</p>
          </section>
          {/* CAPITOLUL 7 */}
          <section className="space-y-3"><h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-white/[0.08] pb-2"><Cpu className="h-4 w-4 text-gray-800 shrink-0 dark:text-zinc-200" /><span>{tr("7. Decizii automatizate și profilare (Art. 22 GDPR)", "7. Automated Decisions and Profiling (GDPR Article 22)")}</span></h2><p>{t("legal.review.automated", "Funcțiile AI generează răspunsuri și traduceri, iar filtrele automate pot respinge imagini. Aceste funcții nu sunt prezentate ca decizii juridice despre utilizatori. Dacă o măsură de moderare vă afectează, puteți cere verificare umană. Evaluăm separat orice utilizare care ar produce efecte juridice sau similare semnificative, potrivit art. 22 GDPR.")}</p></section>
          {/* CAPITOLUL 8 */}
          <section className="space-y-3"><h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-white/[0.08] pb-2"><Lock className="h-4 w-4 text-gray-800 shrink-0 dark:text-zinc-200" /><span>{tr("8. Perioada de păstrare a datelor", "8. How Long We Keep Data")}</span></h2><p>{tr("Păstrăm datele personale doar atât timp cât este necesar pentru scopurile descrise:", "We keep personal data only for as long as needed for the purposes described here:")}</p><ul className="list-disc pl-5 space-y-1.5 text-xs"><li>{tr("Datele contului și comentariile rămân active până când închideți contul sau solicitați ștergerea lor.", "Account data and comments remain active until you close your account or request their deletion.")}</li><li>{t("legal.review.retentionLogs", "Jurnalele tehnice și de securitate sunt păstrate în funcție de necesitatea diagnosticării și investigării incidentelor, cu acces limitat. Durata efectivă depinde de serviciul și configurația furnizorului; puteți cere operatorului informații privind sistemul care vă privește. Nu prezentăm o durată unică de 30–90 de zile drept termen confirmat pentru toți furnizorii.")}</li><li>{tr("Păstrăm mesajele din formularul de contact cât timp soluționăm solicitarea, apoi le arhivăm sau le ștergem.", "Contact form messages are kept while we handle your request, then archived or deleted.")}</li></ul></section>
          {/* CAPITOLUL 9 */}
          <p>{t("legal.review.extraRetention", "Istoricul conversațiilor este păstrat pentru accesul la chat-urile salvate până la ștergere, cu excepțiile aplicabile. Contribuțiile și traducerile salvate urmează scopul publicării și solicitările de ștergere. Mesajele de contact se păstrează pentru soluționarea cererii și eventualelor litigii asociate; înregistrările newsletterului urmează gestionarea abonării și retragerii. Ciclurile copiilor de siguranță și retenția fiecărui furnizor necesită evaluare separată și pot diferi de ștergerea din aplicație.")}</p>
          <section className="space-y-3"><h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-white/[0.08] pb-2"><Globe className="h-4 w-4 text-gray-800 shrink-0 dark:text-zinc-200" /><span>{tr("9. Autoritatea de supraveghere", "9. Data Protection Authority")}</span></h2><p>{tr("Dacă apreciați că prelucrarea datelor dumneavoastră personale încalcă GDPR, puteți depune o plângere la autoritatea națională de supraveghere:", "If you believe that our processing of your personal data violates the GDPR, you may lodge a complaint with Romania's national data protection authority:")}</p><div className="text-xs bg-gray-50 dark:bg-[#18181b] border border-gray-200 dark:border-white/[0.08] rounded-xl p-4 font-mono text-gray-700 dark:text-zinc-300 leading-relaxed"><strong>ANSPDCP</strong> — {tr("Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal", "Romanian National Supervisory Authority for Personal Data Processing")}<br />{tr("Adresa:", "Address:")} B-dul G-ral. Gheorghe Magheru 28-30, Sector 1, {tr("cod poștal", "postal code")} 010336, {tr("București, România", "Bucharest, Romania")}.<br />{tr("Website oficial:", "Official website:")} <a href="https://www.dataprotection.ro" target="_blank" rel="noreferrer" className="underline hover:text-black">www.dataprotection.ro</a></div></section>

                    {/* CAPITOLUL 10 */}
          <section className="space-y-3 pt-4"><h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-white/[0.08] pb-2"><FileText className="h-4 w-4 text-gray-700 dark:text-zinc-300 shrink-0" /><span>{tr("10. Exercitarea drepturilor și solicitări GDPR", "10. Exercising Your GDPR Rights")}</span></h2><p>{t("legal.review.requests", "Pentru exercitarea drepturilor, contactați contact@reznex.ro. Răspundem fără întârzieri nejustificate, de regulă în cel mult o lună de la primire. În cazurile prevăzute de art. 12 GDPR, termenul poate fi prelungit cu încă două luni, cu informare și motivare în prima lună. Putem cere informații proporționale pentru verificarea identității. Solicitările sunt în principiu gratuite; pentru cele vădit nefondate sau excesive se aplică excepțiile legale.")}</p><div className="mt-4 rounded-xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-[#18181b]/80 p-4 space-y-3"><p className="text-xs font-bold text-gray-900 dark:text-white flex items-center gap-2"><Trash2 className="h-4 w-4 text-red-600 dark:text-red-300 " /><span>{tr("Operator de date: Petru Hârjabă (administrator Reznex) — cum solicitați ștergerea datelor:", "Data controller: Petru Hârjabă (Reznex administrator) — how to request data deletion:")}</span></p><div className="flex flex-col sm:flex-row sm:items-center gap-3 text-xs font-medium text-gray-700 dark:text-zinc-300 pt-1"><Link href="/contact" className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-[#121215] px-3 py-1.5 text-gray-900 dark:text-white shadow-xs hover:border-gray-400 transition-colors"><span>{tr("Formular de contact", "Contact form")}</span><ExternalLink className="h-3.5 w-3.5 text-gray-400" /></Link><a href="mailto:contact@reznex.ro" className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-[#121215] px-3 py-1.5 text-gray-900 dark:text-white shadow-xs hover:border-gray-400 transition-colors"><span>contact@reznex.ro</span><Mail className="h-3.5 w-3.5 text-gray-400" /></a></div></div></section>
          {/* CAPITOLUL 11 */}
          <section className="space-y-3"><h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-white/[0.08] pb-2"><Radio className="h-4 w-4 text-gray-800 shrink-0 dark:text-zinc-200" /><span>{tr("11. Radio, radioamatorism și examenul ANCOM", "11. Radio, Amateur Radio, and the ANCOM Exam")}</span></h2><p>{tr("Secțiunea despre unde radio, simulări de examen, teste grilă și calculatoare RF oferă resurse cu scop educațional și informativ, pentru studiu individual.", "The radio section, including exam simulations, multiple-choice quizzes, and RF calculators, provides resources for education, information, and independent study.")}</p><div className="bg-gray-50 dark:bg-[#18181b] border border-gray-200 dark:border-white/[0.08] rounded-xl p-4 font-mono text-xs text-gray-700 dark:text-zinc-300 space-y-3"><span className="font-bold uppercase block tracking-wide text-[10px] text-red-700 dark:text-red-300 ">{tr("[EXONERARE PRIVIND CORECTITUDINEA TESTELOR ȘI A NORMELOR RF]:", "[DISCLAIMER: ACCURACY OF PRACTICE QUESTIONS AND RF RULES]")}</span><p>{tr("REZNEX NU GARANTEAZĂ CORECTITUDINEA, ACURATEȚEA, COMPLETITUDINEA SAU ACTUALITATEA ÎNTREBĂRILOR, RĂSPUNSURILOR ȘI EXPLICAȚIILOR DIN SIMULĂRILE EXAMENULUI DE RADIOAMATOR ANCOM.", "REZNEX DOES NOT GUARANTEE THE ACCURACY, COMPLETENESS, OR TIMELINESS OF QUESTIONS, ANSWERS, OR EXPLANATIONS IN ITS ANCOM AMATEUR-RADIO EXAM SIMULATIONS.")}</p><p>{tr("ÎNTREBĂRILE SUNT OFERITE „CA ATARE”. POT EXISTA ERORI DE EDITARE, ÎNTREBĂRI ÎNVECHITE, TRADUCERI SAU FORMULĂRI GREȘITE ȘI MODIFICĂRI LEGISLATIVE CARE NU AU FOST ÎNCĂ INCLUSE.", "QUESTIONS ARE PROVIDED “AS IS.” THEY MAY CONTAIN EDITING ERRORS, OUTDATED MATERIAL, TRANSLATION OR WORDING ISSUES, OR LEGISLATIVE CHANGES THAT HAVE NOT YET BEEN INCORPORATED.")}</p></div><p>{tr("Folosirea acestei secțiuni este supusă următoarelor condiții:", "Use of this section is subject to the following terms:")}</p><ul className="list-disc pl-5 space-y-2 text-xs"><li>{tr("Fără garanția promovării: Simulările Reznex nu garantează promovarea examenului ANCOM. Consultați bibliografia oficială pe ancom.ro.", "No guarantee of passing: Reznex practice tests do not guarantee that you will pass the ANCOM exam. Check the official study materials at ancom.ro.")}</li><li>{tr("Fără răspundere pentru rezultate sau taxe: Administratorul nu răspunde pentru nepromovarea examenului, taxele de examinare pierdute sau interpretările greșite cauzate de erori din teste.", "No liability for results or fees: The administrator is not responsible for failing an exam, lost exam fees, or incorrect interpretations caused by errors in practice questions.")}</li><li>{tr("Respectarea legislației ANCOM: Reznex susține utilizarea legală a spectrului radio. Emisia fără o autorizație sau licență de radioamator valabilă poate constitui infracțiune și se sancționează conform legislației.", "Follow ANCOM rules: Reznex supports lawful use of the radio spectrum. Transmitting without a valid amateur-radio authorization or license may be a criminal offense under applicable law.")}</li><li>{tr("Calculatoare de antene și formule RF: Calculele pentru dipoli, balunuri/ununuri și atenuatoare sunt estimări teoretice. Reznex nu garantează performanța în condiții reale și nu răspunde pentru deteriorarea echipamentelor cauzată de antene construite pe baza lor.", "Antenna calculators and RF formulas: Calculations for dipoles, baluns/ununs, and attenuators are theoretical estimates. Reznex does not guarantee real-world performance or accept responsibility for equipment damage caused by antennas built from them.")}</li></ul></section>
          {/* CAPITOLUL 12 */}
          <section className="space-y-3"><h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-white/[0.08] pb-2"><MapPin className="h-4 w-4 text-gray-800 shrink-0 dark:text-zinc-200" /><span>{tr("12. Harta repetoarelor radio, sursele datelor și limitarea răspunderii", "12. Radio Repeater Map, Data Sources, and Disclaimer")}</span></h2><p>{tr("Harta interactivă Reznex afișează și filtrează repetoare radio (VHF, UHF, DMR, C4FM și TETRA) ca resursă informativă pentru radioamatorii din România.", "The Reznex interactive map displays and filters radio repeaters (VHF, UHF, DMR, C4FM, and TETRA) as an informational resource for amateur-radio operators in Romania.")}</p><div className="bg-gray-50 dark:bg-[#18181b] border border-gray-200 dark:border-white/[0.08] rounded-xl p-4 text-xs space-y-3 text-gray-700 dark:text-zinc-300"><span className="font-bold uppercase block tracking-wide text-[10px] text-gray-800 dark:text-zinc-200">{tr("[SURSA ȘI PRELUCRAREA DATELOR DESPRE REPETOARE]:", "[REPEATER DATA SOURCES AND PROCESSING]")}</span><ul className="list-disc pl-5 space-y-2"><li>{t("legal.review.publicData", "Date radio din surse publice: frecvențele și alți parametri tehnici sunt folosiți pentru informare. Un indicativ, o fotografie sau o locație poate identifica o persoană și poate reprezenta dată personală, chiar dacă este disponibilă public. Puteți solicita corectarea ori analiza eliminării datelor care vă privesc.")}</li><li>{tr("Surse și atribuire: Datele sunt verificate și completate parțial din surse publice, inclusiv", "Sources and attribution: Data is checked and partly supplemented using public sources, including")} <a href="https://www.radioamator.ro" target="_blank" rel="noopener noreferrer" className="font-bold text-gray-900 dark:text-white underline underline-offset-2 hover:text-black">Radioamator.ro</a> {tr("și platforme internaționale precum", "and international platforms such as")} <strong>RepeaterBook</strong>.</li><li>{tr("Fără scraping dinamic dăunător: Reznex nu face scraping în timp real, abuz de API, interogări repetate sau redirecționări care ar afecta serverele surselor. Setul de date este procesat intern și actualizat voluntar.", "No harmful dynamic scraping: Reznex does not scrape in real time, abuse APIs, repeatedly automate queries, or redirect traffic in a way that could affect source servers. The dataset is processed internally and updated on a volunteer basis.")}</li><li>{tr("Drepturile terților: Reznex nu copiază designul, codul, interfețele ori textele editoriale ale site-urilor externe; prelucrează doar parametri tehnici din spectrul public.", "Third-party rights: Reznex does not copy the design, code, interfaces, or editorial text of external sites; it processes only public technical radio parameters.")}</li><li>{tr("Starea repetoarelor: Nu garantăm că repetoarele sunt active în timp real; unele pot fi oprite, în mentenanță sau QRT. Nu răspundem pentru erori de acoperire sau frecvențe neactualizate de operatori.", "Repeater status: We do not guarantee that repeaters are currently active; some may be offline, under maintenance, or QRT. We are not responsible for coverage errors or frequencies that operators have not updated.")}</li></ul></div></section>
                    {/* CAPITOLUL 13 */}
          <section className="space-y-3"><h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-white/[0.08] pb-2"><ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0 dark:text-emerald-300 " /><span>{tr("13. Protecția minorilor și vârsta minimă", "13. Children and Minimum Age")}</span></h2><p>{tr("Reznex este destinat persoanelor cu vârsta de cel puțin 16 ani. Nu colectăm cu bună știință date personale de la persoane sub 16 ani fără acordul tutorelui legal. Dacă aflăm că au fost colectate astfel de date, le vom șterge fără întârziere.", "Reznex is intended for people aged 16 or older. We do not knowingly collect personal data from anyone under 16 without a legal guardian's consent. If we learn that such data has been collected, we will delete it promptly.")}</p></section>
          {/* CAPITOLUL 14 */}
          <section className="space-y-3"><h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-white/[0.08] pb-2"><FileText className="h-4 w-4 text-gray-700 dark:text-zinc-300 shrink-0" /><span>{tr("14. Modificări ale Politicii de confidențialitate", "14. Changes to This Privacy Policy")}</span></h2><p>{t("legal.review.privacyChanges", "Publicăm actualizările acestei informări și data lor. Pentru schimbări importante vă informăm prin mijloace adecvate înainte de noua prelucrare, atunci când legea o cere. O actualizare a politicii nu este consimțământ; dacă un scop nou cere acord, îl solicităm separat.")}</p></section>

</div>
      </main>

      {/* FOOTER ADAUGAT CORECT SI DISTANȚAT */}
      <Footer />
    </div>
  );
}
