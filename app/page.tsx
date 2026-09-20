import React from "react";
import Hero from "@/components/sections/Hero";
import Marquee from "@/components/ui/Marquee";
import FeaturedMenu from "@/components/sections/FeaturedMenu";
import Storytelling from "@/components/sections/Storytelling";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <FeaturedMenu />
      <Storytelling />
    </>
  );
}
