"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function LiquidGlassCursor() {
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Pozitia cursorului
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Fizica de urmarire fluidă (Inertia "lichidă")
  const springConfig = { stiffness: 450, damping: 28, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Verificăm dacă dispozitivul suporta pointer precis (să nu ruleze pe telefoane/tablete)
    if (window.matchMedia("(pointer: coarse)").matches) return;

    setIsVisible(true);

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseDown = () => setIsClicked(true);
    const handleMouseUp = () => setIsClicked(false);

    // Detectăm când cursorul intră pe elemente interactive (linkuri, butoane, carduri)
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.closest("a, button, [role='button'], .cursor-pointer, input, select")
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [mouseX, mouseY]);

  if (!isVisible) return null;

  return (
    <motion.div
      style={{
        left: smoothX,
        top: smoothY,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{
        // Reacția vizuală pe Hover & Click:
        scale: isClicked ? 0.75 : isHovered ? 2.2 : 1,
        opacity: isVisible ? 1 : 0,
      }}
      transition={{
        scale: { type: "spring", stiffness: 500, damping: 20 },
      }}
      className="fixed pointer-events-none z-[999999] rounded-full"
    >
      {/* Stratul Liquid Glass (Efectul de Sticlă Translucidă / Magnifier) */}
      <div
        className={`w-8 h-8 rounded-full border transition-all duration-300 flex items-center justify-center ${
          isHovered
            ? "bg-[#facc15]/20 backdrop-blur-md border-[#facc15] shadow-[0_0_25px_rgba(250,204,21,0.5)]"
            : "bg-white/30 backdrop-blur-lg border-white/60 shadow-[0_8px_20px_rgba(0,0,0,0.12)] dark:bg-zinc-900/30 "
        }`}
      >
        {/* Punctul central mic (Dot-ul de precizie) */}
        <div
          className={`rounded-full transition-all duration-300 ${
            isHovered
              ? "w-1.5 h-1.5 bg-[#facc15] scale-125"
              : "w-1 h-1 bg-zinc-950/80"
          }`}
        />
      </div>
    </motion.div>
  );
}