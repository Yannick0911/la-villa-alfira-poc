# PROJECT_STATUS.md

## Stack et décisions clés

- **Framework & Rendu** : Next.js 14 (App Router, TypeScript, React 18).
- **Style & Design System** : Tailwind CSS v3 avec palette stricte configurée :
  - Fond Écru minéral : `#F9F8F5`
  - Vert Émeraude profond : `#1B3B2B`
  - Or Champagne (accents & bordures) : `#D4AF37`
- **Typographie d'auteur** : `Playfair Display` (titres, menus, logo) & `Inter` (corps de texte) via `next/font/google`.
- **Moteur d'animation** : GSAP 3 (utilisé pour les transitions d'overlay et les micro-interactions du menu).
- **Texture d'ambiance** : Texture minérale organique tactile en SVG pur vectoriel (léger, sans dépendance externe).
- **Identité & Inspiration** : Restaurant gastronomique à Abidjan ("La Villa Alfira"), inspiration haute hospitalité (Gucci Osteria).
- **Règles design** : 100% icônes vectorielles SVG, zéro émoji Unicode dans l'interface, espace blanc directif.

## État actuel

- **Shell Global complété & validé au build** :
  - `app/layout.tsx` : Intégration des polices Playfair Display et Inter, background écru minéral texturé, texte vert émeraude, inclusion du Header et Footer.
  - `app/globals.css` : Définition des variables de thème, texture minérale organique en SVG pur, scrollbar personnalisée or/émeraude, sélection stylisée.
  - `components/layout/Header.tsx` :
    - Header fixe avec transition dynamique au scroll (transparent -> écru opacifié avec `backdrop-blur` et ombre subtile).
    - À gauche : Déclencheur burger vectoriel avec label "MENU" ouvrant un overlay plein écran animé avec GSAP.
    - Au centre : Logo emblématique stylisé "LA VILLA ALFIRA" avec monogramme géométrique et sous-titre "Haute Gastronomie • Abidjan".
    - À droite : Bouton CTA "Réserver" aux accents or champagne avec flèche vectorielle.
    - Overlay Menu : Navigation plein écran en vert émeraude profond avec staggered animation GSAP, liens numérotés, horaires, contact à Cocody et bouton de réservation.
  - `components/layout/Footer.tsx` :
    - Structure complète et aérée en vert émeraude nuit (`#12271C`), accent or champagne et texte écru.
    - Colonnes structurées : Navigation, Horaires de service (Mardi-Dimanche), Coordonnées (Cocody Rue des Jardins, Abidjan), Protocole de réception (dress code, voiturier).
    - Mentions légales et copyright 2026.
- **Build de production** : `npm run build` testé avec succès (compilation et linting validés, pages statiques générées).

## En cours

- En attente de la validation visuelle du layout global par l'utilisateur sur localhost avant de passer à l'étape suivante.

## Bloquant / en attente d'une décision utilisateur

- Validation visuelle du rendu (Header, Footer, typographie, palette de couleurs, texture minérale, fluidité du menu overlay).
- Cadrage et directives pour la section Hero de la page d'accueil (étape suivante).

## Dernière session

- Implémentation du shell global premium (Header, Footer, typographies, palette et texture minérale).
- Validation de compilation Next.js et enregistrement du commit `feat(layout): implémentation du shell global premium (header, footer, typo)`.
