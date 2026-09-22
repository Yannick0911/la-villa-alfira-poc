"use client";

import React, { useEffect, useState, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Bloquer le scroll pendant le préchargement
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("lenis:stop"));
      document.body.style.overflow = "hidden";
    }

    let exitTl: gsap.core.Timeline | null = null;

    // Progression fluide du chargement des composants et assets
    const tl = gsap.timeline({
      onUpdate: () => {
        const val = Math.round(tl.progress() * 100);
        setProgress(val);
      },
      onComplete: () => {
        // Animation du rideau d'ouverture luxueux vers le haut
        exitTl = gsap.timeline({
          onComplete: () => {
            if (typeof window !== "undefined") {
              window.dispatchEvent(new CustomEvent("lenis:start"));
              document.body.style.overflow = "";
            }
            setIsDone(true);
          },
        });

        exitTl.to(contentRef.current, {
          y: -30,
          opacity: 0,
          duration: 0.5,
          ease: "power2.inOut",
        });

        exitTl.to(
          containerRef.current,
          {
            yPercent: -100,
            duration: 1.1,
            ease: "power4.inOut",
          },
          "-=0.2"
        );
      },
    });

    tl.to({}, { duration: 1.4, ease: "power1.inOut" });

    return () => {
      tl.kill();
      if (exitTl) {
        exitTl.kill();
      }
      if (typeof window !== "undefined") {
        document.body.style.overflow = "";
        window.dispatchEvent(new CustomEvent("lenis:start"));
      }
    };
  }, []);

  if (isDone) return null;

  return (
    <aside
      ref={containerRef}
      role="progressbar"
      aria-valuenow={progress}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Chargement de l'expérience La Villa Alfira"
      className="fixed inset-0 z-[10000] bg-[#12271C] text-[#F9F8F5] flex flex-col justify-between p-8 sm:p-14 select-none pointer-events-auto"
    >
      {/* Texture minérale intégrée */}
      <div
        className="pointer-events-none absolute inset-0 bg-organic-noise opacity-30 mix-blend-overlay"
        aria-hidden="true"
      />

      <div ref={contentRef} className="relative z-10 w-full h-full flex flex-col justify-between">
        {/* En-tête Preloader */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-6 h-[1px] bg-[#D4AF37]" />
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-sans font-medium">
              Cocody II Plateaux
            </span>
          </div>
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-[#F9F8F5]/60 font-sans">
            Abidjan
          </span>
        </div>

        {/* Cœur central : Monogramme d'orfèvre */}
        <div className="flex flex-col items-center justify-center my-auto">
          <div className="relative flex items-center justify-center mb-6">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border border-[#D4AF37]/35 flex items-center justify-center animate-[spin_12s_linear_infinite] motion-reduce:animate-none">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
            </div>
            <Image
              src="/images/logo.png"
              alt=""
              width={64}
              height={64}
              priority
              className="absolute h-10 w-10 sm:h-12 sm:w-12 object-contain"
            />
          </div>

          {/* Écran de chargement transitoire : ce n'est pas le titre de la page (voir Hero.tsx pour le <h1>) */}
          <p className="font-serif text-xl sm:text-2xl lg:text-3xl text-[#F9F8F5] font-normal tracking-wide text-center">
            La Villa Alfira
          </p>
          <p className="mt-2 text-xs sm:text-sm text-[#D4AF37] font-sans font-light tracking-[0.25em] uppercase text-center">
            Haute Gastronomie & Terroirs
          </p>
        </div>

        {/* Pied : Compteur et ligne de progression or champagne */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-[#D4AF37]/20">
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-[#F9F8F5]/70 font-sans">
            Préparation de votre expérience sensorielle
          </span>

          <div className="flex items-center gap-4">
            {/* Ligne filaire */}
            <div className="w-36 sm:w-48 h-[1.5px] bg-[#F9F8F5]/15 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#D4AF37]/60 to-[#D4AF37] transition-all duration-100 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Pourcentage chiffré */}
            <span className="font-serif text-sm sm:text-base font-normal text-[#D4AF37] tracking-widest w-10 text-right">
              {progress}%
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
