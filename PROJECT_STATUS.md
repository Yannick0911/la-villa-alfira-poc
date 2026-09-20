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
  - **Canvas R3F Haute Performance (`components/webgl/Scene.tsx`)** :
    - Géométrie ultra-optimisée (1x1 segment, 2 triangles au lieu de 2048) avec 100% de la déformation calculée en UV fragment shader.
    - `IntersectionObserver` : Mise en pause automatique du frameloop Three.js quand la section est hors écran pour libérer 100% du GPU.
    - Préchargement asynchrone des 5 textures de plats dès le montage pour supprimer tout micro-freeze au premier survol.
    - Inclinaison 3D inertielle au pointeur (`lerp` sur rotation x/y) active uniquement au survol.
- **Preloader & Gestion de Charge Awwwards (`components/ui/Preloader.tsx`)** :
  - Écran de chargement d'accueil immersif en vert émeraude nuit (`#12271C`) avec monogramme or animé "VA".
  - Compteur de progression (0% -> 100%) et ligne filaire or champagne.
  - Verrouillage du scroll Lenis pendant le préchargement (`lenis:stop`), puis ouverture en rideau cinématique (`yPercent: -100`, `power4.inOut`) avec déverrouillage (`lenis:start`).
  - Démontage complet du DOM à l'issue de l'animation pour un impact mémoire runtime nul.
- **Physique & Moteur d'Animation Awwwards** :
  - **Lenis (`lenis` v1.3.26)** : Moteur de défilement doux (Smooth Scroll) avec interpolation d'inertie physique naturelle (`duration: 1.25s`, easing exponentiel) et réactivité événementielle.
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
  - `<Preloader>` protégeant l'expérience au chargement initial.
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
  - Canvas R3F haute performance en arrière-plan architectural en arche dorée avec distorsion liquide GLSL.
  - Survol instantané sans freeze grâce au préchargement des textures et pause GPU automatique hors écran.
  - Intégration dans `app/page.tsx` via `next/dynamic` avec `ssr: false` garantissant 0 erreur d'hydratation côté serveur.
- **Validation technique** :
  - Résolution de la collision de cache Webpack (`Cannot find module './719.js'`) par nettoyage complet de `.next` et redémarrage propre.
  - `npm run lint` : 0 avertissement, 0 erreur.
- **Serveur de développement** : Actif et opérationnel sur **http://localhost:3002** (documenté dans `~/dev/PORTS.md`).

## En cours

- En attente du retour visuel et de la validation des performances de fluidité par l'utilisateur sur `http://localhost:3002`.

## Bloquant / en attente d'une décision utilisateur

- Confirmation de la disparition de l'erreur 500 sur le navigateur de l'utilisateur et validation du Preloader Awwwards.
- Prochaines étapes de développement.

## Dernière session

- Diagnostic et résolution de l'erreur `Cannot find module './719.js'` due à une désynchronisation des chunks entre `next build` et `next dev`.
- Nettoyage du cache `.next` et redémarrage propre du serveur de développement.
- Conception et intégration du composant `components/ui/Preloader.tsx` (compteur, monogramme VA, rideau GSAP, contrôle du scroll Lenis).
- Optimisation drastique du composant WebGL : réduction géométrie (1x1), IntersectionObserver pour pause GPU hors viewport, préchargement asynchrone des textures.
- Vérification linter (0 erreur) et réponse HTTP 200 OK.
