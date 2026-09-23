"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useReservationStore } from "@/store/reservationStore";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function Hero() {
  const openReservation = useReservationStore((state) => state.openReservation);
  const containerRef = useRef<HTMLElement>(null);
  const imageWrapperRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const [isVideoReady, setIsVideoReady] = useState(false);

  useGSAP(
    () => {
      // 1. Timeline d'apparition au chargement
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      // Effet de scale et de luminosité cinématique sur l'image d'arrière-plan
      if (imageRef.current) {
        tl.fromTo(
          imageRef.current,
          { scale: 1.18, opacity: 0.8 },
          {
            scale: 1.05,
            opacity: 1,
            duration: 2.2,
            ease: "power2.out",
          },
          0
        );
      }

      // Révélation progressive (stagger) des éléments de contenu
      tl.fromTo(
        ".hero-stagger",
        {
          y: 40,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
          stagger: 0.16,
          ease: "power3.out",
        },
        0.3
      );

      // Animation subtile de la ligne de scroll
      tl.fromTo(
        ".hero-scroll-line",
        { scaleY: 0, opacity: 0 },
        { scaleY: 1, opacity: 0.7, duration: 0.8, ease: "power2.out" },
        "-=0.4"
      );

      // 2. Parallaxe au scroll avec ScrollTrigger
      let parallaxTween: gsap.core.Tween | null = null;
      if (imageRef.current && containerRef.current) {
        parallaxTween = gsap.to(imageRef.current, {
          yPercent: 18,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      }

      return () => {
        tl.kill();
        if (parallaxTween) {
          parallaxTween.scrollTrigger?.kill();
          parallaxTween.kill();
        }
      };
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      aria-label="Section d'accueil - La Villa Alfira"
      className="relative min-h-[92vh] lg:min-h-screen w-full flex flex-col justify-between overflow-hidden bg-[#12271C]"
    >
      {/* Conteneur Image avec Parallaxe et Scale Initial */}
      <div
        ref={imageWrapperRef}
        className="absolute inset-0 z-0 overflow-hidden pointer-events-none"
      >
        <div
          ref={imageRef}
          className="relative w-full h-[120%] -top-[10%] will-change-transform"
        >
          <Image
            src="https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&q=80&w=2000"
            alt="Haute gastronomie texturée à La Villa Alfira"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center filter brightness-[0.78] contrast-[1.06]"
          />

          {/* Vidéo d'ambiance du domaine : rehausse le visuel une fois chargée, sans jamais retarder le LCP (l'image ci-dessus reste le premier affichage) */}
          <video
            aria-hidden="true"
            autoPlay
            loop
            muted
            playsInline
            disablePictureInPicture
            preload="auto"
            onCanPlay={() => setIsVideoReady(true)}
            className={`pointer-events-none transform-gpu absolute inset-0 w-full h-full object-cover object-center filter brightness-[0.78] contrast-[1.06] motion-reduce:hidden transition-opacity duration-[1200ms] ease-out ${
              isVideoReady ? "opacity-100" : "opacity-0"
            }`}
          >
            <source src="/videos/ambiance-domaine.mp4" type="video/mp4" />
          </video>
        </div>

        {/* Voiles de contraste & dégradés haute gastronomie pour lisibilité absolue */}
        <div className="absolute inset-0 bg-[#12271C]/55 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#12271C] via-[#1B3B2B]/40 to-[#12271C]/70" />
        <div className="absolute inset-0 bg-radial-vignette opacity-75" />

        {/* Texture organique subtile pour un rendu matière organique */}
        <div
          className="absolute inset-0 bg-organic-noise opacity-25 mix-blend-overlay"
          aria-hidden="true"
        />
      </div>

      {/* Cadre architectural fin et épuré (inspiration Gucci Osteria / arches de prestige) */}
      <div
        className="absolute inset-4 sm:inset-8 lg:inset-10 border border-[#D4AF37]/15 pointer-events-none z-10"
        aria-hidden="true"
      >
        <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#D4AF37]/50" />
        <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-[#D4AF37]/50" />
        <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-[#D4AF37]/50" />
        <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#D4AF37]/50" />
      </div>

      {/* Espace de respiration supérieur pour laisser respirer le Header fixe */}
      <div className="h-28 sm:h-36 w-full" aria-hidden="true" />

      {/* Contenu Central du Hero */}
      <div className="relative z-20 max-w-6xl mx-auto px-6 sm:px-12 lg:px-16 w-full flex-grow flex flex-col justify-center text-center items-center py-8">
        {/* 1. Eyebrow */}
        <div className="hero-stagger mb-5 sm:mb-6 inline-flex items-center justify-center gap-3.5">
          <span className="w-6 sm:w-10 h-[1px] bg-[#D4AF37]/60" />
          <p className="text-[10px] sm:text-xs uppercase tracking-[0.32em] text-[#D4AF37] font-sans font-medium">
            Haute gastronomie de la terre à l&apos;assiette • Cocody II Plateaux
          </p>
          <span className="w-6 sm:w-10 h-[1px] bg-[#D4AF37]/60" />
        </div>

        {/* 2. Titre Majestueux (Playfair Display) */}
        <h1 className="hero-stagger font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-normal text-[#F9F8F5] tracking-[0.02em] leading-[1.12] max-w-5xl text-balance">
          L&apos;art culinaire ivoirien magnifié par notre potager biologique
        </h1>

        {/* 3. Sous-titre Épuré (Inter) */}
        <p className="hero-stagger mt-6 sm:mt-8 text-sm sm:text-base md:text-lg text-[#F9F8F5]/85 font-sans font-light max-w-2xl leading-relaxed tracking-wide text-balance">
          Une expérience sensorielle unique au cœur d&apos;un domaine naturel préservé de 3 000 m²
        </p>

        {/* 4. CTA Primaire avec micro-interaction au survol */}
        <div className="hero-stagger mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-5">
          <button
            type="button"
            onClick={openReservation}
            className="group relative inline-flex items-center justify-center px-8 sm:px-10 py-4 bg-[#D4AF37] text-[#12271C] font-sans text-xs uppercase tracking-[0.25em] font-semibold transition-all duration-500 ease-out hover:bg-[#EAD77B] shadow-[0_6px_24px_rgba(212,175,55,0.25)] hover:shadow-[0_8px_32px_rgba(212,175,55,0.4)] hover:-translate-y-0.5 overflow-hidden cursor-pointer"
          >
            {/* Lueur d'accent survol */}
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
            <span className="relative z-10 flex items-center gap-3">
              <span>Réserver votre table</span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              >
                <path
                  d="M2.5 7H11.5M11.5 7L7.5 3M11.5 7L7.5 11"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </button>

          <Link
            href="#carte"
            className="group relative inline-flex items-center justify-center px-6 py-4 text-xs uppercase tracking-[0.25em] font-sans font-medium text-[#F9F8F5]/90 hover:text-[#D4AF37] transition-colors duration-300"
          >
            <span>Découvrir la carte</span>
            <span className="absolute bottom-3 left-6 right-6 h-[1px] bg-[#D4AF37] scale-x-0 group-hover:scale-x-100 transition-transform duration-400 ease-out origin-left" />
          </Link>
        </div>
      </div>

      {/* 5. Preuve Sociale & Indicateur de Défilement (Bas du Hero) */}
      <div className="relative z-20 max-w-6xl mx-auto px-6 sm:px-12 w-full pb-8 sm:pb-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-5">
        {/* Preuve Sociale discrète */}
        <div className="hero-stagger flex items-center gap-2.5 text-[#F9F8F5]/80 font-sans text-xs tracking-wider">
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-[#D4AF37] flex-shrink-0"
            aria-hidden="true"
          >
            <path
              d="M8 1.5L9.8 5.6L14.3 6.1L10.9 9.1L11.8 13.5L8 11.2L4.2 13.5L5.1 9.1L1.7 6.1L6.2 5.6L8 1.5Z"
              fill="currentColor"
              stroke="#D4AF37"
              strokeWidth="0.8"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-light">
            Recommandé par <strong className="font-medium text-[#F9F8F5]">Forbes Afrique</strong> • 600+ avis gastronomiques certifiés
          </span>
        </div>

        {/* Indicateur de Défilement Épuré */}
        <div className="hero-stagger hidden sm:flex items-center gap-3 text-[#D4AF37]/80 font-sans text-[10px] uppercase tracking-[0.3em]">
          <span>Défiler</span>
          <div className="w-[1px] h-6 bg-[#D4AF37]/30 relative overflow-hidden">
            <div className="hero-scroll-line w-full h-full bg-[#D4AF37] origin-top animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
}
