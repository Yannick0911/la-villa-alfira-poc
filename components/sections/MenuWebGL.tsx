"use client";

import React, { useState, useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useReservationStore } from "@/store/reservationStore";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

// Chargement dynamique du Canvas R3F avec ssr: false pour éviter les erreurs d'hydratation
const Scene = dynamic(() => import("@/components/webgl/Scene"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center opacity-40">
      <div className="w-10 h-10 rounded-full border border-[#D4AF37]/30 border-t-[#D4AF37] animate-spin" />
    </div>
  ),
});

interface Dish {
  id: string;
  number: string;
  name: string;
  category: string;
  description: string;
  price: string;
  image: string;
}

const dishes: Dish[] = [
  {
    id: "attieke-truffe",
    number: "01",
    name: "L'Attiéké à la Truffe & Cacao de Divo",
    category: "Signature Végétale & Forêt",
    description:
      "Attiéké croustillant toasté aux fèves de cacao de Divo, lamelles de truffe d'Afrique et beurre noisette infusé au thym du potager.",
    price: "28 000 FCFA",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=75&w=800",
  },
  {
    id: "langouste-braisee",
    number: "02",
    name: "La Langouste Royale au Rhum de Man",
    category: "Pêche Côtière de Grand-Bassam",
    description:
      "Chair nacrée saisie sur braises d'acajou, nage réduite au combava, piment doux confit et tombée de jeunes pousses.",
    price: "42 000 FCFA",
    image:
      "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&q=75&w=800",
  },
  {
    id: "pigeonneau-combava",
    number: "03",
    name: "Le Pigeonneau aux Feuilles de Manioc",
    category: "Terroirs & Haute Volaille",
    description:
      "Filets rôtis rosés, ballotine aux feuilles de manioc douces, jus court corsé au poivre sauvage de Likouala.",
    price: "35 000 FCFA",
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=75&w=800",
  },
  {
    id: "merou-selim",
    number: "04",
    name: "Le Mérou Blanc aux Baies de Selim",
    category: "Ligne Côtière Durable",
    description:
      "Pavé laqué à l'huile vierge de palme rouge clarifiée, émulsion de fleurs de gombo et crumble de maïs blanc.",
    price: "32 000 FCFA",
    image:
      "https://images.unsplash.com/photo-1579027989536-b7b1f875659b?auto=format&fit=crop&q=75&w=800",
  },
  {
    id: "sphere-cacao",
    number: "05",
    name: "La Sphère Cacao & Poivre Fumé",
    category: "Épilogue Sucré & Or Champagne",
    description:
      "Coque chocolat noir 72% de plantation, ganache montée vanille de Man, gelée acidulée au bissap sauvage et éclats d'or.",
    price: "22 000 FCFA",
    image:
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=75&w=800",
  },
];

export default function MenuWebGL() {
  const openReservation = useReservationStore((state) => state.openReservation);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const sectionRef = useRef<HTMLElement>(null);
  const menuContainerRef = useRef<HTMLDivElement>(null);

  // IntersectionObserver pour n'exécuter Three.js que lorsque la section est dans ou proche de la vue
  React.useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof window === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { rootMargin: "350px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useGSAP(
    () => {
      // Animation d'apparition des lignes de plats au scroll avec cleanup strict
      if (menuContainerRef.current) {
        const rows = menuContainerRef.current.querySelectorAll(".dish-row");
        const anim = gsap.fromTo(
          rows,
          { y: 35, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: menuContainerRef.current,
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          }
        );

        return () => {
          anim.scrollTrigger?.kill();
          anim.kill();
        };
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="carte-interactive"
      aria-label="Carte Gastronomique Interactive WebGL"
      className="relative bg-[#F9F8F5] text-[#1B3B2B] py-28 sm:py-36 lg:py-44 overflow-hidden border-t border-[#D4AF37]/25"
    >
      {/* Canvas R3F en arrière-plan avec shader de distorsion liquide */}
      <div className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center lg:justify-end lg:pr-16 xl:pr-28 overflow-hidden">
        <div className="relative w-[340px] sm:w-[440px] lg:w-[500px] xl:w-[560px] aspect-[3/4] opacity-80 lg:opacity-90 transition-transform duration-700">
          {/* Liseré architectural or champagne entourant le Canvas */}
          <div
            className="absolute -inset-3 sm:-inset-4 rounded-t-full border border-[#D4AF37]/35 pointer-events-none transition-colors duration-500"
            aria-hidden="true"
          />

          {/* Rendu WebGL de l'image distordue avec pause hors écran et préchargement */}
          <div className="w-full h-full rounded-t-full overflow-hidden shadow-[0_30px_70px_rgba(27,59,43,0.18)]">
            <Scene
              activeImageUrl={dishes[activeIndex].image}
              allImageUrls={dishes.map((d) => d.image)}
              isHovered={isHovered}
              isVisible={isVisible}
            />
          </div>

          {/* Étiquette discrète de l'œuvre gastronomique en cours de visualisation */}
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-[#12271C] text-[#D4AF37] px-4 py-1.5 rounded-full text-[9px] sm:text-[10px] uppercase tracking-[0.25em] font-sans font-medium whitespace-nowrap shadow-lg border border-[#D4AF37]/30">
            {dishes[activeIndex].category}
          </div>
        </div>
      </div>

      {/* Contenu HTML interactif au premier plan */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        {/* En-tête de section */}
        <div className="max-w-2xl mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-8 h-[1px] bg-[#D4AF37]" />
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.32em] text-[#D4AF37] font-sans font-medium">
              Expérience Sensorielle Interactive
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1B3B2B] tracking-tight leading-tight">
            La Carte Gastronomique
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#1B3B2B]/75 font-sans font-light leading-relaxed">
            Survolez les créations du Chef pour matérialiser leur composition par distorsion liquide WebGL.
          </p>
        </div>

        {/* Liste interactive des plats */}
        <div
          ref={menuContainerRef}
          className="max-w-xl lg:max-w-2xl divide-y divide-[#D4AF37]/30 border-y border-[#D4AF37]/30"
          onMouseLeave={() => setIsHovered(false)}
        >
          {dishes.map((dish, index) => {
            const isCurrent = activeIndex === index;

            return (
              <div
                key={dish.id}
                className="dish-row group relative py-6 sm:py-8 transition-colors duration-300 hover:bg-[#F0EDE6]/50 cursor-pointer"
                onMouseEnter={() => {
                  setActiveIndex(index);
                  setIsHovered(true);
                }}
                role="button"
                tabIndex={0}
                onFocus={() => {
                  setActiveIndex(index);
                  setIsHovered(true);
                }}
                aria-label={`${dish.name} - ${dish.price}`}
              >
                <div className="flex items-baseline justify-between gap-4">
                  {/* Numéro & Nom du plat */}
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span
                      className={`text-xs sm:text-sm font-sans tracking-widest transition-colors duration-300 ${
                        isCurrent && isHovered
                          ? "text-[#D4AF37] font-semibold"
                          : "text-[#D4AF37]/70 font-normal"
                      }`}
                    >
                      {dish.number}
                    </span>

                    <div>
                      <h3
                        className={`font-serif text-xl sm:text-2xl lg:text-[1.75rem] font-normal leading-snug transition-all duration-300 ${
                          isCurrent && isHovered
                            ? "text-[#1B3B2B] translate-x-2"
                            : "text-[#1B3B2B]/90"
                        }`}
                      >
                        <span className="blueprint-line-hover">{dish.name}</span>
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-[#1B3B2B]/70 font-sans font-light leading-relaxed max-w-lg transition-opacity duration-300">
                        {dish.description}
                      </p>
                    </div>
                  </div>

                  {/* Tarif du plat & flèche indicatrice */}
                  <div className="flex-shrink-0 text-right">
                    <span className="font-sans text-xs sm:text-sm tracking-wider uppercase text-[#1B3B2B] font-medium block">
                      {dish.price}
                    </span>
                    <span
                      className={`inline-block mt-1 text-[10px] uppercase tracking-widest font-sans transition-opacity duration-300 ${
                        isCurrent && isHovered ? "opacity-100 text-[#D4AF37]" : "opacity-0"
                      }`}
                    >
                      Visualiser ✦
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pied de carte avec CTA vers la réservation */}
        <div className="mt-14 sm:mt-18 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-6 border-t border-[#D4AF37]/20 max-w-xl lg:max-w-2xl">
          <p className="text-xs text-[#1B3B2B]/60 font-sans uppercase tracking-wider">
            Accord Mets & Vins Rares disponible sur demande
          </p>

          <button
            type="button"
            onClick={openReservation}
            className="group inline-flex items-center gap-3 text-xs uppercase tracking-[0.25em] font-sans font-medium text-[#1B3B2B] hover:text-[#D4AF37] transition-colors duration-300 cursor-pointer"
          >
            <span className="blueprint-line-hover">Réserver pour cette expérience</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 119.9 51.4"
              className="w-8 h-2.5 text-current transition-transform duration-300 group-hover:translate-x-2"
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
          </button>
        </div>
      </div>
    </section>
  );
}
