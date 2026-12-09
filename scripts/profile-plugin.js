/**
 * Vite plugin: builds everything that is not React from src/data/profile.js.
 *  - replaces {{tokens}} in index.html (title, meta, JSON-LD, <noscript>)
 *  - emits /llms.txt (also served in `vite dev`)
 *  - injects the GoatCounter script only when a site code is configured
 */
import { goatcounterCode, profile } from '../src/data/profile.js'
import {
  escapeHtml,
  injectRoot,
  pageTitle,
  renderJsonLd,
  renderLlms,
  renderNoscript,
} from './render.js'

const { site } = profile

/** Fonts used above the fold: preloaded so they arrive with the CSS instead of swapping in. */
const PRELOAD_FONTS =
  /(instrument-serif-latin-400-(normal|italic)|geist-latin-(400|500)-normal|geist-mono-latin-400-normal)-[\w-]+\.woff2$/

/** Dev: pre-render <App /> into the page the same way scripts/prerender.mjs does for builds. */
function prerenderPlugin() {
  return {
    name: 'profile-prerender',
    transformIndexHtml: {
      order: 'post',
      async handler(html, ctx) {
        if (ctx.server) {
          const { render } = await ctx.server.ssrLoadModule('/src/entry-server.jsx')
          return injectRoot(html, render())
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

  const profileData = {
    name: 'profile-data',

    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        const t = tokens()
        const out = html.replace(/\{\{(\w+)\}\}/g, (match, key) => {
          if (!(key in t)) throw new Error(`index.html: unknown token ${match}`)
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
      server.middlewares.use('/llms.txt', (_req, res) => {
        res.setHeader('Content-Type', 'text/plain; charset=utf-8')
        res.end(renderLlms())
      })
    },
  }

  return [profileData, prerenderPlugin()]
}
