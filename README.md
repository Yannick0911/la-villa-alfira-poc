# La Villa Alfira

Site vitrine POC pour La Villa Alfira, restaurant gastronomique d'exception à Cocody, Abidjan. Expérience premium à forte identité visuelle : storytelling du domaine et du Chef, carte interactive en distorsion WebGL, parallaxe 3D, transition jour/nuit, et portail de réservation immersif.

**Statut** : POC pour cold pitch commercial. Le formulaire de réservation est fonctionnel côté interface mais ne transmet aucune donnée (aucun backend n'est branché à ce stade — voir `PROJECT_STATUS.md`).

## Stack technique

- [Next.js 14](https://nextjs.org) (App Router) + TypeScript strict
- [Tailwind CSS](https://tailwindcss.com)
- [GSAP](https://gsap.com) + ScrollTrigger pour les animations au scroll
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) / Three.js pour le shader de distorsion liquide WebGL
- [Lenis](https://lenis.darkroom.engineering) pour le défilement fluide
- [Zustand](https://zustand-demo.pmnd.rs) pour l'état global (portail de réservation)

## Installation et lancement local

```bash
pnpm install
pnpm dev
```

Le serveur de développement démarre sur [http://localhost:3002](http://localhost:3002) (port fixé dans `package.json`, voir `~/dev/PORTS.md` pour le registre partagé entre projets).

Autres commandes disponibles :

```bash
pnpm build   # build de production
pnpm start   # sert le build de production
pnpm lint    # ESLint (next/core-web-vitals + next/typescript)
```

## Structure du projet

```
app/                  Layout racine, page unique, metadata SEO (robots.ts, sitemap.ts, opengraph-image.jpg)
components/
  layout/              Header, Footer
  sections/            Sections de la page (Hero, Storytelling, MenuWebGL, ...)
  reservation/         Portail de réservation (overlay, sélecteurs)
  ui/                  Curseur custom, préchargeur, marquee, texture d'arrière-plan
  webgl/               Scène et shader de distorsion liquide (React Three Fiber)
store/                 Store Zustand (état du portail de réservation)
public/images/         Photographies réelles du restaurant (chef, plats, logo)
public/videos/         Vidéos d'ambiance et de préparation
docs/                  Documentation de suivi et rapports d'audit
```

## Déploiement

Pas encore déployé en ligne — POC en préparation pour présentation commerciale.
