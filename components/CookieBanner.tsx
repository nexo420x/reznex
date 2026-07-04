"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Cookie, X } from "lucide-react";

export default function CookieBanner() {
  const [afiseazaBanner, setAfiseazaBanner] = useState(false);

  useEffect(() => {
    // Verificăm dacă utilizatorul a făcut deja o alegere în trecut
    const consimtamantSalvat = localStorage.getItem("reznex_cookie_consent");
    
    if (!consimtamantSalvat) {
      setAfiseazaBanner(true);
    } else if (consimtamantSalvat === "acceptat") {
      // Aici poți inițializa Google Analytics dacă îl folosești în proiect
      initScripturiTracking();
    }
  }, []);

  const initScripturiTracking = () => {
    // [SAFE ZONE] Aici se pun scripturile de Google Analytics doar DUPĂ acord.
    // Dacă nu folosești Google Analytics, lasă funcția goală. Site-ul e complet safe.
    console.log("Infrastructura GDPR: Scripturile non-esențiale au fost activate legal.");
  };

  const handleAccept = () => {
    localStorage.setItem("reznex_cookie_consent", "acceptat");
    setAfiseazaBanner(false);
    initScripturiTracking(); // Le pornim doar acum, după click!
  };

  const handleRefuz = () => {
    localStorage.setItem("reznex_cookie_consent", "refuzat");
    setAfiseazaBanner(false);
    // Nu pornim niciun script. Utilizatorul rămâne complet anonim și protejat.
  };

  if (!afiseazaBanner) return null;

  return (
    <div 
      className="fixed bottom-6 left-6 right-6 md:left-auto md:max-w-md bg-white border border-gray-100 rounded-2xl p-5 shadow-[0_12px_40px_rgba(0,0,0,0.08)] z-50 flex flex-col gap-4"
      style={{ animation: "slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) both" }}
    >
      <div className="flex items-start gap-3">
        <div className="p-2 bg-gray-50 rounded-xl text-gray-700 shrink-0 ring-1 ring-gray-100">
          <Cookie className="h-5 w-5" />
        </div>
        <div className="space-y-1">
          <h4 className="text-sm font-bold text-gray-900">Protecția confidențialității</h4>
          <p className="text-xs text-gray-500 leading-relaxed">
            Folosim cookie-uri esențiale pentru buna funcționare a comunității și analize anonime de trafic conform GDPR. Nimic publicitar.
          </p>
        </div>
      </div>

      <div className="text-[11px] text-gray-400">
        Navigând pe site, ești de acord cu{" "}
        <Link href="/termeni" className="underline hover:text-gray-900">Termenii</Link>
        {" "}și{" "}
        <Link href="/confidentialitate" className="underline hover:text-gray-900">Politica de Confidențialitate</Link>.
      </div>

      <div className="flex items-center gap-2 justify-end pt-1">
        <button
          onClick={handleRefuz}
          className="px-3 py-1.5 rounded-lg text-xs font-semibold text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-all"
        >
          Doar esențiale
        </button>
        <button
          onClick={handleAccept}
          className="px-4 py-1.5 rounded-lg text-xs font-semibold bg-gray-950 text-white hover:bg-gray-900 shadow-sm transition-all"
        >
          Acceptă tot
        </button>
      </div>

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}