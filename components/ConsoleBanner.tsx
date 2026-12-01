"use client";

import { useEffect } from "react";
import { useLocale } from "@/context/LocaleContext";
import { translate } from "@/lib/i18n";

/* ════════════════════════════════════════════════════════════════
 *  REZNEX CONSOLE BANNER
 *
 *  Chrome / Edge / Brave / Opera  → logo vectorial SVG (neon, animat)
 *  Firefox / Safari               → fallback braille line-art
 *
 *  Logo-ul e descris geometric, 1:1 dupa imaginea originala
 *  (coordonate in spatiul imaginii 502x517).
 * ════════════════════════════════════════════════════════════════ */

const CYAN = "#22d3ee";
const AMBER = "#ffb800";

const MONO =
  "'JetBrains Mono','Fira Code',ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,'DejaVu Sans Mono','Segoe UI Symbol',monospace";

const TITLE_FULL = "© REZNEX ENGINEERING NETWORK";
const RULE_TEXT = "◢◤▰▰▰▰▰▰▰▰▰▰▰▰▰▰▰▰▰▰▰▰▰▰▰▰▰▰▰◢◤";

/* ─────────────────────────  1. LOGO SVG  ───────────────────────── */

const IMG_W = 360;
const IMG_H = 378;

interface Stroke {
  el: "path" | "circle";
  attrs: string;
  w: number; // grosimea in px imagine
  begin: number; // secunda la care incepe desenarea
  dur: number;
}

const STROKES: Stroke[] = [
  // hexagon: stanga + sus (se opreste inainte de letcon)
  { el: "path", attrs: 'd="M330 125L240 82L100 165L100 300L132 300"', w: 12, begin: 0.0, dur: 0.9 },
  // nod stanga + linia scurta
  { el: "circle", attrs: 'cx="148" cy="302" r="14"', w: 9, begin: 0.8, dur: 0.35 },
  { el: "path", attrs: 'd="M85 350L146 350"', w: 12, begin: 0.95, dur: 0.3 },
  // hexagon: dreapta + jos
  { el: "path", attrs: 'd="M400 178L400 335L255 425L185 388"', w: 12, begin: 1.5, dur: 0.9 },
  // tija + nod dreapta-jos
  { el: "path", attrs: 'd="M292 402L292 360"', w: 12, begin: 2.2, dur: 0.25 },
  { el: "circle", attrs: 'cx="292" cy="345" r="14"', w: 9, begin: 2.35, dur: 0.35 },
];

// Letconul, desenat in spatiu local: x = de-a lungul axei (varf → maner), y = latime.
// Fantele albe din grip sunt gauri (evenodd).
const IRON_D =
  "M0 -2L100 -15L100 -17L112 -17L112 -31L165 -31L165 -21L185 -21L185 -31L232 -31L232 -23" +
  "L295.2 -23A23 23 0 0 1 295.2 23L232 23L232 31L185 31L185 21L165 21L165 31L112 31L112 17" +
  "L100 17L100 15L0 2Z" +
  "M131 -10h16v20h-16ZM199 -10h16v20h-16Z";

function strokeEl(s: Stroke, k: number, draw: boolean): string {
  const base = `${s.attrs} fill="none" stroke-width="${(s.w * k).toFixed(2)}" pathLength="1"`;
  const dash = draw ? ' stroke-dasharray="1 1" stroke-dashoffset="1"' : "";
  const anim = draw
    ? `<animate attributeName="stroke-dashoffset" from="1" to="0" begin="${s.begin}s" dur="${s.dur}s" fill="freeze"/>`
    : "";
  return `<${s.el} ${base}${dash}>${anim}</${s.el}>`;
}

function pulse(path: string, dur: number, begin: number): string {
  return (
    `<g opacity="0">` +
    `<circle r="8" fill="${CYAN}" opacity=".35"/><circle r="3.6" fill="#fff"/>` +
    `<animateMotion path="${path}" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"/>` +
    `<animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.85;1" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"/>` +
    `</g>`
  );
}

function buildLogoSvg(draw: boolean, pulses: boolean): string {
  const clipAnim = draw
    ? '<animate attributeName="width" from="0" to="340" begin="0.8s" dur="1s" fill="freeze"/>'
    : "";
  const clipW = draw ? 0 : 340;
  const p0 = draw ? 2.9 : 0;

  const bracket = (d: string) => `<path d="${d}"/>`;
  const brackets =
    `<g stroke="${CYAN}" stroke-width="2" fill="none" opacity=".45">` +
    bracket("M68 86V64H90") +
    bracket("M422 86V64H400") +
    bracket("M68 414V436H90") +
    bracket("M422 414V436H400") +
    `</g>`;

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="62 58 366 384" width="${IMG_W}" height="${IMG_H}">` +
    `<defs>` +
    `<linearGradient id="gs" gradientUnits="userSpaceOnUse" x1="90" y1="80" x2="410" y2="430">` +
    `<stop offset="0" stop-color="#67e8f9"/><stop offset=".55" stop-color="#22d3ee"/><stop offset="1" stop-color="#3b82f6"/>` +
    `</linearGradient>` +
    `<linearGradient id="gi" x1="0" y1="0" x2="1" y2="0">` +
    `<stop offset="0" stop-color="#38bdf8"/><stop offset=".5" stop-color="#22d3ee"/><stop offset="1" stop-color="#a5f3fc"/>` +
    `</linearGradient>` +
    `<filter id="glow" x="-15%" y="-15%" width="130%" height="130%">` +
    `<feGaussianBlur stdDeviation="3.5" result="b"/>` +
    `<feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>` +
    `</filter>` +
    `<clipPath id="reveal"><rect x="-10" y="-50" width="${clipW}" height="100">${clipAnim}</rect></clipPath>` +
    `</defs>` +
    brackets +
    // linii hexagon / circuit (neon)
    `<g stroke="url(#gs)" stroke-linejoin="round" filter="url(#glow)">` +
    STROKES.map((s) => strokeEl(s, 1, draw)).join("") +
    `</g>` +
    // letcon (neon)
    `<g transform="translate(160 360) rotate(-45)" filter="url(#glow)">` +
    `<g clip-path="url(#reveal)">` +
    `<path d="${IRON_D}" fill="url(#gi)" fill-rule="evenodd"/>` +
    `<path d="M240 -12L292 -12" stroke="#e6fdff" stroke-width="2" opacity=".55" fill="none"/>` +
    `</g></g>` +
    // miez luminos pe linii
    `<g stroke="#e6fdff" stroke-linejoin="round" opacity=".85">` +
    STROKES.map((s) => strokeEl(s, 0.22, draw)).join("") +
    `</g>` +
    // impulsuri de date pe circuit
    (pulses
      ? pulse("M330 125L240 82L100 165L100 300L132 300", 2.8, p0) +
        pulse("M185 388L255 425L400 335L400 178", 2.8, p0 + 1.4)
      : "") +
    `</svg>`
  );
}

type LogoMode = "draw" | "still" | "ambient";
const SVG_CACHE: Partial<Record<LogoMode, string>> = {};

function logoImageStyle(mode: LogoMode): string {
  let svg = SVG_CACHE[mode];
  if (!svg) {
    svg =
      mode === "draw"
        ? buildLogoSvg(true, true)
        : mode === "still"
          ? buildLogoSvg(false, false)
          : buildLogoSvg(false, true);
    SVG_CACHE[mode] = svg;
  }
  const url = `data:image/svg+xml;base64,${btoa(svg)}`;
  return [
    "font-size: 1px",
    `line-height: ${IMG_H}px`,
    `padding: ${IMG_H / 2}px ${IMG_W / 2}px`,
    `background: url("${url}") center / ${IMG_W}px ${IMG_H}px no-repeat`,
  ].join(";");
}

/* ───────────────────  2. STILURI TITLU (cybertech)  ─────────────────── */

const titleStyles = (pad: number) => ({
  copy: [
    `font-family: ${MONO}`,
    "font-size: 15px",
    "font-style: italic",
    "font-weight: 700",
    "color: rgba(34,211,238,0.7)",
    `padding: 6px 0 0 ${pad}px`,
  ].join(";"),
  main: [
    `font-family: ${MONO}`,
    "font-size: 22px",
    "font-style: italic",
    "font-weight: 800",
    "letter-spacing: 0.32em",
    `color: ${CYAN}`,
    "text-shadow: 0 0 8px rgba(34,211,238,0.9), 0 0 18px rgba(34,211,238,0.45), 2px 0 0 rgba(255,0,110,0.35)",
  ].join(";"),
  sub: [
    `font-family: ${MONO}`,
    "font-size: 13px",
    "font-style: italic",
    "font-weight: 700",
    "letter-spacing: 0.34em",
    `color: ${AMBER}`,
    "text-shadow: 0 0 8px rgba(255,184,0,0.6)",
  ].join(";"),
  cursor: [
    `font-family: ${MONO}`,
    "font-size: 18px",
    `color: ${AMBER}`,
    "text-shadow: 0 0 8px rgba(255,184,0,0.8)",
  ].join(";"),
  rule: [
    `font-family: ${MONO}`,
    "font-size: 10px",
    "font-style: italic",
    "letter-spacing: 0.2em",
    "color: rgba(34,211,238,0.45)",
    `padding: 2px 0 6px ${pad}px`,
  ].join(";"),
});

function splitTitle(n: number) {
  return {
    copy: TITLE_FULL.slice(0, Math.min(n, 2)),
    main: n > 2 ? TITLE_FULL.slice(2, Math.min(n, 8)) : "",
    sub: n > 8 ? TITLE_FULL.slice(8, n) : "",
  };
}

/* ───────────────────  3. FALLBACK BRAILLE (non-Chromium)  ─────────────────── */

type Pt = [number, number];
type Test = (x: number, y: number) => number | null;
interface Prim {
  t0: number;
  t1: number;
  test: Test;
}

const B_SCALE = 0.3;
const B_X0 = 70;
const B_Y0 = 68;
const DOT_W = 106;
const DOT_H = 112;
const CELL_COLS = DOT_W / 2;
const CELL_ROWS = DOT_H / 4;

function polyline(points: Pt[], hw: number): Test {
  const segs: { ax: number; ay: number; bx: number; by: number; len: number; start: number }[] = [];
  let total = 0;
  for (let i = 0; i < points.length - 1; i++) {
    const [ax, ay] = points[i]!;
    const [bx, by] = points[i + 1]!;
    const len = Math.hypot(bx - ax, by - ay);
    segs.push({ ax, ay, bx, by, len, start: total });
    total += len;
  }
  return (x, y) => {
    let best = Infinity;
    let param = 0;
    for (const s of segs) {
      const dx = s.bx - s.ax;
      const dy = s.by - s.ay;
      const t = Math.max(0, Math.min(1, ((x - s.ax) * dx + (y - s.ay) * dy) / (s.len * s.len)));
      const d = Math.hypot(x - (s.ax + dx * t), y - (s.ay + dy * t));
      if (d < best) {
        best = d;
        param = (s.start + t * s.len) / total;
      }
    }
    return best <= hw ? param : null;
  };
}

function ring(cx: number, cy: number, r: number, hw: number): Test {
  return (x, y) => {
    const d = Math.hypot(x - cx, y - cy);
    if (Math.abs(d - r) > hw) return null;
    return (Math.atan2(y - cy, x - cx) + Math.PI) / (2 * Math.PI);
  };
}

function iron(): Test {
  const L = 225 * Math.SQRT2;
  const k = Math.SQRT1_2;
  const halfWidth = (s: number): number => {
    if (s < 0 || s > L) return 0;
    if (s < 100) return 2 + (s / 100) * 13;
    if (s < 112) return 17;
    if (s < 165) return 31;
    if (s < 185) return 21;
    if (s < 232) return 31;
    if (s < L - 23) return 23;
    const c = s - (L - 23);
    return Math.sqrt(Math.max(0, 23 * 23 - c * c));
  };
  return (x, y) => {
    const dx = x - 160;
    const dy = y - 360;
    const s = (dx - dy) * k;
    const d = Math.abs((dx + dy) * k);
    if ((Math.abs(s - 139) < 8 || Math.abs(s - 207) < 8) && d < 10) return null;
    return d <= halfWidth(s) ? s / L : null;
  };
}

const PRIMS: Prim[] = [
  { t0: 0.0, t1: 0.28, test: polyline([[330, 125], [240, 82], [100, 165], [100, 300], [132, 300]], 6.5) },
  { t0: 0.26, t1: 0.34, test: ring(148, 302, 14, 4.5) },
  { t0: 0.3, t1: 0.38, test: polyline([[85, 350], [146, 350]], 6.5) },
  { t0: 0.36, t1: 0.7, test: iron() },
  { t0: 0.55, t1: 0.86, test: polyline([[400, 178], [400, 335], [255, 425], [185, 388]], 6.5) },
  { t0: 0.82, t1: 0.89, test: polyline([[292, 402], [292, 360]], 6.5) },
  { t0: 0.86, t1: 1.0, test: ring(292, 345, 14, 4.5) },
];

let FIELD: Float32Array | null = null;
function getField(): Float32Array {
  if (FIELD) return FIELD;
  const f = new Float32Array(DOT_W * DOT_H).fill(Infinity);
  for (let j = 0; j < DOT_H; j++) {
    for (let i = 0; i < DOT_W; i++) {
      const x = B_X0 + (i + 0.5) / B_SCALE;
      const y = B_Y0 + (j + 0.5) / B_SCALE;
      let best = Infinity;
      for (const p of PRIMS) {
        const param = p.test(x, y);
        if (param !== null) {
          const t = p.t0 + (p.t1 - p.t0) * param;
          if (t < best) best = t;
        }
      }
      f[j * DOT_W + i] = best;
    }
  }
  FIELD = f;
  return f;
}

const BRAILLE: number[][] = [
  [0x01, 0x08],
  [0x02, 0x10],
  [0x04, 0x20],
  [0x40, 0x80],
];

function brailleRows(progress: number): string[] {
  const field = getField();
  const rows: string[] = [];
  for (let cy = 0; cy < CELL_ROWS; cy++) {
    let line = "";
    for (let cx = 0; cx < CELL_COLS; cx++) {
      let bits = 0;
      for (let dy = 0; dy < 4; dy++) {
        for (let dx = 0; dx < 2; dx++) {
          if (field[(cy * 4 + dy) * DOT_W + cx * 2 + dx]! <= progress) bits |= BRAILLE[dy]![dx]!;
        }
      }
      line += String.fromCharCode(0x2800 + bits);
    }
    rows.push(line);
  }
  return rows;
}

const BRAILLE_STYLE = [
  `font-family: ${MONO}`,
  "font-size: 12px",
  "line-height: 1.1",
  `color: ${CYAN}`,
  "text-shadow: 0 0 6px rgba(34,211,238,0.75), 0 0 14px rgba(34,211,238,0.35)",
].join(";");

/* ───────────────────  4. RENDER  ─────────────────── */

const isChromium = () =>
  typeof navigator !== "undefined" && /Chrome|Chromium|Edg\//.test(navigator.userAgent);

function renderBanner(mode: LogoMode, titleChars: number, showCursor = false) {
  const t = splitTitle(titleChars);
  const cursor = showCursor ? "▌" : "";
  const showRule = titleChars >= TITLE_FULL.length;

  if (isChromium()) {
    const st = titleStyles(8);
    console.log(
      `\n%c \n%c${t.copy}%c${t.main}%c${t.sub}%c${cursor}\n%c${showRule ? RULE_TEXT : ""}\n`,
      logoImageStyle(mode),
      st.copy,
      st.main,
      st.sub,
      st.cursor,
      st.rule
    );
  } else {
    const st = titleStyles(40);
    console.log(
      `\n%c${brailleRows(1).join("\n")}\n%c${t.copy}%c${t.main}%c${t.sub}%c${cursor}\n%c${showRule ? RULE_TEXT : ""}\n`,
      BRAILLE_STYLE,
      st.copy,
      st.main,
      st.sub,
      st.cursor,
      st.rule
    );
  }
}

function renderBrailleFrame(progress: number, titleChars: number, showCursor: boolean) {
  const t = splitTitle(titleChars);
  const st = titleStyles(40);
  console.log(
    `\n%c${brailleRows(progress).join("\n")}\n%c${t.copy}%c${t.main}%c${t.sub}%c${showCursor ? "▌" : ""}\n%c${
      titleChars >= TITLE_FULL.length ? RULE_TEXT : ""
    }\n`,
    BRAILLE_STYLE,
    st.copy,
    st.main,
    st.sub,
    st.cursor,
    st.rule
  );
}

const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

declare global {
  interface Window {
    __reznexConsolePrinted?: boolean;
    reznex?: {
      animate: () => string;
      logo: () => string;
      help: () => string;
    };
  }
}

export default function ConsoleBanner() {
  const { locale } = useLocale();

  useEffect(() => {
    const helpTitle = translate(locale, "console.helpTitle", "REZNEX CONSOLE");
    const helpAnimate = translate(locale, "console.helpAnimate", "Rulează animația de desenare a iconului");
    const helpLogo = translate(locale, "console.helpLogo", "Afișează iconul și semnătura REZNEX");
    const helpHelp = translate(locale, "console.helpHelp", "Afișează comenzile disponibile");

    let interval: number | null = null;
    let timeout: number | null = null;

    const stopAnimation = () => {
      if (interval !== null) {
        window.clearInterval(interval);
        interval = null;
      }
      if (timeout !== null) {
        window.clearTimeout(timeout);
        timeout = null;
      }
    };

    // scrie titlul litera cu litera, apoi trece pe starea finala
    const typeTitle = (done: () => void) => {
      let n = 0;
      interval = window.setInterval(() => {
        n += 1;
        console.clear();
        if (n >= TITLE_FULL.length) {
          stopAnimation();
          done();
        } else {
          renderBanner("still", n, true);
        }
      }, 45);
    };

    window.reznex = {
      animate: () => {
        stopAnimation();
        console.clear();

        if (isChromium()) {
          // 1) SVG-ul se deseneaza singur (≈2.9s), 2) titlul se scrie, 3) stare finala cu impulsuri
          renderBanner("draw", 0);
          timeout = window.setTimeout(() => {
            typeTitle(() => renderBanner("ambient", TITLE_FULL.length));
          }, 3000);
        } else {
          const ICON_FRAMES = 60;
          let step = 0;
          interval = window.setInterval(() => {
            console.clear();
            if (step <= ICON_FRAMES) {
              renderBrailleFrame(easeInOut(step / ICON_FRAMES), 0, false);
              step += 1;
            } else {
              stopAnimation();
              typeTitle(() => renderBanner("still", TITLE_FULL.length));
            }
          }, 40);
        }
        return TITLE_FULL;
      },

      logo: () => {
        stopAnimation();
        renderBanner("draw", TITLE_FULL.length);
        return TITLE_FULL;
      },

      help: () => {
        console.log(
          `\n%c ${helpTitle} %c\n` +
            `%creznex.animate()%c  — ${helpAnimate}\n` +
            `%creznex.logo()%c     — ${helpLogo}\n` +
            `%creznex.help()%c     — ${helpHelp}\n`,
          `background: ${AMBER}; color: #09090b; font-weight: 700; font-style: italic; padding: 2px 8px; border-radius: 3px; font-family: monospace;`,
          "",
          `color: ${AMBER}; font-weight: 700; font-family: monospace;`,
          "color: #cbd5e1; font-family: monospace;",
          `color: ${AMBER}; font-weight: 700; font-family: monospace;`,
          "color: #cbd5e1; font-family: monospace;",
          `color: ${AMBER}; font-weight: 700; font-family: monospace;`,
          "color: #cbd5e1; font-family: monospace;"
        );
        return "reznex.help()";
      },
    };

    if (!window.__reznexConsolePrinted) {
      window.__reznexConsolePrinted = true;
      renderBanner("draw", TITLE_FULL.length);
    }

    return () => {
      stopAnimation();
    };
  }, [locale]);

  return null;
}