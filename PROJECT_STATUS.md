# PROJECT_STATUS.md

## Stack et décisions clés

- **Framework & Rendu** : Next.js 14 (App Router, TypeScript, React 18).
- **Style & Design System** : Tailwind CSS v3 avec palette stricte configurée :
  - Fond Écru minéral : `#F9F8F5`
  - Vert Émeraude profond : `#1B3B2B` / `#12271C`
  - Or Champagne (accents & lueurs) : `#D4AF37`
- **Typographie d'auteur** : `Playfair Display` (titres, menus, logo) & `Inter` (corps de texte) via `next/font/google`.
- **Moteur d'animation** : GSAP 3 avec `@gsap/react` (`useGSAP`) et `ScrollTrigger` pour les révélations séquentielles et le parallaxe.
- **Texture d'ambiance** : Calque fixe de bruit minéral organique tactile en SVG pur vectoriel (`.bg-organic-noise`).
- **Images distantes** : Configuration de `images.unsplash.com` dans `next.config.mjs` pour le rendu optimisé Next.js.
- **Règles design** : Zéro emoji Unicode dans l'UI, 100% icônes vectorielles SVG, espace blanc directif, aucun style "AI slop".

## État actuel

- **Layout Global** :
  - `Header.tsx` : Header fixe devenant opaque/vitré (`backdrop-blur-md`) au scroll, logo centré, burger vectoriel avec overlay plein écran animé avec GSAP, bouton de réservation or champagne.
  - `Footer.tsx` : Footer 4 colonnes en vert émeraude nuit, navigation complète, horaires Mardi-Dimanche, contact Cocody Abidjan et protocole d'accueil.
- **Section Hero (`components/sections/Hero.tsx`) complétée et animée** :
  - Format immersif (92vh - 100vh) avec cadre architectural épuré (inspiration Gucci Osteria).
  - Image de fond haute résolution Unsplash texturée avec triple dégradé protecteur (teinte émeraude sombre, vignette radiale et texture organique) garantissant une lisibilité optimale.
  - Les 5 éléments de contenu imposés sont intégrés fidèlement :
    1. Eyebrow : *Haute gastronomie de la terre à l'assiette • Cocody II Plateaux* (avec filets or champagne).
    2. Titre : *L'art culinaire ivoirien magnifié par notre potager biologique* (Playfair Display majestueux).
    3. Sous-titre : *Une expérience sensorielle unique au cœur d'un domaine naturel préservé de 3 000 m²* (Inter).
    4. CTA primaire : *Réserver votre table* (micro-interaction au survol, lueur dorée, flèche SVG) + lien secondaire *Découvrir la carte*.
    5. Preuve sociale : *Recommandé par Forbes Afrique • 600+ avis gastronomiques certifiés* + indicateur de défilement animé.
  - **Animations GSAP (`useGSAP`)** :
    - Timeline d'entrée : Révélation progressive (stagger) des textes avec translation verticale douce (`y: 40 -> 0`) et opacité, combinée à une respiration d'échelle de l'image (`scale: 1.18 -> 1.05`).
    - Parallaxe au scroll : Déplacement cinématique lié au scroll de la page via `ScrollTrigger` (`scrub: 0.6`).
- **Intégration** : Section Hero montée dans `app/page.tsx`.
- **Validation technique** : `npm run build` exécuté avec succès (0 erreur de lint, types TypeScript stricts validés, génération SSG propre).
- **Serveur de développement** : Actif en tâche de fond sur **http://localhost:3002** (port documenté dans `~/dev/PORTS.md`).

## En cours

- En attente de la validation visuelle du Hero par l'utilisateur sur le navigateur local.

## Bloquant / en attente d'une décision utilisateur

- Validation du rendu esthétique du Hero (ambiance visuelle, typographie, lisibilité, rythme des animations d'entrée et parallaxe).
- Validation de la section suivante à concevoir (ex: Le Potager & la Philosophie du Chef, La Carte Gastronomique, ou Les Espaces du Domaine).

## Dernière session

- Ajout de `@gsap/react` et configuration d'Unsplash dans `next.config.mjs`.
- Création du composant `Hero.tsx` avec les 5 éléments textuels, `useGSAP` et ScrollTrigger.
- Intégration du Hero dans `app/page.tsx`.
- Test de compilation de production et enregistrement du commit `feat(home): ajout du hero animé avec animations GSAP et contenu premium`.
