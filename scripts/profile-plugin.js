/**
 * Vite plugin: builds everything that is not React from src/data/profile.js.
 *  - replaces {{tokens}} in index.html (title, meta, JSON-LD, <noscript>)
 *  - emits /llms.txt (also served in `vite dev`)
 *  - injects the GoatCounter script only when a site code is configured
 */
import { goatcounterCode, profile } from '../src/data/profile.js'
import {
  escapeHtml,
  pageTitle,
  renderJsonLd,
  renderLlms,
  renderNoscript,
} from './render.js'

const { site } = profile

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

  return {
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
}
