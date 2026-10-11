"use client";

import { useEffect, useState } from "react";
import { Send } from "lucide-react";
import { useTranslations } from "@/context/LocaleContext";
import styles from "./contact-send-button.module.css";

export default function ContactSendButton({ sending, delivered, onComplete }: {
  sending: boolean;
  delivered: boolean;
  onComplete: () => void;
}) {
  const t = useTranslations();
  const [flightFinished, setFlightFinished] = useState(false);
  const active = sending || delivered;
  const verified = delivered && flightFinished;
  const phase = verified ? "verified" : active ? flightFinished ? "waiting" : "flying" : "idle";
  const label = verified
    ? t("contact.sent", "Mesaj trimis")
    : active ? t("contact.sending", "Se trimite...") : t("contact.submit", "Trimite mesajul");

  useEffect(() => {
    if (!verified) return;
    const timer = window.setTimeout(onComplete, 1800);
    return () => window.clearTimeout(timer);
  }, [verified, onComplete]);

  return (
    <div className={styles.wrapper}>
      <button type="submit" className={styles.button} data-phase={phase}
        disabled={active} aria-label={label} aria-busy={active && !verified}>
        <span className={styles.surface} aria-hidden="true" />
        <span className={styles.label} aria-hidden="true">{label}</span>
        <span className={styles.stage} aria-hidden="true">
          <svg className={styles.trail} viewBox="0 0 120 80" fill="none">
            <path d="M60 40 C84 16 112 18 102 40 C92 66 38 64 34 38 C30 12 76 12 60 40" />
          </svg>
          <span className={styles.halo} />
          <span className={styles.disc}>
            <svg viewBox="0 0 24 24" fill="none" className={styles.check}>
              <path d="m6 12 4 4 8-8" />
            </svg>
          </span>
          <span className={styles.plane}
            onAnimationEnd={(event) => {
              if (event.target === event.currentTarget && phase === "flying") setFlightFinished(true);
            }}>
            <Send size={20} strokeWidth={1.8} />
          </span>
        </span>
      </button>
      <span className="sr-only" role="status" aria-live="polite" aria-atomic="true">{active ? label : ""}</span>
    </div>
  );
}
