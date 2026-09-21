"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useReservationStore } from "@/store/reservationStore";

export default function Header() {
  const openReservation = useReservationStore((state) => state.openReservation);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuOverlayRef = useRef<HTMLDivElement>(null);
  const menuItemsRef = useRef<(HTMLAnchorElement | null)[]>([]);
  const menuInfoRef = useRef<HTMLDivElement>(null);

  // Détection du scroll pour transition transparent -> solide / flouté (> 50px)
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Animation GSAP du menu overlay avec cleanup strict
  useEffect(() => {
    if (!menuOverlayRef.current) return;

    // Tuer tout tween en cours sur le menu pour éviter les conflits et fuites mémoire
    gsap.killTweensOf(menuOverlayRef.current);
    const validItems = menuItemsRef.current.filter(Boolean);
    if (validItems.length > 0) gsap.killTweensOf(validItems);
    if (menuInfoRef.current) gsap.killTweensOf(menuInfoRef.current);

    const tl = gsap.timeline();

    if (isMenuOpen) {
      // Bloquer le scroll du body pendant que le menu est ouvert
      document.body.style.overflow = "hidden";

      tl.to(menuOverlayRef.current, {
        autoAlpha: 1,
        duration: 0.45,
        ease: "power3.out",
      });

      if (validItems.length > 0) {
        tl.fromTo(
          validItems,
          { y: 35, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.06,
            ease: "power3.out",
          },
          "-=0.2"
        );
      }

      if (menuInfoRef.current) {
        tl.fromTo(
          menuInfoRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" },
          "-=0.3"
        );
      }
    } else {
      document.body.style.overflow = "";

      tl.to(menuOverlayRef.current, {
        autoAlpha: 0,
        duration: 0.35,
        ease: "power2.inOut",
      });
    }

    return () => {
      tl.kill();
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  // Fermeture sur touche Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isMenuOpen) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  const navLinks = [
    { title: "La Carte & Menus", href: "#carte", subtitle: "Créations & terroirs sublimés" },
    { title: "L'Expérience Alfira", href: "#experience", subtitle: "L'art de recevoir à Abidjan" },
    { title: "Le Chef & Sa Vision", href: "#chef", subtitle: "Philosophie gastronomique" },
    { title: "La Cave & Grands Crus", href: "#cave", subtitle: "Sélection de sommellerie d'exception" },
    { title: "Salons Privés & Réceptions", href: "#privatisation", subtitle: "Moments d'exception sur mesure" },
    { title: "Accès & Contact", href: "#contact", subtitle: "Cocody, Côte d'Ivoire" },
  ];

  return (
    <>
      {/* Header Principal Fixe */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-out ${
          isScrolled
            ? "bg-[#F9F8F5]/90 backdrop-blur-md py-4 border-b border-[#1B3B2B]/10 shadow-[0_4px_24px_rgba(27,59,43,0.03)] text-[#1B3B2B]"
            : "bg-transparent py-6 sm:py-8 text-[#F9F8F5]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 flex items-center justify-between">
          {/* GAUCHE : Bouton Menu Burger */}
          <div className="flex-1 flex items-center justify-start">
            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Ouvrir le menu de navigation"
              className="group flex items-center gap-3.5 py-2 text-current hover:text-[#D4AF37] transition-colors duration-500 focus:outline-none cursor-pointer"
            >
              {/* Icône Burger Vectorielle Minimaliste avec couleur héritée */}
              <div className="flex flex-col justify-center gap-1.5 w-6 h-5">
                <span className="block h-[1.5px] w-6 bg-current group-hover:bg-[#D4AF37] group-hover:w-4 transition-all duration-300 ease-out origin-left" />
                <span className="block h-[1.5px] w-4 bg-current group-hover:bg-[#D4AF37] group-hover:w-6 transition-all duration-300 ease-out" />
                <span className="block h-[1.5px] w-5 bg-current group-hover:bg-[#D4AF37] transition-all duration-300 ease-out" />
              </div>
              <span className="text-xs uppercase tracking-[0.25em] font-medium font-sans hidden sm:inline-block">
                Menu
              </span>
            </button>
          </div>

          {/* CENTRE : Logo Emblématique "La Villa Alfira" */}
          <div className="flex-none text-center">
            <Link
              href="/"
              className="group flex flex-col items-center justify-center focus:outline-none text-current transition-colors duration-500"
            >
              {/* Emblème monogramme vectoriel minimaliste */}
              <svg
                width="28"
                height="18"
                viewBox="0 0 28 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="mb-1 text-[#D4AF37] transition-transform duration-500 group-hover:scale-105"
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
              <span className="font-serif text-xl sm:text-2xl lg:text-3xl tracking-[0.22em] font-normal leading-tight text-current">
                LA VILLA ALFIRA
              </span>
              <span
                className={`text-[8px] sm:text-[9px] uppercase tracking-[0.35em] font-sans mt-0.5 group-hover:text-[#D4AF37] transition-colors duration-500 ${
                  isScrolled ? "text-[#1B3B2B]/70" : "text-[#F9F8F5]/80"
                }`}
              >
                Haute Gastronomie • Abidjan
              </span>
            </Link>
          </div>

          {/* DROITE : Bouton CTA "Réserver" avec accent Or champagne */}
          <div className="flex-1 flex items-center justify-end">
            <button
              type="button"
              onClick={() => openReservation()}
              className={`relative inline-flex items-center justify-center px-5 sm:px-6 py-2.5 sm:py-3 text-xs uppercase tracking-[0.22em] font-medium font-sans border border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#12271C] transition-all duration-500 ease-out group overflow-hidden cursor-pointer ${
                isScrolled
                  ? "text-[#1B3B2B] bg-[#D4AF37]/10 shadow-[0_2px_12px_rgba(212,175,55,0.12)]"
                  : "text-[#F9F8F5] bg-[#D4AF37]/20 shadow-[0_2px_16px_rgba(212,175,55,0.25)]"
              }`}
            >
              <span className="relative z-10 flex items-center gap-2">
                <span>Réserver</span>
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                >
                  <path
                    d="M2.5 6H9.5M9.5 6L6.5 3M9.5 6L6.5 9"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Menu Plein Écran Overlay Premium (GSAP Animated) */}
      <div
        ref={menuOverlayRef}
        aria-hidden={!isMenuOpen}
        className="fixed inset-0 z-50 bg-[#12271C] text-[#F9F8F5] opacity-0 invisible flex flex-col justify-between overflow-y-auto"
      >
        {/* Barre Supérieure du Menu Overlay */}
        <div className="max-w-7xl w-full mx-auto px-6 sm:px-10 py-6 sm:py-8 flex items-center justify-between border-b border-[#D4AF37]/20">
          <div className="flex items-center gap-3">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-sans">
              Navigation
            </span>
          </div>

          {/* Logo Minimaliste dans le Menu */}
          <div className="text-center">
            <span className="font-serif text-lg tracking-[0.25em] text-[#F9F8F5]">
              LA VILLA ALFIRA
            </span>
          </div>

          {/* Bouton Fermer */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(false)}
            aria-label="Fermer le menu"
            className="group flex items-center gap-2.5 text-[#F9F8F5] hover:text-[#D4AF37] transition-colors duration-300 focus:outline-none"
          >
            <span className="text-xs uppercase tracking-[0.25em] font-sans hidden sm:inline-block">
              Fermer
            </span>
            <div className="w-8 h-8 rounded-full border border-[#D4AF37]/40 flex items-center justify-center group-hover:border-[#D4AF37] group-hover:rotate-90 transition-all duration-300">
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M3 3L11 11M11 3L3 11"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </button>
        </div>

        {/* Corps Central du Menu */}
        <div className="max-w-5xl w-full mx-auto px-6 sm:px-10 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center flex-grow">
          {/* Colonne Navigation Principale */}
          <nav className="lg:col-span-8 flex flex-col space-y-4 sm:space-y-6">
            {navLinks.map((link, idx) => (
              <a
                key={link.title}
                ref={(el) => {
                  menuItemsRef.current[idx] = el;
                }}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="group flex items-baseline justify-between border-b border-white/10 pb-3 hover:border-[#D4AF37]/50 transition-colors duration-300"
              >
                <div className="flex items-baseline gap-4">
                  <span className="text-xs font-sans text-[#D4AF37]/70 tracking-widest">
                    0{idx + 1}
                  </span>
                  <span className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#F9F8F5] group-hover:text-[#D4AF37] group-hover:translate-x-2 transition-all duration-300">
                    {link.title}
                  </span>
                </div>
                <span className="text-[11px] font-sans text-white/50 tracking-wider hidden md:inline-block group-hover:text-white/80 transition-colors duration-300">
                  {link.subtitle}
                </span>
              </a>
            ))}
          </nav>

          {/* Colonne Informations & Réservation */}
          <div
            ref={menuInfoRef}
            className="lg:col-span-4 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#D4AF37]/20 pt-8 lg:pt-0 lg:pl-10 space-y-8"
          >
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] mb-2 font-sans">
                Horaires de Service
              </p>
              <p className="text-sm font-light text-white/80 leading-relaxed font-sans">
                Mardi — Dimanche
                <br />
                Déjeuner : 12h00 — 15h00
                <br />
                Dîner : 19h30 — 23h30
                <br />
                <span className="text-[#D4AF37]/80 text-xs">Fermé le Lundi</span>
              </p>
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] mb-2 font-sans">
                Adresse & Contact
              </p>
              <p className="text-sm font-light text-white/80 leading-relaxed font-sans">
                Rue des Jardins, Cocody
                <br />
                Abidjan, Côte d&apos;Ivoire
                <br />
                <a
                  href="tel:+2250700000000"
                  className="text-white hover:text-[#D4AF37] transition-colors mt-1 inline-block"
                >
                  +225 27 22 00 00 00
                </a>
                <br />
                <a
                  href="mailto:contact@lavilla-alfira.com"
                  className="text-xs text-white/60 hover:text-[#D4AF37] transition-colors"
                >
                  contact@lavilla-alfira.com
                </a>
              </p>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  setIsMenuOpen(false);
                  openReservation();
                }}
                className="w-full inline-flex items-center justify-center py-3.5 px-6 bg-[#D4AF37] text-[#12271C] font-sans text-xs uppercase tracking-[0.25em] font-semibold hover:bg-[#EAD77B] transition-colors duration-300 cursor-pointer"
              >
                Réserver une table
              </button>
            </div>
          </div>
        </div>

        {/* Pied du Menu Overlay */}
        <div className="max-w-7xl w-full mx-auto px-6 sm:px-10 py-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-[11px] text-white/40 font-sans tracking-wider">
          <span>LA VILLA ALFIRA — EXPÉRIENCE CULINAIRE D&apos;EXCEPTION</span>
          <span className="mt-2 sm:mt-0">ABIDJAN, CÔTE D&apos;IVOIRE</span>
        </div>
      </div>
    </>
  );
}
