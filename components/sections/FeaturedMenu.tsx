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

interface MenuItem {
  id: "potager" | "terrasse" | "salon";
  number: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  price: string;
  image: string;
  alt: string;
  highlights: string[];
}

const wallBlocks: MenuItem[] = [
  {
    id: "potager",
    number: "01",
    eyebrow: "Menu Végétal & Terroirs",
    title: "Le Potager Magnifié",
    subtitle: "Fraîcheur matinale & herbes sauvages",
    description:
      "Légumes d'antan et jeunes pousses récoltés chaque matin dans les 3 000 m² de notre domaine biologique, cuits à l'étouffée dans des feuilles de bananier et relevés d'une émulsion d'herbes sauvages.",
    price: "Menu en 6 temps • 65 000 FCFA",
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=1200",
    alt: "Création végétale gastronomique issue du potager biologique",
    highlights: ["Récolte du Jour à l'Aube", "Cuisson à l'Étouffée", "Accord Infusions Bio"],
  },
  {
    id: "terrasse",
    number: "02",
    eyebrow: "Pêche Côtière & Épices Rares",
    title: "Pêche Côtière",
    subtitle: "Arrivage de Grand-Bassam & braises d'acajou",
    description:
      "Arrivage quotidien du littoral de Grand-Bassam et San-Pédro. Lotte côtière et gambas royales saisies sur braises de bois d'acajou, nage réduite au combava et piment végétarien confit.",
    price: "Menu en 7 temps • 85 000 FCFA",
    image:
      "/images/prep-viande-domaine.jpg",
    alt: "Mains du chef préparant une pièce noble en cuisine, dressage minutieux avant service",
    highlights: ["Criée Côtière Directe", "Braises de Bois d'Acajou", "Nage Réduite au Combava"],
  },
  {
    id: "salon",
    number: "03",
    eyebrow: "Grand Classique Sublimé",
    title: "Racines & Héritage",
    subtitle: "Patrimoine ivoirien & haute technique",
    description:
      "Élévation contemporaine du patrimoine culinaire ivoirien. Attiéké travaillé en croustillant aérien, jus corsé de braisage au cacao grand cru de Divo et lamelles de truffe d'Afrique.",
    price: "Menu Dégustation en 9 temps • 115 000 FCFA",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1200",
    alt: "Plat gastronomique signature aux accords d'Afrique et haute cuisine",
    highlights: ["Attiéké Croustillant d'Auteur", "Cacao Grand Cru de Divo", "Truffe d'Afrique"],
  },
];

export default function FeaturedMenu() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dimRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState(0);

  const { openReservation, setSelectedExperience } = useReservationStore();

  useGSAP(
    () => {
      const section = sectionRef.current;
      const cards = cardRefs.current.filter(Boolean) as HTMLDivElement[];
      const dims = dimRefs.current.filter(Boolean) as HTMLDivElement[];

      if (!section || cards.length < 3) return;

      // Configuration de la timeline GSAP ScrollTrigger avec Pin pour l'effet Sticky Stack
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=240%",
          pin: true,
          scrub: 0.9,
          onUpdate: (self) => {
            const p = self.progress;
            if (p < 0.35) {
              setActiveIndex(0);
            } else if (p < 0.7) {
              setActiveIndex(1);
            } else {
              setActiveIndex(2);
            }
          },
        },
      });

      // Positionnement initial :
      // Carte 0 est au centre
      // Carte 1 et 2 sont prêtes en bas hors champ
      gsap.set(cards[0], { yPercent: 0, scale: 1 });
      gsap.set(cards[1], { yPercent: 120, scale: 1 });
      gsap.set(cards[2], { yPercent: 120, scale: 1 });
      gsap.set(dims, { opacity: 0 });

      // Étape 1 : Arrivée de la Carte 1 au-dessus de la Carte 0
      tl.to(
        cards[0],
        {
          scale: 0.93,
          yPercent: -4,
          ease: "power1.inOut",
        },
        0
      )
        .to(
          dims[0],
          {
            opacity: 0.42,
            ease: "power1.inOut",
          },
          0
        )
        .to(
          cards[1],
          {
            yPercent: 0,
            ease: "power1.inOut",
          },
          0
        );

      // Étape 2 : Arrivée de la Carte 2 au-dessus de la Carte 1
      tl.to(
        cards[0],
        {
          scale: 0.87,
          yPercent: -8,
          ease: "power1.inOut",
        },
        1
      )
        .to(
          dims[0],
          {
            opacity: 0.65,
            ease: "power1.inOut",
          },
          1
        )
        .to(
          cards[1],
          {
            scale: 0.93,
            yPercent: -4,
            ease: "power1.inOut",
          },
          1
        )
        .to(
          dims[1],
          {
            opacity: 0.42,
            ease: "power1.inOut",
          },
          1
        )
        .to(
          cards[2],
          {
            yPercent: 0,
            ease: "power1.inOut",
          },
          1
        );

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    },
    { scope: sectionRef }
  );

  const handleSelectExperience = (expId: "potager" | "terrasse" | "salon") => {
    setSelectedExperience(expId);
    openReservation();
  };

  return (
    <section
      ref={sectionRef}
      id="carte"
      aria-label="Trilogies gastronomiques d'exception"
      className="relative w-full h-screen min-h-[700px] max-h-[1080px] bg-[#F9F8F5] text-[#1B3B2B] flex flex-col justify-between py-6 sm:py-8 lg:py-10 px-4 sm:px-8 lg:px-14 select-none overflow-hidden"
    >
      {/* Vidéo d'ambiance en coulisses (préparation & dressage) en fond de la pile de cartes : mix-blend-multiply pour rester pleinement visible sur le fond clair, sans opacité plate qui la délaverait */}
      <video
        aria-hidden="true"
        autoPlay
        loop
        muted
        playsInline
        disablePictureInPicture
        preload="none"
        className="pointer-events-none transform-gpu absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-90 motion-reduce:hidden"
      >
        <source src="/videos/preparation-signature.mp4" type="video/mp4" />
      </video>

      {/* Texture minérale intégrée */}
      <div
        className="pointer-events-none absolute inset-0 bg-organic-noise opacity-25 mix-blend-multiply"
        aria-hidden="true"
      />

      {/* 1. EN-TÊTE FIXE DU STAGE AVEC NAVIGATION DES TRILOGIES */}
      <div className="relative z-20 w-full max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 pb-4 border-b border-[#D4AF37]/25">
        <div>
          <div className="inline-flex items-center gap-2.5 mb-1.5">
            <span className="w-6 h-[1.5px] bg-[#D4AF37]" />
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.32em] text-[#B89326] font-sans font-semibold">
              L&apos;Harmonie des Terroirs
            </span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#1B3B2B] font-normal tracking-tight">
            Les Trilogies Gastronomiques
          </h2>
        </div>

        {/* HUD indicateur de carte active (01 / 02 / 03) */}
        <div className="flex items-center gap-4 self-end sm:self-auto">
          <div className="flex items-center gap-2">
            {wallBlocks.map((b, idx) => (
              <span
                key={b.id}
                className={`text-[10px] sm:text-xs uppercase tracking-widest font-sans font-medium px-2.5 py-1 rounded-full transition-all duration-300 ${
                  activeIndex === idx
                    ? "bg-[#1B3B2B] text-[#D4AF37] shadow-sm"
                    : "text-[#1B3B2B]/40 hover:text-[#1B3B2B]"
                }`}
              >
                {b.number}
              </span>
            ))}
          </div>

          <div className="h-4 w-[1px] bg-[#D4AF37]/30" />

          <span className="font-serif text-sm sm:text-base text-[#B89326] tracking-wider">
            0{activeIndex + 1} / 03
          </span>
        </div>
      </div>

      {/* 2. STAGE CENTRAL DES CARTES EMPILLÉES (STICKY CARD STACK) */}
      <div
        ref={cardsContainerRef}
        className="relative z-10 w-full max-w-5xl mx-auto flex-1 flex items-center justify-center my-3 sm:my-5"
      >
        {wallBlocks.map((block, index) => {
          return (
            <div
              key={block.id}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              className="absolute w-full h-full max-h-[500px] sm:max-h-[520px] lg:max-h-[550px] bg-[#F9F8F5] rounded-3xl border border-[#D4AF37]/40 shadow-[0_25px_70px_rgba(27,59,43,0.12)] overflow-hidden flex flex-col lg:flex-row will-change-transform"
              style={{ zIndex: index + 1 }}
            >
              {/* Overlay d'assombrissement dynamique au scroll pour profondeur Z */}
              <div
                ref={(el) => {
                  dimRefs.current[index] = el;
                }}
                className="pointer-events-none absolute inset-0 bg-[#0A1610] opacity-0 transition-opacity duration-150 z-30 rounded-3xl"
              />

              {/* Colonne Gauche : Arche Visuelle Haut de Gamme */}
              <div className="lg:w-5/12 h-44 sm:h-56 lg:h-full relative overflow-hidden bg-[#12271C]/5 flex items-center justify-center p-4 sm:p-6 lg:p-8">
                <div className="group relative w-full h-full rounded-t-full rounded-b-2xl overflow-hidden border border-[#D4AF37]/50 shadow-[0_12px_35px_rgba(27,59,43,0.1)] bg-[#12271C]">
                  <Image
                    src={block.image}
                    alt={block.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 420px"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {/* Voile d'ambiance minérale */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#12271C]/60 via-transparent to-transparent opacity-60" />

                  {/* Numéro incrusté en or */}
                  <div className="absolute top-4 left-4 w-9 h-9 rounded-full bg-[#12271C]/80 backdrop-blur-md border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] font-serif text-xs">
                    {block.number}
                  </div>
                </div>
              </div>

              {/* Colonne Droite : Contenu Éditorial & Appel à l'Action */}
              <div className="lg:w-7/12 p-5 sm:p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  {/* Eyebrow & Catégorie */}
                  <div className="flex items-center gap-2.5 text-[10px] sm:text-xs uppercase tracking-[0.28em] text-[#B89326] font-sans font-semibold mb-2">
                    <span>{block.eyebrow}</span>
                    <span className="w-3 h-[1px] bg-[#D4AF37]" />
                    <span className="text-[#1B3B2B]/60">{block.subtitle}</span>
                  </div>

                  {/* Titre majeur Playfair */}
                  <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#1B3B2B] font-normal tracking-tight leading-tight">
                    {block.title}
                  </h3>

                  {/* Récit culinaire */}
                  <p className="mt-3 sm:mt-4 text-xs sm:text-sm lg:text-[15px] text-[#1B3B2B]/80 font-sans font-light leading-relaxed">
                    {block.description}
                  </p>

                  {/* Points d'orgue du menu */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {block.highlights.map((h) => (
                      <span
                        key={h}
                        className="inline-flex items-center gap-1.5 text-[9px] sm:text-[10px] uppercase tracking-wider text-[#1B3B2B]/75 bg-[#1B3B2B]/5 border border-[#D4AF37]/25 px-2.5 py-1 rounded-full font-sans"
                      >
                        <span className="w-1 h-1 rounded-full bg-[#D4AF37]" />
                        {h}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Tarif et CTA d'Expérience */}
                <div className="pt-4 mt-4 border-t border-[#D4AF37]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#B89326] font-sans block">
                      Tarif par Convive
                    </span>
                    <span className="font-serif text-base sm:text-lg text-[#1B3B2B] font-medium">
                      {block.price}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelectExperience(block.id)}
                    className="inline-flex items-center justify-center gap-3 px-6 py-2.5 rounded-full bg-[#1B3B2B] text-[#D4AF37] border border-[#D4AF37]/50 text-xs font-sans uppercase tracking-[0.2em] font-medium hover:bg-[#D4AF37] hover:text-[#12271C] transition-all duration-300 shadow-[0_4px_18px_rgba(27,59,43,0.18)] group cursor-pointer"
                  >
                    <span>Réserver la Trilogie</span>
                    <span className="text-sm transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 3. BAS DU STAGE : REPÈRE D'EXPLORATION & DÉFILEMENT */}
      <div className="relative z-20 w-full max-w-6xl mx-auto flex items-center justify-between pt-3 border-t border-[#D4AF37]/20 text-xs text-[#1B3B2B]/60 font-sans">
        <span className="text-[10px] uppercase tracking-[0.22em] text-[#B89326] font-medium">
          Défilez pour superposer les menus
        </span>

        <Link
          href="#carte-interactive"
          className="text-[10px] uppercase tracking-[0.22em] hover:text-[#D4AF37] transition-colors duration-200 flex items-center gap-1.5"
        >
          <span>Voir la Carte Interactive</span>
          <span>↓</span>
        </Link>
      </div>
    </section>
  );
}
