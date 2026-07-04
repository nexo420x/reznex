"use client";

/**
 * app/contact/page.tsx
 * ─────────────────────────────────────────────────────────────────────────
 * Pagina de Contact premium pentru platforma Reznex.
 * Integrată cu ruta API din api/contact/route.ts
 * Design minimalist, luminos, inspirat de Apple, Linear și Vercel.
 * ─────────────────────────────────────────────────────────────────────────
 */

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/src/components/Navbar";
import { 
  Mail, 
  MessageSquare, 
  Send, 
  ArrowLeft,
  CheckCircle2,
  AlertCircle
} from "lucide-react";

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);
    
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formState),
      });

      if (!response.ok) {
        throw new Error("A apărut o eroare la trimiterea mesajului. Te rugăm să încerci din nou.");
      }

      setIsSuccess(true);
      setFormState({ name: "", email: "", subject: "", message: "" });
    } catch (error: any) {
      setErrorMessage(error.message || "Nu s-a putut stabili conexiunea cu serverul.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-white text-gray-900 selection:bg-gray-100">
        
        {/* HERO & HEADER */}
        <section 
          className="relative px-6 pt-20 pb-12 text-center lg:px-8"
          style={{ animation: "fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) both" }}
        >
          <div className="mx-auto max-w-[1100px]">
            <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gray-50 text-gray-400 mb-4 ring-1 ring-gray-100">
              <MessageSquare className="h-4 w-4 text-gray-600" />
            </div>
            
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Hai să discutăm.
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-base text-gray-500">
              Ai o sugestie, vrei să raportezi o problemă sau doar vrei să saluți? Lasă-mi un mesaj mai jos și îți voi răspunde cât de repede pot.
            </p>
          </div>
        </section>

        {/* CONTAINER PRINCIPAL */}
        <div className="mx-auto max-w-[1100px] px-6 pb-24 lg:px-8">
          
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
            
            {/* INFORMAȚII CONTACT (Coloana Stângă) */}
            <div className="lg:col-span-4 space-y-6">
              <div className="rounded-2xl border border-gray-100 bg-gradient-to-b from-gray-50/40 to-white p-6 shadow-[0_2px_12px_rgba(0,0,0,0.02)]">
                <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">
                  Contact Direct
                </h2>
                
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gray-50 text-gray-700 ring-1 ring-gray-100">
                    <Mail className="h-5 w-5 text-gray-600" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">Email principal</p>
                    <a 
                      href="mailto:reznex.contact@gmail.com" 
                      className="mt-0.5 block text-sm font-semibold text-gray-900 hover:text-gray-600 transition-colors break-all"
                    >
                      reznex.contact@gmail.com
                    </a>
                  </div>
                </div>

                <div className="mt-6 border-t border-gray-100 pt-4 text-xs leading-relaxed text-gray-400">
                  Răspund de obicei în maximum 24-48 de ore. Apreciez mesajele clare și la obiect.
                </div>
              </div>

              {/* Link înapoi la comunitate */}
              <Link 
                href="/"
                className="inline-flex items-center gap-2 text-xs font-semibold text-gray-500 hover:text-gray-900 transition-colors group px-2"
              >
                <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                Înapoi pe prima pagină
              </Link>
            </div>

            {/* FORMULAR DE CONTACT (Coloana Dreaptă) */}
            <div className="lg:col-span-8">
              <div className="rounded-2xl border border-gray-100 bg-white p-6 sm:p-8 shadow-[0_2px_16px_rgba(0,0,0,0.02)]">
                
                {isSuccess ? (
                  <div className="text-center py-12" style={{ animation: "scaleIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) both" }}>
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-50 text-green-600 mb-4">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">Mesaj trimis cu succes!</h3>
                    <p className="mt-2 text-sm text-gray-500 max-w-sm mx-auto">
                      Mulțumesc pentru gânduri. Am primit mesajul tău și îl voi citi cu atenție în cel mai scurt timp.
                    </p>
                    <button
                      onClick={() => setIsSuccess(false)}
                      className="mt-6 text-xs font-semibold text-gray-600 hover:text-gray-900 underline underline-offset-4"
                    >
                      Trimite un alt mesaj
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    
                    {/* Mesaj de eroare în caz de eșec la fetch */}
                    {errorMessage && (
                      <div className="flex items-center gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-600 border border-red-100">
                        <AlertCircle className="h-4 w-4 shrink-0" />
                        <p>{errorMessage}</p>
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      {/* Nume */}
                      <div>
                        <label htmlFor="name" className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">
                          Nume complet
                        </label>
                        <input
                          type="text"
                          id="name"
                          required
                          value={formState.name}
                          onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                          placeholder="Ex: Andrei Popescu"
                          className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder-gray-400 shadow-sm outline-none transition duration-200 focus:border-gray-400 focus:ring-1 focus:ring-gray-450"
                        />
                      </div>

                      {/* Email */}
                      <div>
                        <label htmlFor="email" className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">
                          Adresă de email
                        </label>
                        <input
                          type="email"
                          id="email"
                          required
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          placeholder="nume@exemplu.com"
                          className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder-gray-400 shadow-sm outline-none transition duration-200 focus:border-gray-400 focus:ring-1 focus:ring-gray-450"
                        />
                      </div>
                    </div>

                    {/* Subiect */}
                    <div>
                      <label htmlFor="subject" className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">
                        Subiectul mesajului
                      </label>
                      <input
                        type="text"
                        id="subject"
                        required
                        value={formState.subject}
                        onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                        placeholder="Cu ce te pot ajuta?"
                        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder-gray-400 shadow-sm outline-none transition duration-200 focus:border-gray-400 focus:ring-1 focus:ring-gray-450"
                      />
                    </div>

                    {/* Mesaj */}
                    <div>
                      <label htmlFor="message" className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">
                        Mesajul tău
                      </label>
                      <textarea
                        id="message"
                        required
                        rows={5}
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        placeholder="Scrie aici detaliile proiectului, întrebarea sau propunerea ta..."
                        className="w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder-gray-400 shadow-sm outline-none transition duration-200 focus:border-gray-400 focus:ring-1 focus:ring-gray-450"
                      />
                    </div>

                    {/* Butonul de trimitere */}
                    <div className="flex items-center justify-end pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex items-center gap-2 rounded-xl bg-gray-950 px-5 py-3 text-sm font-semibold text-white shadow-md transition duration-200 hover:bg-gray-800 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:pointer-events-none"
                      >
                        {isSubmitting ? (
                          <>
                            Se trimite...
                            <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                          </>
                        ) : (
                          <>
                            Trimite mesajul
                            <Send className="h-4 w-4" />
                          </>
                        )}
                      </button>
                    </div>

                  </form>
                )}

              </div>
            </div>

          </div>

        </div>
      </main>

      {/* Animații utilitare */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.98);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </>
  );
}