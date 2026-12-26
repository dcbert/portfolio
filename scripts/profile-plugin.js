/**
 * Vite plugin: builds everything that is not React from src/data/profile.js.
 *  - replaces {{tokens}} in index.html, about.html and the inner-page HTML entries
 *  - emits /llms.txt (also served in `vite dev`) and /sitemap.xml
 *  - injects the GoatCounter script only when a site code is configured
 *  - rewrites pretty URLs to the matching HTML entry in dev and preview
 */
import { goatcounterCode, profile } from '../src/data/profile.js'
import {
  escapeHtml,
  injectRoot,
  pageTitle,
  renderAboutJsonLd,
  renderJsonLd,
  renderLlms,
  renderPageJsonLd,
  renderSitemap,
} from './render.js'

const { site, about } = profile
const innerPages = Object.values(profile.pages)

/** Fonts used above the fold: preloaded so they arrive with the CSS instead of swapping in. */
const PRELOAD_FONTS = /(farro-latin-(400|500)-normal|ibm-plex-mono-latin-400-normal)-[\w-]+\.woff2$/

const haystackOf = (ctx = {}) => `${ctx.filename ?? ''} ${ctx.path ?? ''} ${ctx.originalUrl ?? ''}`

const isAboutHtml = (ctx = {}) => {
  const haystack = haystackOf(ctx)
  return haystack.includes('about.html') || /(?:^|\/)about\/?(?:$|\?)/.test(ctx.path ?? '')
}

const innerPageFromCtx = (ctx = {}) => {
  const haystack = haystackOf(ctx)
  const path = ctx.path ?? ''
  return (
    innerPages.find(
      (page) =>
        haystack.includes(page.html) ||
        path === page.path ||
        path.startsWith(`${page.path}?`) ||
        path === `${page.path}/` ||
        path.startsWith(`${page.path}/?`),
    ) ?? null
  )
}

const renderUrlFromCtx = (ctx = {}) => {
  if (isAboutHtml(ctx)) return '/about'
  const page = innerPageFromCtx(ctx)
  return page ? page.path : '/'
}

function rewritePrettyUrls(req, _res, next, preview = false) {
  const url = req.url ?? ''
  const path = url.split('?')[0]
  const qs = url.includes('?') ? url.slice(url.indexOf('?')) : ''

  if (path === '/about' || path === '/about/') {
    req.url = (preview ? '/about/index.html' : '/about.html') + qs
    next()
    return
  }

  for (const page of innerPages) {
    if (path === page.path || path === `${page.path}/`) {
      req.url = (preview ? `/${page.distDir}/index.html` : `/${page.html}`) + qs
      break
    }
  }
  next()
}

/** Dev: pre-render the matching React tree into the page the same way scripts/prerender.mjs does. */
function prerenderPlugin() {
  return {
    name: 'profile-prerender',
    transformIndexHtml: {
      order: 'post',
      async handler(html, ctx) {
        if (ctx.server) {
          if (!html.includes('id="root"')) return html
          const { render } = await ctx.server.ssrLoadModule('/src/entry-server.jsx')
          return injectRoot(html, render(renderUrlFromCtx(ctx)))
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
  })

  const aboutTokens = () => ({
    aboutTitle: escapeHtml(about.title),
    aboutMetaDescription: escapeHtml(about.metaDescription),
    aboutUrl: `${site.url}${about.path}`,
    aboutJsonld: renderAboutJsonLd(),
    ogImageUrl: `${site.url}${site.ogImage}`,
    ogImageAlt: `${site.name}: ${site.headline}`,
  })

  const innerTokens = (page) => ({
    pageTitle: escapeHtml(page.title),
    pageMetaDescription: escapeHtml(page.metaDescription),
    pageUrl: `${site.url}${page.path}`,
    pageJsonld: renderPageJsonLd(page),
    ogImageUrl: `${site.url}${page.ogImage ?? site.ogImage}`,
    ogImageAlt: escapeHtml(page.ogImage ? page.h1 : `${site.name}: ${site.headline}`),
  })

  const profileData = {
    name: 'profile-data',

    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        const inner = innerPageFromCtx(ctx)
        const t = inner ? innerTokens(inner) : isAboutHtml(ctx) ? aboutTokens() : tokens()
        const label = inner ? inner.html : isAboutHtml(ctx) ? 'about.html' : 'index.html'
        const out = html.replace(/\{\{(\w+)\}\}/g, (match, key) => {
          if (!(key in t)) throw new Error(`${label}: unknown token ${match}`)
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
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: renderSitemap() })
    },

    configureServer(server) {
      server.middlewares.use((req, res, next) => rewritePrettyUrls(req, res, next, false))
      server.middlewares.use('/llms.txt', (_req, res) => {
        res.setHeader('Content-Type', 'text/plain; charset=utf-8')
        res.end(renderLlms())
      })
    },

    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => rewritePrettyUrls(req, res, next, true))
    },
  }

  return [profileData, prerenderPlugin()]
}
