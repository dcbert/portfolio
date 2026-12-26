# Davide Bert — Portfolio

Single-page site for a senior full-stack software engineer in Trentino-Alto Adige. Theme: systems that stay on your hardware — self-hosted tools, IIoT, and local AI.

**Live:** [davidebert.it](https://davidebert.it/)

## Stack

- **React 19** + **Vite 6**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **GSAP ScrollTrigger** + **Lenis** for scroll and section motion
- **lucide-react** for icons
- Fonts (Farro, IBM Plex Mono) are self-hosted from `src/fonts` (SIL Open Font License 1.1); no third-party requests

Path alias: `@/` → `src/`. Vite uses the default `base` of `/`; the site is served from the root of the custom domain `davidebert.it`.

## Structure

```
src/
  App.jsx              # homepage shell, motion lifecycle, hash navigation
  AboutApp.jsx         # /about shell
  PageApp.jsx          # writing and project page shell
  pages/About.jsx      # pre-rendered about page
  pages/               # pre-rendered writing and project pages
  index.css            # design tokens, layout, typography
  lib/motion.js        # Lenis + ScrollTrigger setup, reduced-motion
  components/          # TopBar, ProgressRail, SkipLink, CvLink, ContactLinks, SiteFooter
  sections/            # Hero → Services → Experience → CaseStudies → Work → OpenSource → HowIWork → Manifest → Contact
  visuals/             # project visuals (e.g. MinerDashboard)
  data/profile.js      # single source of truth: name, headline, links, experience, projects
scripts/               # Vite plugin that builds meta tags, JSON-LD, sitemap.xml and llms.txt
public/
  me.jpg + me.webp, og.png, Davide_Bert_CV_public.pdf, og-*.png, robots.txt
404.html                # not-found page (built by Vite so it shares the site fonts)
```

## Content

Everything the site says comes from [`src/data/profile.js`](src/data/profile.js). See
[`CONTENT.md`](CONTENT.md) for the rules, and for how to switch on the cookieless analytics.

## Develop

```bash
npm install
npm run dev
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Vite dev server |
| `npm run build` | Production build → `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | ESLint with `--fix` |
| `npm run format` | Prettier on `src/` |
| `npm run format:check` | Prettier check, as run in CI |

## Deploy

`dist/` is build output only — it is gitignored and never committed. GitHub Pages is fed by CI, not by a checked-in folder.

Pull requests run [`.github/workflows/ci.yml`](.github/workflows/ci.yml): lint, formatting,
production build and a link check of the built site.

Push to `master` runs [`.github/workflows/static.yml`](.github/workflows/static.yml):

1. The same checks as pull requests. Nothing is deployed if they fail.
2. `npm ci` and `npm run build` (writes `dist/`)
3. Upload `dist/` and deploy to Pages

To verify a production build locally: `npm run build && npm run preview`.

## Contact

- Email: [dc.bert@outlook.com](mailto:dc.bert@outlook.com)
- GitHub: [dcbert](https://github.com/dcbert)
- X: [@bertdev](https://x.com/bertdev)
