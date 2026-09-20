# PROJECT_STATUS.md

## Stack et décisions clés

- **Framework & Rendu** : Next.js 14 (App Router, TypeScript, React 18).
- **Gestion d'État Global** : Zustand (`zustand` v5.0.15) pour l'orchestration centralisée du portail de réservation, des créneaux, du nombre de couverts, du choix d'expérience et des flux modaux.
- **Unification Totale des CTA de Réservation** :
  - Éradication complète des ancres mortes `#reservation` sur l'ensemble du site.
  - Tous les points de contact d'appel à l'action (`Header`, `Hero`, `FeaturedMenu`, `SignatureParallax`, `DayNightAtmosphere`, `MenuWebGL`, `Footer`) déclenchent directement l'action Zustand `openReservation()`.
- **Effet Drap — Transition de Réservation par Morphing SVG (`ReservationOverlay.tsx`)** :
  - Rideau plein écran cinématique inspiré des transitions théâtrales de studios Awwwards (Pier88, Locomotive).
  - Morphing d'attribut `d` d'un `<path>` SVG en coordonnées normalisées (`viewBox="0 0 100 100"`, `preserveAspectRatio="none"`) :
    - Structure géométrique strictement isomorphique à 5 commandes : `M 0,y1 Q 50,cy1 100,y2 L 100,y3 Q 50,cy2 0,y4 Z`.
    - À l'ouverture : le drap surgit du bas de l'écran avec une cambrure organique ascendante (`cy = -25`), se tend à l'horizontale en couvrant 100% du viewport, puis révèle la carte de réservation par translation et scale adouci.
    - À la fermeture : la carte s'efface délicatement, puis le bas du rideau s'arque vers le haut pour se retirer par le sommet de l'écran (`cy = -20`), dévoilant la page sous-jacente.
    - Liseré d'or architectural à la crête du drap via `linearGradient` (`#D4AF37` / `#F9F8F5`).
    - Fermeture accessible et intuitive : touche `Escape`, clic en dehors de la carte sur le fond d'ambiance (`handleBackdropClick`), et bouton circulaire doré (✕).
- **Bouton Interactif "Retour en Haut" (`Footer.tsx`)** :
  - Capsule d'orfèvre bordée d'or champagne avec micro-interaction de double flèche roulante verticale (Awwwards Roll-up) :
    - Conteneur `overflow-hidden` masquant deux flèches SVG empilées.
    - Au survol : `group-hover:-translate-y-1/2` avec courbe d'accélération fluide `cubic-bezier(0.76,0,0.24,1)` créant un roulement ascendant infini.
  - Intégration parfaite avec l'inertie Lenis via `window.scrollTo({ top: 0, behavior: "smooth" })`.
- **Matière Organique & Fond Terroir (`components/ui/TerroirTexture.tsx`)** :
  - Fond texturé tactile permanent (`fixed inset-0 pointer-events-none z-0`) monté dans `app/layout.tsx`.
  - Grain terre crue / papier d'art via filtre SVG `feTurbulence` très fin (`opacity: 0.035`, `mix-blend-multiply`).
  - Courbes topographiques d'orfèvre vectorielles inspirées des terrasses agricoles du domaine (opacité 2.8%, liseré or champagne `#D4AF37`).
- **Trilogies Gastronomiques en Sticky Card Stacking (`components/sections/FeaturedMenu.tsx`)** :
  - Stage 100vh épinglé via `ScrollTrigger.pin: true` (`scrub: 0.9`, `end: "+=240%"`).
  - Empilement physique Z-Index des 3 Trilogies (*Le Potager Magnifié*, *Pêche Côtière*, *Racines & Héritage*).
  - Décalage de profondeur (`scale: 0.93`, `yPercent: -4%`) et assombrissement d'atmosphère progressif (`opacity: 0.42` puis `0.65`).
  - HUD fixe en haut du stage avec compteur en temps réel (`01 / 03`, `02 / 03`, `03 / 03`) et pastilles actives.
- **Moteur de Réservation Ultra-Premium (`components/reservation/`)** :
  - **Sélecteur Géométrique de Convives (`GuestSelector.tsx`)** : Découpe trigonométrique SVG vectorielle en 1 à 8 segments équitables avec transition élastique GSAP (`elastic.out`).
  - **Sélecteur Minimaliste Date & Heures (`TimePicker.tsx`)** : Slider des 14 prochains jours et sélection Midi/Soir.
  - **Portail Plein Écran Immersif (`ReservationOverlay.tsx`)** : Défilement natif sans blocage (`data-lenis-prevent="true"`), verrouillage Lenis (`lenis:stop` / `lenis:start`) et bouton magnétique `quickTo`.
- **Expériences Immersives Awwwards (`components/sections/`)** :
  - **Parallaxe 3D Multi-Calques Signature (`SignatureParallax.tsx`)** : Calque Arrière-plan (`z-0`) typographique, Calque Médian (`z-10`) flacon d'auteur sous arche dorée, Calque Premier Plan (`z-20`) botanique floutée DoF.
  - **Atmosphère Diurne & Nocturne (`DayNightAtmosphere.tsx`)** : Épinglage plein écran avec balayage horizontal sans distorsion Déjeuner (Jour) / Dîner (Nuit).
- **Moteur 3D & Shaders WebGL (`Three.js` + `@react-three/fiber` + `@react-three/drei`)** :
  - Shaders de distorsion liquide et mix morphologique piloté par GSAP sur `MenuWebGL.tsx`.
  - Pause automatique hors écran par `IntersectionObserver` et préchargement asynchrone des textures.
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
  - `<ReservationOverlay>` monté en racine avec transition "Effet Drap" SVG morphing.
  - `<Preloader>` au chargement initial.
  - Provider `<SmoothScroll>` englobant toute l'application.
  - `<TerroirTexture>` injectant le grain terre crue et les lignes topographiques d'orfèvre.
  - Curseur magnétique `<CustomCursor>` actif à 120fps au z-index le plus haut (`z-[100000]`).
  - `Header.tsx` fixe à effet de verre minéral et burger menu GSAP.
  - `Footer.tsx` enrichi du bouton interactif "Haut de page" avec roll-up double flèche.
- **Enchaînement narratif fluide de la page d'accueil (`app/page.tsx`)** :
  1. `<Hero />` : Cadre immersif avec photographie texturée, parallaxe et CTA direct Zustand.
  2. `<Marquee />` : Bandeau de défilement continu avec séparateurs dorés SVG.
  3. `<FeaturedMenu />` : Trilogies gastronomiques en Sticky Card Stacking épinglé au scroll.
  4. `<Storytelling />` : Le Domaine et le Chef Charlie Koffi avec masque organique Pier88 et CircularBadge.
  5. `<SignatureParallax />` : Parallaxe 3D multi-calques (z-0 typo géante, z-10 flacon d'auteur, z-20 botanique floutée DoF).
  6. `<DayNightAtmosphere />` : Expérience épinglée au scroll avec transition horizontale Déjeuner / Dîner.
  7. `<MenuWebGL />` : Carte gastronomique interactive avec shaders GLSL de distorsion liquide et CTA Zustand.
- **Validation technique** :
  - `npm run lint` : 0 avertissement, 0 erreur.
  - Code TypeScript strict sans `any`.
  - 100% des boutons de réservation connectés au store Zustand (0 ancre morte).
  - Accélération matérielle `transform-gpu` sur les éléments cinématiques.
- **Serveur de développement** : Actif et opérationnel sur **http://localhost:3002** (documenté dans `~/dev/PORTS.md`).

## Jalons complétés

- [x] **Fondation & Blueprint Initial** : Hero, Header, Navigation, Palette Écru / Émeraude / Or.
- [x] **Physique & Immersion** : Smooth scroll Lenis, Curseur magnétique d'orfèvre, Section Storytelling avec masque Pier88.
- [x] **Carte Gastronomique WebGL** : Shaders de distorsion liquide GLSL, scène Three.js optimisée.
- [x] **Portail de Réservation Ultra-Premium** : Sélecteur trigonométrique de convives, TimePicker, store Zustand.
- [x] **Sections 3D & Atmosphères** : Parallaxe 3D multi-calques Signature et volet horizontal Diurne/Nocturne épinglé.
- [x] **Matière Terroir & Sticky Stacking** : Grain terre crue + courbes topographiques, refonte du menu en cartes empilées.
- [x] **Polish UX & Curtain Transition** : Effet drap SVG morphing sur l'overlay de réservation, unification complète des CTA et bouton retour en haut à double flèche roulante.

## En cours

- En attente du retour utilisateur sur la transition "Effet Drap" du portail de réservation et les micro-interactions du Footer.

## Bloquant / en attente d'une décision utilisateur

- Aucun blocage technique. Le site fonctionne à 60-120fps sur `http://localhost:3002`.
- Prochaines orientations : Salons privés, Conciergerie WhatsApp ou Galerie d'artisanat.

## Dernière session

- **Implémentation de l'"Effet Drap" (SVG Morphing Curtain)** sur `ReservationOverlay.tsx` : Animation cinématique du rideau avec un chemin SVG normalisé à 5 commandes interpolées par GSAP et liseré d'or dégradé.
- **Unification 100% des CTA de Réservation** : Remplacement de tous les liens `#reservation` dans `Hero.tsx`, `MenuWebGL.tsx` et `Footer.tsx` par des déclencheurs directs Zustand `openReservation()`.
- **Ajout du bouton interactif "Haut de page"** dans `Footer.tsx` avec effet Awwwards double-arrow roll-up et défilement fluide Lenis.
- **Gestion des interactions et accessibilité** : Ajout de la fermeture par touche `Escape` et par clic sur l'arrière-plan de l'overlay avec `stopPropagation` sur la carte.
- **Validation globale** : `npm run lint` validé avec 0 warning et 0 erreur.
