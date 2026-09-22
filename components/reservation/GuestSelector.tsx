"use client";

import React, { useRef, useMemo } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

interface GuestSelectorProps {
  value: number;
  onChange: (count: number) => void;
}

export default function GuestSelector({ value, onChange }: GuestSelectorProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prevCount = useRef(value);

  // Calcul mathématique des segments équitables du cercle
  const segments = useMemo(() => {
    const count = Math.max(1, Math.min(8, value));
    const cx = 130;
    const cy = 130;
    const R = 105; // Rayon extérieur
    const r = 68; // Rayon intérieur

    if (count === 1) {
      // Cercle complet continu avec liseré d'orfèvre
      return [
        {
          id: "seg-0",
          d: `M ${cx} ${cy - R} A ${R} ${R} 0 1 1 ${cx - 0.01} ${cy - R} L ${cx - 0.01} ${cy - r} A ${r} ${r} 0 1 0 ${cx} ${cy - r} Z`,
        },
      ];
    }

    const angleStep = (2 * Math.PI) / count;
    const gap = 0.06; // Espacement angulaire entre les parts

    return Array.from({ length: count }, (_, i) => {
      const a1 = angleStep * i - Math.PI / 2 + gap / 2;
      const a2 = angleStep * (i + 1) - Math.PI / 2 - gap / 2;

      const x1 = cx + R * Math.cos(a1);
      const y1 = cy + R * Math.sin(a1);
      const x2 = cx + R * Math.cos(a2);
      const y2 = cy + R * Math.sin(a2);
      const x3 = cx + r * Math.cos(a2);
      const y3 = cy + r * Math.sin(a2);
      const x4 = cx + r * Math.cos(a1);
      const y4 = cy + r * Math.sin(a1);

      const largeArc = a2 - a1 > Math.PI ? 1 : 0;

      return {
        id: `seg-${i}`,
        d: `M ${x1} ${y1} A ${R} ${R} 0 ${largeArc} 1 ${x2} ${y2} L ${x3} ${y3} A ${r} ${r} 0 ${largeArc} 0 ${x4} ${y4} Z`,
      };
    });
  }, [value]);

  // Transition élastique GSAP lors de la reconfiguration géométrique
  useGSAP(
    () => {
      const segs = containerRef.current?.querySelectorAll(".guest-segment");
      if (segs && segs.length > 0) {
        gsap.fromTo(
          segs,
          {
            scale: 0.85,
            opacity: 0,
            transformOrigin: "130px 130px",
          },
          {
            scale: 1,
            opacity: 1,
            duration: 0.65,
            stagger: 0.04,
            ease: "elastic.out(1, 0.45)",
          }
        );
      }

      // Battement délicat sur le chiffre central
      const numberEl = containerRef.current?.querySelector(".guest-count-number");
      if (numberEl && prevCount.current !== value) {
        gsap.fromTo(
          numberEl,
          { scale: 0.7, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(2)" }
        );
      }
      prevCount.current = value;
    },
    { dependencies: [value], scope: containerRef }
  );

  const ambianceLabel = useMemo(() => {
    if (value === 1) return "Table Solitaire Confidentielle";
    if (value === 2) return "Duo Romantique & Intimiste";
    if (value <= 4) return "Carré des Gourmets";
    return "Grande Table du Potager";
  }, [value]);

  return (
    <div ref={containerRef} className="flex flex-col items-center select-none">
      <div className="text-center mb-4">
        <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-sans font-medium block">
          Nombre de Convives
        </span>
        <span className="text-xs text-[#F9F8F5]/60 font-sans mt-0.5 block">
          {ambianceLabel}
        </span>
      </div>

      {/* Roue géométrique SVG animée */}
      <div className="relative w-44 h-44 sm:w-52 sm:h-52 flex items-center justify-center">
        <svg
          viewBox="0 0 260 260"
          className="w-full h-full filter drop-shadow-[0_8px_20px_rgba(212,175,55,0.15)]"
          aria-hidden="true"
        >
          {/* Cercle guide discret en arrière-plan */}
          <circle
            cx="130"
            cy="130"
            r="105"
            fill="none"
            stroke="rgba(212, 175, 55, 0.12)"
            strokeWidth="1"
            strokeDasharray="4 4"
          />

          {/* Segments géométriques dorés */}
          <g>
            {segments.map((seg, idx) => (
              <path
                key={seg.id}
                d={seg.d}
                className="guest-segment fill-[#D4AF37] hover:fill-[#E5C158] transition-colors duration-200 cursor-pointer"
                stroke="#12271C"
                strokeWidth="2.5"
                onClick={() => onChange(idx + 1)}
              />
            ))}
          </g>
        </svg>

        {/* Noyau central émeraude affichant le nombre de personnes */}
        <div className="absolute inset-0 m-auto w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#12271C] border border-[#D4AF37]/50 shadow-[0_4px_24px_rgba(0,0,0,0.4)] flex flex-col items-center justify-center pointer-events-none">
          <span className="guest-count-number font-serif text-2xl sm:text-3xl text-[#F9F8F5] font-normal leading-none">
            {value}
          </span>
          <span className="text-[8px] sm:text-[9px] uppercase tracking-[0.22em] text-[#D4AF37] font-sans mt-1">
            {value === 1 ? "Personne" : "Personnes"}
          </span>
        </div>
      </div>

      {/* Sélecteur de boutons rapides (1 à 8) */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mt-3.5">
        {Array.from({ length: 8 }, (_, i) => i + 1).map((num) => {
          const isSelected = num === value;
          return (
            <button
              key={num}
              type="button"
              onClick={() => onChange(num)}
              className={`w-11 h-11 rounded-full text-xs font-sans transition-all duration-300 flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#12271C] ${
                isSelected
                  ? "bg-[#D4AF37] text-[#12271C] font-semibold scale-110 shadow-[0_0_12px_rgba(212,175,55,0.4)]"
                  : "bg-[#1B3B2B]/60 text-[#F9F8F5]/80 hover:bg-[#D4AF37]/20 hover:text-[#D4AF37] border border-[#D4AF37]/20"
              }`}
              aria-label={`${num} convives`}
            >
              {num}
            </button>
          );
        })}
      </div>
    </div>
  );
}
