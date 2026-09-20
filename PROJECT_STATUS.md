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
    - Calcul trigonométrique SVG dynamique : division d'un anneau d'or en 1 à 8 parts équitables selon le nombre de personnes.
    - Animation élastique GSAP (`elastic.out(1, 0.45)`) lors de chaque reconfiguration.
    - Noyau émeraude central avec compteur Playfair Display et repère d'ambiance ("Table Intimiste", "Carré des Gourmets", etc.).
  - **Sélecteur de Date & Heure Minimaliste (`TimePicker.tsx`)** :
    - Slider horizontal fluide des 14 prochains jours calendaires (exclusion automatique des jours de fermeture).
    - Grille raffinée des créneaux de service : Déjeuner (Midi) & Dîner (Soir) avec retour visuel or champagne.
  - **Portail Plein Écran Immersif (`ReservationOverlay.tsx`)** :
    - Overlay à z-index maximal (`z-[99999]`), fond émeraude nuit (`#12271C`) et flou d'arrière-plan `backdrop-blur-2xl`.
    - Bouton magnétique au survol piloté par GSAP `quickTo` (attraction physique vers le pointeur).
    - Animation d'implosion magnétique au clic validant la réservation et révélant l'écran VIP avec code privilège unique.
    - Synchronisation avec Lenis (`lenis:stop` à l'ouverture, `lenis:start` à la fermeture).
- **Moteur 3D & Shaders WebGL (`Three.js` + `@react-three/fiber` + `@react-three/drei`)** :
  - **DistortionMaterial GLSL Custom (`components/webgl/DistortionMaterial.ts`)** :
    - Shaders personnalisés (Vertex & Fragment GLSL) pour distorsion liquide en temps réel.
    - Mix morphologique fluide entre deux textures (`uTexture1` -> `uTexture2`) piloté par `uProgress`.
    - Algorithme de bruit Simplex 2D combiné à une displacement map pour générer des ondulations organiques.
    - Aberration chromatique cinématique (RGB shift subtil) et vignette minérale émeraude intégrée.
  - **Canvas R3F Haute Performance (`components/webgl/Scene.tsx`)** :
    - Géométrie ultra-optimisée (1x1 segment, 2 triangles) avec 100% de la déformation calculée en UV fragment shader.
    - `IntersectionObserver` : Mise en pause automatique du frameloop Three.js quand la section est hors écran pour libérer 100% du GPU.
    - Préchargement asynchrone des textures de plats dès le montage pour supprimer tout micro-freeze au survol.
- **Preloader & Gestion de Charge Awwwards (`components/ui/Preloader.tsx`)** :
  - Écran de chargement d'accueil immersif en vert émeraude nuit (`#12271C`) avec monogramme or animé "VA".
  - Compteur de progression (0% -> 100%) et rideau cinématique (`yPercent: -100`, `power4.inOut`).
- **Physique & Moteur d'Animation Awwwards** :
  - **Lenis (`lenis` v1.3.26)** : Moteur de défilement doux (Smooth Scroll) avec interpolation d'inertie physique naturelle (`duration: 1.25s`, easing exponentiel).
  - **GSAP 3 + `@gsap/react` (`useGSAP`) + `ScrollTrigger`** : Synchronisation bidirectionnelle fluide entre Lenis et GSAP Ticker (`lagSmoothing(0)`), révélations échelonnées et parallaxe.
  - **Custom Cursor Awwwards (`components/ui/CustomCursor.tsx`)** : Curseur minimaliste or champagne à double niveau (point focal + anneau halo magnétique) animé à 120fps via `gsap.quickTo`. Masqué élégamment sur mobile/tactile via CSS media query `(hover: hover) and (pointer: fine)`.
- **Typographie d'auteur** : `Playfair Display` (titres majeurs, monogrammes, menus) & `Inter` (corps éditorial & données chiffrées) via `next/font/google`.
- **Règles de direction artistique** : Zéro emoji Unicode dans l'UI, 100% icônes vectorielles SVG, espace blanc directif, aucun style "AI slop".

## État actuel

- **Layout Global (`app/layout.tsx`)** :
  - `<ReservationOverlay>` monté en racine au z-index maximal, accessible depuis n'importe quel point de contact du site.
  - `<Preloader>` protégeant l'expérience au chargement initial.
  - Provider `<SmoothScroll>` englobant toute l'application pour un défilement soyeux sans saccade.
  - Curseur magnétique `<CustomCursor>` actif sur grand écran avec grossissement cinématique sur éléments interactifs.
  - `Header.tsx` fixe à effet de verre minéral (`backdrop-blur-md`), bouton "Réserver" connecté au store Zustand pour déployer l'overlay immersif.
  - `Footer.tsx` 4 colonnes en vert émeraude nuit, horaires, protocole d'accueil et coordonnées Cocody Abidjan.
- **Section Hero (`components/sections/Hero.tsx`)** :
  - Cadre immersif (92vh - 100vh), photographie texturée haute définition avec triple dégradé protecteur.
  - Animations GSAP d'entrée échelonnée et parallaxe cinématique au scroll.
- **Bandeau de Transition Marquee (`components/ui/Marquee.tsx`)** :
  - Bande passante infinie fluide de texte en écru minéral (`#F0EDE6`) avec séparateurs losanges dorés SVG et pause au survol.
- **Section Menu & Expériences Trilogies (`components/sections/FeaturedMenu.tsx`)** :
  - 3 Wall Blocks fidèles au blueprint (*Le Potager Magnifié*, *Pêche Côtière*, *Racines & Héritage*).
  - Cartes images au format arche (`aspect-[3/4] rounded-t-full`) avec zoom doux au survol (`group-hover:scale-105`) et liseré or champagne.
- **Section Storytelling "Le Domaine" (`components/sections/Storytelling.tsx`)** :
  - Layout éditorial asymétrique grand format (5 cols édito / 7 cols visuel).
  - Récit sur le Chef Charlie Koffi, philosophie "De la terre à l'assiette", citation or champagne et repères chiffrés.
  - Composition d'images superposées avec masque SVG organique asymétrique (Pier88 Coast) et CircularBadge rotatif.
- **Section Carte Gastronomique Interactive WebGL (`components/sections/MenuWebGL.tsx`)** :
  - Layout HTML élégant avec 5 créations culinaires d'auteur.
  - Canvas R3F haute performance en arrière-plan architectural en arche dorée avec distorsion liquide GLSL.
  - Survol instantané sans freeze grâce au préchargement des textures et pause GPU automatique hors écran.
- **Moteur de Réservation Immersif (`components/reservation/`)** :
  - Overlay plein écran déclenché par le Header et tous les points d'appel du site (`data-lenis-prevent` pour défilement natif sans blocage).
  - Sélection géométrique dynamique des convives (1 à 8 personnes) avec trigonométrie SVG et proportions harmonisées.
  - Calendrier horizontal et sélection des services Déjeuner/Dîner compactés pour écrans d'ordinateurs portables.
  - Bouton magnétique avec animation d'implosion et confirmation immédiate, accessible sans coupure basse.
  - Curseur d'orfèvre rehaussé à `z-[100000]` au-dessus de l'overlay, sans friction, avec transition fluide vers le curseur texte natif sur les champs de saisie.
- **Validation technique** :
  - `npm run lint` : 0 avertissement, 0 erreur.
  - Code TypeScript strict sans `any`.
- **Serveur de développement** : Actif et opérationnel sur **http://localhost:3002** (documenté dans `~/dev/PORTS.md`).

## En cours

- En attente de la validation visuelle par l'utilisateur du Moteur de Réservation Ultra-Premium corrigé (visibilité totale de la souris, défilement complet et réactivité optimale).

## Bloquant / en attente d'une décision utilisateur

- Validation de l'expérience de réservation sur `http://localhost:3002` (ouverture via le bouton "Réserver" du Header).
- Prochaines orientations : Module de contact direct / WhatsApp conciergerie ou Galerie photographique du domaine.

## Dernière session

- **Correction disparition curseur** : Élévation de `CustomCursor` à `z-[100000]` (supérieur à `ReservationOverlay` `z-[99999]`), suppression du re-render React intempestif sur `mousemove`, et activation du curseur texte natif sur les `input/textarea`.
- **Correction coupure basse & défilement overlay** : Ajout de `data-lenis-prevent="true"`, passage de flexbox `items-center` à `items-start`, ajout de marges dynamiques et d'une scrollbar stylisée or champagne (`.overlay-scroll`).
- **Optimisation de la fluidité globale (FPS)** : Allègement du `backdrop-blur-2xl` à `backdrop-blur-md`, accélération matérielle GPU (`transform-gpu`) sur le calque de bruit SVG, suppression du `backdrop-blur` sur l'anneau du curseur en mouvement.
- Lint propre et serveur opérationnel sur `http://localhost:3002`.
