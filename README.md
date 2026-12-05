# La Villa Alfira — WebGL Liquid Distortion Hospitality Experience

**Live Demo:** [https://la-villa-alfira-poc.vercel.app](https://la-villa-alfira-poc.vercel.app)


![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Motion](https://img.shields.io/badge/Motion-GSAP_+_Lenis-88CE02?style=flat-square&logo=greensock&logoColor=black)
![QA](https://img.shields.io/badge/Verification-Production--verified_build_&_QA-2ea44f?style=flat-square)
![Type](https://img.shields.io/badge/Showcase-Creative_Engineering_Concept-111111?style=flat-square)

> **Creative Engineering Concept / Unsolicited Redesign** — Independent technical proof-of-concept created to demonstrate high-craft frontend engineering, motion design, and conversion-focused architecture for **Boutique Hospitality & Gastronomy (Abidjan)**. Not officially affiliated with the brand.

---

## Overview

Immersive boutique hospitality concept combining a custom WebGL liquid distortion shader in React Three Fiber with GSAP ScrollTrigger transitions and Zustand state orchestration.

---

## Architecture

```mermaid
flowchart LR
    USER["Desktop & Mobile Visitor"] --> UI["Next.js / Astro / React UI<br/>(Strict TS · Tailwind · Zero-Emoji SVG)"]
    UI --> MOTION["Motion & 3D Layer<br/>(GSAP ScrollTrigger · Lenis · Three.js / WebGL)"]
    UI --> CONV["Conversion Layer<br/>(Interactive Catalog · WhatsApp / Booking Flow)"]
    QA["Automated QA & Security<br/>(Vitest · Playwright · Gitleaks)"] -.-> UI
```

---

## Tech Stack

- **Core Stack**: Next.js 14 (App Router), TypeScript, Tailwind CSS, Three.js / React Three Fiber, Drei, GSAP + ScrollTrigger, Lenis, Zustand
- **Engineering Discipline**: Strict TypeScript, zero native Unicode emojis in UI (custom SVGs / Lucide icons), automated QA, and `gitleaks` pre-commit verification.

---

## Development Timeline & Metrics

| Metric | Value |
|---|---|
| **Development Window** | Sep 2026 – Dec 2026 |
| **Active Build Days** | 5 active days |
| **Commit History** | 18 commits |
| **Verification** | Production-verified build & QA |
| **Role** | Solo Creative Developer & Design Engineer |

---

## Local Setup

```bash
pnpm install   # or npm install
pnpm dev  # or npm run dev
```

---

## Author

Built by **Yannick Sica** — Full-Stack Engineer, Creative Developer & AI-Native Solo Builder (Abidjan, Côte d'Ivoire).
