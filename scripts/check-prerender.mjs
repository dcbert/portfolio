/**
 * CI smoke test: dist/index.html must contain the server-rendered page, not an empty root.
 * dist/about/index.html and the three inner pages must contain static markup, meta tags, and JSON-LD.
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
  'href="/writing/iis-dotnet-to-kubernetes-gcp-pulumi"',
  'href="/writing/smart-factory-iiot-django-postgresql"',
  'href="/projects/minersentinel"',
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
  'Technical writing',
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
  'href="/writing/iis-dotnet-to-kubernetes-gcp-pulumi"',
  'href="/writing/smart-factory-iiot-django-postgresql"',
  'href="/projects/minersentinel"',
]) {
  if (!about.includes(needle)) fail(`dist/about/index.html is missing ${JSON.stringify(needle)}`)
}
if (about.includes('{{')) fail('unreplaced template token in dist/about/index.html')
if (about.includes('Doge Astronaut')) fail('Doge Astronaut appears on /about')
for (const banned of ['AWS', 'Terraform', 'Material UI', 'Node.js backend']) {
  if (about.includes(banned)) fail(`dist/about/index.html mentions banned stack term ${banned}`)
}

const banned = ['AWS', 'Terraform', 'Material UI', 'Node.js backend', 'Doge Astronaut']

async function checkInnerPage(page, extraNeedles) {
  const file = `dist/${page.distDir}/index.html`
  const doc = await readFile(resolve(file), 'utf8')
  const needles = [
    page.h1,
    `content="${page.metaDescription}"`,
    `rel="canonical" href="https://www.davidebert.it${page.path}"`,
    `"@type": "${page.schema}"`,
    '"@id": "https://www.davidebert.it/#person"',
    'By ',
    'href="/about"',
    'href="/"',
    'Direct answers',
    ...extraNeedles,
  ]
  for (const needle of needles) {
    if (!doc.includes(needle)) fail(`${file} is missing ${JSON.stringify(needle)}`)
  }
  const pageH1s = doc.match(/<h1[\s>][\s\S]*?<\/h1>/g) ?? []
  if (pageH1s.length !== 1) fail(`${file}: expected exactly one <h1>, found ${pageH1s.length}`)
  if (doc.includes('{{')) fail(`unreplaced template token in ${file}`)
  if (!doc.includes('<h2')) fail(`${file} is missing <h2> headings`)
  for (const term of banned) {
    if (doc.includes(term)) fail(`${file} mentions banned term ${term}`)
  }
  try {
    const json = doc.match(/<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/)
    if (!json) fail(`${file} is missing JSON-LD`)
    const data = JSON.parse(json[1])
    if (data['@type'] !== page.schema) fail(`${file} JSON-LD @type is ${data['@type']}`)
    const authorId = data.author?.['@id']
    if (authorId !== 'https://www.davidebert.it/#person') {
      fail(`${file} JSON-LD author is not https://www.davidebert.it/#person`)
    }
  } catch (err) {
    fail(`${file} JSON-LD is invalid: ${err.message}`)
  }
}

await checkInnerPage(profile.pages.iis, [
  'The starting point: why Windows VMs and IIS hit a wall',
  'Architecture decision: refactor to Linux containers on GKE, not lift-and-shift',
  'Infrastructure as code with Pulumi on Google Cloud',
  'Proving zero regressions before cutover: golden-walk testing &amp; A/B verification',
  'Measured before-and-after results',
  'What I would repeat—and what I would watch out for next time',
  '4 s',
  '0.9 s',
  '685 ms',
  '92 ms',
  '1,100 ms',
  '44 ms',
  '279',
  '113',
  '61%',
  '84%',
  'Pulumi',
])

await checkInnerPage(profile.pages.iiot, [
  'The problem space: 22 plants, 400+ production lines, and two worlds of data',
  'Core domain modules and why they belong in one central service',
  'Full-stack architecture: Django REST Framework, Vue.js, and PostgreSQL at ~300 GB',
  'Owning both the application team and Linux/DBA infrastructure',
  'Custom platform vs. off-the-shelf MES: practical trade-offs',
  'Lessons I carry into cloud-native platform work',
  '22 plants',
  '400+',
  '~300 GB',
  '~10 GB/month',
  'href="/writing/iis-dotnet-to-kubernetes-gcp-pulumi"',
  'href="/projects/minersentinel"',
])

await checkInnerPage(profile.pages.minersentinel, [
  'Why mixed home ASIC fleets break single-vendor dashboards',
  'Supported hardware, protocols, and canonical units',
  'Alerts, controls, and solo-pool analytics—100% local',
  'How MinerSentinel compares to HashWatcher and Bitaxe Baller',
  'Under the hood: full-stack architecture (Django + React + PostgreSQL + Docker)',
  'Install in two minutes on Umbrel or Docker',
  '4,700+',
  'Bitaxe',
  'Avalon',
  'GH/s',
  'applicationCategory',
  'UtilitiesApplication',
  'https://github.com/dcbert/miner-sentinel',
  '/minersentinel/overview-dashboard.png',
])

const sitemap = await readFile(resolve('dist/sitemap.xml'), 'utf8')
for (const loc of [
  'https://www.davidebert.it/',
  'https://www.davidebert.it/about',
  'https://www.davidebert.it/writing/iis-dotnet-to-kubernetes-gcp-pulumi',
  'https://www.davidebert.it/writing/smart-factory-iiot-django-postgresql',
  'https://www.davidebert.it/projects/minersentinel',
]) {
  if (!sitemap.includes(loc)) fail(`dist/sitemap.xml is missing ${loc}`)
}

console.log(
  `check-prerender: ok (${root.length} bytes in #root, one <h1>, about page and three inner pages present)`,
)
