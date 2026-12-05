import React from "react";
import MenuWebGL from "@/components/sections/MenuWebGLLazy";
import Hero from "@/components/sections/Hero";
import Marquee from "@/components/ui/Marquee";
import FeaturedMenu from "@/components/sections/FeaturedMenu";
import Storytelling from "@/components/sections/Storytelling";
import SignatureParallax from "@/components/sections/SignatureParallax";
import DayNightAtmosphere from "@/components/sections/DayNightAtmosphere";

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
