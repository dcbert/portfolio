/**
 * Pure renderers: profile data in, strings out. Used by scripts/profile-plugin.js at build time.
 */
import { profile, cvUrl, roleLine } from '../src/data/profile.js'

const { site, links } = profile

export const escapeHtml = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')

const abs = (path) => `${site.url}${path}`

export const pageTitle = () => `${site.name} — ${site.headline}`

export function renderJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${site.url}/#person`,
    name: site.name,
    url: `${site.url}/`,
    image: abs(site.portrait),
    jobTitle: site.headline,
    worksFor: { '@type': 'Organization', name: 'ewo' },
    description: site.socialDescription,
    knowsAbout: [
      'C#',
      '.NET',
      'React',
      'TypeScript',
      'MySQL',
      'PostgreSQL',
      'Kubernetes',
      'Django',
      'Python',
      'Google Cloud',
      'Pulumi',
    ],
    knowsLanguage: site.languages,
    sameAs: [links.github, links.linkedin, links.x],
    email: links.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Trento',
      addressRegion: 'Trentino-Alto Adige',
      addressCountry: 'IT',
    },
  }
  // "</script" cannot appear inside the inline JSON.
  return JSON.stringify(data, null, 2).replaceAll('</', '<\\/')
}

export function renderPageJsonLd(page) {
  const url = `${site.url}${page.path}`
  const author = { '@id': `${site.url}/#person` }
  const data =
    page.schema === 'CollectionPage'
      ? {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: page.title,
          description: page.metaDescription,
          url,
          author,
        }
      : page.schema === 'SoftwareApplication'
      ? {
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: 'MinerSentinel',
          url,
          description: page.metaDescription,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Docker, Umbrel',
          license: 'https://opensource.org/licenses/MIT',
          author,
          codeRepository: profile.flagship.repo,
          downloadUrl: profile.flagship.umbrel,
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        }
      : {
          '@context': 'https://schema.org',
          '@type': 'TechArticle',
          headline: page.h1,
          name: page.title,
          description: page.metaDescription,
          url,
          image: abs(page.ogImage),
          datePublished: page.datePublished,
          dateModified: page.dateModified,
          author,
          publisher: author,
          mainEntityOfPage: url,
        }
  return JSON.stringify(data, null, 2).replaceAll('</', '<\\/')
}

export function renderAboutJsonLd() {
  const { about } = profile
  const data = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${site.url}${about.path}`,
    url: `${site.url}${about.path}`,
    name: about.title,
    mainEntity: {
      '@type': 'Person',
      '@id': `${site.url}/#person`,
      name: site.name,
      alternateName: 'dcbert',
      jobTitle: site.headline,
      disambiguatingDescription: about.disambiguatingDescription,
      url: `${site.url}/`,
      image: abs(site.portrait),
      email: links.email,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Trento',
        addressCountry: 'IT',
      },
      knowsAbout: [
        'C#',
        '.NET',
        'React',
        'TypeScript',
        'Vue.js',
        'Python',
        'Django',
        'PostgreSQL',
        'MySQL',
        'Kubernetes',
        'Google Cloud',
        'Pulumi',
      ],
      sameAs: [links.github, links.linkedin, links.x],
    },
  }
  return JSON.stringify(data, null, 2).replaceAll('</', '<\\/')
}

export function renderLlms() {
  const out = []
  out.push(`# ${site.name} — ${site.headline}`)
  out.push('')
  out.push(
    `> Senior full-stack engineer, ${site.experienceSince ? `8+ years (since ${site.experienceSince})` : ''}. Italy (CET). ${site.education}`,
  )
  out.push('')
  out.push('## About')
  out.push('')
  out.push(site.summary)
  out.push('')
  out.push(`Full about page: ${site.url}${profile.about.path}`)
  out.push('')
  out.push('## Writing and projects')
  out.push('')
  for (const page of Object.values(profile.pages)) {
    out.push(`- ${page.h1}: ${site.url}${page.path}`)
  }
  out.push('')
  out.push('## Where I can help')
  out.push('')
  for (const s of profile.services) out.push(`- ${s.title}: ${s.body} ${s.href.startsWith('http') ? s.href : abs(s.href)}`)
  out.push('')
  out.push('## Experience')
  out.push('')
  for (const e of profile.experience) {
    out.push(`### ${e.title} — ${roleLine(e)} (${e.when})`)
    out.push('')
    for (const b of e.bullets) out.push(`- ${b}`)
    if (e.bullets.length) out.push('')
  }
  out.push('## Case studies')
  out.push('')
  for (const c of profile.caseStudies) {
    out.push(`### ${c.title} (${c.context})`)
    out.push('')
    out.push(`- Problem: ${c.problem}`)
    out.push(`- Approach: ${c.approach}`)
    out.push(`- Result: ${c.result}`)
    out.push(`- Stack: ${c.stack.join(', ')}`)
    for (const l of c.links) out.push(`- ${l.label}: ${l.href}`)
    out.push('')
  }
  const f = profile.flagship
  out.push('## Projects')
  out.push('')
  out.push(`- **${f.name}** (flagship): ${f.summary} ${f.repo}`)
  if (f.umbrel) out.push(`  - Umbrel App Store: ${f.umbrel}`)
  for (const p of profile.projects)
    out.push(`- **${p.name}**${p.archived ? ' (archived)' : ''}: ${p.line} ${p.href}`)
  out.push('')
  out.push('## Open source contributions')
  out.push('')
  for (const o of profile.openSource) out.push(`- ${o.repo} ${o.ref}: ${o.line}. ${o.href}`)
  out.push('')
  out.push('## Contact')
  out.push('')
  out.push(`${site.availability} ${site.contactLine}`)
  out.push('')
  out.push(`- Email: ${links.email}`)
  out.push(`- LinkedIn: ${links.linkedin}`)
  out.push(`- GitHub: ${links.github}`)
  out.push(`- X: ${links.x}`)
  if (cvUrl()) out.push(`- CV (PDF): ${abs(cvUrl())}`)
  out.push(`- Site: ${site.url}/`)
  out.push('')
  out.push('## Off the clock')
  out.push('')
  for (const o of profile.offTheClock) {
    out.push(`- ${o.name}: ${o.blurb}. ${o.href}`)
  }
  out.push('')
  return out.join('\n')
}

export function renderSitemap() {
  const urls = [
    { path: '/', dateModified: site.dateModified },
    profile.about,
    ...Object.values(profile.pages),
  ]
  const entries = urls.map(
    (u) => `  <url>\n    <loc>${abs(u.path)}</loc>\n    <lastmod>${u.dateModified}</lastmod>\n  </url>`,
  )
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join('\n')}
</urlset>
`
}

const ROOT = '<div id="root"></div>'

/** Puts server-rendered markup into the empty root of the built or dev index.html. */
export function injectRoot(html, markup) {
  if (!html.includes(ROOT)) throw new Error(`index.html: ${ROOT} not found (already pre-rendered?)`)
  return html.replace(ROOT, () => `<div id="root">${markup}</div>`)
}
