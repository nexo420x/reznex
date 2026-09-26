"use client";

import { useEffect, useRef } from "react";
import { ensureUserProfile } from "@/lib/ensure-user-profile";
import { safeNextPath } from "@/lib/auth-navigation";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { useTranslations } from "@/context/LocaleContext";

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

async function generateNonce(): Promise<{ rawNonce: string; hashedNonce: string }> {
  const rawNonce = crypto.randomUUID();
  const encoder = new TextEncoder();
  const data = encoder.encode(rawNonce);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashedNonce = hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
  return { rawNonce, hashedNonce };
}

export default function GoogleOneTap() {
  const { user, loading } = useAuth();
  const toast = useToast();
  const t = useTranslations();
  const hasInitialized = useRef(false);

  useEffect(() => {
    // Dacă utilizatorul este deja autentificat sau sesiunea se încarcă, nu inițializăm
    if (user || loading) {
      hasInitialized.current = false;
      return;
    }

    if (hasInitialized.current) return;
    hasInitialized.current = true;

    const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
    if (!clientId) return;
    // Google One Tap's FedCM request is rejected by several local browser
    // profiles and only creates a development-console error. Explicit login
    // buttons remain available during local development.
    if (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") {
      return;
    }

    const timer = setTimeout(() => {
      const initializeOneTap = async () => {
        if (!window.google?.accounts?.id) return;

        try {
          // Curățare cookie stări locale de testing
          if (typeof document !== "undefined" && window.location.hostname === "localhost") {
            document.cookie = "g_state=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
            document.cookie = "g_state=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=localhost;";
            try {
              localStorage.removeItem("g_state");
              sessionStorage.removeItem("g_state");
            } catch (e) {}
          }

          const { rawNonce, hashedNonce } = await generateNonce();

          window.google.accounts.id.initialize({
            client_id: clientId,
            nonce: hashedNonce,
            callback: async (response: any) => {
              if (!response.credential) return;

              try {
                toast.info(t("google.signingIn", "Autentificare..."), t("google.processing", "Se procesează datele Google."));

                const { data, error } = await supabase.auth.signInWithIdToken({
                  provider: "google",
                  token: response.credential,
                  nonce: rawNonce,
                });

                if (error) {
                  toast.error(
                    t("google.authError", "Eroare Autentificare"),
                    t("google.authFailed", "Nu am putut finaliza autentificarea: {error}").replace("{error}", error.message)
                  );
                  return;
                }

                if (data.user) await ensureUserProfile(supabase, data.user);

                const displayName =
                  data.user?.user_metadata?.full_name ||
                  data.user?.user_metadata?.name ||
                  data.user?.email?.split("@")[0] ||
                  "Maker";

                toast.success(
                  t("google.success", "Autentificat cu succes!"),
                  t("google.welcome", `Bine ai venit pe Reznex, ${displayName}!`).replace("{name}", displayName)
                );

                setTimeout(() => {
                  if (["/login", "/register"].includes(window.location.pathname)) {
                    window.location.assign(safeNextPath(new URLSearchParams(window.location.search).get("next")));
                  } else {
                    window.location.reload();
                  }
                }, 1000);
              } catch (err: any) {
                toast.error(
                  t("google.authError", "Eroare Autentificare"),
                  t("google.problem", "A apărut o problemă la autentificare.")
                );
              }
            },
            auto_select: false,
            cancel_on_tap_outside: false,
            use_fedcm_for_prompt: false,
          });

          window.google.accounts.id.prompt((notification: any) => {
            if (notification?.isNotDisplayed?.()) {
              // Ignorăm silențios motivele pentru care prompt-ul nu se afișează (de ex: cooldown sau opt-out)
            }
          });
        } catch (e) {
          // Eroare silențioasă la inițializare
        }
      };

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
    }, 400);

    return () => {
      clearTimeout(timer);
    };
  }, [user, loading, toast]);

  return null;
}
