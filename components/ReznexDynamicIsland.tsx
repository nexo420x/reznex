"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, ChevronDown, LoaderCircle, Sparkles, TriangleAlert, Wifi, WifiOff, X } from "lucide-react";
import { useDynamicIsland, type IslandPayload } from "@/context/DynamicIslandContext";
import { useTranslations } from "@/context/LocaleContext";
import styles from "./ReznexDynamicIsland.module.css";
function ActivityIcon({ payload }: { payload: IslandPayload }) {
  const Icon = payload.status === "error" ? TriangleAlert : payload.type === "wifi"
    ? payload.status === "warning" ? WifiOff : Wifi : payload.type === "rezai" ? Sparkles : Check;
  return <Icon size={21} strokeWidth={2} aria-hidden="true" />;
}
export default function ReznexDynamicIsland() {
  const { payload, secondary, hideIsland, switchIsland, pauseIsland } = useDynamicIsland();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const reducedMotion = useReducedMotion();
  const t = useTranslations();
  const root = useRef<HTMLDivElement>(null);
  const summaryButton = useRef<HTMLButtonElement>(null);
  const hold = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dragged = useRef(false);
  const hovered = useRef(false);
  const focused = useRef(false);
  const expanded = !!payload && expandedId === payload.id;
  const activityId = payload?.id;
  const title = payload ? t(payload.titleKey ?? "", payload.title) : "";
  const detail = payload ? t(payload.detailKey ?? "", payload.detail ?? "") : "";
  const spring = reducedMotion ? { duration: 0 } : { type: "spring" as const, stiffness: 430, damping: 36, mass: 0.85 };
  useEffect(() => {
    if (!activityId) { hovered.current = false; focused.current = false; }
    pauseIsland(expanded || hovered.current || focused.current);
    return () => pauseIsland(false);
  }, [expanded, activityId, pauseIsland]);
  useEffect(() => () => { if (hold.current) clearTimeout(hold.current); }, []);
  useEffect(() => {
    if (!expanded) return;
    const outside = (event: PointerEvent) => { if (!root.current?.contains(event.target as Node)) setExpandedId(null); };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [expanded]);
  const clearHold = () => { if (hold.current) clearTimeout(hold.current); };
  const collapse = () => { setExpandedId(null); summaryButton.current?.focus({ preventScroll: true }); };
  return <div ref={root} className={styles.position} data-dynamic-island
    onPointerEnter={() => { hovered.current = true; pauseIsland(true); }}
    onPointerLeave={() => { hovered.current = false; pauseIsland(expanded || focused.current); clearHold(); }}
    onFocusCapture={() => { focused.current = true; pauseIsland(true); }}
    onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) {
      focused.current = false; pauseIsland(expanded || hovered.current);
    } }}
    onKeyDown={event => { if (event.key === "Escape") { event.stopPropagation(); if (expanded) collapse(); else hideIsland(); } }}>
    <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">{title}{detail ? `. ${detail}` : ""}</div>
    <AnimatePresence>
      {payload && <motion.div key="island" className={styles.group}
        initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.7, y: reducedMotion ? 0 : -12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: reducedMotion ? 1 : 0.7, y: reducedMotion ? 0 : -12 }} transition={spring}>
        <motion.div layout={!reducedMotion} transition={spring} className={styles.island}
          style={{ borderRadius: expanded ? 32 : 26, width: expanded ? "min(24rem, calc(100vw - 2rem))" : "min(18rem, calc(100vw - 5.5rem))" }}
          drag={reducedMotion ? false : "x"} dragConstraints={{ left: 0, right: 0 }} dragElastic={0.22}
          onDragStart={() => { dragged.current = true; clearHold(); }}
          onDragEnd={(_, info) => {
            const projected = info.offset.x + info.velocity.x * 0.12;
            if (Math.abs(projected) > 65) { if (expanded) setExpandedId(null); else if (secondary) switchIsland(); else hideIsland(); }
          }}>
          <button ref={summaryButton} type="button" className={styles.summary} aria-expanded={expanded} aria-controls={expanded ? "island-details" : undefined}
            aria-label={`${title}. ${t(expanded ? "island.collapse" : "island.expand", expanded ? "Restrânge activitatea" : "Extinde activitatea")}`}
            onPointerDown={() => { dragged.current = false; clearHold(); hold.current = setTimeout(() => { dragged.current = true; setExpandedId(payload.id); }, 400); }}
            onPointerUp={clearHold} onPointerCancel={clearHold}
            onClick={event => { if (!dragged.current || event.detail === 0) setExpandedId(expanded ? null : payload.id); }}>
            <span className={styles.icon} data-tone={payload.status ?? "success"}><ActivityIcon payload={payload} /></span>
            <span className={styles.title}>{title}</span>
            <span className={styles.trailing} data-tone={payload.status ?? "success"}>
              {payload.status === "pending" ? <LoaderCircle size={18} className={styles.spinner} aria-hidden="true" />
                : payload.status === "warning" || payload.status === "error" ? <span className={styles.dot} /> : <Check size={18} aria-hidden="true" />}
            </span>
          </button>
          <AnimatePresence initial={false}>
            {expanded && <motion.div key="details" id="island-details" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }} transition={spring} className={styles.details}>
              <div className={styles.body}>
                <p className={styles.fullTitle}>{title}</p>
                {detail && <p className={styles.description}>{detail}</p>}
                <div className={styles.actions}>
                  <button type="button" onClick={collapse}><ChevronDown size={16} aria-hidden="true" />{t("island.collapse", "Restrânge activitatea")}</button>
                  <button type="button" onClick={() => { setExpandedId(null); hideIsland(); }} aria-label={t("island.dismiss", "Ascunde activitatea")}><X size={18} aria-hidden="true" /></button>
                </div>
              </div>
            </motion.div>}
          </AnimatePresence>
        </motion.div>
        <AnimatePresence>
          {secondary && !expanded && <motion.button key="secondary" type="button" className={styles.satellite}
            initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: reducedMotion ? 1 : 0.5 }} transition={spring}
            data-tone={secondary.status ?? "success"} onClick={() => { setExpandedId(null); switchIsland(); }}
            aria-label={`${t("island.switch", "Schimbă activitatea")}: ${t(secondary.titleKey ?? "", secondary.title)}`}><ActivityIcon payload={secondary} /></motion.button>}
        </AnimatePresence>
      </motion.div>}
    </AnimatePresence>
  </div>;
}
