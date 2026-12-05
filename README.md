# Anan Qrareya: portfolio

Personal site of Anan Qrareya, R&D Engineer (Full Stack) at Freightos.

The nav shows reading progress as a rollout percentage, the Experience section has a "quick read" switch for one line per role, and the nav toggles light or dark colours. The feature flag section has a small rules engine visitors can play with. It's a nod to the feature flag service I built at Freightos.

## Stack

- React 19 and TypeScript, built with Vite
- Tailwind CSS v4, configured in `src/index.css`
- Schibsted Grotesk and JetBrains Mono, self-hosted through Fontsource
- No backend, no API keys: the contact section links to email, LinkedIn, GitHub and WhatsApp

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check and build to dist/
npm run preview  # serve the built site
```

## Updating the content

All text lives in [`src/content.ts`](src/content.ts): experience, the feature flag service case study, projects, skills, education and certifications. Components only lay it out.

- New CV: replace `public/Anan-Qrareya-CV.pdf`.
- Project screenshots: `src/assets/*.webp`.
- Social preview image: `public/og.png`.

## Layout

```
src/
  content.ts        every word on the site
  flags.tsx         the page's feature flags (React context + localStorage)
  components/
    Nav, Hero, Experience, Fusion, Playground, Projects, Skills, Contact
  hooks.ts          scroll progress and in-view helpers
```
