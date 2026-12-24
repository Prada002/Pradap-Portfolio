# Pradap M — Full Stack Developer Portfolio

An editorial, motion-driven portfolio for **Pradap M** — Full Stack Developer (React.js, Node.js) — built with React, TypeScript, Vite, Lucide React, and GSAP + ScrollTrigger.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Lint

```bash
npm run lint
npm run build
npm run preview
```

## Updating Portfolio Content

All biography copy, education, architecture layers, skills, experience highlights, projects, and contact/social links live in a single verified data module:

- `src/data/portfolioData.ts`

## Adding or Replacing the Hero Walking Video

The hero section uses `src/assets/pradap.jpg` as an editorial portrait and automatic video poster/fallback. To enable a walking video:

1. Place your MP4 video inside `public/` (for example, `public/hero-walk.mp4`).
2. Update `HERO_MEDIA` in `src/data/portfolioData.ts`:
   ```ts
   export const HERO_MEDIA = {
     posterSrc: portraitImg,
     posterAlt: "Pradap M — Full Stack Developer (React.js, Node.js)",
     videoSrc: `${import.meta.env.BASE_URL}hero-walk.mp4`,
     hasAudio: true, // Set to true if the video includes speech audio
   } as const;
   ```
3. The hero automatically respects `prefers-reduced-motion`, handles muted autoplay policies, shows a sound toggle when `hasAudio` is `true`, and falls back to the portrait if video playback fails.
