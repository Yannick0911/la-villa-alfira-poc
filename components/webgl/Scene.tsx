"use client";

import React, { useRef, useEffect, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import gsap from "gsap";
import {
  DistortionMaterial,
  type DistortionMaterialInstance,
} from "./DistortionMaterial";

interface LiquidPlaneProps {
  activeImageUrl: string;
  isHovered: boolean;
}

function LiquidPlane({ activeImageUrl, isHovered }: LiquidPlaneProps) {
  const materialRef = useRef<DistortionMaterialInstance | null>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const texturesCache = useRef<Map<string, THREE.Texture>>(new Map());
  const currentTextureRef = useRef<THREE.Texture | null>(null);
  const material = useMemo(() => new DistortionMaterial(), []);

  // Préchargement et gestion des transitions de textures au survol
  useEffect(() => {
    if (!activeImageUrl || typeof window === "undefined") return;

    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin("anonymous");

    const loadTexture = (url: string): Promise<THREE.Texture> => {
      if (texturesCache.current.has(url)) {
        return Promise.resolve(texturesCache.current.get(url)!);
      }
      return new Promise((resolve) => {
        loader.load(
          url,
          (loadedTex) => {
            loadedTex.minFilter = THREE.LinearFilter;
            loadedTex.magFilter = THREE.LinearFilter;
            loadedTex.generateMipmaps = false;
            texturesCache.current.set(url, loadedTex);
            resolve(loadedTex);
          },
          undefined,
          () => {
            // En cas d'erreur de chargement réseau, créer une texture de secours élégante
            const canvas = document.createElement("canvas");
            canvas.width = 512;
            canvas.height = 512;
            const ctx = canvas.getContext("2d");
            if (ctx) {
              ctx.fillStyle = "#1B3B2B";
              ctx.fillRect(0, 0, 512, 512);
              ctx.fillStyle = "#D4AF37";
              ctx.font = "32px serif";
              ctx.textAlign = "center";
              ctx.fillText("La Villa Alfira", 256, 256);
            }
            const fallbackTex = new THREE.CanvasTexture(canvas);
            texturesCache.current.set(url, fallbackTex);
            resolve(fallbackTex);
          }
        );
      });
    };

    loadTexture(activeImageUrl).then((incomingTexture) => {
      if (!materialRef.current) return;

      // Premier chargement
      if (!currentTextureRef.current) {
        currentTextureRef.current = incomingTexture;
        materialRef.current.uTexture1 = incomingTexture;
        materialRef.current.uTexture2 = incomingTexture;
        materialRef.current.uProgress = 0;
        return;
      }

      // Si l'image demandée est identique à l'actuelle, ignorer
      if (currentTextureRef.current === incomingTexture) return;

      // Configuration du fondu liquide avec GSAP
      materialRef.current.uTexture1 = currentTextureRef.current;
      materialRef.current.uTexture2 = incomingTexture;
      materialRef.current.uProgress = 0;

      gsap.killTweensOf(materialRef.current);
      gsap.to(materialRef.current, {
        uProgress: 1,
        duration: 0.95,
        ease: "power2.inOut",
        onComplete: () => {
          if (materialRef.current) {
            materialRef.current.uTexture1 = incomingTexture;
            materialRef.current.uProgress = 0;
            currentTextureRef.current = incomingTexture;
          }
        },
      });
    });
  }, [activeImageUrl]);

  // Animation de l'opacité selon l'état de survol
  useEffect(() => {
    if (!materialRef.current) return;
    gsap.to(materialRef.current, {
      uOpacity: isHovered ? 0.92 : 0.25,
      duration: 0.6,
      ease: "power2.out",
    });
  }, [isHovered]);

  // Boucle de rendu : incrément du temps pour le bruit liquide et inclinaison inertielle
  useFrame((state, delta) => {
    if (materialRef.current) {
      materialRef.current.uTime += delta;
    }

    if (meshRef.current) {
      meshRef.current.rotation.x = THREE.MathUtils.lerp(
        meshRef.current.rotation.x,
        state.pointer.y * 0.06,
        0.05
      );
      meshRef.current.rotation.y = THREE.MathUtils.lerp(
        meshRef.current.rotation.y,
        state.pointer.x * 0.06,
        0.05
      );
    }
  });

  return (
    <mesh ref={meshRef}>
      {/* Ratio 4:5 ou 3:4 harmonisé avec la scénographie */}
      <planeGeometry args={[3.2, 4.0, 32, 32]} />
      <primitive
        object={material}
        ref={materialRef}
        attach="material"
        transparent
        depthWrite={false}
        uIntensity={0.36}
      />
    </mesh>
  );
}

interface SceneProps {
  activeImageUrl: string;
  isHovered: boolean;
  className?: string;
}

export default function Scene({ activeImageUrl, isHovered, className = "" }: SceneProps) {
  return (
    <div className={`w-full h-full pointer-events-none select-none ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        dpr={[1, 2]}
      >
        <LiquidPlane activeImageUrl={activeImageUrl} isHovered={isHovered} />
      </Canvas>
    </div>
  );
}
