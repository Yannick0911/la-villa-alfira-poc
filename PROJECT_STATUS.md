# PROJECT_STATUS.md

## Stack et décisions clés

- **Framework & Rendu** : Next.js 14 (App Router, TypeScript, React 18).
- **Gestion d'État Global** : Zustand (`zustand` v5.0.15) pour l'orchestration du portail de réservation, des créneaux, du nombre de couverts et des flux modaux.
- **Style & Design System** : Tailwind CSS v3 avec palette stricte configurée :
  - Fond Écru minéral : `#F9F8F5` / `#F0EDE6` (sections éditoriales, cartes, bandeau)
  - Vert Émeraude profond : `#1B3B2B` / `#12271C` (texte, contrastes nocturnes, portail de réservation)
  - Or Champagne (accents, contours, filets et lueurs) : `#D4AF37`
- **Moteur de Réservation Ultra-Premium (`components/reservation/`)** :
  - **Sélecteur Géométrique de Convives (`GuestSelector.tsx`)** :
    - Découpe trigonométrique SVG vectorielle en 1 à 8 segments équitables avec transition élastique GSAP (`elastic.out`).
    - Cœur central émeraude et labels d'ambiance dynamiques.
  - **Sélecteur Minimaliste Date & Heures (`TimePicker.tsx`)** :
    - Slider horizontal fluide des 14 prochains jours calendaires (exclusion des lundis).
    - Grille compacte des créneaux Déjeuner (Midi) & Dîner (Soir) optimisée pour écrans de laptops.
  - **Portail Plein Écran Immersif (`ReservationOverlay.tsx`)** :
    - Overlay à z-index maximal (`z-[99999]`), fond émeraude nuit (`#0A1610]/92`) et flou minéral léger `backdrop-blur-md`.
    - Bouton magnétique au survol piloté par GSAP `quickTo`.
    - Défilement natif sans blocage via `data-lenis-prevent="true"`, alignement `items-start justify-center` et scrollbar stylisée `.overlay-scroll`.
- **Expériences Immersives Awwwards (`components/sections/`)** :
  - **Parallaxe 3D Multi-Calques Signature (`SignatureParallax.tsx`)** :
    - Calque Arrière-plan (`z-0`) : Typographie monumentale "SIGNATURE" Playfair Display avec contour fin or.
    - Calque Médian (`z-10`) : Sujet gastronomique d'exception (Élixir Tellurique de Man) sous arche architecturale dorée avec ombre portée volumétrique et cartouche d'auteur.
    - Calque Premier Plan (`z-20`) : Botanique floutée (`blur-[2.5px]`, `blur-[3.5px]`) simulant une profondeur de champ optique (DoF).
    - Différentiel de vitesse scrub synchronisé GSAP (`yPercent: -20` à `yPercent: -80`).
  - **Atmosphère Diurne & Nocturne (`DayNightAtmosphere.tsx`)** :
    - Conteneur 100vh épinglé par `ScrollTrigger.pin`.
    - Vue Jour : "Le Déjeuner au Potager" (12:30 — 15:00), ambiance solaire et véranda végétale.
    - Vue Nuit : "Le Dîner sous la Voûte" (19:30 — 23:30), tonalités ambrées, tables aux chandelles et salon privé.
    - Balayage horizontal de gauche à droite sans distorsion (`width: 0% -> 100%`) avec filet vertical or champagne, poignée rotative et jauge HUD interactive en pied d'écran.
- **Moteur 3D & Shaders WebGL (`Three.js` + `@react-three/fiber` + `@react-three/drei`)** :
  - **DistortionMaterial GLSL Custom (`components/webgl/DistortionMaterial.ts`)** :
    - Shaders personnalisés (Vertex & Fragment GLSL) pour distorsion liquide en temps réel.
    - Mix morphologique fluide entre deux textures (`uTexture1` -> `uTexture2`) piloté par `uProgress`.
    - Algorithme de bruit Simplex 2D combiné à une displacement map pour ondulations organiques.
  - **Canvas R3F Haute Performance (`components/webgl/Scene.tsx`)** :
    - Géométrie ultra-optimisée (1x1 segment, 2 triangles).
    - `IntersectionObserver` : Mise en pause automatique du frameloop Three.js hors écran pour libérer le GPU.
    - Préchargement asynchrone des textures de plats dès le montage.
- **Preloader & Gestion de Charge (`components/ui/Preloader.tsx`)** :
  - Écran de chargement d'accueil immersif en vert émeraude nuit avec monogramme or animé "VA".
  - Compteur de progression (0% -> 100%) et rideau cinématique (`yPercent: -100`, `power4.inOut`).
- **Physique & Moteur d'Animation** :
  - **Lenis (`lenis` v1.3.26)** : Moteur de défilement doux (Smooth Scroll) avec interpolation d'inertie physique naturelle.
  - **GSAP 3 + `@gsap/react` (`useGSAP`) + `ScrollTrigger`** : Synchronisation bidirectionnelle Lenis <-> Ticker GSAP.
  - **Custom Cursor Awwwards (`components/ui/CustomCursor.tsx`)** : Curseur d'orfèvre or champagne à double niveau fixé à `z-[100000]` au-dessus de tout le DOM, sans re-renders React, avec repli transparent sur le curseur texte natif (`cursor: text !important`) pour les formulaires.
- **Typographie d'auteur** : `Playfair Display` & `Inter` via `next/font/google`.
- **Règles de direction artistique** : Zéro emoji Unicode dans l'UI, 100% icônes vectorielles SVG, espace blanc directif, aucun style "AI slop".

## État actuel

- **Layout Global (`app/layout.tsx`)** :
  - `<ReservationOverlay>` monté en racine au z-index maximal avec défilement fluide garanti.
  - `<Preloader>` au chargement initial.
  - Provider `<SmoothScroll>` englobant toute l'application.
  - Curseur magnétique `<CustomCursor>` actif à 120fps.
  - `Header.tsx` fixe à effet de verre minéral et bouton "Réserver" connecté au store Zustand.
  - `Footer.tsx` 4 colonnes avec coordonnées Cocody Abidjan.
- **Enchaînement narratif fluide de la page d'accueil (`app/page.tsx`)** :
  1. `<Hero />` : Cadre immersif avec photographie texturée et parallaxe.
  2. `<Marquee />` : Bandeau de défilement continu avec séparateurs dorés SVG.
  3. `<FeaturedMenu />` : Trilogies de menus en 3 Wall Blocks d'exception.
  4. `<Storytelling />` : Le Domaine et le Chef Charlie Koffi avec masque organique Pier88 et CircularBadge.
  5. `<SignatureParallax />` : Parallaxe 3D multi-calques (z-0 typo géante, z-10 flacon d'auteur, z-20 botanique floutée DoF).
  6. `<DayNightAtmosphere />` : Expérience épinglée au scroll avec transition horizontale Déjeuner / Dîner.
  7. `<MenuWebGL />` : Carte gastronomique interactive avec shaders GLSL de distorsion liquide.
- **Validation technique** :
  - `npm run lint` : 0 avertissement, 0 erreur.
  - Code TypeScript strict sans `any`.
  - Accélération matérielle `transform-gpu` sur les textures minérales.
- **Serveur de développement** : Actif et opérationnel sur **http://localhost:3002** (documenté dans `~/dev/PORTS.md`).

## En cours

- En attente du retour visuel de l'utilisateur sur les deux nouvelles sections : Parallaxe 3D Signature et Balayage Horizontal Jour/Nuit.

## Bloquant / en attente d'une décision utilisateur

- Validation de l'expérience globale sur `http://localhost:3002`.
- Prochaines évolutions : Salons privés, Conciergerie WhatsApp ou Galerie d'artisanat.

## Dernière session

- **Création de `SignatureParallax.tsx`** : Effet de profondeur 3D optique avec 3 vitesses scrub (fond textuel géant z-0, création signature z-10 sous arche d'orfèvre, botanique d'avant-plan floutée z-20).
- **Création de `DayNightAtmosphere.tsx`** : Section 100vh épinglée au scroll (`ScrollTrigger.pin: true`) avec balayage horizontal progressif sans déformation (width 0-100% sur conteneur pleine largeur), lame dorée lumineuse et jauge HUD de contrôle.
- **Intégration narrative dans `app/page.tsx`** entre le Storytelling et le Menu WebGL.
- Validation ESLint et TypeScript à 100%.

