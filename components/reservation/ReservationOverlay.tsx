"use client";

import React, { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { useReservationStore } from "@/store/reservationStore";
import GuestSelector from "./GuestSelector";
import TimePicker from "./TimePicker";

type ExperienceType = "potager" | "salon" | "terrasse";

interface ExperienceOption {
  id: ExperienceType;
  title: string;
  subtitle: string;
}

const experiences: ExperienceOption[] = [
  {
    id: "potager",
    title: "Table au Potager",
    subtitle: "Sous la tonnelle en pleine nature",
  },
  {
    id: "salon",
    title: "Salon Privé Alfira",
    subtitle: "Intimité feutrée & service majordome",
  },
  {
    id: "terrasse",
    title: "Terrasse d'Eau",
    subtitle: "Reflets apaisants au bord des bassins",
  },
];

export default function ReservationOverlay() {
  const {
    isOpen,
    closeReservation,
    guestCount,
    setGuestCount,
    selectedDate,
    setSelectedDate,
    selectedTime,
    setSelectedTime,
    selectedExperience,
    setSelectedExperience,
  } = useReservationStore();

  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [specialNotes, setSpecialNotes] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const overlayRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const magneticBtnRef = useRef<HTMLButtonElement>(null);

  // Verrouillage du scroll et animations GSAP d'apparition à l'ouverture
  useEffect(() => {
    if (!isOpen) return;

    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("lenis:stop"));
      document.body.style.overflow = "hidden";
    }

    const overlay = overlayRef.current;
    const card = cardRef.current;
    if (!overlay || !card) return;

    // Réinitialiser la position de défilement au sommet à chaque ouverture
    overlay.scrollTop = 0;

    const tl = gsap.timeline();
    tl.fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out" })
      .fromTo(
        card,
        { y: 35, scale: 0.97, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, duration: 0.5, ease: "power3.out" },
        "-=0.15"
      );

    return () => {
      tl.kill();
    };
  }, [isOpen]);

  // Effet de bouton magnétique au survol avec GSAP quickTo
  useEffect(() => {
    const btn = magneticBtnRef.current;
    if (!btn || !isOpen) return;

    const xTo = gsap.quickTo(btn, "x", { duration: 0.3, ease: "power3.out" });
    const yTo = gsap.quickTo(btn, "y", { duration: 0.3, ease: "power3.out" });

    const onMouseMove = (e: MouseEvent) => {
      const rect = btn.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const deltaX = (e.clientX - centerX) * 0.25;
      const deltaY = (e.clientY - centerY) * 0.25;
      xTo(deltaX);
      yTo(deltaY);
    };

    const onMouseLeave = () => {
      xTo(0);
      yTo(0);
    };

    btn.addEventListener("mousemove", onMouseMove);
    btn.addEventListener("mouseleave", onMouseLeave);

    return () => {
      btn.removeEventListener("mousemove", onMouseMove);
      btn.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [isOpen, isSubmitted]);

  // Fermeture animée de l'overlay
  const handleClose = () => {
    const overlay = overlayRef.current;
    const card = cardRef.current;

    if (!overlay || !card) {
      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("lenis:start"));
        document.body.style.overflow = "";
      }
      closeReservation();
      setIsSubmitted(false);
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        if (typeof window !== "undefined") {
          window.dispatchEvent(new CustomEvent("lenis:start"));
          document.body.style.overflow = "";
        }
        closeReservation();
        setIsSubmitted(false);
      },
    });

    tl.to(card, { y: 25, scale: 0.97, opacity: 0, duration: 0.3, ease: "power2.in" })
      .to(overlay, { opacity: 0, duration: 0.2 }, "-=0.1");
  };

  // Soumission avec animation d'implosion magnétique
  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    const btn = magneticBtnRef.current;

    if (btn) {
      // Séquence d'implosion magnétique
      gsap.timeline({
        onComplete: () => {
          setIsSubmitted(true);
        },
      })
        .to(btn, { scale: 0.92, duration: 0.15, ease: "power2.in" })
        .to(btn, { scale: 1.08, filter: "brightness(1.5)", duration: 0.2, ease: "power2.out" })
        .to(btn, { scale: 1, filter: "brightness(1)", duration: 0.2 });
    } else {
      setIsSubmitted(true);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      ref={overlayRef}
      data-lenis-prevent="true"
      role="dialog"
      aria-modal="true"
      aria-label="Portail de Réservation La Villa Alfira"
      className="fixed inset-0 z-[99999] bg-[#0A1610]/92 backdrop-blur-md overflow-y-auto overscroll-contain overlay-scroll p-3 sm:p-6 lg:p-8 flex justify-center items-start"
      style={{ WebkitOverflowScrolling: "touch" }}
    >
      {/* Texture d'ambiance minérale */}
      <div
        className="pointer-events-none fixed inset-0 bg-organic-noise opacity-20 transform-gpu"
        aria-hidden="true"
      />

      <div
        ref={cardRef}
        className="relative w-full max-w-4xl bg-[#12271C] text-[#F9F8F5] border border-[#D4AF37]/35 rounded-2xl shadow-[0_25px_80px_rgba(0,0,0,0.7)] my-3 sm:my-6 md:my-8 overflow-hidden"
      >
        {/* Liseré d'or architectural en haut */}
        <div className="h-1 bg-gradient-to-r from-[#D4AF37]/20 via-[#D4AF37] to-[#D4AF37]/20" />

        {/* Bouton Fermer stylisé */}
        <button
          type="button"
          onClick={handleClose}
          className="group absolute top-4 right-4 sm:top-5 sm:right-5 w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#D4AF37]/35 bg-[#1B3B2B]/40 hover:bg-[#D4AF37] hover:text-[#12271C] transition-all duration-300 flex items-center justify-center text-[#D4AF37] z-20 focus:outline-none"
          aria-label="Fermer la fenêtre de réservation"
        >
          <span className="text-base sm:text-lg transition-transform duration-300 group-hover:rotate-90">
            ✕
          </span>
        </button>

        {isSubmitted ? (
          /* Écran de Confirmation d'Exception */
          <div className="p-8 sm:p-14 text-center flex flex-col items-center">
            {/* Monogramme animé de validation */}
            <div className="w-20 h-20 rounded-full border border-[#D4AF37] flex items-center justify-center mb-6 bg-[#D4AF37]/10 shadow-[0_0_30px_rgba(212,175,55,0.25)]">
              <span className="font-serif text-3xl text-[#D4AF37]">VA</span>
            </div>

            <span className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-sans font-medium">
              Demande Validée
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl text-[#F9F8F5] font-normal mt-2">
              Votre Table est Attendue
            </h3>

            <p className="mt-4 text-sm sm:text-base text-[#F9F8F5]/80 font-sans font-light max-w-md leading-relaxed">
              Monsieur/Madame {clientName || "l'Invité d'Honneur"}, notre maître de maison a bien enregistré votre venue pour{" "}
              <strong className="text-[#D4AF37] font-medium">{guestCount} convives</strong> le{" "}
              <strong className="text-[#D4AF37] font-medium">{selectedDate}</strong> à{" "}
              <strong className="text-[#D4AF37] font-medium">{selectedTime}</strong>.
            </p>

            {/* Récapitulatif VIP */}
            <div className="mt-8 p-6 rounded-xl bg-[#1B3B2B]/50 border border-[#D4AF37]/25 w-full max-w-lg text-left">
              <div className="flex justify-between items-center pb-3 border-b border-[#D4AF37]/15 text-xs">
                <span className="text-[#F9F8F5]/60 font-sans uppercase tracking-wider">
                  Expérience Choisie
                </span>
                <span className="text-[#D4AF37] font-medium">
                  {experiences.find((e) => e.id === selectedExperience)?.title}
                </span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-[#D4AF37]/15 text-xs">
                <span className="text-[#F9F8F5]/60 font-sans uppercase tracking-wider">
                  Contact
                </span>
                <span className="text-[#F9F8F5]">
                  {clientPhone || "+225 • En attente"}
                </span>
              </div>
              <div className="flex justify-between items-center pt-3 text-xs">
                <span className="text-[#F9F8F5]/60 font-sans uppercase tracking-wider">
                  Code Privilège
                </span>
                <span className="font-mono text-[#D4AF37] tracking-wider">
                  VA-{selectedDate.replace(/-/g, "").slice(-4)}-{guestCount}P
                </span>
              </div>
            </div>

            <p className="mt-6 text-xs text-[#F9F8F5]/60 font-sans">
              Un message de confirmation vous a été adressé. Tenue élégante exigée.
            </p>

            <button
              type="button"
              onClick={handleClose}
              className="mt-8 px-8 py-3.5 rounded-full bg-[#D4AF37] text-[#12271C] text-xs font-sans uppercase tracking-[0.25em] font-semibold hover:bg-[#E5C158] transition-all duration-300 shadow-[0_4px_20px_rgba(212,175,55,0.3)]"
            >
              Retour au Domaine
            </button>
          </div>
        ) : (
          /* Formulaire immersif de réservation */
          <form onSubmit={handleConfirm} className="p-5 sm:p-7 lg:p-9 flex flex-col gap-5 sm:gap-6">
            {/* En-tête éditorial */}
            <div className="pr-12">
              <div className="inline-flex items-center gap-2 mb-1.5">
                <span className="w-5 h-[1px] bg-[#D4AF37]" />
                <span className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-sans font-medium">
                  Votre Table d&apos;Auteur
                </span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#F9F8F5] font-normal leading-tight">
                Réserver l&apos;Expérience Alfira
              </h2>
            </div>

            {/* 1. Sélection de l'Ambiance / Expérience */}
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-sans font-medium block mb-2">
                Cadre de l&apos;Expérience
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {experiences.map((exp) => {
                  const isSelected = selectedExperience === exp.id;
                  return (
                    <button
                      key={exp.id}
                      type="button"
                      onClick={() => setSelectedExperience(exp.id)}
                      className={`p-3 rounded-lg border text-left transition-all duration-300 focus:outline-none ${
                        isSelected
                          ? "bg-[#D4AF37]/15 border-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.2)]"
                          : "bg-[#1B3B2B]/30 border-[#D4AF37]/20 hover:border-[#D4AF37]/50"
                      }`}
                    >
                      <span
                        className={`text-xs font-serif block ${
                          isSelected ? "text-[#D4AF37] font-medium" : "text-[#F9F8F5]"
                        }`}
                      >
                        {exp.title}
                      </span>
                      <span className="text-[10px] text-[#F9F8F5]/60 font-sans mt-0.5 block">
                        {exp.subtitle}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Double colonne : Sélecteur Géométrique (Gauche) & Calendrier (Droite) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pt-1">
              {/* Colonne Roue Géométrique SVG (5 cols) */}
              <div className="lg:col-span-5 flex justify-center border-b lg:border-b-0 lg:border-r border-[#D4AF37]/20 pb-6 lg:pb-0 lg:pr-6">
                <GuestSelector value={guestCount} onChange={setGuestCount} />
              </div>

              {/* Colonne Date & Heures (7 cols) */}
              <div className="lg:col-span-7">
                <TimePicker
                  selectedDate={selectedDate}
                  selectedTime={selectedTime}
                  onDateChange={setSelectedDate}
                  onTimeChange={setSelectedTime}
                />
              </div>
            </div>

            {/* 3. Coordonnées & Demandes particulières */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-3 border-t border-[#D4AF37]/20">
              <div>
                <label
                  htmlFor="client-name"
                  className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-sans font-medium block mb-1"
                >
                  Nom & Prénom *
                </label>
                <input
                  id="client-name"
                  type="text"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Ex: Kouamé Koffi"
                  className="w-full bg-[#1B3B2B]/40 border border-[#D4AF37]/25 rounded-lg px-3.5 py-2 text-xs text-[#F9F8F5] placeholder-[#F9F8F5]/30 focus:border-[#D4AF37] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="client-phone"
                  className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-sans font-medium block mb-1"
                >
                  Téléphone / WhatsApp *
                </label>
                <input
                  id="client-phone"
                  type="tel"
                  required
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  placeholder="+225 07 00 00 00 00"
                  className="w-full bg-[#1B3B2B]/40 border border-[#D4AF37]/25 rounded-lg px-3.5 py-2 text-xs text-[#F9F8F5] placeholder-[#F9F8F5]/30 focus:border-[#D4AF37] focus:outline-none transition-colors"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="special-notes"
                  className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-sans font-medium block mb-1"
                >
                  Régimes Spécifiques ou Célébration (Optionnel)
                </label>
                <input
                  id="special-notes"
                  type="text"
                  value={specialNotes}
                  onChange={(e) => setSpecialNotes(e.target.value)}
                  placeholder="Ex: Végétarien, Anniversaire, Accord mets & vins rares..."
                  className="w-full bg-[#1B3B2B]/40 border border-[#D4AF37]/25 rounded-lg px-3.5 py-2 text-xs text-[#F9F8F5] placeholder-[#F9F8F5]/30 focus:border-[#D4AF37] focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* 4. Bouton de validation avec effet magnétique et implosion */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-3.5 border-t border-[#D4AF37]/20">
              <span className="text-[10px] text-[#F9F8F5]/60 font-sans tracking-wide text-center sm:text-left">
                Confirmation immédiate • Annulation sans frais jusqu&apos;à 6h avant le service
              </span>

              <button
                ref={magneticBtnRef}
                type="submit"
                className="relative group w-full sm:w-auto px-8 py-3 rounded-full bg-[#D4AF37] text-[#12271C] text-xs font-sans uppercase tracking-[0.25em] font-semibold hover:bg-[#E5C158] transition-all duration-300 shadow-[0_6px_25px_rgba(212,175,55,0.35)] flex items-center justify-center gap-3 overflow-hidden cursor-pointer"
              >
                <span>Confirmer l&apos;Expérience</span>
                <span className="text-base leading-none transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
