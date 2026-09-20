"use client";

import React from "react";
import Link from "next/link";
import { useReservationStore } from "@/store/reservationStore";

export default function Footer() {
  const openReservation = useReservationStore((state) => state.openReservation);

  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="relative bg-[#12271C] text-[#F9F8F5] pt-20 pb-12 border-t border-[#D4AF37]/20 overflow-hidden">
      {/* Texture subtile en arrière-plan */}
      <div className="absolute inset-0 bg-organic-noise opacity-20 pointer-events-none" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-10">
        {/* En-tête du Footer avec Logo & Devise */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between border-b border-white/10 pb-12 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <svg
                width="24"
                height="16"
                viewBox="0 0 28 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-[#D4AF37]"
                aria-hidden="true"
              >
                <path
                  d="M14 1L18 8L14 15L10 8L14 1Z"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="14" cy="8" r="1.5" fill="currentColor" />
                <line x1="2" y1="8" x2="8" y2="8" stroke="currentColor" strokeWidth="0.8" />
                <line x1="20" y1="8" x2="26" y2="8" stroke="currentColor" strokeWidth="0.8" />
              </svg>
              <span className="text-[10px] uppercase tracking-[0.35em] text-[#D4AF37] font-sans">
                Haute Gastronomie
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-[0.18em] text-[#F9F8F5] font-normal">
              LA VILLA ALFIRA
            </h2>
            <p className="mt-3 text-sm text-white/70 max-w-md font-light font-sans leading-relaxed">
              Une escale gastronomique d&apos;exception au cœur d&apos;Abidjan, où la richesse des terroirs africains s&apos;exprime à travers l&apos;art de la grande cuisine contemporaine.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <button
              type="button"
              onClick={openReservation}
              className="inline-flex items-center justify-center px-7 py-3.5 bg-[#D4AF37] text-[#12271C] text-xs uppercase tracking-[0.25em] font-semibold font-sans hover:bg-[#EAD77B] transition-all duration-300 shadow-[0_4px_16px_rgba(212,175,55,0.2)] cursor-pointer"
            >
              Réserver une table
            </button>
          </div>
        </div>

        {/* Grille des liens du Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 py-16 border-b border-white/10 font-sans text-sm">
          {/* Colonne 1 : Navigation */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-medium mb-6">
              Navigation
            </h3>
            <ul className="space-y-3.5">
              <li>
                <Link
                  href="#carte"
                  className="text-white/70 hover:text-[#D4AF37] transition-colors duration-200"
                >
                  La Carte &amp; Menus
                </Link>
              </li>
              <li>
                <Link
                  href="#experience"
                  className="text-white/70 hover:text-[#D4AF37] transition-colors duration-200"
                >
                  L&apos;Expérience Culinaire
                </Link>
              </li>
              <li>
                <Link
                  href="#chef"
                  className="text-white/70 hover:text-[#D4AF37] transition-colors duration-200"
                >
                  Le Chef &amp; La Maison
                </Link>
              </li>
              <li>
                <Link
                  href="#cave"
                  className="text-white/70 hover:text-[#D4AF37] transition-colors duration-200"
                >
                  La Cave &amp; Grands Crus
                </Link>
              </li>
              <li>
                <Link
                  href="#privatisation"
                  className="text-white/70 hover:text-[#D4AF37] transition-colors duration-200"
                >
                  Salons Privés &amp; Événements
                </Link>
              </li>
            </ul>
          </div>

          {/* Colonne 2 : Horaires */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-medium mb-6">
              Horaires de Service
            </h3>
            <div className="space-y-4 text-white/70 font-light">
              <div>
                <p className="text-white font-normal text-xs uppercase tracking-wider mb-1">
                  Mardi au Dimanche
                </p>
                <p>Déjeuner : 12h00 — 15h00</p>
                <p>Dîner : 19h30 — 23h30</p>
              </div>
              <div className="pt-2">
                <p className="text-[#D4AF37] text-xs font-normal">
                  Fermeture hebdomadaire le Lundi
                </p>
              </div>
            </div>
          </div>

          {/* Colonne 3 : Contact & Localisation */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-medium mb-6">
              Contact &amp; Accès
            </h3>
            <address className="not-italic space-y-3 text-white/70 font-light">
              <p>Rue des Jardins, Cocody</p>
              <p>Abidjan, Côte d&apos;Ivoire</p>
              <div className="pt-2 space-y-1.5">
                <p>
                  <a
                    href="tel:+2252722000000"
                    className="hover:text-[#D4AF37] transition-colors"
                  >
                    +225 27 22 00 00 00
                  </a>
                </p>
                <p>
                  <a
                    href="mailto:contact@lavilla-alfira.com"
                    className="hover:text-[#D4AF37] transition-colors text-xs"
                  >
                    contact@lavilla-alfira.com
                  </a>
                </p>
              </div>
            </address>
          </div>

          {/* Colonne 4 : Protocole & Conciergerie */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-medium mb-6">
              Protocole de Réception
            </h3>
            <div className="space-y-3.5 text-white/70 font-light text-xs leading-relaxed">
              <p>
                <strong className="text-white font-medium">Dress Code :</strong> Tenue soignée et élégante exigée.
              </p>
              <p>
                <strong className="text-white font-medium">Salons Privés :</strong> Réservation dédiée auprès de notre conciergerie 48h à l&apos;avance.
              </p>
              <p>
                <strong className="text-white font-medium">Service Voiturier :</strong> Disponible dès votre arrivée.
              </p>
            </div>
          </div>
        </div>

        {/* Ligne Inférieure : Copyright, Bouton Retour Haut & Mentions Légales */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-white/40 font-sans tracking-wider gap-6">
          <p>© 2026 La Villa Alfira. Tous droits réservés.</p>

          {/* Bouton Retour en haut interactif avec double flèche roulante (Awwwards Roll-up) */}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Remonter en haut de la page"
            className="group flex items-center gap-3 px-5 py-2.5 rounded-full border border-[#D4AF37]/30 hover:border-[#D4AF37] bg-[#1B3B2B]/40 hover:bg-[#1B3B2B] text-[#D4AF37] transition-all duration-400 cursor-pointer"
          >
            <span className="text-[10px] uppercase tracking-[0.25em] font-medium transition-colors duration-300 group-hover:text-[#F9F8F5]">
              Haut de page
            </span>
            <div className="w-4 h-4 overflow-hidden relative flex flex-col justify-start items-center">
              <span className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-1/2">
                {/* Flèche 1 (visible initialement) */}
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-3 h-3 my-0.5"
                  aria-hidden="true"
                >
                  <path
                    d="M6 9.5V2.5M6 2.5L2.5 6M6 2.5L9.5 6"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {/* Flèche 2 (arrive par le bas au survol) */}
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-3 h-3 my-0.5 text-[#F9F8F5]"
                  aria-hidden="true"
                >
                  <path
                    d="M6 9.5V2.5M6 2.5L2.5 6M6 2.5L9.5 6"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </div>
          </button>

          <div className="flex items-center space-x-6">
            <Link href="#mentions" className="hover:text-white/70 transition-colors">
              Mentions Légales
            </Link>
            <span className="text-white/20">•</span>
            <Link href="#confidentialite" className="hover:text-white/70 transition-colors">
              Politique de Confidentialité
            </Link>
            <span className="text-white/20">•</span>
            <Link href="#cookies" className="hover:text-white/70 transition-colors">
              Gestion des Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
