"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * PCB traces that draw themselves once on load, then stay still.
 * Shared by every page that has the Reznex hero, so the art is defined once.
 */

const YELLOW = "#facc15";

const TRACES: { d: string; pad: [number, number] }[] = [
  { d: "M-40 560H150L200 510H340L400 450H520", pad: [520, 450] },
  { d: "M-40 630H230L266 594H390", pad: [390, 594] },
  { d: "M1480 510H1290L1240 460H1100L1040 400H920", pad: [920, 400] },
  { d: "M1480 590H1230L1194 554H1080", pad: [1080, 554] },
];

export default function HeroTraces() {
  const reduce = useReducedMotion();
  const mask = "radial-gradient(ellipse 62% 72% at 50% 38%, transparent 34%, #000 86%)";

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 700"
      preserveAspectRatio="xMidYMax slice"
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
      style={{ maskImage: mask, WebkitMaskImage: mask }}
    >
      {TRACES.map((trace, i) => {
        const delay = 0.35 + i * 0.12;
        return (
          <g key={trace.d}>
            <motion.path
              d={trace.d}
              fill="none"
              stroke="currentColor" className="text-zinc-900 dark:text-zinc-300"
              strokeOpacity={0.16}
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: reduce ? 0 : 1.5, ease: [0.65, 0, 0.35, 1], delay: reduce ? 0 : delay }}
            />
            <motion.circle
              cx={trace.pad[0]}
              cy={trace.pad[1]}
              r={4}
              fill={YELLOW}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: reduce ? 0 : 0.4, delay: reduce ? 0 : delay + 1.4 }}
            />
          </g>
        );
      })}
    </svg>
  );
}
