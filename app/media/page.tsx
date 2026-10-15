"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, ArrowRight, Mail, Phone } from "lucide-react";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import { useTranslations } from "@/context/LocaleContext";
import { MEDIA_APPEARANCES } from "@/lib/media-appearances";
import zenithLogo from "@/public/logo-zenith.png";
import instapressLogo from "@/public/logo-instapress.png";

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1948a5]";
const PRESS = "transition-[color,background-color,transform] duration-200 active:scale-[0.97] active:duration-75 motion-reduce:transform-none motion-reduce:transition-none";

export default function MediaPage() {
  const t = useTranslations();
  const newTab = t("media.newTab", "Se deschide într-o filă nouă");

  return (
    <div className="min-h-screen bg-[#fbfbfd] text-[#1d1d1f] antialiased selection:bg-blue-100" style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", fontOpticalSizing: "auto" }}>
      <Navbar />
      <main className="mx-auto max-w-[1120px] px-5 pb-24 pt-32 sm:px-8 sm:pb-32 sm:pt-44">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold tracking-wide text-[#526078]">{t("media.eyebrow", "Media & Presă")}</p>
          <h1 className="mt-5 text-[clamp(2.75rem,7vw,5rem)] font-semibold leading-[1.04] tracking-[-0.055em] [text-wrap:balance]">
            {t("media.title", "Reznex, dincolo de platformă.")}
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[#62626a] [text-wrap:pretty]">
            {t("media.intro", "Partenerii care ne susțin. Publicațiile care ne spun povestea. Descoperă cum ajung ideile Reznex mai departe.")}
          </p>
          <a href="#aparitii" className={`mt-6 inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-medium text-[#1948a5] hover:bg-blue-50 ${PRESS} ${FOCUS}`}>
            {t("media.browse", "Explorează aparițiile")}
            <ArrowDown size={15} aria-hidden="true" />
          </a>
        </header>

        <section aria-labelledby="media-partners" className="mt-16 sm:mt-20">
          <h2 id="media-partners" className="mb-5 px-1 text-sm font-semibold text-[#62626a]">{t("media.partners", "Parteneri media")}</h2>
          <article aria-labelledby="zenith-media-title" className="relative isolate overflow-hidden rounded-[2rem] bg-[#0a1428] text-white shadow-[0_24px_64px_-32px_rgba(10,20,40,0.5)] sm:rounded-[2.5rem]">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(48,94,177,0.35),transparent_65%)]" />
            <div className="p-7 sm:p-12 lg:p-14">
              <div className="flex flex-wrap items-center justify-between gap-7">
                <div>
                  <p className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-[#b7c9ec]">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#9dbdff]" />
                  {t("media.zenith.badge", "Partener media principal")}
                  </p>
                  <h3 id="zenith-media-title" className="mt-3 text-2xl font-semibold tracking-[-0.035em] sm:text-3xl">Zenith Advertising</h3>
                </div>
                <div className="w-28 shrink-0 rounded-2xl bg-white p-3 sm:w-36 sm:p-4">
                  <Image src={zenithLogo} alt="Zenith Advertising" sizes="(min-width: 640px) 112px, 88px" className="h-auto w-full" />
                </div>
              </div>

              <p className="mt-12 max-w-3xl text-[clamp(2.25rem,5.7vw,4.5rem)] font-semibold leading-[1.06] tracking-[-0.05em] sm:mt-16">
                {t("media.zenith.statement", "O comunitate online.")}
                <span className="mt-1 block text-[#a9c6ff]">{t("media.zenith.statementAccent", "O prezență în oraș.")}</span>
              </p>

              <div className="mt-8 grid gap-7 sm:mt-10 md:grid-cols-[1.35fr_1fr] md:gap-14">
                <p className="max-w-lg text-base leading-relaxed text-[#c1cbdd] sm:text-lg">{t("media.zenith.story", "Prin spoturile Reznex difuzate pe un ecran LED de mari dimensiuni, Zenith Advertising duce povestea comunității din mediul digital în viața orașului.")}</p>
                <div className="border-l border-[#a9c6ff]/30 pl-5">
                  <p className="text-sm font-semibold text-white">{t("media.zenith.impactTitle", "Mai multă vizibilitate. Mai multe posibilități.")}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#c1cbdd]">{t("media.zenith.impact", "Un sprijin esențial pentru ca proiectele, resursele și oamenii Reznex să fie descoperiți de un public nou.")}</p>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-6 border-t border-white/10 px-7 py-7 sm:px-12 lg:flex-row lg:items-center lg:justify-between lg:px-14">
              <a href="https://zenithadvertising.ro/" target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-12 w-fit items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0a1428] hover:bg-[#dce8ff] ${PRESS} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white`}>
                {t("partners.zenith.visit", "Descoperă Zenith")}<ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only">{newTab}</span>
              </a>
              <div className="flex min-w-0 flex-col gap-x-6 sm:flex-row sm:flex-wrap lg:justify-end">
                <a href="mailto:zenithadvertising26@gmail.com" className="inline-flex min-h-11 min-w-0 items-center gap-2 rounded-md text-sm text-[#c1cbdd] hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"><Mail size={16} className="shrink-0" aria-hidden="true" /><span className="break-all">zenithadvertising26@gmail.com</span></a>
                <a href="tel:+40727017116" className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm tabular-nums text-[#c1cbdd] hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"><Phone size={16} aria-hidden="true" />0727 017 116</a>
              </div>
            </div>
          </article>

          <article aria-labelledby="instapress-media-title" className="mt-5 grid items-center gap-6 rounded-[2rem] bg-white p-7 ring-1 ring-black/[0.06] sm:p-9 md:grid-cols-[160px_1fr_auto]">
            <div className="relative h-16 w-40 overflow-hidden"><Image src={instapressLogo} alt="InstaPress" sizes="160px" className="absolute top-1/2 h-auto w-full -translate-y-1/2" /></div>
            <div>
              <h3 id="instapress-media-title" className="text-xl font-semibold tracking-tight">InstaPress</h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#62626a]">{t("media.instapress", "Partenerul nostru pentru publicarea de advertoriale și articole pe site-uri mass-media. Un sprijin pentru a aduce proiectele Reznex în fața unui public mai larg.")}</p>
            </div>
            <div>
              <a href="https://instapress.ro/?affid=1XNHL" target="_blank" rel="sponsored noopener noreferrer" className={`inline-flex min-h-11 items-center gap-2 rounded-full bg-[#f5f5f7] px-5 text-sm font-medium hover:bg-zinc-200 ${PRESS} ${FOCUS}`}>
                {t("media.discover", "Descoperă")}<ArrowUpRight size={15} aria-hidden="true" /><span className="sr-only">InstaPress. {newTab}</span>
              </a>
              <p className="mt-2 text-xs text-[#62626a] md:text-center">{t("media.affiliate", "Link de afiliere")}</p>
            </div>
          </article>
        </section>

        <section id="aparitii" aria-labelledby="press-title" className="scroll-mt-28 pt-24 sm:pt-32">
          <p className="text-sm font-semibold text-[#62626a]">{t("media.press.eyebrow", "Reznex în publicații")}</p>
          <div className="mt-3 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <h2 id="press-title" className="max-w-lg text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.045em] [text-wrap:balance]">{t("media.press.title", "Povestea noastră, văzută de alții.")}</h2>
            <p className="max-w-xs text-sm leading-relaxed text-[#62626a]">{t("media.press.intro", "Articole și prezentări despre Reznex. Citește fiecare material direct pe site-ul publicației.")}</p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {MEDIA_APPEARANCES.map((entry) => (
              <a key={entry.id} href={entry.href} target="_blank" rel="noopener noreferrer" className={`group flex min-h-60 flex-col justify-between rounded-[1.75rem] bg-white p-7 ring-1 ring-black/[0.06] hover:bg-[#f0f4fb] sm:p-8 ${PRESS} ${FOCUS}`}>
                <div>
                  <p className="text-sm font-semibold text-[#1948a5]">{entry.name}</p>
                  <h3 className="mt-5 max-w-md text-[1.375rem] font-semibold leading-snug tracking-[-0.025em]">{t(`media.article.${entry.id}`, entry.title)}</h3>
                </div>
                <div className="mt-8 flex items-center justify-between gap-3 text-xs text-[#62626a]">
                  <span>{entry.domain}</span>
                  <span className="inline-flex items-center gap-2 font-medium text-[#1948a5]">{t("media.read", "Citește articolul")}<ArrowUpRight size={16} aria-hidden="true" /></span>
                </div>
                <span className="sr-only">{newTab}</span>
              </a>
            ))}
          </div>
        </section>

        <section aria-labelledby="media-contact-title" className="mx-auto max-w-2xl pt-24 text-center sm:pt-32">
          <p className="text-sm font-semibold text-[#62626a]">{t("media.contact.eyebrow", "Presă & Colaborări")}</p>
          <h2 id="media-contact-title" className="mt-3 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">{t("media.contact.title", "Următoarea poveste începe cu o conversație.")}</h2>
          <p className="mt-5 text-base leading-relaxed text-[#62626a]">{t("media.contact.description", "Scrii despre tehnologie sau vrei să susții comunitatea Reznex? Hai să vorbim despre un articol, un interviu sau o colaborare.")}</p>
          <Link href="/contact" className={`mt-7 inline-flex min-h-12 items-center gap-3 rounded-full bg-[#1d1d1f] px-7 text-sm font-medium text-white hover:bg-zinc-700 ${PRESS} ${FOCUS}`}>{t("media.contact.action", "Hai să vorbim")}<ArrowRight size={16} aria-hidden="true" /></Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}
