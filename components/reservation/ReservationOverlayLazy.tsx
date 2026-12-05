"use client";
import dynamic from "next/dynamic";

// Chargement différé du portail de réservation (non critique au premier affichage / LCP)
const ReservationOverlay = dynamic(
  () => import("@/components/reservation/ReservationOverlay"),
  { ssr: false }
);

export default ReservationOverlay;
