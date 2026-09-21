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
  allImageUrls?: string[];
  isHovered: boolean;
  isVisible: boolean;
}

function LiquidPlane({
  activeImageUrl,
  allImageUrls = [],
  isHovered,
  isVisible,
}: LiquidPlaneProps) {
  const materialRef = useRef<DistortionMaterialInstance | null>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const texturesCache = useRef<Map<string, THREE.Texture>>(new Map());
  const currentTextureRef = useRef<THREE.Texture | null>(null);
  const material = useMemo(() => new DistortionMaterial(), []);

  // Nettoyage strict du cycle de vie React/WebGL : purge de la VRAM GPU et kill GSAP au démontage
  useEffect(() => {
    const cache = texturesCache.current;
    const mat = material;

    return () => {
      gsap.killTweensOf(mat);
      cache.forEach((tex) => {
        tex.dispose();
      });
      cache.clear();
      currentTextureRef.current = null;
      mat.dispose();
    };
  }, [material]);

  // 1. Préchargement en tâche de fond de toutes les textures de la carte pour zéro latence
  useEffect(() => {
    if (typeof window === "undefined" || allImageUrls.length === 0) return;

    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin("anonymous");

    allImageUrls.forEach((url) => {
      if (!texturesCache.current.has(url)) {
        loader.load(url, (tex) => {
          tex.minFilter = THREE.LinearFilter;
          tex.magFilter = THREE.LinearFilter;
          tex.generateMipmaps = false;
          texturesCache.current.set(url, tex);
        });
      }
    });
  }, [allImageUrls]);

  // 2. Gestion des transitions fluides au survol avec morphing liquide
  useEffect(() => {
    if (!activeImageUrl || typeof window === "undefined") return;

    let isMounted = true;
    const mat = materialRef.current;
    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin("anonymous");

    const getOrLoadTexture = (url: string): Promise<THREE.Texture> => {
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
            if (isMounted) {
              texturesCache.current.set(url, loadedTex);
            }
            resolve(loadedTex);
          },
          undefined,
          () => {
            // Texture de secours élégante en cas d'indisponibilité réseau
            const canvas = document.createElement("canvas");
            canvas.width = 512;
            canvas.height = 512;
            const ctx = canvas.getContext("2d");
            if (ctx) {
              ctx.fillStyle = "#1B3B2B";
              ctx.fillRect(0, 0, 512, 512);
              ctx.fillStyle = "#D4AF37";
              ctx.font = "bold 28px serif";
              ctx.textAlign = "center";
              ctx.fillText("La Villa Alfira", 256, 256);
            }
            const fallbackTex = new THREE.CanvasTexture(canvas);
            if (isMounted) {
              texturesCache.current.set(url, fallbackTex);
            }
            resolve(fallbackTex);
          }
        );
      });
    };

    getOrLoadTexture(activeImageUrl).then((incomingTexture) => {
      if (!isMounted || !materialRef.current) return;

      // Initialisation premier affichage
      if (!currentTextureRef.current) {
        currentTextureRef.current = incomingTexture;
        materialRef.current.uTexture1 = incomingTexture;
        materialRef.current.uTexture2 = incomingTexture;
        materialRef.current.uProgress = 0;
        return;
      }

      if (currentTextureRef.current === incomingTexture) return;

      // Lancement de la morphologie liquide avec GSAP
      materialRef.current.uTexture1 = currentTextureRef.current;
      materialRef.current.uTexture2 = incomingTexture;
      materialRef.current.uProgress = 0;

      gsap.killTweensOf(materialRef.current, "uProgress");
      gsap.to(materialRef.current, {
        uProgress: 1,
        duration: 0.85,
        ease: "power2.inOut",
        onComplete: () => {
          if (isMounted && materialRef.current) {
            materialRef.current.uTexture1 = incomingTexture;
            materialRef.current.uProgress = 0;
            currentTextureRef.current = incomingTexture;
          }
        },
      });
    });

    return () => {
      isMounted = false;
      if (mat) {
        gsap.killTweensOf(mat, "uProgress");
      }
    };
  }, [activeImageUrl]);

  // 3. Animation d'opacité selon l'état de survol
  useEffect(() => {
    const mat = materialRef.current;
    if (!mat) return;
    gsap.killTweensOf(mat, "uOpacity");
    gsap.to(mat, {
      uOpacity: isHovered ? 0.92 : 0.25,
      duration: 0.5,
      ease: "power2.out",
    });

    return () => {
      if (mat) {
        gsap.killTweensOf(mat, "uOpacity");
      }
    };
  }, [isHovered]);

  // 4. Boucle de rendu : suspendue quand la section n'est pas dans le viewport
  useFrame((state, delta) => {
    if (!isVisible) return;

    if (materialRef.current) {
      materialRef.current.uTime += delta;
    }

    if (meshRef.current && isHovered) {
      meshRef.current.rotation.x = THREE.MathUtils.lerp(
        meshRef.current.rotation.x,
        state.pointer.y * 0.05,
        0.06
      );
      meshRef.current.rotation.y = THREE.MathUtils.lerp(
        meshRef.current.rotation.y,
        state.pointer.x * 0.05,
        0.06
      );
    }
  });

  return (
    <mesh ref={meshRef}>
      {/* 1x1 segments : 2 triangles au lieu de 2048, 100% de la distorsion est calculée en UV fragment */}
      <planeGeometry args={[3.2, 4.0, 1, 1]} />
      <primitive
        object={material}
        ref={materialRef}
        attach="material"
        transparent
        depthWrite={false}
        uIntensity={0.34}
      />
    </mesh>
  );
}

interface SceneProps {
  activeImageUrl: string;
  allImageUrls?: string[];
  isHovered: boolean;
  isVisible?: boolean;
  className?: string;
}

export default function Scene({
  activeImageUrl,
  allImageUrls,
  isHovered,
  isVisible = true,
  className = "",
}: SceneProps) {
  return (
    <div className={`w-full h-full pointer-events-none select-none ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        dpr={[1, 1.5]}
        frameloop={isVisible ? "always" : "never"}
      >
        <LiquidPlane
          activeImageUrl={activeImageUrl}
          allImageUrls={allImageUrls}
          isHovered={isHovered}
          isVisible={isVisible}
        />
      </Canvas>
    </div>
  );
}
