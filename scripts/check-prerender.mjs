/**
 * CI smoke test: dist/index.html must contain the server-rendered page, not an empty root.
 * dist/about/index.html must contain the static about page, meta tags, and ProfilePage JSON-LD.
 */
import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { profile } from '../src/data/profile.js'

const fail = (msg) => {
  console.error(`check-prerender: ${msg}`)
  process.exit(1)
}

const html = await readFile(resolve('dist/index.html'), 'utf8')

const open = html.indexOf('<div id="root">')
if (open === -1) fail('#root not found in dist/index.html')
const end = html.indexOf('<noscript>', open)
if (end === -1) fail('<noscript> fallback is missing')
const root = html
  .slice(open + '<div id="root">'.length, end)
  .trimEnd()
  .replace(/<\/div>$/, '')
if (root.trim().length < 5000) fail(`#root is empty or tiny (${root.length} bytes)`)

const h1s = root.match(/<h1[\s>][\s\S]*?<\/h1>/g) ?? []
if (h1s.length !== 1) fail(`expected exactly one <h1> in #root, found ${h1s.length}`)
if (!h1s[0].includes(profile.site.name)) fail(`<h1> does not contain "${profile.site.name}"`)

for (const needle of [
  profile.site.headline,
  profile.caseStudies[0].title,
  profile.experience[0].company,
  'id="contact"',
  'href="/about"',
  'Open to remote roles (EU/US overlap)',
  'Open to US relocation',
]) {
  if (!root.includes(needle)) fail(`#root is missing "${needle}"`)
}
if (root.includes('{{')) fail('unreplaced template token in #root')
if (root.includes('Doge Astronaut') || html.includes('Doge Astronaut')) {
  fail('Doge Astronaut is still present on the homepage')
}

const about = await readFile(resolve('dist/about/index.html'), 'utf8')
for (const needle of [
  'Full-Stack &amp; Cloud-Native',
  `content="${profile.about.metaDescription}"`,
  'rel="canonical" href="https://www.davidebert.it/about"',
  profile.about.h1,
  profile.about.subtitle,
  'Who I am &amp; what I build',
  'Engineering career at a glance',
  'Open-source projects &amp; upstream contributions',
  'Engineering principles &amp; verified profiles',
  '"@type": "ProfilePage"',
  '"@type": "Person"',
  '"@id": "https://www.davidebert.it/#person"',
  '"alternateName": "dcbert"',
  profile.about.portraitAlt,
  '4,700+',
  'MinerSentinel',
  'AppaltiWatch',
  'zed-dotnet-debugger',
  'archived',
  'jcass77/django-apscheduler',
  '#167',
  'Comfy-Org/ComfyUI',
  '#16608',
  'getumbrel/umbrel-apps',
  'xai-org/xai-sdk-python',
  '#101',
  'Open to remote roles (EU/US overlap)',
  'https://github.com/dcbert',
  'https://www.linkedin.com/in/davide-bert/',
  'https://x.com/bertdev',
  profile.links.email,
  '/Davide_Bert_CV_public.pdf',
]) {
  if (!about.includes(needle)) fail(`dist/about/index.html is missing ${JSON.stringify(needle)}`)
}
if (about.includes('{{')) fail('unreplaced template token in dist/about/index.html')
if (about.includes('Doge Astronaut')) fail('Doge Astronaut appears on /about')
for (const banned of ['AWS', 'Terraform', 'Material UI', 'Node.js backend']) {
  if (about.includes(banned)) fail(`dist/about/index.html mentions banned stack term ${banned}`)
}

const sitemap = await readFile(resolve('dist/sitemap.xml'), 'utf8')
if (!sitemap.includes('https://www.davidebert.it/about')) {
  fail('dist/sitemap.xml is missing https://www.davidebert.it/about')
}

console.log(`check-prerender: ok (${root.length} bytes in #root, one <h1>, about page present)`)
