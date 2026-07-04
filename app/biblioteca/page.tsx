import Link from "next/link";
import Navbar from "@/src/components/Navbar";
import {
  Sparkles,
  UserPlus,
  UserCircle2,
  Rocket,
  MessageCircle,
  FolderKanban,
  Compass,
  LayoutGrid,
  TrendingUp,
  Activity,
  Users,
  ImageIcon,
  AtSign,
  CalendarClock,
  HeartHandshake,
  LifeBuoy,
} from "lucide-react";

export default function BibliotecaPage() {
  const steps = [
    {
      number: "01",
      icon: UserPlus,
      title: "Creează cont",
      description: "Îți creezi cont și alegi un username unic.",
    },
    {
      number: "02",
      icon: UserCircle2,
      title: "Completează profilul",
      description: "Adaugă informații despre tine și personalizează profilul.",
    },
    {
      number: "03",
      icon: FolderKanban,
      title: "Publică proiecte",
      description: "Prezintă proiectele tale comunității și explică la ce lucrezi.",
    },
    {
      number: "04",
      icon: MessageCircle,
      title: "Interacționează",
      description: "Descoperă proiectele altor membri și contribuie la dezvoltarea comunității.",
    },
  ];

  const capabilities = [
    {
      icon: Rocket,
      title: "Publicarea proiectelor",
      description: "Adaugă proiecte noi și prezintă-le comunității în câteva minute.",
    },
    {
      icon: Compass,
      title: "Descoperirea proiectelor altor creatori",
      description: "Explorează ce construiesc alți membri și inspiră-te din munca lor.",
    },
    {
      icon: LayoutGrid,
      title: "Construirea unui portofoliu public",
      description: "Profilul tău devine o vitrină a tot ce ai realizat pe platformă.",
    },
    {
      icon: TrendingUp,
      title: "Creșterea vizibilității",
      description: "Cu cât publici mai constant, cu atât proiectele tale ajung la mai mulți oameni.",
    },
    {
      icon: Activity,
      title: "Urmărirea dezvoltării platformei",
      description: "Rămâi la curent cu noutățile și direcția în care evoluează Reznex.",
    },
    {
      icon: Users,
      title: "Participarea la comunitate",
      description: "Interacționează cu alți creatori, dezvoltatori și antreprenori.",
    },
  ];

  const recommendations = [
    {
      icon: UserCircle2,
      title: "Completează profilul",
      description: "Un profil complet inspiră încredere și e mai ușor de descoperit.",
    },
    {
      icon: ImageIcon,
      title: "Folosește imagini de calitate",
      description: "Vizualurile bune fac diferența în felul în care e perceput proiectul tău.",
    },
    {
      icon: AtSign,
      title: "Alege un username ușor de reținut",
      description: "Te va reprezenta pe toată platforma, așa că merită gândit din timp.",
    },
    {
      icon: CalendarClock,
      title: "Publică periodic",
      description: "Constanța te ajută să rămâi vizibil și să-ți crești comunitatea.",
    },
    {
      icon: HeartHandshake,
      title: "Respectă ceilalți membri ai comunității",
      description: "Reznex funcționează cel mai bine când interacțiunile sunt corecte și respectuoase.",
    },
  ];

  const faqs = [
    {
      question: "Cum îmi creez cont?",
      answer:
        "Apasă pe butonul de înregistrare, introdu adresa de email și alege un username unic. Contul tău este gata în câteva secunde.",
    },
    {
      question: "Pot modifica profilul?",
      answer:
        "Da, poți edita oricând informațiile din profilul tău din setările contului: descriere, imagine, link-uri și alte detalii.",
    },
    {
      question: "Cum public un proiect?",
      answer:
        "Din contul tău, accesează secțiunea de proiecte și adaugă un proiect nou. Poți include descriere, imagini și detalii despre ce ai construit.",
    },
    {
      question: "Este gratuit?",
      answer: "Da, crearea contului și publicarea proiectelor pe Reznex sunt gratuite.",
    },
    {
      question: "Cum contactez echipa?",
      answer:
        "Poți ajunge la noi oricând din pagina de contact, unde poți trimite un mesaj direct echipei Reznex.",
    },
  ];

  return (
    <>
      <Navbar />

      <main className="bg-white">
        {/* Hero */}
        <section className="px-6 pt-20 pb-16 sm:pt-28 sm:pb-20">
          <div className="mx-auto max-w-[1120px] text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-gray-50 px-3.5 py-1.5 text-xs font-medium text-gray-600">
              <Sparkles className="h-3.5 w-3.5" />
              Documentație oficială
            </span>

            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
              Biblioteca Reznex
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-gray-500 sm:text-lg">
              Tot ce trebuie să știi pentru a începe și pentru a folosi platforma la potențialul ei
              maxim.
            </p>
          </div>
        </section>

        {/* Ce este Reznex */}
        <section className="px-6 py-14 sm:py-16">
          <div className="mx-auto max-w-[1120px]">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
                Ce este Reznex?
              </h2>
              <p className="mt-5 text-base leading-relaxed text-gray-500">
                Reznex este o platformă dedicată creatorilor, dezvoltatorilor, designerilor,
                antreprenorilor și tuturor celor care construiesc proiecte. Scopul platformei este să
                permită publicarea proiectelor, descoperirea altor creatori, interacțiunea cu
                comunitatea și promovarea ideilor într-un singur loc.
              </p>
            </div>
          </div>
        </section>

        {/* Cum funcționează */}
        <section className="px-6 py-14 sm:py-16">
          <div className="mx-auto max-w-[1120px]">
            <div className="text-center">
              <h2 className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
                Cum funcționează?
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.number}
                    className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-900 text-white">
                        <Icon className="h-[18px] w-[18px]" />
                      </div>
                      <span className="text-xs font-medium text-gray-300">{step.number}</span>
                    </div>
                    <h3 className="mt-5 text-base font-semibold text-gray-900">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-500">{step.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Ce poți face pe Reznex */}
        <section className="px-6 py-14 sm:py-16">
          <div className="mx-auto max-w-[1120px]">
            <div className="text-center">
              <h2 className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
                Ce poți face pe Reznex?
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {capabilities.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-50 text-gray-900">
                      <Icon className="h-[18px] w-[18px]" />
                    </div>
                    <h3 className="mt-5 text-base font-semibold text-gray-900">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-500">{item.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Recomandări */}
        <section className="px-6 py-14 sm:py-16">
          <div className="mx-auto max-w-[1120px]">
            <div className="text-center">
              <h2 className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
                Recomandări
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {recommendations.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-gray-100 bg-gray-50/50 p-6 transition hover:bg-gray-50"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-gray-900 shadow-sm">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="mt-4 text-sm font-semibold text-gray-900">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-gray-500">{item.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Întrebări frecvente */}
        <section className="px-6 py-14 sm:py-16">
          <div className="mx-auto max-w-[1120px]">
            <div className="text-center">
              <h2 className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
                Întrebări frecvente
              </h2>
            </div>

            <div className="mx-auto mt-10 max-w-2xl divide-y divide-gray-100 rounded-2xl border border-gray-100 bg-white shadow-sm">
              {faqs.map((faq) => (
                <details key={faq.question} className="group px-6 py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-medium text-gray-900 marker:content-none">
                    {faq.question}
                    <span className="ml-4 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-gray-200 text-gray-400 transition group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-gray-500">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Comunitate */}
        <section className="px-6 py-16 sm:py-20">
          <div className="mx-auto max-w-[1120px]">
            <div className="rounded-2xl bg-gray-50/70 px-8 py-14 text-center sm:px-16">
              <h2 className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
                O comunitate construită pentru creatori
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-gray-500">
                Reznex își propune să conecteze oameni care construiesc lucruri — creatori,
                dezvoltatori și antreprenori — și să le ofere un spațiu unde proiectele lor pot fi
                descoperite, apreciate și duse mai departe.
              </p>
            </div>
          </div>
        </section>

        {/* Ajutor */}
        <section className="px-6 pb-20 pt-4 sm:pb-24">
          <div className="mx-auto max-w-[1120px]">
            <div className="flex flex-col items-center justify-between gap-6 rounded-2xl border border-gray-100 bg-white px-8 py-8 shadow-sm sm:flex-row sm:px-10">
              <div className="flex items-center gap-4 text-center sm:text-left">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gray-900 text-white">
                  <LifeBuoy className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-gray-900">Ai nevoie de ajutor?</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Echipa Reznex îți răspunde cu plăcere la orice întrebare.
                  </p>
                </div>
              </div>

              <Link
                href="/contact"
                className="inline-flex shrink-0 items-center justify-center rounded-xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-gray-800"
              >
                Contactează-ne
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}