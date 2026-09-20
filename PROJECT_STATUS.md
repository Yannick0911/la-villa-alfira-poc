# PROJECT_STATUS.md

## Stack et décisions clés

- **Framework & Rendu** : Next.js 14 (App Router, TypeScript, React 18).
- **Gestion d'État Global** : Zustand (`zustand` v5.0.15) pour l'orchestration du portail de réservation, des créneaux, du nombre de couverts et des flux modaux.
- **Style & Design System** : Tailwind CSS v3 avec palette stricte configurée :
  - Fond Écru minéral : `#F9F8F5` / `#F0EDE6` (sections éditoriales, cartes, bandeau)
  - Vert Émeraude profond : `#1B3B2B` / `#12271C` (texte, contrastes nocturnes, portail de réservation)
  - Or Champagne (accents, contours, filets et lueurs) : `#D4AF37`
- **Matière Organique & Fond Terroir (`components/ui/TerroirTexture.tsx`)** :
  - Fond texturé tactile permanent (`fixed inset-0 pointer-events-none z-0`) monté dans `app/layout.tsx`.
  - Grain terre crue / papier d'art via filtre SVG `feTurbulence` très fin (`opacity: 0.035`, `mix-blend-multiply`).
  - Courbes topographiques d'orfèvre vectorielles inspirées des terrasses agricoles du domaine (opacité 2.8%, liseré or champagne `#D4AF37`).
  - Dégradés minéraux de profondeur aux angles sans impacter la clarté du texte écru.
- **Trilogies Gastronomiques en Sticky Card Stacking (`components/sections/FeaturedMenu.tsx`)** :
  - Stage 100vh épinglé via `ScrollTrigger.pin: true` (`scrub: 0.9`, `end: "+=240%"`).
  - Empilement physique Z-Index des 3 Trilogies (*Le Potager Magnifié*, *Pêche Côtière*, *Racines & Héritage*).
  - À l'arrivée de la carte N+1, la carte N recule en profondeur (`scale: 0.93`, `yPercent: -4%`) et subit un assombrissement d'atmosphère progressif (`opacity: 0.42` puis `0.65`).
  - HUD fixe en haut du stage avec compteur en temps réel (`01 / 03`, `02 / 03`, `03 / 03`) et pastilles actives.
  - Bouton direct d'expérience pré-sélectionnant la trilogie dans le store de réservation Zustand.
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
  - **DistortionMaterial GLSL Custom (`components/webgl/DistortionMaterial.ts`)** : Shaders de distorsion liquide et mix morphologique piloté par GSAP.
  - **Canvas R3F Haute Performance (`components/webgl/Scene.tsx`)** : Géométrie 1x1 segment, pause automatique hors écran par `IntersectionObserver` et préchargement asynchrone des textures.
- **Preloader & Gestion de Charge (`components/ui/Preloader.tsx`)** :
  - Monogramme d'orfèvre "VA", compteur 0-100% et rideau d'ouverture cinématique.
- **Physique & Moteur d'Animation** :
  - **Lenis (`lenis` v1.3.26)** : Smooth scroll d'inertie physique naturelle sans à-coups.
  - **GSAP 3 + `@gsap/react` (`useGSAP`) + `ScrollTrigger`** : Synchronisation bidirectionnelle Lenis <-> Ticker GSAP.
  - **Custom Cursor Awwwards (`components/ui/CustomCursor.tsx`)** : Curseur d'orfèvre à `z-[100000]`, 0 re-render React sur mousemove, repli automatique sur le curseur natif pour les formulaires.
- **Typographie d'auteur** : `Playfair Display` & `Inter` via `next/font/google`.
- **Règles de direction artistique** : Zéro emoji Unicode dans l'UI, 100% icônes vectorielles SVG, espace blanc directif, aucun style "AI slop".

## État actuel

- **Layout Global (`app/layout.tsx`)** :
  - `<ReservationOverlay>` monté en racine au z-index maximal avec défilement fluide garanti.
  - `<Preloader>` au chargement initial.
  - Provider `<SmoothScroll>` englobant toute l'application.
  - `<TerroirTexture>` injectant le grain terre crue et les lignes topographiques d'orfèvre.
  - Curseur magnétique `<CustomCursor>` actif à 120fps.
  - `Header.tsx` fixe à effet de verre minéral et bouton "Réserver" connecté au store Zustand.
  - `Footer.tsx` 4 colonnes avec coordonnées Cocody Abidjan.
- **Enchaînement narratif fluide de la page d'accueil (`app/page.tsx`)** :
  1. `<Hero />` : Cadre immersif avec photographie texturée et parallaxe.
  2. `<Marquee />` : Bandeau de défilement continu avec séparateurs dorés SVG.
  3. `<FeaturedMenu />` : Trilogies gastronomiques en Sticky Card Stacking épinglé au scroll.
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

- En attente du retour visuel de l'utilisateur sur la Refonte Scroll & Texture Terroir (Sticky Card Stacking sur les Trilogies et texture minérale de fond).

## Bloquant / en attente d'une décision utilisateur

- Validation de l'expérience globale sur `http://localhost:3002`.
- Prochaines orientations : Salons privés, Conciergerie WhatsApp ou Galerie d'artisanat.

## Dernière session

- **Création de `TerroirTexture.tsx`** : Texture tactile permanente de terre crue et papier d'art (`feTurbulence`) enrichie de courbes topographiques vectorielles à 2.8% d'opacité en or champagne `#D4AF37`.
- **Refonte de `FeaturedMenu.tsx` en Sticky Card Stacking** : Épinglage GSAP `ScrollTrigger.pin: true`, animation d'empilement 3D des 3 Trilogies (`scale: 0.93`, assombrissement progressif `opacity: 0.42 -> 0.65`, HUD de progression `01 / 03`).
- **Intégration et validation globale** : Validation ESLint et TypeScript à 100%, 0 erreur.


