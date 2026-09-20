# PROJECT_STATUS.md

## Stack et décisions clés

- **Framework & Rendu** : Next.js 14 (App Router, TypeScript, React 18).
- **Style & Design System** : Tailwind CSS v3 avec palette stricte configurée :
  - Fond Écru minéral : `#F9F8F5` / `#F0EDE6` (sections éditoriales, cartes, bandeau)
  - Vert Émeraude profond : `#1B3B2B` / `#12271C` (texte, contrastes nocturnes, médaillons)
  - Or Champagne (accents, contours, filets et lueurs) : `#D4AF37`
- **Physique & Moteur d'Animation Awwwards** :
  - **Lenis (`lenis` v1.3.26)** : Moteur de défilement doux (Smooth Scroll) avec interpolation d'inertie physique naturelle (`duration: 1.25s`, easing exponentiel).
  - **GSAP 3 + `@gsap/react` (`useGSAP`) + `ScrollTrigger`** : Synchronisation bidirectionnelle fluide entre Lenis et GSAP Ticker (`lagSmoothing(0)`), révélations échelonnées et parallaxe.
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
- **Section Menu & Expériences (`components/sections/FeaturedMenu.tsx`)** :
  - "Les Trilogies Gastronomiques" avec 3 Wall Blocks fidèles au blueprint (*Le Potager Magnifié*, *Pêche Côtière*, *Racines & Héritage*).
  - Cartes images au format arche (`aspect-[3/4] rounded-t-full`) avec zoom doux au survol (`group-hover:scale-105`) et liseré or champagne.
  - Séparateurs horizontaux animés au scroll (`scaleX: 0 -> 1`) et CTA "DÉCOUVRIR" avec animation signature `blueprint-line-hover`.
- **Section Storytelling "Le Domaine" (`components/sections/Storytelling.tsx`)** :
  - Layout éditorial asymétrique grand format (5 cols édito / 7 cols visuel).
  - Titre "L'Éden de Cocody", récit sur le Chef Charlie Koffi et la doctrine radicale "De la terre à l'assiette".
  - Encadré citation / manifeste culinaire à liseré or champagne.
  - Bloc repères chiffrés : `3 000 m²` (Éden Vivant), `100%` (Permaculture), `0 km` (Terre à l'Assiette).
  - Composition d'images superposées avec masque SVG organique asymétrique (inspiration Pier88 Coast) et photo secondaire du Chef avec parallaxe GSAP.
  - Badge circulaire rotatif interactif "LA VILLA ALFIRA ✦ 3000M² DE NATURE ✦" avec cœur de monogramme VA.
  - CTA "Découvrir la philosophie du Chef" avec micro-interaction de survol blueprint.
- **Validation technique** :
  - `npm run lint` : 0 avertissement, 0 erreur.
  - `npm run build` : Compilation Next.js App Router 100% réussie (5/5 pages statiques générées).
- **Serveur de développement** : Actif et opérationnel sur **http://localhost:3002** (documenté dans `~/dev/PORTS.md`).

## En cours

- En attente de la validation visuelle globale par l'utilisateur sur `http://localhost:3002` (fluidité du Smooth Scroll Lenis, précision du Custom Cursor et élégance de la section Storytelling).

## Bloquant / en attente d'une décision utilisateur

- Retour visuel de l'utilisateur sur l'inertie de scroll et les masques SVG organiques.
- Arbitrage sur la prochaine étape : Section Espaces Privatifs / Événements, Formulaire de Réservation immersif ou Galerie dynamique.

## Dernière session

- Installation de `lenis` v1.3.26 via `pnpm`.
- Création du provider `components/ui/SmoothScroll.tsx` synchronisé avec GSAP ScrollTrigger ticker.
- Création du composant `components/ui/CustomCursor.tsx` (GSAP quickTo, halo magnétique, exclusion mobile propre).
- Création du composant `components/sections/Storytelling.tsx` avec masque SVG organique asymétrique, CircularBadge en rotation continue et repères éditoriaux du domaine.
- Intégration dans `app/layout.tsx`, `app/page.tsx` et `app/globals.css`.
- Validation TypeScript stricte et compilation de production réussie.
