"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Désactiver le curseur custom sur les écrans tactiles / mobiles
    if (
      typeof window === "undefined" ||
      window.matchMedia("(pointer: coarse)").matches ||
      "ontouchstart" in window
    ) {
      return;
    }

    const dot = cursorDotRef.current;
    const ring = cursorRingRef.current;
    if (!dot || !ring) return;

    // Configuration des setters rapides GSAP (quickTo) pour une fluidité 120fps
    const setDotX = gsap.quickTo(dot, "x", { duration: 0.1, ease: "power2.out" });
    const setDotY = gsap.quickTo(dot, "y", { duration: 0.1, ease: "power2.out" });
    const setRingX = gsap.quickTo(ring, "x", { duration: 0.32, ease: "power3.out" });
    const setRingY = gsap.quickTo(ring, "y", { duration: 0.32, ease: "power3.out" });

    let isHoveringInteractive = false;

    const onMouseMove = (e: MouseEvent) => {
      if (!isVisible) setIsVisible(true);
      setDotX(e.clientX);
      setDotY(e.clientY);
      setRingX(e.clientX);
      setRingY(e.clientY);
    };

    const onMouseEnter = () => {
      setIsVisible(true);
      gsap.to([dot, ring], { opacity: 1, duration: 0.3 });
    };

    const onMouseLeave = () => {
      setIsVisible(false);
      gsap.to([dot, ring], { opacity: 0, duration: 0.3 });
    };

    const onMouseDown = () => {
      gsap.to(ring, { scale: 0.8, duration: 0.2 });
    };

    const onMouseUp = () => {
      gsap.to(ring, {
        scale: isHoveringInteractive ? 1.8 : 1,
        duration: 0.3,
        ease: "power2.out",
      });
    };

    // Détection du survol d'éléments interactifs avec délégation
    const onMouseOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest(
        'a, button, [role="button"], input, textarea, select, label, .interactive'
      );

      if (target && !isHoveringInteractive) {
        isHoveringInteractive = true;
        gsap.to(ring, {
          scale: 1.85,
          borderColor: "rgba(212, 175, 55, 0.9)",
          backgroundColor: "rgba(212, 175, 55, 0.12)",
          duration: 0.35,
          ease: "power2.out",
        });
        gsap.to(dot, {
          scale: 0.4,
          opacity: 0.6,
          duration: 0.25,
        });
      }
    };

    const onMouseOut = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest(
        'a, button, [role="button"], input, textarea, select, label, .interactive'
      );

      if (target && isHoveringInteractive) {
        isHoveringInteractive = false;
        gsap.to(ring, {
          scale: 1,
          borderColor: "rgba(212, 175, 55, 0.45)",
          backgroundColor: "transparent",
          duration: 0.35,
          ease: "power2.out",
        });
        gsap.to(dot, {
          scale: 1,
          opacity: 1,
          duration: 0.25,
        });
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseenter", onMouseEnter);
    document.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    document.addEventListener("mouseover", onMouseOver);
    document.addEventListener("mouseout", onMouseOut);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseenter", onMouseEnter);
      document.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseout", onMouseOut);
    };
  }, [isVisible]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden hidden md:block"
    >
      {/* Anneau extérieur magnétique or champagne */}
      <div
        ref={cursorRingRef}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border border-[#D4AF37]/45 pointer-events-none transition-opacity duration-300 backdrop-blur-[0.5px]"
        style={{ opacity: isVisible ? 1 : 0 }}
      />

      {/* Point central minimaliste or champagne */}
      <div
        ref={cursorDotRef}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#D4AF37] pointer-events-none transition-opacity duration-300 shadow-[0_0_8px_rgba(212,175,55,0.6)]"
        style={{ opacity: isVisible ? 1 : 0 }}
      />
    </div>
  );
}
