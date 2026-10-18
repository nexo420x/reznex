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
  Radio,
  Key,
  ShieldCheck,
  Car,
  Wifi,
  RadioTower,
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



// ─── Pagina Lecției 7 ────────────────────────────────────────────────────────

export default function Lesson7Page() {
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
              {tr("Lecția 07", "Lesson 07")}
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider bg-zinc-100 dark:bg-[#18181b] text-zinc-800 dark:text-zinc-200 dark:text-zinc-300 px-3 py-1 rounded-full border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08]">
              {tr("Protecție practică", "Practical security")}
            </span>
            <div className="flex items-center gap-1.5 text-xs font-black text-zinc-400 ml-auto">
              <Clock className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400" />
              <span>{tr("7 min lectură", "7-minute read")}</span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 dark:text-white leading-tight">
            {tr("Atacurile relay asupra mașinilor cu acces keyless", "Relay attacks on keyless cars")}
          </h1>

          <p className="text-sm sm:text-base font-semibold text-zinc-500 italic border-l-2 border-amber-500 pl-4 py-1 dark:text-zinc-400">
            {tr("Un atac relay retransmite comunicația dintre mașină și cheie, făcându-le să pară mai aproape decât sunt.", "A relay attack forwards communication between a car and its key, making them seem closer than they are.")}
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
            {tr("Înțelegi la nivel general riscul atacurilor relay și măsurile practice care pot reduce expunerea.", "Understand relay attacks at a high level and the practical steps that can reduce your exposure.")}
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm font-semibold text-zinc-300 pt-2 border-t border-zinc-800/80">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{tr("Cum funcționează, în linii mari, sistemele de acces keyless.", "How keyless entry systems work at a high level.")}</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{tr("Cum retransmite un atac relay semnalele dintre vehicul și cheie.", "How a relay attack forwards signals between a vehicle and its key.")}</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{tr("De ce un atac relay poate exploata proximitatea fără să descifreze cheia.", "Why a relay attack can exploit proximity without decrypting the key.")}</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{tr("Măsuri de protecție și limitele lor: setările vehiculului, huse ecranate și funcții de măsurare a distanței.", "Mitigations and their limits: vehicle settings, signal-blocking pouches, and distance-bounding features.")}</span>
            </li>
          </ul>
        </motion.div>

        {/* CONȚINUT TEXT LECȚIE */}
        <article className="space-y-8 text-sm sm:text-base font-medium leading-relaxed text-zinc-800 dark:text-zinc-200">
          
          {/* HOOK INTRO */}
          <div className="space-y-3">
            <p>
              {tr("Un atac relay poate face ca un sistem keyless să primească o comunicație retransmisă și să creadă că cheia se află în apropiere. Detaliile și efectele depind de vehicul; exemplul descrie conceptul, nu o procedură de reproducere.", "A relay attack can make a keyless system receive forwarded communication and believe its key is nearby. The details and impact vary by vehicle; this describes the concept, not a replication procedure.")}
            </p>
            <p>
              {tr("Acesta este un ", "This is a ")}<span>{tr("atac relay", "relay attack")}</span>{tr(", o clasă de atacuri care exploatează presupunerea că apropierea radio înseamnă apropiere fizică.", ", a class of attacks that exploits the assumption that radio proximity means physical proximity.")}
            </p>
          </div>

          <hr className="border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08]" />

          {/* SECȚIUNEA 1 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white flex items-center gap-2">
              <Car className="h-5 w-5 text-amber-500" />
              <span>{tr("1. Cum funcționează accesul keyless?", "1. How does keyless entry work?")}</span>
            </h2>

            <p>
              {tr("La multe vehicule cu acces keyless, mașina inițiază o comunicație radio când atingi mânerul. Frecvențele și raza diferă în funcție de producător și model.", "In many keyless vehicles, touching the handle starts a radio exchange. Frequencies and range vary by manufacturer and model.")}
            </p>

            <p>
              {tr("Cheia poate răspunde cu date de autentificare pe care vehiculul le verifică. Sistemul folosește această comunicare ca indiciu de proximitate, însă implementarea exactă diferă între vehicule.", "The key may respond with authentication data that the vehicle checks. The system uses this exchange as a proximity signal, but exact implementations vary.")}
            </p>

            <div className="rounded-2xl bg-amber-500/10 dark:bg-amber-950/20 border border-amber-500/30 dark:border-amber-500/20 p-4 space-y-1 text-amber-950 dark:text-amber-200">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-700 dark:text-amber-300 ">
                <Key className="h-4 w-4" />
                <span>{tr("Presupunerea de securitate", "The security assumption")}</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold">
                {tr("Un sistem vulnerabil poate trata răspunsul valid al cheii ca dovadă că aceasta este aproape, fără să măsoare fiabil distanța fizică. Atacurile relay exploatează această limitare.", "A vulnerable system may treat a valid key response as proof that the key is nearby without reliably measuring physical distance. Relay attacks exploit this limitation.")}
              </p>
            </div>
          </section>

          {/* SECȚIUNEA 2 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white flex items-center gap-2">
              <RadioTower className="h-5 w-5 text-amber-500" />
              <span>{tr("2. Conceptul atacului relay", "2. The relay attack concept")}</span>
            </h2>

            <p>
              {tr("Un atac relay nu trebuie neapărat să spargă criptografia. În schimb, retransmite comunicația dintre vehicul și cheie, astfel încât sistemele să poată răspunde ca și cum ar fi în raza normală.", "A relay attack does not necessarily break the cryptography. Instead, it forwards communication between the vehicle and key so they can respond as if they were within normal range.")}
            </p>

            <p>
              {tr("La nivel conceptual, atacul implică retransmiterea comunicației între capetele legăturii radio. Detaliile operaționale sunt omise; lecția se concentrează pe recunoaștere și protecție.", "At a conceptual level, the attack forwards communication between the two ends of the radio link. Operational details are omitted; this lesson focuses on awareness and protection.")}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              <div className="p-5 rounded-3xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs space-y-2">
                <div className="flex items-center gap-2 text-zinc-500 font-black text-xs uppercase tracking-wider dark:text-zinc-400">
                  <Radio className="h-4 w-4 text-amber-600 dark:text-amber-300 " />
                  <span>{tr("Capătul din apropierea vehiculului", "The vehicle-side endpoint")}</span>
                </div>
                <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  {tr("Un dispozitiv neautorizat poate retransmite comunicația emisă de vehicul către celălalt capăt al legăturii.", "An unauthorized device may forward the vehicle’s communication to the other end of the link.")}
                </p>
              </div>

              <div className="p-5 rounded-3xl bg-white border border-amber-500/40 shadow-xs space-y-2 bg-amber-500/5 dark:bg-zinc-900">
                <div className="flex items-center gap-2 text-amber-600 font-black text-xs uppercase tracking-wider dark:text-amber-300 ">
                  <Wifi className="h-4 w-4" />
                  <span>{tr("Capătul din apropierea cheii", "The key-side endpoint")}</span>
                </div>
                <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  {tr("Legătura retransmisă poate ajunge la cheie, iar răspunsul acesteia poate fi transmis înapoi către vehicul.", "The forwarded link can reach the key, and its response can be relayed back to the vehicle.")}
                </p>
              </div>

            </div>
          </section>

          {/* SECȚIUNEA 3 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-amber-500" />
              <span>{tr("3. De ce poate vehiculul accepta cheia?", "3. Why might the vehicle accept the key?")}</span>
            </h2>

            <p>
              {tr("Unele sisteme verifică din nou cheia la pornire. Comportamentul depinde de model, iar această lecție nu oferă pași pentru reproducerea atacului.", "Some systems check for the key again when starting. Behavior varies by model, and this lesson does not provide steps to reproduce the attack.")}
            </p>

            <p>
              {tr("Comportamentul după pierderea semnalului diferă între vehicule. Consultă manualul mașinii pentru avertismentele și funcțiile de siguranță specifice; nu presupune că toate modelele reacționează la fel.", "Vehicle behavior after losing the key signal varies. Check your owner’s manual for model-specific warnings and safety behavior; don’t assume every car responds the same way.")}
            </p>

            <div className="rounded-2xl bg-amber-500/10 dark:bg-amber-950/20 border border-amber-500/30 dark:border-amber-500/20 p-4 space-y-1 text-amber-950 dark:text-amber-200">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-800 dark:text-amber-300 ">
                <Lightbulb className="h-4 w-4" />
                <span>{tr("Ce face o husă de ecranare radio?", "What does a signal-blocking pouch do?")}</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold">
                {tr("O husă ecranată poate atenua comunicațiile radio către și de la cheie, dar eficiența depinde de construcție, uzură și închidere. Testeaz-o în mod sigur și nu considera că oferă blocare garantată.", "A signal-blocking pouch can attenuate radio communication to and from a key, but performance depends on its construction, wear, and closure. Test it safely and don’t assume it blocks every signal.")}
              </p>
            </div>
          </section>

          {/* SECȚIUNEA 4 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-amber-500" />
              <span>{tr("4. Măsuri de protecție pe care le poți lua", "4. Steps you can take to reduce risk")}</span>
            </h2>

            <p>
              {tr("Opțiunile diferă în funcție de vehicul. Verifică documentația producătorului și alege măsuri pe care le poți testa:", "Available options vary by vehicle. Check the manufacturer’s documentation and choose mitigations you can test:")}
            </p>

            <ul className="space-y-2 bg-zinc-50 border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] p-4 rounded-2xl text-xs sm:text-sm font-semibold text-zinc-800 dark:text-zinc-200 dark:bg-zinc-900">
              <li className="flex items-start gap-2">
                <span className="font-black text-amber-500">•</span>
                <span><strong>{tr("Economisirea energiei în cheie:", "Key sleep features:")}</strong> {tr("Unele chei reduc sau întrerup comunicația după o perioadă de inactivitate. Verifică dacă modelul tău oferă această funcție și cum se activează.", "Some keys reduce or stop communication after a period of inactivity. Check whether your model supports this feature and how it works.")}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-black text-amber-500">•</span>
                <span><strong>{tr("UWB (Ultra-Wideband):", "Ultra-wideband (UWB):")}</strong> {tr("Unele sisteme folosesc măsurarea distanței pentru a verifica proximitatea. Disponibilitatea și nivelul de protecție depind de implementarea vehiculului.", "Some systems use distance measurement to check proximity. Availability and protection depend on the vehicle’s implementation.")}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-black text-amber-500">•</span>
                <span><strong>{tr("Dezactivarea accesului keyless:", "Disable keyless entry:")}</strong> {tr("Dacă manualul mașinii oferă această opțiune, dezactivează funcția când nu ai nevoie de ea.", "If your owner’s manual offers this option, turn the feature off when you don’t need it.")}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-black text-amber-500">•</span>
                <span><strong>{tr("Depozitarea cheii:", "Store your keys carefully:")}</strong> {tr("Ține cheile departe de uși și ferestre și folosește o husă ecranată verificată dacă este potrivită pentru modelul tău.", "Keep keys away from doors and windows, and use a tested signal-blocking pouch if it suits your model.")}</span>
              </li>
            </ul>
          </section>

          {/* CASATĂ AVERTISMENT / LEGAL */}
          <div className="rounded-2xl bg-amber-500/10 dark:bg-amber-950/20 border border-amber-500/30 dark:border-amber-500/20 p-4 space-y-1 text-amber-950 dark:text-amber-200">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-900 dark:text-amber-300">
              <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-300 " />
                <span>{tr("Notă privind utilizarea legală", "Legal use notice")}</span>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-amber-900 dark:text-amber-300/90">
              {tr("Nu încerca să interceptezi sau să retransmiți comunicațiile unui vehicul fără autorizare. Legile aplicabile depind de jurisdicție; testează doar sisteme pe care le deții sau pentru care ai permisiune explicită.", "Do not intercept or relay a vehicle’s communications without authorization. Applicable laws depend on your jurisdiction; test only systems you own or have explicit permission to assess.")}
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
                <span>{tr("Un atac relay retransmite comunicația dintre mașină și cheie, fără să fie nevoie să descifreze mesajele.", "A relay attack forwards communication between the car and key without necessarily decrypting the messages.")}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span>{tr("Un sistem vulnerabil poate interpreta semnalul retransmis ca dovadă că cheia este aproape.", "A vulnerable system may interpret the forwarded signal as proof that the key is nearby.")}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span>{tr("O husă ecranată poate reduce comunicațiile radio, dar eficiența ei trebuie verificată.", "A signal-blocking pouch may reduce radio communication, but its effectiveness should be tested.")}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span>{tr("Unele vehicule oferă funcții precum repausul cheii sau măsurarea distanței; verifică dotările modelului tău.", "Some vehicles offer key sleep or distance-measurement features; check your model’s specifications.")}</span>
              </li>
            </ul>
          </div>

        </article>

        {/* BOTTOM NAVIGATION / CTA SPRE LECȚIA URMATOARE */}
        <div className="mt-12 pt-8 border-t border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href="/rfid/nfc-plati-telefon"
            className="text-xs font-black text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors order-2 sm:order-1 flex items-center gap-1"
          >
            {tr("← Înapoi la lecția 06", "← Back to lesson 06")}
          </Link>

          <Link
            href="/rfid/desfire-ultralight-securitate"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-zinc-950 dark:bg-white hover:bg-black dark:hover:bg-zinc-200 text-white dark:text-zinc-950 px-6 py-3.5 rounded-full text-xs font-black shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all order-1 sm:order-2"
          >
            <span>{tr("Continuă la lecția 08: MIFARE DESFire și securitatea modernă", "Continue to lesson 08: MIFARE DESFire and modern security")}</span>
            <ChevronRight size={16} className="text-amber-400" />
          </Link>
        </div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}
