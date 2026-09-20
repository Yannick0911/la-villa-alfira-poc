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

interface MenuItem {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  price: string;
  image: string;
  alt: string;
}

const wallBlocks: MenuItem[] = [
  {
    id: "potager",
    eyebrow: "Menu Végétal & Terroirs",
    title: "Le Potager Magnifié",
    description:
      "Légumes d'antan et jeunes pousses récoltés chaque matin dans les 3 000 m² de notre domaine biologique, cuits à l'étouffée dans des feuilles de bananier et relevés d'une émulsion d'herbes sauvages.",
    price: "Menu en 6 temps • 65 000 FCFA",
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=1200",
    alt: "Création végétale gastronomique issue du potager biologique",
  },
  {
    id: "peche",
    eyebrow: "Pêche Côtière & Épices Rares",
    title: "Pêche Côtière",
    description:
      "Arrivage quotidien du littoral de Grand-Bassam et San-Pédro. Lotte côtière et gambas royales saisies sur braises de bois d'acajou, nage réduite au combava et piment végétarien confit.",
    price: "Menu en 7 temps • 85 000 FCFA",
    image:
      "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&q=80&w=1200",
    alt: "Assiette gastronomique de poisson noble et émulsion aux épices",
  },
  {
    id: "racines",
    eyebrow: "Grand Classique Sublimé",
    title: "Racines & Héritage",
    description:
      "Élévation contemporaine du patrimoine culinaire ivoirien. Attiéké travaillé en croustillant aérien, jus corsé de braisage au cacao grand cru de Divo et lamelles de truffe d'Afrique.",
    price: "Menu Dégustation en 9 temps • 115 000 FCFA",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1200",
    alt: "Plat gastronomique signature aux accords d'Afrique et haute cuisine",
  },
];

export default function FeaturedMenu() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // 1. Déploiement des séparateurs horizontaux (scaleX 0 -> 1) au scroll
      const separators = gsap.utils.toArray<HTMLElement>(".scroll-separator");
      separators.forEach((sep) => {
        gsap.fromTo(
          sep,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.3,
            ease: "power3.inOut",
            scrollTrigger: {
              trigger: sep,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      // 2. Révélation au scroll de chaque Wall Block (image arche + textes)
      const blocks = gsap.utils.toArray<HTMLElement>(".wall-block-container");
      blocks.forEach((block) => {
        const imageArch = block.querySelector(".wall-block-arch");
        const content = block.querySelector(".wall-block-content");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: block,
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        });

        if (imageArch) {
          tl.fromTo(
            imageArch,
            { y: 50, opacity: 0, scale: 0.96 },
            { y: 0, opacity: 1, scale: 1, duration: 1.1, ease: "power3.out" }
          );
        }

        if (content) {
          tl.fromTo(
            content,
            { y: 35, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, ease: "power3.out" },
            "-=0.7"
          );
        }
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="carte"
      aria-label="Sélection gastronomique et menus"
      className="relative bg-[#F9F8F5] text-[#1B3B2B] py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      {/* Conteneur d'espace blanc directif */}
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        {/* En-tête de section aéré et raffiné */}
        <div className="max-w-3xl mb-16 sm:mb-24">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-8 h-[1px] bg-[#D4AF37]" />
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.32em] text-[#D4AF37] font-sans font-medium">
              L&apos;Harmonie des Terroirs
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1B3B2B] tracking-tight leading-tight">
            Les Trilogies Gastronomiques
          </h2>
          <p className="mt-5 text-base sm:text-lg text-[#1B3B2B]/75 font-sans font-light leading-relaxed max-w-2xl">
            Chaque composition exprime le dialogue subtil entre notre potager naturel, les producteurs d&apos;exception de Côte d&apos;Ivoire et la haute technique gastronomique.
          </p>
        </div>

        {/* Premier séparateur animé */}
        <div className="scroll-separator w-full h-[1px] bg-gradient-to-r from-[#D4AF37]/10 via-[#D4AF37]/50 to-[#D4AF37]/10 origin-left mb-20 lg:mb-28" />

        {/* Liste des Wall Blocks (structure fidèle au blueprint) */}
        <div className="space-y-20 sm:space-y-28 lg:space-y-36">
          {wallBlocks.map((block, index) => {
            const isReversed = index % 2 === 1;

            return (
              <div key={block.id}>
                <article
                  className={`wall-block-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center ${
                    isReversed ? "lg:grid-flow-dense" : ""
                  }`}
                >
                  {/* Colonne Image : Arche Organique (aspect-[3/4] rounded-t-full) */}
                  <div
                    className={`lg:col-span-6 flex justify-center ${
                      isReversed ? "lg:col-start-7" : ""
                    }`}
                  >
                    <div className="wall-block-arch group relative w-full max-w-md aspect-[3/4] rounded-t-full overflow-hidden shadow-[0_16px_40px_rgba(27,59,43,0.06)] bg-[#F0EDE6] transition-all duration-700 hover:shadow-[0_24px_50px_rgba(212,175,55,0.18)]">
                      {/* Bordure arche fine dorée (inspiration Gucci Osteria) */}
                      <div
                        className="absolute inset-0 rounded-t-full border border-[#D4AF37]/30 z-20 pointer-events-none transition-colors duration-500 group-hover:border-[#D4AF37]/60"
                        aria-hidden="true"
                      />

                      {/* Image avec zoom cinématique au survol */}
                      <Image
                        src={block.image}
                        alt={block.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 500px"
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                      />

                      {/* Voile d'ambiance minérale */}
                      <div
                        className="absolute inset-0 bg-[#12271C]/10 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-0"
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  {/* Colonne Contenu : Textes & CTA Blueprint */}
                  <div
                    className={`wall-block-content lg:col-span-6 flex flex-col justify-center ${
                      isReversed ? "lg:col-start-1" : ""
                    } lg:px-4`}
                  >
                    {/* Numérotation & Eyelet (Eyebrow) */}
                    <div className="flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-[#D4AF37] font-sans font-medium mb-4">
                      <span>0{index + 1}</span>
                      <span className="w-4 h-[1px] bg-[#D4AF37]/60" />
                      <span>{block.eyebrow}</span>
                    </div>

                    {/* Titre du bloc (Playfair Display) */}
                    <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#1B3B2B] font-normal tracking-tight leading-snug">
                      {block.title}
                    </h3>

                    {/* Description aérée */}
                    <p className="mt-5 text-sm sm:text-base text-[#1B3B2B]/80 font-sans font-light leading-relaxed max-w-xl">
                      {block.description}
                    </p>

                    {/* Mention de formule ou tarif */}
                    <div className="mt-5 text-xs tracking-wider uppercase font-sans text-[#1B3B2B]/60">
                      {block.price}
                    </div>

                    {/* CTA "DÉCOUVRIR" avec animation signature du blueprint */}
                    <div className="mt-8 pt-2">
                      <Link
                        href="#reservation"
                        className="group inline-flex items-center gap-4 py-2 text-[#1B3B2B] hover:text-[#D4AF37] transition-colors duration-300 focus:outline-none"
                      >
                        {/* Texte avec ligne animée dynamique (bottom-line-anim) */}
                        <span className="blueprint-line-hover text-xs uppercase tracking-[0.25em] font-sans font-medium">
                          Découvrir
                        </span>

                        {/* Flèche vectorielle stylisée du blueprint (avec translation au survol) */}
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
                </article>

                {/* Séparateur 1px animé entre chaque bloc */}
                {index < wallBlocks.length - 1 && (
                  <div className="scroll-separator w-full h-[1px] bg-gradient-to-r from-[#D4AF37]/10 via-[#D4AF37]/45 to-[#D4AF37]/10 origin-left my-20 lg:my-28" />
                )}
              </div>
            );
          })}
        </div>

        {/* Dernier séparateur en bas de section */}
        <div className="scroll-separator w-full h-[1px] bg-gradient-to-r from-[#D4AF37]/10 via-[#D4AF37]/50 to-[#D4AF37]/10 origin-left mt-20 lg:mt-28" />
      </div>
    </section>
  );
}
