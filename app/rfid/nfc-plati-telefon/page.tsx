"use client";

import React from "react";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import { useLocale } from "@/context/LocaleContext";
import Footer from "@/components/Footer";
import DiscordModal from "@/src/components/DiscordModal";
import {
  Clock,
  ChevronRight,
  ChevronLeft,
  Unlock,
  AlertTriangle,
  Lightbulb,
  CheckCircle2,
  HelpCircle,
  Smartphone,
  ShieldCheck,
  Lock,
  CreditCard,
  Key,
  Server,
} from "lucide-react";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
});

// ─── Animații ────────────────────────────────────────────────────────────────

const premiumScrollReveal: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.98, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { type: "spring", stiffness: 120, damping: 18 },
  },
};

// ─── Background Logo Reznex ──────────────────────────────────────────────────



// ─── Pagina Lecției 6 ────────────────────────────────────────────────────────

export default function Lesson6Page() {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  return (
    <div className={`${inter.variable} min-h-screen bg-[#fcfcfd] dark:bg-[#09090b] text-zinc-950 dark:text-white font-sans selection:bg-amber-500 selection:text-white relative flex flex-col justify-between`}>

      <Navbar />

      <main className="relative z-10 pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full flex-1">
        
        {/* NAVIGARE ÎNAPOI */}
        <div className="mb-6">
          <Link
            href="/rfid"
            className="inline-flex items-center gap-2 text-xs font-black text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors bg-white/80 dark:bg-[#121215]/80 border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white px-3.5 py-2 rounded-full shadow-xs"
          >
            <ChevronLeft size={14} />
            <span>{tr("Înapoi la toate lecțiile RFID", "Back to all RFID lessons")}</span>
          </Link>
        </div>

        {/* HEADER LECȚIE */}
        <motion.header
          initial="hidden"
          animate="visible"
          variants={premiumScrollReveal}
          className="space-y-4 mb-8"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-black uppercase tracking-wider bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 text-zinc-950 px-3 py-1 rounded-full shadow-xs dark:text-zinc-950">
              {tr("Lecția 06", "Lesson 06")}
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider bg-zinc-100 dark:bg-[#18181b] text-zinc-800 dark:text-zinc-200 dark:text-zinc-300 px-3 py-1 rounded-full border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08]">
              Protocol NFC
            </span>
            <div className="flex items-center gap-1.5 text-xs font-black text-zinc-400 ml-auto">
              <Clock className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400" />
              <span>{tr("5 min lectură", "5-minute read")}</span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 dark:text-white leading-tight">
            {tr("Securitatea NFC la plățile cu telefonul", "NFC security for mobile payments")}
          </h1>

          <p className="text-sm sm:text-base font-semibold text-zinc-500 italic border-l-2 border-amber-500 pl-4 py-1 dark:text-zinc-400">
            {tr("Google Pay și Apple Pay folosesc tokenuri de plată în locul numărului real al cardului.", "Google Pay and Apple Pay use payment tokens instead of your actual card number.")}
          </p>
        </motion.header>

        {/* BOX WHAT YOU LEARN */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-3xl bg-zinc-950 dark:bg-[#121215] text-white p-6 mb-10 border border-zinc-800 dark:border-white/[0.08] shadow-xl space-y-3 relative overflow-hidden"
        >
          <div className="flex items-center gap-2 text-xs font-black uppercase text-amber-400 tracking-wider">
            <Unlock className="h-4 w-4 stroke-[2.5]" />
            <span>{tr("Ce înveți din această lecție:", "What you’ll learn:")}</span>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-300 leading-relaxed">
            {tr("Află cum funcționează tokenizarea și elementul securizat (SE) și ce protecții oferă plăților mobile.", "Learn how tokenization and the Secure Element (SE) work, and how they help protect mobile payments.")}
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm font-semibold text-zinc-300 pt-2 border-t border-zinc-800/80">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{tr("Diferența dintre numărul real al cardului (PAN) și numărul virtual al tokenului (DAN).", "The difference between your card’s real number (PAN) and its virtual token number (DAN).")}</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{tr("Rolul cipului izolat Secure Element (SE) și al arhitecturii HCE.", "The role of the isolated Secure Element (SE) and Host Card Emulation (HCE).")}</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{tr("Cum contribuie criptograma dinamică la verificarea tranzacțiilor.", "How a dynamic cryptogram helps verify each transaction.")}</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{tr("Ce poate și ce nu poate face un terminal POS contactless.", "What a contactless payment terminal can and can’t do.")}</span>
            </li>
          </ul>
        </motion.div>

        {/* CONȚINUT TEXT LECȚIE */}
        <article className="space-y-8 text-sm sm:text-base font-medium leading-relaxed text-zinc-800 dark:text-zinc-200">
          
          {/* HOOK INTRO */}
          <div className="space-y-3">
            <p>
              {tr("De ani buni circulă pe rețelele sociale clipuri alarmiste despre persoane care ar folosi un terminal POS în autobuz sau metrou pentru a încasa bani de la călători.", "Alarmist videos have circulated for years, claiming that someone could use a payment terminal on a bus or train to charge passengers without their knowledge.")}
            </p>
            <p>
              {tr("Plățile cu Apple Pay sau Google Pay folosesc tokenuri și date de tranzacție dinamice. Interceptarea comunicației radio nu oferă, de una singură, acces la numărul real al cardului sau posibilitatea de a repeta plata.", "Apple Pay and Google Pay use payment tokens and dynamic transaction data. Intercepting the radio exchange alone does not reveal your actual card number or make the payment reusable.")}
            </p>
          </div>

          <hr className="border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08]" />

          {/* SECȚIUNEA 1 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-amber-500" />
              <span>{tr("1. Tokenizarea: numărul real al cardului nu este transmis la fiecare plată", "1. Tokenization: your actual card number isn’t sent with every payment")}</span>
            </h2>

            <p>
              {tr("Când adaugi un card în telefon, furnizorul de plăți poate înlocui numărul cardului (PAN – Primary Account Number) cu un identificator de dispozitiv. Modul de stocare și procesare depinde de platformă și de emitent.", "When you add a card to your phone, the payment provider can replace its number (the PAN, or Primary Account Number) with a device-specific identifier. Storage and processing details depend on the platform and card issuer.")}
            </p>

            <p>
              {tr("Rețeaua de plată și emitentul pot provisiona un token (Device Account Number, DAN) asociat dispozitivului. Acesta înlocuiește PAN-ul în anumite mesaje de plată; nu presupune că toate datele sunt gestionate identic pe orice telefon.", "The payment network and issuer can provision a device-specific token (Device Account Number, or DAN). It replaces the PAN in certain payment messages; exact handling varies by phone and provider.")}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              <div className="p-5 rounded-3xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs space-y-2">
                <div className="flex items-center gap-2 text-zinc-500 font-black text-xs uppercase tracking-wider dark:text-zinc-400">
                  <CreditCard className="h-4 w-4" />
                  <span>{tr("Card fizic", "Physical card")}</span>
                </div>
                <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  {tr("Poartă datele tipărite și un cip contactless. Riscul depinde de datele expuse și de verificările cerute de emitent; simpla citire a cipului nu oferă automat toate datele necesare unei plăți online.", "It carries printed details and a contactless chip. Risk depends on what data is exposed and what checks the issuer requires; reading the chip alone does not automatically provide everything needed for an online purchase.")}
                </p>
              </div>

              <div className="p-5 rounded-3xl bg-white border border-amber-500/40 shadow-xs space-y-2 bg-amber-500/5 dark:bg-zinc-900">
                <div className="flex items-center gap-2 text-amber-600 font-black text-xs uppercase tracking-wider dark:text-amber-300 ">
                  <Smartphone className="h-4 w-4" />
                  <span>{tr("Token de plată mobilă", "Mobile payment token")}</span>
                </div>
                <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  {tr("Un identificator de înlocuire folosit în fluxul de plată. Protecțiile și posibilitatea de utilizare depind de token, criptogramă, terminal și verificările emitentului.", "A replacement identifier used in the payment flow. Its protections and usability depend on the token, cryptogram, terminal, and issuer checks.")}
                </p>
              </div>

            </div>
          </section>

          {/* SECȚIUNEA 2 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white flex items-center gap-2">
              <Lock className="h-5 w-5 text-amber-500" />
              <span>{tr("2. Secure Element (SE) și criptogramele de plată", "2. The Secure Element (SE) and payment cryptograms")}</span>
            </h2>

            <p>
              {tr("Unele dispozitive folosesc un Secure Element (SE) sau alte componente de securitate pentru a proteja operațiile și materialul criptografic. Implementarea diferă între Android, iOS și furnizorii de portofele; nu este corect să afirmăm că orice malware este incapabil să afecteze o plată.", "Some devices use a Secure Element (SE) or other security components to protect cryptographic operations and key material. Implementations vary across Android, iOS, and wallet providers, so it would be inaccurate to claim that malware can never affect a payment.")}
            </p>

            <p>
              {tr("În funcție de configurare, portofelul poate cere autentificare și generează date criptografice pentru tranzacție. Cerințele diferă în funcție de sumă, regiune, dispozitiv și regulile emitentului.", "Depending on its configuration, the wallet may request authentication and generate transaction-specific cryptographic data. Requirements vary by amount, region, device, and issuer rules.")}
            </p>

            <div className="rounded-2xl bg-amber-500/10 dark:bg-amber-950/20 border border-amber-500/30 dark:border-amber-500/20 p-4 space-y-1 text-amber-950 dark:text-amber-200">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-800 dark:text-amber-300 ">
                <Lightbulb className="h-4 w-4" />
                <span>{tr("Ce poate dezvălui interceptarea NFC?", "What can NFC interception reveal?")}</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold">
                {tr("O captură radio poate expune date din schimbul NFC, în funcție de protocol și de context. Tokenizarea și criptogramele dinamice reduc riscul copierii simple, dar nu garantează că orice atac este imposibil; folosește un dispozitiv actualizat și raportează imediat tranzacțiile suspecte emitentului.", "A radio capture may expose data from the NFC exchange, depending on the protocol and context. Tokenization and dynamic cryptograms reduce the risk of simple copying, but they do not make every attack impossible. Keep your device updated and report suspicious transactions to your issuer promptly.")}
              </p>
            </div>
          </section>

          {/* SECȚIUNEA 3 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white flex items-center gap-2">
              <Server className="h-5 w-5 text-amber-500" />
              <span>{tr("3. Cum este procesată o plată mobilă", "3. How a mobile payment is processed")}</span>
            </h2>

            <p>
              {tr("În linii mari, procesarea implică următoarele etape:", "At a high level, payment processing involves these steps:")}
            </p>

            <ol className="space-y-3 bg-zinc-900 text-white p-5 rounded-3xl text-xs sm:text-sm font-medium border border-zinc-800">
              <li className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-black text-xs shrink-0 dark:text-zinc-950">01</span>
                <div>
                  <strong className="text-white block font-extrabold mb-0.5">{tr("Autentificarea utilizatorului:", "User authentication:")}</strong>
                  <span className="text-zinc-300">{tr("În funcție de setările portofelului și de regulile emitentului, plata poate necesita biometrie, cod sau altă verificare.", "Depending on wallet settings and issuer rules, a payment may require biometrics, a passcode, or another verification method.")}</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-black text-xs shrink-0 dark:text-zinc-950">02</span>
                <div>
                  <strong className="text-white block font-extrabold mb-0.5">{tr("Datele tranzacției:", "Transaction data:")}</strong>
                  <span className="text-zinc-300">{tr("Telefonul comunică prin NFC cu terminalul, folosind datele și mecanismele de securitate prevăzute de portofel și de rețeaua de plată.", "The phone communicates with the terminal over NFC using the data and security mechanisms defined by the wallet and payment network.")}</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-black text-xs shrink-0 dark:text-zinc-950">03</span>
                <div>
                  <strong className="text-white block font-extrabold mb-0.5">{tr("Autorizarea:", "Authorization:")}</strong>
                  <span className="text-zinc-300">{tr("Terminalul trimite cererea prin infrastructura comerciantului și a rețelei de plată către emitent, care o evaluează conform regulilor sale.", "The terminal sends the request through the merchant and payment network to the issuer, which evaluates it under its own rules.")}</span>
                </div>
              </li>
            </ol>
          </section>

          {/* SECȚIUNEA 4 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-amber-500" />
              <span>{tr("4. Ce trebuie să știi despre terminalele POS contactless", "4. What to know about contactless payment terminals")}</span>
            </h2>

            <p>
              {tr("O plată contactless neautorizată nu trebuie tratată ca imposibilă. Riscul practic depinde de terminal, sumă, autentificare și controalele emitentului:", "Unauthorized contactless charges should not be treated as impossible. Practical risk depends on the terminal, amount, authentication, and issuer controls:")}
            </p>

            <ul className="space-y-2 bg-zinc-50 border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] p-4 rounded-2xl text-xs sm:text-sm font-semibold text-zinc-800 dark:text-zinc-200 dark:bg-zinc-900">
              <li className="flex items-start gap-2">
                <span className="font-black text-amber-500">•</span>
                <span><strong>{tr("Distanța de comunicare:", "Communication range:")}</strong> {tr("NFC este o tehnologie de proximitate, însă raza exactă depinde de antene și de condițiile de utilizare.", "NFC is a short-range technology, but the exact range depends on the antennas and operating conditions.")}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-black text-amber-500">•</span>
                <span><strong>{tr("Starea dispozitivului contează:", "Device state matters:")}</strong> {tr("Regulile pentru ecran blocat și autentificare diferă între portofele și tipurile de carduri, inclusiv pentru transportul public.", "Rules for a locked screen and authentication vary by wallet and card type, including transit cards.")}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-black text-amber-500">•</span>
                <span><strong>{tr("Raportează plățile suspecte:", "Report suspicious charges:")}</strong> {tr("Comercianții și furnizorii de plăți au procese de verificare, însă acestea nu previn automat orice fraudă. Contactează emitentul cardului dacă observi o tranzacție necunoscută.", "Merchants and payment providers have verification processes, but these do not automatically prevent all fraud. Contact your card issuer if you see an unfamiliar charge.")}</span>
              </li>
            </ul>
          </section>

          {/* CASATĂ AVERTISMENT / CONCLUZIE */}
          <div className="rounded-2xl bg-amber-500/10 dark:bg-amber-950/20 border border-amber-500/30 dark:border-amber-500/20 p-4 space-y-1 text-amber-950 dark:text-amber-200">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-900 dark:text-amber-300">
              <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-300 " />
              <span>{tr("Pe scurt, despre securitate", "Security takeaway")}</span>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-amber-900 dark:text-amber-300/90">
              {tr("Dacă pierzi cardul sau telefonul, blochează-l și contactează imediat emitentul sau furnizorul portofelului. Autentificarea și limitele de plată diferă, așa că verifică setările și notificările contului.", "If you lose your card or phone, lock it and contact your issuer or wallet provider right away. Authentication and payment limits vary, so check your account settings and alerts.")}
            </p>
          </div>

          {/* RECAPITULARE RAPIDĂ */}
          <div className="rounded-3xl bg-zinc-100 dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] p-6 space-y-3 mt-10">
            <h3 className="text-sm font-black uppercase tracking-wider text-zinc-950 flex items-center gap-2 dark:text-zinc-100">
              <HelpCircle className="h-4 w-4 text-amber-500" />
              <span>{tr("Recapitulare rapidă", "Quick recap")}</span>
            </h3>

            <ul className="space-y-2 text-xs sm:text-sm font-semibold text-zinc-700 dark:text-zinc-300">
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span>{tr("Portofelele mobile pot folosi tokenizarea pentru a înlocui numărul real al cardului în mesajele de plată.", "Mobile wallets can use tokenization to replace your card number in payment messages.")}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span>{tr("Datele criptografice dinamice ajută la validarea tranzacțiilor și la reducerea riscului de reutilizare.", "Dynamic cryptographic data helps validate transactions and reduce the risk of replay.")}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span>{tr("Protecțiile hardware, precum Secure Element, depind de dispozitiv și de portofel.", "Hardware protections such as the Secure Element depend on the device and wallet.")}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span>{tr("Verifică setările de autentificare și notificările oferite de emitentul cardului.", "Review the authentication settings and alerts offered by your card issuer.")}</span>
              </li>
            </ul>
          </div>

        </article>

        {/* BOTTOM NAVIGATION / CTA SPRE LECȚIA URMATOARE */}
        <div className="mt-12 pt-8 border-t border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href="/rfid/flipper-zero-rfid"
            className="text-xs font-black text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors order-2 sm:order-1 flex items-center gap-1"
          >
            {tr("← Înapoi la lecția 05", "← Back to lesson 05")}
          </Link>

          <Link
            href="/rfid/relay-attack-automotive"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-zinc-950 dark:bg-white hover:bg-black dark:hover:bg-zinc-200 text-white dark:text-zinc-950 px-6 py-3.5 rounded-full text-xs font-black shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all order-1 sm:order-2"
          >
            <span>{tr("Continuă cu lecția 07: Atacuri relay asupra sistemelor auto keyless", "Continue to lesson 07: Relay attacks on keyless car systems")}</span>
            <ChevronRight size={16} className="text-amber-400" />
          </Link>
        </div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}
