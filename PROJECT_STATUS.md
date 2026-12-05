# PROJECT_STATUS.md

**Statut du Projet : POC VALIDÉ ET OPTIMISÉ - PRÊT POUR COLD PITCH**

## Stack et décisions clés

Next.js 14 (App Router) + TypeScript strict, Tailwind CSS, GSAP/ScrollTrigger pour le motion design, React Three Fiber/Three.js pour le shader de distorsion liquide WebGL, Lenis pour le scroll fluide, Zustand pour l'état global. Aucun backend, aucune base de données - décision assumée pour ce stade : le projet est un POC de présentation commerciale (cold pitch), pas une plateforme de réservation opérationnelle. Type de projet : vitrine premium (autorise l'exception "effet waouh" de `30-web-design-workflow.md` sur le budget de chargement réseau, la fluidité une fois chargé reste non négociable).

## État actuel

- `next build`, `next lint` et `tsc --noEmit` passent sans erreur ni avertissement.
- Assets réels du client intégrés dans `public/images/` et `public/videos/` : photo du Chef Charlie Koffi, logotype manuscrit officiel (fond détouré en transparence), 4 des 5 photos de plats de la carte interactive, vidéo d'ambiance du domaine (en fond du Hero, fondu progressif pour préserver le LCP) et vidéo de préparation/dressage (en fond discret de la section Trilogies).
- Correctifs d'accessibilité de l'audit du 2026-09-22 appliqués : contraste du texte or sur fond clair corrigé (`#D4AF37` → `#B89326` sur les 5 sections concernées), indicateur de focus clavier visible ajouté sur les 8 éléments interactifs qui en étaient dépourvus, cibles tactiles du sélecteur de dates/convives et du bouton de fermeture portées à 44×44px, double `<h1>` simultané corrigé (le titre du préchargeur est redevenu un `<p>`), bordure latérale "signature IA" retirée de `Storytelling.tsx`.
- `prefers-reduced-motion` respecté : curseur personnalisé et bandeau défilant désactivés, curseur natif restauré en conséquence.
- Dette technique de l'audit ponytail purgée : dépendances mortes `clsx`/`tailwind-merge` retirées (lockfile mis à jour), configuration de tokens Tailwind jamais utilisée supprimée (`ecru`/`emerald`/`gold`, variables CSS `--ecru`/`--emerald`/`--gold-champagne`).
- SEO de base ajouté via les conventions natives Next.js : `app/robots.ts`, `app/sitemap.ts`, `app/opengraph-image.jpg` (vraie photo de plat) + métadonnées Open Graph/Twitter dans `app/layout.tsx`.
- `README.md` réécrit, `la-villa-alfira_BLUEPRINT.md` et `la-villa-alfira_INIT.md` déplacés vers `docs/`.
- **Représentation corrigée sur les 2 images restantes qui montraient des personnes** : les stocks Unsplash montrant des mains/personnes à peau claire (carte "Pêche Côtière" de `FeaturedMenu.tsx`, carte "Élixir Tellurique" de `SignatureParallax.tsx`) ont été remplacés par de vraies images extraites des vidéos du client (mains du chef en cuisine, main tenant le cocktail signature) - peau noire, cohérent avec le contexte ivoirien. Les 6 autres images encore sur Unsplash ne montrent aucune personne (nourriture/feuillage/salle vide) et n'étaient donc pas concernées.
- **Vidéo de fond de `FeaturedMenu.tsx` rendue réellement visible** : `opacity-[0.07]` (quasiment invisible sur fond clair) remplacé par `mix-blend-multiply opacity-90`, qui restitue la couleur pleine de la vidéo sur le fond ecru au lieu de la déteindre en blanc.
- Serveur de développement sur **http://localhost:3002** (voir `~/dev/PORTS.md`).
- **Optimisation Compositing Vidéo validée** : le filtre SVG `<feTurbulence>` du calque `TerroirTexture.tsx` (grain recalculé en direct sur tout le viewport) a été supprimé - il faisait double emploi avec le calque `.bg-organic-noise` déjà présent juste en dessous dans `app/layout.tsx`, qui restitue le même grain via une image raster pré-calculée (coût GPU quasi nul au lieu d'un filtre procédural par frame). Le `backdrop-blur-md` du `Header.tsx` (recalculé à chaque frame de scroll sous l'en-tête fixe) a été remplacé par un fond plus opaque (`/90` → `/95`) sans perte d'élégance perceptible. Les vidéos de fond (`Hero.tsx`, `FeaturedMenu.tsx`) ont reçu `pointer-events-none`, `transform-gpu` et `disablePictureInPicture`. Objectif : fluidité du scroll Lenis pendant un enregistrement d'écran (Loom), le GPU n'ayant plus à partager son budget entre l'encodage vidéo et deux calques de bruit + un flou plein écran. Vérifié : aucun `backdrop-blur` sur `ReservationOverlay.tsx` (contrairement à une hypothèse initiale) - rien à y changer. Non touché, hors périmètre : le filtre CSS `brightness/contrast` appliqué en direct sur la vidéo du Hero (coût GPU réel mais changerait l'étalonnage visuel voulu par le client) et les 4 `backdrop-blur-md` restants sur des petits badges non fixes (`FeaturedMenu.tsx`, `SignatureParallax.tsx` ×2, `DayNightAtmosphere.tsx`) - surface trop réduite pour justifier une perte d'élégance sans consigne explicite.

## En cours

Rien d'activement en chantier au moment de cette mise à jour - le pass d'intégration assets + accessibilité + hygiène technique vient de se conclure.

## Bloquant / en attente d'une décision utilisateur

- **Next.js reste en 14.2.35**, qui porte 2 CVE critiques (RCE non authentifiée) sans correctif disponible hors branche 15.x - la mise à jour a été explicitement écartée de ce cycle sur consigne directe ; à traiter avant toute mise en production réelle (voir `docs/AUDIT-2026-09-22.md` section 1.4).
- **Le formulaire de réservation reste factice** : aucune donnée n'est transmise nulle part (comportement volontaire pour ce POC, interdiction explicite d'y brancher un backend pour ce cycle).
- **La photo du plat "La Sphère Cacao & Poivre Fumé" (dessert) reste un hotlink Unsplash** - aucune photo réelle de dessert n'a été fournie parmi les assets clients disponibles ; les 4 autres plats de `MenuWebGL.tsx` utilisent désormais de vraies photos de la maison.
- **2 des 3 cartes de trilogies de `FeaturedMenu.tsx` restent sur des hotlinks Unsplash** ("Le Potager Magnifié", "Racines & Héritage" - sans personnes visibles, donc pas concernées par le correctif de représentation) - les 4 photos de plats fournies ont toutes été affectées à `MenuWebGL.tsx` ; les réutiliser ici aurait créé une duplication visible de la même photo à deux endroits différents de la même page. Nécessite des photos supplémentaires du client.
- **L'image "Jour" de `DayNightAtmosphere.tsx`** (salle de restaurant vide, vue sur des montagnes) **ne ressemble pas à un cadre ivoirien/tropical** - aucune personne n'y figure, donc hors périmètre du correctif de représentation demandé, mais le décor ne colle pas au Domaine. Nécessite une vraie photo de salle ou de terrasse du restaurant.
- **Aucune page légale ni bandeau de consentement cookies** - toujours en attente, non traité dans ce cycle (hors périmètre de la tâche en cours).
- **Coordonnées de contact toujours factices** (téléphone, adresse) - à remplacer par les vraies coordonnées avant diffusion du lien de pitch.

## Dernière session

Optimisation du compositing GPU pour fluidifier l'enregistrement d'écran (Loom) : suppression du filtre `feTurbulence` redondant de `TerroirTexture.tsx` (au profit du calque `.bg-organic-noise` déjà existant et déjà utilisé partout ailleurs dans le site), remplacement du `backdrop-blur-md` du `Header.tsx` par un fond plus opaque, et ajout de `pointer-events-none`/`transform-gpu`/`disablePictureInPicture` sur les deux vidéos de fond. Session précédente : intégration des assets réels du client (chef, logo, 4 plats, 2 vidéos), correctifs d'accessibilité P1 de l'audit (contraste, focus clavier, cibles tactiles, hiérarchie de titres, reduced-motion) et purge de la dette technique ponytail (dépendances mortes, tokens inutilisés) - sans mise à jour de Next.js ni logique backend, conformément à la consigne du cycle.
