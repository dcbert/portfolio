/**
 * Vite plugin: builds everything that is not React from src/data/profile.js.
 *  - replaces {{tokens}} in index.html and about.html (title, meta, JSON-LD, <noscript>)
 *  - emits /llms.txt (also served in `vite dev`)
 *  - injects the GoatCounter script only when a site code is configured
 *  - rewrites /about to the about HTML entry in dev and preview
 */
import { goatcounterCode, profile } from '../src/data/profile.js'
import {
  escapeHtml,
  injectRoot,
  pageTitle,
  renderAboutJsonLd,
  renderJsonLd,
  renderLlms,
  renderNoscript,
} from './render.js'

const { site, about } = profile

/** Fonts used above the fold: preloaded so they arrive with the CSS instead of swapping in. */
const PRELOAD_FONTS = /(farro-latin-(400|500)-normal|ibm-plex-mono-latin-400-normal)-[\w-]+\.woff2$/

const isAboutHtml = (ctx = {}) => {
  const haystack = `${ctx.filename ?? ''} ${ctx.path ?? ''} ${ctx.originalUrl ?? ''}`
  return haystack.includes('about.html') || /(?:^|\/)about\/?(?:$|\?)/.test(ctx.path ?? '')
}

function rewriteAbout(req, _res, next) {
  const url = req.url ?? ''
  if (url === '/about' || url === '/about/' || url.startsWith('/about?')) {
    req.url = url.replace(/^\/about\/?/, '/about.html')
  }
  next()
}

/** Dev: pre-render <App /> into the page the same way scripts/prerender.mjs does for builds. */
function prerenderPlugin() {
  return {
    name: 'profile-prerender',
    transformIndexHtml: {
      order: 'post',
      async handler(html, ctx) {
        if (ctx.server) {
          const { render } = await ctx.server.ssrLoadModule('/src/entry-server.jsx')
          return injectRoot(html, render(isAboutHtml(ctx) ? '/about' : '/'))
        }
        const tags = Object.keys(ctx.bundle ?? {})
          .filter((file) => PRELOAD_FONTS.test(file))
          .map((file) => ({
            tag: 'link',
            attrs: {
              rel: 'preload',
              as: 'font',
              type: 'font/woff2',
              crossorigin: '',
              href: `/${file}`,
            },
            injectTo: 'head-prepend',
          }))
        return { html, tags }
      },
    },
  }
}

export function profilePlugin({ goatcounterEnv = '' } = {}) {
  const code = goatcounterCode(goatcounterEnv)

  const tokens = () => ({
    title: escapeHtml(pageTitle()),
    metaDescription: escapeHtml(site.metaDescription),
    socialDescription: escapeHtml(site.socialDescription),
    keywords: escapeHtml(site.keywords),
    url: `${site.url}/`,
    portraitUrl: `${site.url}${site.portrait}`,
    ogImageUrl: `${site.url}${site.ogImage}`,
    ogImageAlt: `${site.name}: ${site.headline}`,
    jsonld: renderJsonLd(),
    noscript: renderNoscript(),
  })

  const aboutTokens = () => ({
    aboutTitle: escapeHtml(about.title),
    aboutMetaDescription: escapeHtml(about.metaDescription),
    aboutUrl: `${site.url}${about.path}`,
    aboutJsonld: renderAboutJsonLd(),
    ogImageUrl: `${site.url}${site.ogImage}`,
    ogImageAlt: `${site.name}: ${site.headline}`,
  })

  const profileData = {
    name: 'profile-data',

    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        const t = isAboutHtml(ctx) ? aboutTokens() : tokens()
        const out = html.replace(/\{\{(\w+)\}\}/g, (match, key) => {
          if (!(key in t))
            throw new Error(
              `${isAboutHtml(ctx) ? 'about.html' : 'index.html'}: unknown token ${match}`,
            )
          return t[key]
        })
        if (!code) return out
        return {
          html: out,
          tags: [
            {
              tag: 'script',
              attrs: {
                'data-goatcounter': `https://${code}.goatcounter.com/count`,
                async: true,
                src: 'https://gc.zgo.at/count.js',
              },
              injectTo: 'head',
            },
          ],
        }
      },
    },

    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'llms.txt', source: renderLlms() })
    },

    configureServer(server) {
      server.middlewares.use(rewriteAbout)
      server.middlewares.use('/llms.txt', (_req, res) => {
        res.setHeader('Content-Type', 'text/plain; charset=utf-8')
        res.end(renderLlms())
      })
    },

    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        const url = req.url ?? ''
        if (url === '/about' || url.startsWith('/about?')) req.url = '/about/index.html'
        next()
      })
    },
  }

  return [profileData, prerenderPlugin()]
}
