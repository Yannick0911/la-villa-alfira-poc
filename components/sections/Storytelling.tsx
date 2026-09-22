"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

// Composant SVG CircularBadge en rotation continue avec cleanup
function CircularBadge({ className = "" }: { className?: string }) {
  const badgeRef = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      if (!badgeRef.current) return;
      const tween = gsap.to(badgeRef.current, {
        rotation: 360,
        duration: 26,
        repeat: -1,
        ease: "none",
        transformOrigin: "center center",
      });

      return () => {
        tween.kill();
      };
    },
    { scope: badgeRef }
  );

  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      <svg
        ref={badgeRef}
        viewBox="0 0 160 160"
        className="w-32 h-32 sm:w-36 sm:h-36 drop-shadow-xl"
        aria-hidden="true"
      >
        <defs>
          {/* Chemin circulaire pour le texte enroulé */}
          <path
            id="circular-story-path"
            d="M 80, 80 m -58, 0 a 58,58 0 1,1 116,0 a 58,58 0 1,1 -116,0"
          />
        </defs>

        {/* Texte circulaire rotatif */}
        <text className="font-serif text-[9.5px] uppercase tracking-[0.24em] fill-[#1B3B2B] font-medium">
          <textPath href="#circular-story-path" startOffset="0%">
            LA VILLA ALFIRA ✦ 3000M² DE NATURE ✦
          </textPath>
        </text>
      </svg>

      {/* Disque central fixe or et émeraude avec monogramme emblématique */}
      <div className="absolute inset-0 m-auto w-16 h-16 sm:w-18 sm:h-18 rounded-full bg-[#12271C] border border-[#D4AF37]/60 shadow-[0_8px_24px_rgba(18,39,28,0.35)] flex flex-col items-center justify-center pointer-events-none transition-transform duration-500 hover:scale-105">
        <span className="font-serif text-sm sm:text-base font-normal tracking-widest text-[#D4AF37]">
          VA
        </span>
        <span className="w-4 h-[1px] bg-[#D4AF37]/50 mt-0.5" />
        <span className="text-[7px] font-sans uppercase tracking-[0.2em] text-[#F9F8F5]/80 mt-0.5">
          Cocody
        </span>
      </div>
    </div>
  );
}

export default function Storytelling() {
  const containerRef = useRef<HTMLElement>(null);
  const textContentRef = useRef<HTMLDivElement>(null);
  const mainImageRef = useRef<HTMLDivElement>(null);
  const secondaryImageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const triggers: ScrollTrigger[] = [];

      // 1. Révélation au scroll de la colonne éditoriale
      if (textContentRef.current) {
        const elements = textContentRef.current.querySelectorAll(".story-anim-item");
        const animText = gsap.fromTo(
          elements,
          { y: 45, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.1,
            stagger: 0.14,
            ease: "power3.out",
            scrollTrigger: {
              trigger: textContentRef.current,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
        if (animText.scrollTrigger) triggers.push(animText.scrollTrigger);
      }

      // 2. Parallaxe doux sur la composition d'images
      if (mainImageRef.current) {
        const animMain = gsap.fromTo(
          mainImageRef.current,
          { y: 30, opacity: 0.85 },
          {
            y: -25,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
            },
          }
        );
        if (animMain.scrollTrigger) triggers.push(animMain.scrollTrigger);
      }

      if (secondaryImageRef.current) {
        const animSec = gsap.fromTo(
          secondaryImageRef.current,
          { y: 50, scale: 0.95 },
          {
            y: -40,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          }
        );
        if (animSec.scrollTrigger) triggers.push(animSec.scrollTrigger);
      }

      return () => {
        triggers.forEach((t) => t.kill());
      };
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="domaine"
      aria-label="L'Éden de Cocody et la vision culinaire"
      className="relative bg-[#F9F8F5] text-[#1B3B2B] py-28 sm:py-36 lg:py-48 overflow-hidden"
    >
      {/* Définition du Masque SVG Organique Pier88 (Asymmetric Arch Mask) */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <clipPath id="pier88-organic-mask" clipPathUnits="objectBoundingBox">
            {/* Arche asymétrique sculptée : courbe ample à gauche, épaulement architectural à droite */}
            <path d="M 0,0.40 C 0,0.14 0.18,0 0.48,0 C 0.80,0 1,0.12 1,0.32 L 1,0.96 C 1,0.985 0.98,1 0.95,1 L 0.05,1 C 0.02,1 0,0.985 0,0.96 Z" />
          </clipPath>
        </defs>
      </svg>

      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        {/* Layout Éditorial Asymétrique (12 colonnes) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-center">
          {/* Colonne Éditoriale Gauche (5 colonnes) */}
          <div
            ref={textContentRef}
            className="lg:col-span-5 flex flex-col justify-center order-2 lg:order-1"
          >
            {/* Eyebrow or champagne */}
            <div className="story-anim-item inline-flex items-center gap-3 mb-4">
              <span className="w-8 h-[1px] bg-[#D4AF37]" />
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.32em] text-[#B89326] font-sans font-medium">
                Le Domaine & La Terre
              </span>
            </div>

            {/* Titre Majeur */}
            <h2 className="story-anim-item font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1B3B2B] tracking-tight leading-[1.18]">
              L&apos;Éden de Cocody
            </h2>

            {/* Paragraphe 1 : Le Domaine de 3 000 m² */}
            <p className="story-anim-item mt-6 text-base sm:text-lg text-[#1B3B2B]/85 font-sans font-light leading-relaxed">
              Au cœur des II Plateaux, La Villa Alfira s&apos;érige en sanctuaire végétal confidentiel de 3 000 m². Loin de l&apos;effervescence urbaine d&apos;Abidjan, les allées bordées d&apos;essences séculaires, de feuillages luxuriants et de bassins d&apos;eau vive dessinent une oasis où le temps suspend son vol.
            </p>

            {/* Paragraphe 2 : Le Chef Charlie Koffi & De la terre à l'assiette */}
            <p className="story-anim-item mt-4 text-sm sm:text-base text-[#1B3B2B]/75 font-sans font-light leading-relaxed">
              Sous l&apos;impulsion du Chef <strong className="font-medium text-[#1B3B2B]">Charlie Koffi</strong>, notre maison célèbre le lien sacré entre le sol nourricier et la haute gastronomie. Chaque matin, herbes sauvages, jeunes pousses aromatiques et tubercules ancestraux sont cueillis à la rosée dans notre potager en permaculture, avant d&apos;être élevés sur nos braises au bois d&apos;acajou.
            </p>

            {/* Citation & Manifeste Culinaire */}
            <div className="story-anim-item mt-8 p-6 rounded-sm bg-[#F0EDE6]/80 border-t border-[#D4AF37]/60 shadow-[0_10px_30px_rgba(27,59,43,0.03)]">
              <blockquote className="font-serif italic text-base sm:text-lg text-[#1B3B2B] leading-relaxed">
                « Cuisiner ici, c&apos;est écouter ce que la terre ivoirienne murmure à l&apos;aube et l&apos;offrir dans son éclat le plus pur. »
              </blockquote>
              <div className="mt-3 flex items-center justify-between text-xs tracking-wider uppercase font-sans text-[#B89326]">
                <span className="font-medium">Charlie Koffi</span>
                <span className="text-[#1B3B2B]/50 text-[10px]">Chef Propriétaire</span>
              </div>
            </div>

            {/* Repères chiffrés du Domaine */}
            <div className="story-anim-item grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-[#D4AF37]/25">
              <div>
                <span className="block font-serif text-2xl sm:text-3xl text-[#1B3B2B] font-normal">
                  3 000<span className="text-sm font-sans text-[#B89326]">m²</span>
                </span>
                <span className="text-[10px] sm:text-xs uppercase tracking-wider text-[#1B3B2B]/60 font-sans mt-1 block">
                  Éden Vivant
                </span>
              </div>
              <div>
                <span className="block font-serif text-2xl sm:text-3xl text-[#1B3B2B] font-normal">
                  100<span className="text-sm font-sans text-[#B89326]">%</span>
                </span>
                <span className="text-[10px] sm:text-xs uppercase tracking-wider text-[#1B3B2B]/60 font-sans mt-1 block">
                  Permaculture
                </span>
              </div>
              <div>
                <span className="block font-serif text-2xl sm:text-3xl text-[#1B3B2B] font-normal">
                  0<span className="text-sm font-sans text-[#B89326]">km</span>
                </span>
                <span className="text-[10px] sm:text-xs uppercase tracking-wider text-[#1B3B2B]/60 font-sans mt-1 block">
                  Terre à l&apos;Assiette
                </span>
              </div>
            </div>

            {/* CTA Blueprint "DÉCOUVRIR LE DOMAINE" */}
            <div className="story-anim-item mt-10">
              <Link
                href="#domaine-details"
                className="group inline-flex items-center gap-4 py-2 text-[#1B3B2B] hover:text-[#D4AF37] transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F9F8F5]"
              >
                <span className="blueprint-line-hover text-xs uppercase tracking-[0.25em] font-sans font-medium">
                  Découvrir la philosophie du Chef
                </span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 119.9 51.4"
                  className="w-8 sm:w-10 h-3 text-current transition-transform duration-400 ease-out group-hover:translate-x-2"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0"
                    stroke="currentColor"
                    strokeWidth="3.5"
                  />
                  <line
                    x1="119.9"
                    y1="25.7"
                    x2="-0.1"
                    y2="25.7"
                    stroke="currentColor"
                    strokeWidth="3.5"
                  />
                </svg>
              </Link>
            </div>
          </div>

          {/* Colonne Visuelle Droite : Superposition d'images avec Masque Organique SVG & CircularBadge (7 colonnes) */}
          <div className="lg:col-span-7 relative order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-lg lg:max-w-xl">
              {/* Image Principale : Masque Organique Pier88 (arche sculptée asymétrique) */}
              <div
                ref={mainImageRef}
                className="relative w-full aspect-[4/5] overflow-hidden shadow-[0_25px_60px_rgba(27,59,43,0.12)] bg-[#F0EDE6]"
                style={{ clipPath: "url(#pier88-organic-mask)" }}
              >
                <Image
                  src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&q=80&w=1200"
                  alt="Végétation luxuriante et domaine préservé de La Villa Alfira"
                  fill
                  sizes="(max-width: 768px) 100vw, 600px"
                  className="object-cover object-center transition-transform duration-1000 ease-out hover:scale-105"
                />

                {/* Voile d'atmosphère minérale */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#12271C]/50 via-transparent to-transparent pointer-events-none"
                  aria-hidden="true"
                />

                {/* Légende subtile incrustée dans l'image principale */}
                <div className="absolute bottom-6 left-8 z-10 text-[#F9F8F5] pointer-events-none">
                  <span className="text-[10px] uppercase tracking-[0.3em] font-sans opacity-85 block">
                    Sanctuaire Botanique
                  </span>
                  <span className="font-serif text-lg font-normal tracking-wide">
                    Cocody II Plateaux
                  </span>
                </div>
              </div>

              {/* Image Secondaire Superposée (offset asymétrique bas gauche) : Le Chef à l'œuvre */}
              <div
                ref={secondaryImageRef}
                className="absolute -bottom-8 -left-4 sm:-bottom-12 sm:-left-10 w-44 sm:w-60 aspect-[3/4] rounded-t-full overflow-hidden shadow-[0_20px_50px_rgba(18,39,28,0.22)] border border-[#D4AF37]/45 bg-[#12271C] z-20 group"
              >
                <Image
                  src="/images/chef-charlie.jpg"
                  alt="Chef Charlie Koffi flambant un dressage signature à La Villa Alfira"
                  fill
                  sizes="(max-width: 768px) 180px, 260px"
                  className="object-cover object-[center_25%] transition-transform duration-700 ease-out group-hover:scale-108"
                />

                {/* Voile d'ombrage raffiné */}
                <div
                  className="absolute inset-0 bg-[#12271C]/20 mix-blend-multiply pointer-events-none"
                  aria-hidden="true"
                />
              </div>

              {/* Badge Circulaire Rotatif GSAP positionné au carrefour éditorial */}
              <div className="absolute -top-6 -right-4 sm:-top-8 sm:-right-8 z-30 pointer-events-auto">
                <CircularBadge />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
