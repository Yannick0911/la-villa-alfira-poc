# PROJECT_STATUS.md

## Stack et décisions clés

- **Framework & Rendu** : Next.js 14 (App Router, TypeScript, React 18).
- **Style & Design System** : Tailwind CSS v3 avec palette stricte configurée :
  - Fond Écru minéral : `#F9F8F5` / `#F0EDE6` (sections éditoriales, cartes, bandeau)
  - Vert Émeraude profond : `#1B3B2B` / `#12271C` (texte, contrastes nocturnes, médaillons)
  - Or Champagne (accents, contours, filets et lueurs) : `#D4AF37`
- **Moteur 3D & Shaders WebGL (`Three.js` + `@react-three/fiber` + `@react-three/drei`)** :
  - **DistortionMaterial GLSL Custom (`components/webgl/DistortionMaterial.ts`)** :
    - Shaders personnalisés (Vertex & Fragment GLSL) pour distorsion liquide en temps réel.
    - Mix morphologique fluide entre deux textures (`uTexture1` -> `uTexture2`) piloté par `uProgress`.
    - Algorithme de bruit Simplex 2D combiné à une displacement map pour générer des ondulations organiques.
    - Aberration chromatique cinématique (RGB shift subtil) et vignette minérale émeraude intégrée.
  - **Canvas R3F Réactif (`components/webgl/Scene.tsx`)** :
    - Rendu GPU accéléré avec `dpr={[1, 2]}` et `powerPreference: "high-performance"`.
    - Inclinaison 3D inertielle au pointeur (`lerp` sur rotation x/y).
    - Transition d'opacité douce et gestion de cache des textures distantes.
- **Physique & Moteur d'Animation Awwwards** :
  - **Lenis (`lenis` v1.3.26)** : Moteur de défilement doux (Smooth Scroll) avec interpolation d'inertie physique naturelle (`duration: 1.25s`, easing exponentiel).
  - **GSAP 3 + `@gsap/react` (`useGSAP`) + `ScrollTrigger`** : Synchronisation bidirectionnelle fluide entre Lenis et GSAP Ticker (`lagSmoothing(0)`), révélations échelonnées, animations des uniforms de shaders et parallaxe.
  - **Custom Cursor Awwwards (`components/ui/CustomCursor.tsx`)** : Curseur minimaliste or champagne à double niveau (point focal + anneau halo magnétique) animé à 120fps via `gsap.quickTo`. Masqué élégamment sur mobile/tactile via CSS media query `(hover: hover) and (pointer: fine)`.
- **Typographie d'auteur** : `Playfair Display` (titres majeurs, monogrammes, menus) & `Inter` (corps éditorial & données chiffrées) via `next/font/google`.
- **Textures & Masques SVG Organiques** :
  - Calque fixe de bruit minéral organique tactile vectoriel (`.bg-organic-noise`).
  - Masque SVG asymétrique Pier88 Coast (`#pier88-organic-mask` avec `clipPathUnits="objectBoundingBox"`) pour les découpes architecturales organiques des photographies.
  - Badge circulaire rotatif vectoriel (`CircularBadge`) avec texte sur chemin SVG (`<textPath>`) animé à 360° en continu.
- **Règles de direction artistique** : Zéro emoji Unicode dans l'UI, 100% icônes vectorielles SVG, espace blanc directif, aucun style "AI slop".

## État actuel

- **Layout Global (`app/layout.tsx`)** :
  - Provider `<SmoothScroll>` englobant toute l'application pour un défilement soyeux sans saccade.
  - Curseur magnétique `<CustomCursor>` actif sur grand écran avec grossissement cinématique sur éléments interactifs.
  - `Header.tsx` fixe à effet de verre minéral (`backdrop-blur-md`), menu plein écran GSAP et bouton de réservation champagne.
  - `Footer.tsx` 4 colonnes en vert émeraude nuit, horaires, protocole d'accueil et coordonnées Cocody Abidjan.
- **Section Hero (`components/sections/Hero.tsx`)** :
  - Cadre immersif (92vh - 100vh), photographie texturée haute définition avec triple dégradé protecteur.
  - 5 éléments textuels d'accroche (Eyebrow terroirs, titre Playfair, sous-titre Inter, CTA interactifs, mentions Forbes & avis certifiés).
  - Animations GSAP d'entrée échelonnée et parallaxe cinématique au scroll.
- **Bandeau de Transition Marquee (`components/ui/Marquee.tsx`)** :
  - Bande passante infinie fluide de texte en écru minéral (`#F0EDE6`) avec séparateurs losanges dorés SVG et pause au survol.
- **Section Menu & Expériences Trilogies (`components/sections/FeaturedMenu.tsx`)** :
  - 3 Wall Blocks fidèles au blueprint (*Le Potager Magnifié*, *Pêche Côtière*, *Racines & Héritage*).
  - Cartes images au format arche (`aspect-[3/4] rounded-t-full`) avec zoom doux au survol (`group-hover:scale-105`) et liseré or champagne.
  - Séparateurs horizontaux animés au scroll (`scaleX: 0 -> 1`) et CTA "DÉCOUVRIR" avec animation signature `blueprint-line-hover`.
- **Section Storytelling "Le Domaine" (`components/sections/Storytelling.tsx`)** :
  - Layout éditorial asymétrique grand format (5 cols édito / 7 cols visuel).
  - Récit sur le Chef Charlie Koffi, philosophie "De la terre à l'assiette", citation or champagne et repères chiffrés.
  - Composition d'images superposées avec masque SVG organique asymétrique (Pier88 Coast) et CircularBadge rotatif.
- **Section Carte Gastronomique Interactive WebGL (`components/sections/MenuWebGL.tsx`)** :
  - Layout HTML élégant avec 5 créations culinaires d'auteur (*L'Attiéké à la Truffe & Cacao de Divo*, *La Langouste Royale*, *Le Pigeonneau*, *Le Mérou Blanc*, *La Sphère Cacao*).
  - Canvas R3F en arrière-plan architectural en arche dorée avec rendu de distorsion liquide en temps réel.
  - Survol des lignes de plats synchronisé avec GSAP pour déclencher la transition liquide du shader et mettre à jour le label de catégorie.
  - Intégration dans `app/page.tsx` via `next/dynamic` avec `ssr: false` garantissant 0 erreur d'hydratation côté serveur.
- **Validation technique** :
  - `npm run lint` : 0 avertissement, 0 erreur.
  - `npm run build` : Compilation Next.js App Router 100% réussie (5/5 pages statiques générées).
- **Serveur de développement** : Actif et opérationnel sur **http://localhost:3002** (documenté dans `~/dev/PORTS.md`).

## En cours

- En attente de la validation visuelle par l'utilisateur de l'effet de distorsion liquide WebGL et du comportement au survol de la carte gastronomique sur `http://localhost:3002`.

## Bloquant / en attente d'une décision utilisateur

- Retour visuel sur la dynamique du shader de distorsion liquide (intensité, vitesse de transition, aberration chromatique).
- Prochaines étapes : Module de réservation interactive de table / salon privé ou Galerie interactive du domaine.

## Dernière session

- Installation de `@react-three/fiber` et `@react-three/drei` compatibles React 18 via `pnpm`.
- Création du ShaderMaterial personnalisable `components/webgl/DistortionMaterial.ts` (GLSL simplex noise, aberration chromatique, mix de textures).
- Création de la scène 3D `components/webgl/Scene.tsx` (gestion de textures, animations des uniforms via GSAP, inclinaison dynamique au pointeur).
- Création du composant `components/sections/MenuWebGL.tsx` avec les 5 plats emblématiques et Canvas WebGL positionné en arrière-plan.
- Intégration sécurisée dans `app/page.tsx` avec `next/dynamic` (`ssr: false`).
- Réécriture intégrale de `PROJECT_STATUS.md`.
