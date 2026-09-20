"use client";

import React from "react";

export default function TerroirTexture() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none transform-gpu"
    >
      {/* 1. Grain tactile "Terre Crue / Papier d'Art" ultra-léger */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.035] mix-blend-multiply"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="terroirNoise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.65"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.11   0 0 0 0 0.23   0 0 0 0 0.17  0 0 0 1 0"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#terroirNoise)" />
      </svg>

      {/* 2. Courbes topographiques du domaine (Lignes géologiques or champagne) */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full opacity-[0.028] mix-blend-multiply"
        fill="none"
        stroke="#D4AF37"
        strokeWidth="1.2"
        strokeDasharray="4 6"
      >
        {/* Lignes topographiques sinueuses évoquant les terrasses du potager */}
        <path d="M-100,180 C320,120 540,290 890,210 C1180,140 1340,320 1600,260" />
        <path d="M-100,280 C260,220 620,380 960,310 C1240,250 1420,410 1600,370" />
        <path d="M-100,390 C220,340 580,480 1020,410 C1310,350 1480,520 1600,480" />
        <path d="M-100,520 C340,460 690,620 1090,530 C1380,460 1520,630 1600,590" />
        <path d="M-100,660 C290,610 740,750 1160,670 C1420,610 1560,760 1600,720" />
        <path d="M-100,810 C380,740 820,880 1230,790 C1480,720 1580,860 1600,830" />
      </svg>

      {/* 3. Dégradé minéral de profondeur aux angles */}
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.035),transparent_60%)]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(27,59,43,0.03),transparent_60%)]"
        aria-hidden="true"
      />
    </div>
  );
}
