# Davide Bert — Portfolio

Single-page site for a senior full-stack software engineer in Trentino-Alto Adige. Theme: systems that stay on your hardware — self-hosted tools, IIoT, and local AI.

**Live:** [www.davidebert.it](https://www.davidebert.it/)

## Stack

- **React 19** + **Vite 6**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **GSAP ScrollTrigger** + **Lenis** for scroll and section motion
- **lucide-react** for icons

Path alias: `@/` → `src/`. Vite uses the default `base` of `/`; the site is served from the root of the custom domain `www.davidebert.it`.

## Structure

```
src/
  App.jsx              # shell, motion lifecycle, hash navigation
  index.css            # design tokens, layout, typography
  lib/motion.js        # Lenis + ScrollTrigger setup, reduced-motion
  components/          # TopBar, ProgressRail, SkipLink
  sections/            # Hero → Manifest → Experience → Work → SideFun → HowIWork → Contact
  visuals/             # project visuals (e.g. MinerDashboard)
public/
  me.jpg, llms.txt, sitemap.xml, robots.txt
```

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

## Deploy

`dist/` is build output only — it is gitignored and never committed. GitHub Pages is fed by CI, not by a checked-in folder.

Push to `master` runs [`.github/workflows/static.yml`](.github/workflows/static.yml):

1. `npm ci`
2. `npm run build` (writes `dist/`)
3. Upload `dist/` and deploy to Pages

To verify a production build locally: `npm run build && npm run preview`.

## Contact

- Email: [dc.bert@outlook.com](mailto:dc.bert@outlook.com)
- GitHub: [dcbert](https://github.com/dcbert)
- X: [@bertdev](https://x.com/bertdev)
