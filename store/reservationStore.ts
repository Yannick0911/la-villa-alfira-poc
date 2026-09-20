"use client";

import { create } from "zustand";

export interface ReservationState {
  isOpen: boolean;
  guestCount: number;
  selectedDate: string;
  selectedTime: string;
  selectedExperience: "potager" | "salon" | "terrasse";
  openReservation: () => void;
  closeReservation: () => void;
  setGuestCount: (count: number) => void;
  setSelectedDate: (date: string) => void;
  setSelectedTime: (time: string) => void;
  setSelectedExperience: (exp: "potager" | "salon" | "terrasse") => void;
}

export const useReservationStore = create<ReservationState>((set) => ({
  isOpen: false,
  guestCount: 2,
  selectedDate: "",
  selectedTime: "20:00",
  selectedExperience: "potager",
  openReservation: () => set({ isOpen: true }),
  closeReservation: () => set({ isOpen: false }),
  setGuestCount: (count) => set({ guestCount: count }),
  setSelectedDate: (date) => set({ selectedDate: date }),
  setSelectedTime: (time) => set({ selectedTime: time }),
  setSelectedExperience: (exp) => set({ selectedExperience: exp }),
}));
