# WebCraft Intelligence

A practical framework for distinctive, accessible websites built with AI coding agents.

## Interactive field guide

The guide is a Vite + React app rebuilt around the supplied PDF's sequence: **Designer → Animator → Library**.

### Local development

```bash
npm install
npm run dev
```

### Production build

```bash
npm run build
npm run preview
```

## Stack

- React + Vite
- GSAP + ScrollTrigger for scroll choreography
- ThreeUI Community + Three.js for the ready-made WebGL visual
- Lucide React icons
- Web Audio API for five generated UI cues: tap, select, copy, complete and open

Sound is off by default. No autoplay. Content and core controls remain usable without sound or WebGL.

## Guide features

- Nine PDF skills with search, group filters and copyable install commands
- Interactive Designer / Animator / Library workflow tabs
- Seven PDF inspiration sources and seven example websites
- Editable starter-prompt builder with clipboard action
- Persistent launch checklist and progress indicator
- Optional sound toggle, reduced-motion support and responsive navigation

## Deploy

Vercel: project root `./`, build command `npm run build`, output directory `dist`.

GitHub Pages workflow builds and publishes `dist`.

## Licences and attribution

ThreeUI Community is MIT licensed. Bundled fonts and third-party assets may carry separate notices; review upstream notices before redistribution. Inspiration websites are credited and linked; their showcased source code and proprietary assets are not copied.

- [ThreeUI Community](https://github.com/MengTo/threeui)
- [GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)
- [Research benchmark](docs/research-benchmark.md)

Canonical agent skills are in `.agents/skills/`, mirrored to `.claude/skills/` and `.github/skills/`.
