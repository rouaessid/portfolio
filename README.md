# Roua Essid — Engineering Portfolio

React + TypeScript + Tailwind CSS + Framer Motion + Lucide icons, built with Vite.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build in /dist
npm run preview    # serve the production build
```

Requires Node 18+.

## What is inside

- **Home**: hero with an animated node network, "Explore my engineering universe" (5 domains), featured work, project explorer (filter + search), about, experience, toolkit, education, contact.
- **/domain/:id**: one overview page per domain (`ai`, `data`, `software`, `bigdata`, `security`).
- **/project/:slug**: one case-study page per project (introduction, problem, objectives, approach, interactive architecture, technologies, features, contributions, challenges, visuals, links).

## Edit your content (no component changes needed)

| File | What it controls |
| --- | --- |
| `src/data/profile.ts` | Name, title, intro, about text, **contact links** |
| `src/data/projects.ts` | Every project and its case study |
| `src/data/domains.ts` | The 5 domains (text, accent colors) |
| `src/data/career.ts` | Experience, education, skills |

### Contact links and CV

Contact buttons only appear when their value is filled in `src/data/profile.ts`:

```ts
links: {
  email: 'you@example.com',
  linkedin: 'https://www.linkedin.com/in/your-handle',
  github: 'https://github.com/your-handle',
  cv: '/Roua_Essid_CV.pdf',   // put the PDF in /public
}
```

### Add or complete a project

Copy an entry in `src/data/projects.ts`. Fields left empty show a dashed "To complete" placeholder on the project page.
Nothing is invented: results, metrics, screenshots and repository URLs are only shown once you add them.

- `architecture.draft: true` marks a diagram built from the listed technologies, not from the real implementation. Edit the stages, then delete `draft`.
- Screenshots: put images in `public/screenshots/` and add `{ src: '/screenshots/x.png', alt: '...', caption: '...' }` to `screenshots`.
- Links: `links: { github: 'https://...', demo: 'https://...' }`.

Still to complete (from your brief): Compound Emotion Recognition and Microservices Architecture (technologies, architecture, details), plus contributions, challenges and screenshots for all projects.

## Deploy

**Vercel (recommended)**: push to GitHub, import the repo on vercel.com. Framework preset "Vite". `vercel.json` already handles page refreshes on `/project/...` routes.

**Netlify**: build command `npm run build`, publish directory `dist`. `public/_redirects` handles routing.

**GitHub Pages**: this site uses clean URLs (BrowserRouter). On GitHub Pages, copy `dist/index.html` to `dist/404.html` after the build, or switch `BrowserRouter` to `HashRouter` in `src/main.tsx`.

## SEO

Each route sets its own title and description (`src/lib/useMeta.ts`); `index.html` carries Open Graph tags and JSON-LD for a Person. For full pre-rendering, add a prerender plugin later (for example `vite-plugin-prerender`).

## Design notes

Palette and fonts are in `tailwind.config.js` (`ink`, `volt`, `violet`, `signal`; Sora, Manrope, JetBrains Mono). Domain accent colors are in `src/data/domains.ts`. Animations respect `prefers-reduced-motion`.
