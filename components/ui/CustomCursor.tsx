"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Désactiver le curseur custom sur les écrans tactiles / mobiles, et si l'utilisateur préfère réduire les animations
    if (
      typeof window === "undefined" ||
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      "ontouchstart" in window
    ) {
      return;
    }

    const dot = cursorDotRef.current;
    const ring = cursorRingRef.current;
    if (!dot || !ring) return;

    // Configuration des setters rapides GSAP (quickTo) pour une fluidité absolue à 120fps
    const setDotX = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power2.out" });
    const setDotY = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power2.out" });
    const setRingX = gsap.quickTo(ring, "x", { duration: 0.28, ease: "power3.out" });
    const setRingY = gsap.quickTo(ring, "y", { duration: 0.28, ease: "power3.out" });

    let isVisible = false;
    let isHoveringInteractive = false;
    let isHoveringTextInput = false;

    const onMouseMove = (e: MouseEvent) => {
      if (!isVisible) {
        isVisible = true;
        if (!isHoveringTextInput) {
          gsap.to([dot, ring], { opacity: 1, duration: 0.25 });
        }
      }
      setDotX(e.clientX);
      setDotY(e.clientY);
      setRingX(e.clientX);
      setRingY(e.clientY);
    };

    const onMouseEnter = () => {
      isVisible = true;
      if (!isHoveringTextInput) {
        gsap.to([dot, ring], { opacity: 1, duration: 0.25 });
      }
    };

    const onMouseLeave = () => {
      isVisible = false;
      gsap.to([dot, ring], { opacity: 0, duration: 0.25 });
    };

    const onMouseDown = () => {
      gsap.to(ring, { scale: 0.8, duration: 0.15 });
    };

    const onMouseUp = () => {
      gsap.to(ring, {
        scale: isHoveringInteractive ? 1.85 : 1,
        duration: 0.25,
        ease: "power2.out",
      });
    };

    // Détection des éléments interactifs et champs de saisie
    const onMouseOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest(
        'a, button, [role="button"], input, textarea, select, label, .interactive'
      ) as HTMLElement | null;

      if (!target) return;

      const isText =
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "SELECT";

      if (isText) {
        isHoveringTextInput = true;
        // Laisser place au curseur texte natif pour une précision parfaite
        gsap.to([dot, ring], { opacity: 0, duration: 0.15 });
        return;
      }

      if (!isHoveringInteractive) {
        isHoveringInteractive = true;
        gsap.to(ring, {
          scale: 1.85,
          borderColor: "rgba(212, 175, 55, 0.9)",
          backgroundColor: "rgba(212, 175, 55, 0.12)",
          duration: 0.3,
          ease: "power2.out",
        });
        gsap.to(dot, {
          scale: 0.4,
          opacity: 0.6,
          duration: 0.2,
        });
      }
    };

    const onMouseOut = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest(
        'a, button, [role="button"], input, textarea, select, label, .interactive'
      ) as HTMLElement | null;

      if (!target) return;

      const isText =
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "SELECT";

      if (isText) {
        isHoveringTextInput = false;
        if (isVisible) {
          gsap.to([dot, ring], { opacity: 1, duration: 0.2 });
        }
        return;
      }

      if (isHoveringInteractive) {
        isHoveringInteractive = false;
        gsap.to(ring, {
          scale: 1,
          borderColor: "rgba(212, 175, 55, 0.45)",
          backgroundColor: "transparent",
          duration: 0.3,
          ease: "power2.out",
        });
        gsap.to(dot, {
          scale: 1,
          opacity: 1,
          duration: 0.2,
        });
      }
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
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
      gsap.killTweensOf([dot, ring]);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100000] overflow-hidden hidden md:block"
    >
      {/* Anneau extérieur magnétique or champagne (sans backdrop-blur pour 120fps constants) */}
      <div
        ref={cursorRingRef}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border border-[#D4AF37]/45 pointer-events-none opacity-0 will-change-transform"
      />

      {/* Point central minimaliste or champagne */}
      <div
        ref={cursorDotRef}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#D4AF37] pointer-events-none opacity-0 shadow-[0_0_8px_rgba(212,175,55,0.6)] will-change-transform"
      />
    </div>
  );
}
