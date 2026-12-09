# WebCraft Intelligence

A creative field guide for building distinctive, useful websites with AI coding agents.

## Local development
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Stack
- React 19 + Vite
- React Three Fiber 9 + Three.js + Drei for the interactive procedural 3D sculpture
- GSAP + ScrollTrigger for page choreography and reveal transitions
- Lucide React for interface icons
- Web Audio API for optional interface tones (off by default)

React Three Fiber 9 is paired with React 19. The scene uses procedural geometry rather than a remote model. Content remains available when WebGL is unavailable or reduced motion is enabled.

## Field guide
- Designer → Animator → Library workflow
- Nine skills with live search, category filters and copyable commands
- Reference sites and examples from the source guide
- Creative brief builder with generated prompt and copy action
- Persistent launch checklist
- Responsive navigation, keyboard focus states and reduced-motion support
- Optional sound; no autoplay

## Deploy
GitHub Pages builds and publishes the Vite `dist` directory through `.github/workflows/deploy-pages.yml`.

## Attribution and licences
Review each upstream licence and current terms before redistribution. Inspiration sites are linked for study; their source code, logos and proprietary assets are not copied.
- [React Three Fiber documentation](https://r3f.docs.pmnd.rs/getting-started/introduction)
- [Drei repository](https://github.com/pmndrs/drei)
- [GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)
- [Design research benchmark](docs/research-benchmark.md)

Canonical agent skills are in `.agents/skills/`, mirrored to `.claude/skills/` and `.github/skills/`.
