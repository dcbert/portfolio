/**
 * Pure renderers: profile data in, strings out. Used by scripts/profile-plugin.js at build time.
 */
import { profile, locationLine, cvUrl, roleLine } from '../src/data/profile.js'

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

export function renderNoscript() {
  const roles = profile.experience
    .map(
      (e) =>
        `<li><strong>${escapeHtml(e.title)}</strong>, ${escapeHtml(e.company)} (${escapeHtml(e.place)}), ${escapeHtml(e.when)}</li>`,
    )
    .join('\n        ')
  const cases = profile.caseStudies
    .map(
      (c) =>
        `<li><strong>${escapeHtml(c.title)}</strong> (${escapeHtml(c.context)}). ${escapeHtml(c.result)}</li>`,
    )
    .join('\n        ')
  const projects = [
    { name: profile.flagship.name, href: profile.flagship.repo },
    ...profile.projects,
  ]
    .map((p) => `<li><a href="${escapeHtml(p.href)}">${escapeHtml(p.name)}</a></li>`)
    .join('\n        ')
  const path = cvUrl()
  const cv = path
    ? `\n        <p><a href="${escapeHtml(path)}">${escapeHtml(profile.cv.label)}</a></p>`
    : ''
  return `<noscript>
      <main id="noscript-fallback" style="max-width:40rem;margin:4rem auto;padding:0 1.25rem;font-family:system-ui,sans-serif;line-height:1.6;color:#E6EAF2">
        <h1>${escapeHtml(site.name)}</h1>
        <p><strong>${escapeHtml(site.headline)}</strong></p>
        <p>${escapeHtml(locationLine())}</p>
        <p>${escapeHtml(site.education)}</p>
        <p>${escapeHtml(site.summary)}</p>
        <h2>Experience</h2>
        <ul>
        ${roles}
        </ul>
        <h2>Case studies</h2>
        <ul>
        ${cases}
        </ul>
        <h2>Projects</h2>
        <ul>
        ${projects}
        </ul>${cv}
        <p><a href="${escapeHtml(links.linkedin)}">LinkedIn</a> · <a href="${escapeHtml(links.github)}">GitHub</a> · <a href="mailto:${escapeHtml(links.email)}">${escapeHtml(links.email)}</a></p>
      </main>
    </noscript>`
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
          datePublished: page.datePublished,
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
    if (o.repo) out.push(`  - Source: ${o.repo}`)
  }
  out.push('')
  return out.join('\n')
}

const ROOT = '<div id="root"></div>'

/** Puts server-rendered markup into the empty root of the built or dev index.html. */
export function injectRoot(html, markup) {
  if (!html.includes(ROOT)) throw new Error(`index.html: ${ROOT} not found (already pre-rendered?)`)
  return html.replace(ROOT, () => `<div id="root">${markup}</div>`)
}
