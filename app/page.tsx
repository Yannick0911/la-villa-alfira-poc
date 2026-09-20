import React from "react";

export default function Home() {
  return (
    <div className="pt-36 sm:pt-44 pb-28 px-6 sm:px-10 max-w-7xl mx-auto min-h-[140vh] flex flex-col justify-start">
      {/* Zone d'espacement et indicateur visuel de base pour tester le scroll du shell */}
      <div className="max-w-3xl border-l-2 border-[#D4AF37]/60 pl-6 sm:pl-8 py-4 my-12">
        <span className="text-[11px] uppercase tracking-[0.35em] text-[#D4AF37] font-sans font-medium">
          Socle & Shell Global Actif
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1B3B2B] font-normal tracking-wide mt-3 leading-snug">
          La Villa Alfira
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#1B3B2B]/80 font-sans font-light leading-relaxed">
          Le layout global (Header fixe avec menu burger animé, typographies Playfair Display &amp; Inter, palette Écru/Émeraude/Or, texture organique minérale et Footer complet) est en place. Faites défiler la page pour tester la transition du Header.
        </p>
      </div>

      {/* Espacement suffisant pour visualiser la transition fluide du Header au scroll */}
      <div className="mt-20 border border-dashed border-[#1B3B2B]/15 rounded-sm p-12 text-center text-xs tracking-widest uppercase text-[#1B3B2B]/40 font-sans">
        Zone réservée pour le Hero &amp; modules de l&apos;étape suivante (faire défiler vers le bas pour tester le Header et Footer)
      </div>
    </div>
  );
}
