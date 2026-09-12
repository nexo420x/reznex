"use client";

import { useEffect, useRef } from "react";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";

declare global {
  interface Window {
    google?: {
      accounts?: {
        id?: {
          initialize: (config: any) => void;
          prompt: (callback?: (notification: any) => void) => void;
          cancel: () => void;
        };
      };
    };
  }
}

export default function GoogleOneTap() {
  const { user, loading } = useAuth();
  const toast = useToast();
  const initializedRef = useRef(false);

  useEffect(() => {
    // Încheie dacă userul e deja logat sau se încarcă sesiunea
    if (user || loading || initializedRef.current) return;

    const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

    // Dacă nu avem Client ID setat în mediu, avertizăm în consolă
    if (!clientId) {
      console.warn("[GoogleOneTap] NEXT_PUBLIC_GOOGLE_CLIENT_ID nu este definit în .env.local!");
      return;
    }

    const initializeOneTap = () => {
      if (!window.google?.accounts?.id || initializedRef.current) return;

      try {
        window.google.accounts.id.initialize({
          client_id: clientId,
          callback: async (response: any) => {
            if (!response.credential) return;

            try {
              toast.info("Autentificare...", "Se procesează datele Google One-Tap.");

              const { data, error } = await supabase.auth.signInWithIdToken({
                provider: "google",
                token: response.credential,
              });

              if (error) {
                console.error("Supabase One-Tap error:", error);
                toast.error(
                  "Eroare Autentificare",
                  "Nu am putut finaliza autentificarea Google: " + error.message
                );
                return;
              }

              const displayName =
                data.user?.user_metadata?.full_name ||
                data.user?.user_metadata?.name ||
                data.user?.email?.split("@")[0] ||
                "Maker";

              toast.success(
                "Autentificat cu succes!",
                `Bine ai venit pe Reznex, ${displayName}!`
              );

              // Sincronizăm starea sau reîncărcăm pagina discret
              setTimeout(() => {
                window.location.reload();
              }, 1200);
            } catch (err: any) {
              console.error("Eroare neașteptată One-Tap:", err);
              toast.error(
                "Eroare Autentificare",
                "A apărut o problemă la procesarea token-ului Google."
              );
            }
          },
          auto_select: false,
          cancel_on_tap_outside: false,
        });

        window.google.accounts.id.prompt((notification: any) => {
          if (notification.isNotDisplayed()) {
            console.log(
              "Google One-Tap nu s-a afișat:",
              notification.getNotDisplayedReason()
            );
          } else if (notification.isSkippedMoment()) {
            console.log(
              "Google One-Tap omis:",
              notification.getSkippedReason()
            );
          } else if (notification.isDismissedMoment()) {
            console.log(
              "Google One-Tap închis de utilizator:",
              notification.getDismissedReason()
            );
          }
        });

        initializedRef.current = true;
      } catch (e) {
        console.error("Eroare la inițializarea Google One-Tap:", e);
      }
    };

    // Verificăm dacă scriptul Google Identity Services este deja în DOM
    const existingScript = document.getElementById("google-gsi-script");

    if (existingScript) {
      if (window.google?.accounts?.id) {
        initializeOneTap();
      } else {
        existingScript.addEventListener("load", initializeOneTap);
      }
    } else {
      const script = document.createElement("script");
      script.id = "google-gsi-script";
      script.src = "https://accounts.google.com/gsi/client";
      script.async = true;
      script.defer = true;
      script.onload = initializeOneTap;
      document.body.appendChild(script);
    }

    return () => {
      if (window.google?.accounts?.id) {
        window.google.accounts.id.cancel();
      }
    };
  }, [user, loading, toast]);

  return null;
}

