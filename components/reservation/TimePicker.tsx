"use client";

import React, { useRef, useMemo, useEffect } from "react";

interface TimePickerProps {
  selectedDate: string;
  selectedTime: string;
  onDateChange: (date: string) => void;
  onTimeChange: (time: string) => void;
}

interface DayItem {
  dateStr: string;
  dayName: string;
  dayNum: string;
  monthName: string;
  isClosed: boolean;
}

const lunchSlots = ["12:30", "13:00", "13:30"];
const dinnerSlots = ["19:30", "20:00", "20:30", "21:00"];

export default function TimePicker({
  selectedDate,
  selectedTime,
  onDateChange,
  onTimeChange,
}: TimePickerProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Génération des 14 prochains jours calendaires (Fermeture le Lundi selon la charte)
  const days: DayItem[] = useMemo(() => {
    const list: DayItem[] = [];
    const now = new Date();

    for (let i = 0; i < 14; i++) {
      const d = new Date(now);
      d.setDate(now.getDate() + i);

      const dayIndex = d.getDay(); // 0 = Dimanche, 1 = Lundi
      const isClosed = dayIndex === 1; // Fermé le lundi

      const dayNames = ["DIM", "LUN", "MAR", "MER", "JEU", "VEN", "SAM"];
      const monthNames = [
        "JAN", "FÉV", "MAR", "AVR", "MAI", "JUIN",
        "JUIL", "AOÛT", "SEPT", "OCT", "NOV", "DÉC"
      ];

      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");
      const dateStr = `${year}-${month}-${day}`;

      list.push({
        dateStr,
        dayName: dayNames[dayIndex],
        dayNum: day,
        monthName: monthNames[d.getMonth()],
        isClosed,
      });
    }
    return list;
  }, []);

  // Définition de la première date disponible par défaut
  useEffect(() => {
    if (!selectedDate && days.length > 0) {
      const firstAvailable = days.find((d) => !d.isClosed) || days[0];
      onDateChange(firstAvailable.dateStr);
    }
  }, [selectedDate, days, onDateChange]);

  const scrollDates = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const offset = direction === "left" ? -220 : 220;
      scrollRef.current.scrollBy({ left: offset, behavior: "smooth" });
    }
  };

  return (
    <div className="flex flex-col gap-4 sm:gap-5 select-none w-full">
      {/* 1. Sélecteur horizontal de dates */}
      <div>
        <div className="flex items-center justify-between mb-2.5 px-1">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-sans font-medium">
            Date de l&apos;Expérience
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => scrollDates("left")}
              className="w-11 h-11 rounded-full bg-[#1B3B2B]/60 text-[#F9F8F5]/80 hover:bg-[#D4AF37] hover:text-[#12271C] transition-colors duration-200 flex items-center justify-center text-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#12271C]"
              aria-label="Dates précédentes"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => scrollDates("right")}
              className="w-11 h-11 rounded-full bg-[#1B3B2B]/60 text-[#F9F8F5]/80 hover:bg-[#D4AF37] hover:text-[#12271C] transition-colors duration-200 flex items-center justify-center text-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#12271C]"
              aria-label="Dates suivantes"
            >
              →
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex items-center gap-2 overflow-x-auto pb-1.5 scrollbar-none scroll-smooth px-1"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {days.map((item) => {
            const isSelected = selectedDate === item.dateStr;

            if (item.isClosed) {
              return (
                <div
                  key={item.dateStr}
                  className="flex-shrink-0 w-14 sm:w-16 py-2 sm:py-2.5 rounded-lg bg-[#1B3B2B]/20 border border-[#D4AF37]/10 flex flex-col items-center justify-center opacity-40 cursor-not-allowed"
                >
                  <span className="text-[8px] sm:text-[9px] font-sans tracking-wider text-[#F9F8F5]/50">
                    {item.dayName}
                  </span>
                  <span className="font-serif text-base sm:text-lg text-[#F9F8F5]/50 my-0.5">
                    {item.dayNum}
                  </span>
                  <span className="text-[7px] sm:text-[8px] uppercase tracking-widest text-[#D4AF37]/40">
                    Fermé
                  </span>
                </div>
              );
            }

            return (
              <button
                key={item.dateStr}
                type="button"
                onClick={() => onDateChange(item.dateStr)}
                className={`flex-shrink-0 w-14 sm:w-16 py-2 sm:py-2.5 rounded-lg border transition-all duration-300 flex flex-col items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#12271C] ${
                  isSelected
                    ? "bg-[#D4AF37] text-[#12271C] border-[#D4AF37] shadow-[0_4px_16px_rgba(212,175,55,0.35)] scale-105 font-medium"
                    : "bg-[#1B3B2B]/50 text-[#F9F8F5]/80 border-[#D4AF37]/20 hover:border-[#D4AF37]/60 hover:bg-[#1B3B2B]/90"
                }`}
              >
                <span
                  className={`text-[8px] sm:text-[9px] font-sans tracking-wider uppercase ${
                    isSelected ? "text-[#12271C]" : "text-[#D4AF37]"
                  }`}
                >
                  {item.dayName}
                </span>
                <span className="font-serif text-lg sm:text-xl leading-none my-0.5">
                  {item.dayNum}
                </span>
                <span className="text-[7px] sm:text-[8px] uppercase tracking-wider opacity-80">
                  {item.monthName}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Grille des créneaux horaires */}
      <div>
        <div className="mb-2 px-1">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-sans font-medium">
            Heure du Service
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Service Déjeuner */}
          <div className="bg-[#1B3B2B]/35 border border-[#D4AF37]/20 rounded-lg p-2.5 sm:p-3">
            <div className="flex items-center gap-1.5 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
              <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-[#F9F8F5]/80 font-sans">
                Déjeuner (Midi)
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {lunchSlots.map((time) => {
                const isSelected = selectedTime === time;
                return (
                  <button
                    key={time}
                    type="button"
                    onClick={() => onTimeChange(time)}
                    className={`flex-1 min-w-[58px] py-1.5 px-2 rounded text-xs font-sans transition-all duration-200 text-center ${
                      isSelected
                        ? "bg-[#D4AF37] text-[#12271C] font-semibold shadow-[0_0_12px_rgba(212,175,55,0.4)]"
                        : "bg-[#12271C] text-[#F9F8F5]/80 hover:bg-[#D4AF37]/20 hover:text-[#D4AF37] border border-[#D4AF37]/20"
                    }`}
                  >
                    {time}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Service Dîner */}
          <div className="bg-[#1B3B2B]/35 border border-[#D4AF37]/20 rounded-lg p-2.5 sm:p-3">
            <div className="flex items-center gap-1.5 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
              <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-[#F9F8F5]/80 font-sans">
                Dîner (Soir)
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {dinnerSlots.map((time) => {
                const isSelected = selectedTime === time;
                return (
                  <button
                    key={time}
                    type="button"
                    onClick={() => onTimeChange(time)}
                    className={`flex-1 min-w-[58px] py-1.5 px-2 rounded text-xs font-sans transition-all duration-200 text-center ${
                      isSelected
                        ? "bg-[#D4AF37] text-[#12271C] font-semibold shadow-[0_0_12px_rgba(212,175,55,0.4)]"
                        : "bg-[#12271C] text-[#F9F8F5]/80 hover:bg-[#D4AF37]/20 hover:text-[#D4AF37] border border-[#D4AF37]/20"
                    }`}
                  >
                    {time}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
