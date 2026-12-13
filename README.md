# YOUSUF VISION — portfolio

Immersive 3D portfolio for **YOUSUF VISION** (*Create. Learn. Build.*).
React 19 · TypeScript · Vite · Tailwind CSS v4 · Three.js + React Three Fiber · GSAP/ScrollTrigger · Lenis · Framer Motion.

```powershell
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck + production build into dist/
npm run preview    # serve the production build
```

Dev tip: browsers set to "reduce motion" get a calm, static version of the site (by design).
Add `?motion` to the dev URL to force the full animated experience while testing.

## Where things live

| You want to change… | Edit |
| --- | --- |
| Name, tagline, nav, email, social links | `src/data/site.ts` |
| About copy, the six disciplines, **projects**, showreel list, process steps, journey, gallery | `src/data/content.ts` |
| Colors / fonts / type scale | `src/styles/index.css` (`@theme`) |
| Where the 3D sculpture sits in each section | `src/three/poses.ts` |
| Media | `public/media/images`, `public/media/video` |

### Add / remove a project
Add (or delete) an object in the `projects` array in `src/data/content.ts`. A project needs an `id`, `title`, `category`,
`summary`, `description`, a `cover` and an optional list of `media`. It appears in the grid, the overlay
(`/#/work/<id>` is deep-linkable) and prev/next navigation automatically. Optional fields `year` and `tech` are shown only when set.

### Add social links / email
`src/data/site.ts` → fill `socials` (`{ label, href }`) and `email`. Only entries you add are ever rendered —
nothing is shown until you supply real URLs.

### Add dated milestones to the Journey
In `journey` (`content.ts`) add `date: '2025'` to an entry once you can confirm it. Undated entries show as "Chapter 0X".

## Contact form (real submission)
The form validates, shows loading / success / error and **never fakes success**. Until a backend is configured it tells the
visitor the form isn't connected yet. Pick one (copy `.env.example` → `.env`):

* **Any JSON form endpoint** (Formspree, Getform, Basin, …): set `VITE_CONTACT_ENDPOINT`.
* **Supabase**: run `supabase/contact_messages.sql` in the SQL editor (insert-only for the public key), then set
  `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`. Messages are read in the Supabase dashboard.

## Deploy (Vercel)
1. Push to GitHub → *Import project* in Vercel (framework: Vite; build `npm run build`; output `dist`).
2. Add the env vars above, plus `VITE_SITE_URL=https://your-domain` (used for canonical, Open Graph and `sitemap.xml`).
3. *Settings → Domains* to attach your custom domain.

`vercel.json` already sets long-lived caching for `/media` and `/assets`.

## Asset inventory (what was supplied and how it is used)

| Asset | Content | Used for |
| --- | --- | --- |
| `1.webp` carousel slide 1 | Portrait on blue, "A little about me" | Hero portrait (cut out locally), carousel project |
| `2–5.png` carousel slides | Disciplines, projects, journey, "beginning" | Source of copy; carousel project; gallery |
| `4.png` | B&W portrait on blue | About-section portrait (cut out locally) |
| `6–7.png` VIDUNIA messaging | Student ↔ teacher messaging (demo data) | VIDUNIA project, Web Development card, gallery |
| `8.png` VIDUNIA admin | Admin overview, moderation (demo data) | VIDUNIA project, gallery |
| `9.webp` VIDUNIA lockups | Wordmark / monogram / cut variant | Identity project, Graphic Design card |
| `strduio prime edit.mp4` | 49 s VIDUNIA product promo, 1080p | Showreel main film, VIDUNIA cover |
| `VIDUNIA AI — Ask anything.mp4` | 29 s product film, 1080p | Showreel, AI card |
| `Beige Minimalist … _2.mp4` | 96 s raw-vs-edited split, 1:1 | Showreel, Video Editing card, project |
| `Bing Chun More than just coffee.mp4` | 15 s vertical motion piece, silent | Showreel, project |
| `Motion design - video editing.mp4` | Another creator's tutorial | **Not published** — treated as motion *reference* only |

Videos were re-encoded for the web (H.264, 720p/1080p, `faststart`) with poster frames and short muted hover loops; images are WebP.
The portrait cut-outs come from the carousel slides (≈650 px tall), so they are softer than a fresh photo would be — drop higher-resolution
cut-outs at `public/media/images/portrait-hero.webp` and `portrait-bw.webp` (same filenames) to sharpen the hero on big screens.

## Accessibility & performance notes
* Respects `prefers-reduced-motion` (no smooth-scroll, no scroll-jacking, static reveals); WebGL is lazy-loaded after first paint and falls back to a CSS atmosphere if unavailable or if it errors.
* 3D cost scales by device tier (geometry detail, particle count, pixel ratio); rendering pauses while a project overlay is open.
* Videos never autoplay with sound; hover previews are muted loops fetched on demand.
* Semantic landmarks, skip link, focus-trapped dialogs, keyboard-operable players and tabs.
