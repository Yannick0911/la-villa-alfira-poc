import React from "react";

interface MarqueeProps {
  text?: string;
  className?: string;
}

export default function Marquee({
  text = "HAUTE GASTRONOMIE AFRO-FUSION • DE LA TERRE À L'ASSIETTE • COCODY II PLATEAUX • SAVEURS RAFFINÉES & TERROIRS SUBLIMÉS • ",
  className = "",
}: MarqueeProps) {
  // Répéter le texte pour assurer un flux continu et homogène
  const content = (
    <div className="flex items-center space-x-8 px-4">
      <span className="font-serif text-sm sm:text-base tracking-[0.28em] uppercase text-[#1B3B2B] font-normal">
        {text}
      </span>
      {/* Séparateur vectoriel losange or champagne */}
      <svg
        width="8"
        height="8"
        viewBox="0 0 8 8"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-[#D4AF37] flex-shrink-0"
        aria-hidden="true"
      >
        <path d="M4 0L7 4L4 8L1 4L4 0Z" fill="currentColor" />
      </svg>
      <span className="font-serif text-sm sm:text-base tracking-[0.28em] uppercase text-[#1B3B2B] font-normal">
        {text}
      </span>
      <svg
        width="8"
        height="8"
        viewBox="0 0 8 8"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-[#D4AF37] flex-shrink-0"
        aria-hidden="true"
      >
        <path d="M4 0L7 4L4 8L1 4L4 0Z" fill="currentColor" />
      </svg>
    </div>
  );

  return (
    <div
      role="region"
      aria-label="Bandeau d'information défilant"
      className={`relative w-full overflow-hidden bg-[#F0EDE6] border-y border-[#D4AF37]/35 py-4 sm:py-5 select-none ${className}`}
    >
      <div className="animate-marquee-track">
        {content}
        <div aria-hidden="true" className="flex items-center">
          {content}
        </div>
      </div>
    </div>
  );
}
