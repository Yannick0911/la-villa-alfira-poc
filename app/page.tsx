import React from "react";
import dynamic from "next/dynamic";
import Hero from "@/components/sections/Hero";
import Marquee from "@/components/ui/Marquee";
import FeaturedMenu from "@/components/sections/FeaturedMenu";
import Storytelling from "@/components/sections/Storytelling";
import SignatureParallax from "@/components/sections/SignatureParallax";
import DayNightAtmosphere from "@/components/sections/DayNightAtmosphere";

const MenuWebGL = dynamic(() => import("@/components/sections/MenuWebGL"), {
  ssr: false,
});

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <FeaturedMenu />
      <Storytelling />
      <SignatureParallax />
      <DayNightAtmosphere />
      <MenuWebGL />
    </>
  );
}
