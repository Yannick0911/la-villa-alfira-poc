# PROJECT_STATUS.md

## Stack et décisions clés

- **Framework & Rendu** : Next.js 14 (App Router, TypeScript, React 18).
- **Style & Design System** : Tailwind CSS v3 avec palette stricte configurée :
  - Fond Écru minéral : `#F9F8F5` / `#F0EDE6` (bandeau Marquee & fonds de cartes)
  - Vert Émeraude profond : `#1B3B2B` / `#12271C`
  - Or Champagne (accents, bordures & séparateurs) : `#D4AF37`
- **Typographie d'auteur** : `Playfair Display` (titres majeurs, menus, logo) & `Inter` (corps de texte & métadonnées) via `next/font/google`.
- **Moteur d'animation** : GSAP 3 avec `@gsap/react` (`useGSAP`) et `ScrollTrigger` pour le déploiement des séparateurs et l'apparition échelonnée des blocs.
- **Texture d'ambiance** : Calque fixe de bruit minéral organique vectoriel (`.bg-organic-noise`).
- **Images distantes** : Configuration de `images.unsplash.com` dans `next.config.mjs` pour le rendu optimisé Next.js.
- **Conformité Blueprint Gucci Osteria** :
  - Découpe d'arche `data-shape="upper_arch_tall"` traduite en `aspect-[3/4] rounded-t-full` avec liseré doré protecteur.
  - Micro-interaction `bottom-line-anim` et flèche vectorielle dynamique sur les boutons d'action "DÉCOUVRIR".
  - Séparateurs 1px s'étirant au scroll (`scaleX: 0 -> 1`) via `ScrollTrigger`.
  - Marquee infini fluide et pause au survol (`.animate-marquee-track`).
- **Règles design** : Zéro emoji Unicode dans l'UI, 100% icônes vectorielles SVG, espace blanc directif, aucun style "AI slop".

## État actuel

- **Layout Global** :
  - `Header.tsx` : Fixe devenant vitré (`backdrop-blur-md`) au scroll, logo centré, menu burger vectoriel plein écran animé GSAP, CTA de réservation or champagne.
  - `Footer.tsx` : 4 colonnes en vert émeraude nuit, navigation complète, horaires Mardi-Dimanche, protocole d'accueil et contact Cocody Abidjan.
- **Section Hero (`components/sections/Hero.tsx`)** :
  - Cadre immersif (92vh - 100vh), photographie texturée avec triple dégradé protecteur.
  - 5 éléments textuels d'accroche (Eyebrow terroirs, titre Playfair, sous-titre Inter, CTA interactifs, mentions Forbes & avis certifiés).
  - Animations GSAP d'entrée échelonnée et parallaxe cinématique au scroll.
- **Bandeau de Transition Marquee (`components/ui/Marquee.tsx`)** :
  - Bande passante infinie fluide de texte en écru minéral (`#F0EDE6`) avec séparateurs losanges dorés SVG.
  - Pause automatique au survol (`hover:animation-play-state: paused`).
- **Section Menu & Expériences (`components/sections/FeaturedMenu.tsx`)** :
  - Titre de section "Les Trilogies Gastronomiques" avec chapô et espace blanc directif.
  - 3 "Wall Blocks" fidèles au blueprint :
    1. *01 • Menu Végétal & Terroirs* — **Le Potager Magnifié** (Légumes d'antan étouffés, émulsion d'herbes sauvages).
    2. *02 • Pêche Côtière & Épices Rares* — **Pêche Côtière** (Arrivage Grand-Bassam & San-Pédro, combava et braises d'acajou).
    3. *03 • Grand Classique Sublimé* — **Racines & Héritage** (Attiéké croustillant, jus corsé cacao grand cru Divo et truffe d'Afrique).
  - Cartes images au format arche (`aspect-[3/4] rounded-t-full`) avec zoom cinématique (`group-hover:scale-105`) et liseré doré or champagne.
  - Révélation échelonnée des blocs (image + contenu) synchronisée avec `ScrollTrigger`.
  - Lignes de séparation horizontales animées (`scaleX: 0 -> 1`) entre chaque bloc.
  - Bouton CTA "DÉCOUVRIR" avec animation signature `blueprint-line-hover` et translation de la flèche SVG.
- **Intégration** : Composants montés sous le `<Hero />` dans `app/page.tsx`.
- **Validation technique** :
  - `npm run lint` : 0 avertissement, 0 erreur.
  - `npm run build` : Compilation Next.js App Router 100% réussie (5/5 pages statiques générées).
- **Serveur de développement** : Actif sur **http://localhost:3002** (documenté dans `~/dev/PORTS.md`).

## En cours

- En attente de la validation visuelle du contenu scrollable par l'utilisateur (Marquee, cartes arche, micro-interactions et séparateurs).

## Bloquant / en attente d'une décision utilisateur

- Validation esthétique et ergonomique du contenu scrollable de la page d'accueil sur `http://localhost:3002`.
- Décision sur les prochaines sections à intégrer (ex: Espace Événements / Réservation privée, Philosophie du Chef, Galerie du Domaine).

## Dernière session

- Création du composant `components/ui/Marquee.tsx`.
- Création du composant `components/sections/FeaturedMenu.tsx` (Wall Blocks arche, CTA blueprint, séparateurs animés ScrollTrigger).
- Intégration dans `app/page.tsx`.
- Ajout des règles CSS personnalisées (`@keyframes marquee`, `blueprint-line-hover`, `@keyframes bottom-line-anim`) dans `app/globals.css`.
- Vérification complète lint & build.
- Mise à jour exhaustive de `PROJECT_STATUS.md`.
