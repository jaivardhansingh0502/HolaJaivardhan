# Jaivardhan Singh — Portfolio

Interactive developer portfolio built with **React + TypeScript + Vite**, featuring a full-screen interactive halftone dot-matrix canvas of the BIT Mesra Main Building, a 3D stacked intro deck, live project sandboxes (**Gambit Engine**, **MathBridge AI** with Priyansh Tiwari, and real-time **J.A.R.V.I.S. Mark VII**), GitHub/LeetCode telemetry, an AFK photography showcase, mini-games, and an embedded `⌘K` AI Twin Spotlight.

## Tech Stack & Structure

- **React 19 + TypeScript + Vite** ([package.json](package.json), [vite.config.ts](vite.config.ts), [tsconfig.json](tsconfig.json))
- `src/App.tsx` & `src/components/` — Modular `.tsx` components (`BitCampusHero`, `IntroStackDeck`, `BentoVault`, `Pipeline3D`, `LiveSandboxes`, `CodingProof`, `PhotoShowcase`, `GameBreak`, `FinaleContact`, `FloatingDock`, `AiTwinSpotlight`, `DotBackground`)
- `src/data/profile.ts` — Typed portfolio profile, projects, GitHub, LeetCode, and gallery data
- `src/styles/main.css` — Light editorial studio design system, spring motion & Jarvis HUD styles
- `public/assets/` — Campus & photography assets
- `.github/workflows/deploy.yml` — GitHub Actions CI build & GitHub Pages deployment

## Local Development

```bash
npm install
npm run dev
```

To build and preview the production bundle locally:

```bash
npm run build
npm run preview
```
