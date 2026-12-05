"use client";
import dynamic from "next/dynamic";

const MenuWebGL = dynamic(() => import("@/components/sections/MenuWebGL"), {
  ssr: false,
});

export default MenuWebGL;
