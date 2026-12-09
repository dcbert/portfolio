/**
 * Pure renderers: profile data in, strings out. Used by scripts/profile-plugin.js at build time.
 */
import { profile, availabilityLine, cvUrl, roleLine } from '../src/data/profile.js'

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
  const path = cvUrl()
  const cv = path
    ? `\n        <p><a href="${escapeHtml(path)}">${escapeHtml(profile.cv.label)}</a></p>`
    : ''
  return `<noscript>
      <main style="max-width:40rem;margin:4rem auto;padding:0 1.25rem;font-family:system-ui,sans-serif;line-height:1.6;color:#ecece8">
        <h1>${escapeHtml(site.name)}</h1>
        <p><strong>${escapeHtml(site.headline)}</strong></p>
        <p>${escapeHtml(availabilityLine())}</p>
        <p>${escapeHtml(site.summary)}</p>
        <h2>Experience</h2>
        <ul>
        ${roles}
        </ul>${cv}
        <p><a href="${escapeHtml(links.linkedin)}">LinkedIn</a> · <a href="${escapeHtml(links.github)}">GitHub</a> · <a href="mailto:${escapeHtml(links.email)}">${escapeHtml(links.email)}</a></p>
      </main>
    </noscript>`
}

export function renderLlms() {
  const out = []
  out.push(`# ${site.name} — ${site.headline}`)
  out.push('')
  out.push(
    `> Senior full-stack engineer, ${site.experienceSince ? `8+ years (since ${site.experienceSince})` : ''}. Italy (CET). Open to remote roles (EU/US) and US relocation.`,
  )
  out.push('')
  out.push('## About')
  out.push('')
  out.push(site.summary)
  out.push('')
  out.push('## Experience')
  out.push('')
  for (const e of profile.experience) {
    out.push(`### ${e.title} — ${roleLine(e)} (${e.when})`)
    out.push('')
    for (const b of e.bullets) out.push(`- ${b}`)
    if (e.bullets.length) out.push('')
  }
  const f = profile.flagship
  out.push('## Flagship project')
  out.push('')
  out.push(`- **${f.name}**: ${f.summary} ${f.repo}`)
  out.push('')
  out.push('## Other projects')
  out.push('')
  for (const p of profile.projects) out.push(`- **${p.name}**: ${p.line} ${p.href}`)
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
  for (const o of profile.offTheClock) out.push(`- ${o.name}: ${o.blurb}. ${o.href}`)
  out.push(`- ${profile.fly.name}: ${profile.fly.blurb} ${profile.fly.liveUrl}`)
  out.push('')
  return out.join('\n')
}
