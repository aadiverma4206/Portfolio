# Aditya. portfolio

A hand-drawn, minimal portfolio: paper, ink and one cobalt thread.

- **Hero:** a doodled avatar that inks itself in and gently "boils" like hand-drawn animation. Visitors can _dress it up_ (head / body / item / glasses) and the outfit is remembered across the site.
- **Cross-stitch story:** a pinned WebGL section where cobalt × stitches re-thread themselves from one doodle to the next as you scroll (me → pencil → laptop → chai → paper plane). The cursor tugs at the threads.
- **Work:** a sticky stack of project cards; each cover morphs into its case study page (React `<ViewTransition>`).
- **Experience:** ticket cards with polaroids that fan out on springs.
- **Guestbook:** draw a doodle and pin it to the wall (stored in your browser).
- **Small delights:** floating dock with doodled icons, optional synthesized UI sounds, a cursor companion, and a secret: type `chai`.

Motion follows Emil Kowalski's design-engineering rules: custom ease-out curves, nothing animates from `scale(0)`, press feedback on everything pressable, hover effects only on fine pointers, and `prefers-reduced-motion` gets fewer, gentler animations rather than none.

## Stack

Next.js 16 (App Router, Cache Components) · React 19 · Tailwind CSS v4 · GSAP + ScrollTrigger · Lenis · Motion · raw WebGL.

## Develop

```bash
npm install
npm run dev
```

```bash
npm run build && npm start
```

## Editing content

All copy lives in [`src/content/site.ts`](src/content/site.ts): bio, links, projects, experience, education and skills. Lines marked `TODO` still need real details.

Project screenshots live in `public/work/`.

## Map

| Path                         | What                                                 |
| ---------------------------- | ---------------------------------------------------- |
| `src/components/avatar/`     | Avatar parts (SVG), builder UI, persisted store      |
| `src/components/stitch/`     | Doodle → grid rasterizer and the cross-stitch shader |
| `src/components/doodle/`     | Ink filters (wobble / boil), doodle set, annotations |
| `src/components/work/`       | Card stack + project covers                          |
| `src/components/experience/` | Experience tickets + polaroid fan                    |
| `src/components/chrome/`     | Top bar, dock, cursor, easter egg                    |
| `src/app/work/[slug]/`       | Case study pages                                     |
| `src/app/about/`             | About page                                           |
