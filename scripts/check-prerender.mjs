/**
 * CI smoke test: dist/index.html must contain the server-rendered page, not an empty root.
 * dist/about/index.html and the inner pages must contain static markup, meta tags, and JSON-LD.
 */
import { access, readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { profile } from '../src/data/profile.js'

const fail = (msg) => {
  console.error(`check-prerender: ${msg}`)
  process.exit(1)
}

const html = await readFile(resolve('dist/index.html'), 'utf8')

const open = html.indexOf('<div id="root">')
if (open === -1) fail('#root not found in dist/index.html')
const end = html.indexOf('<script', open)
if (end === -1) fail('page script is missing')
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
  '4 s → 0.9 s',
  profile.site.availability,
  'Where I <em',
  'https://dogeonthemoon.com',
  'Team Leader, Smart Factory Applications',
  'Specialist, Smart Factory Applications',
  'How I moved the configurator to Kubernetes',
]) {
  if (!root.includes(needle)) fail(`#root is missing "${needle}"`)
}
if (root.includes('{{')) fail('unreplaced template token in #root')
if (html.includes('Plebiscito')) fail('Il Plebiscito della Mosca is still on the homepage')
for (const banned of [
  'Open to remote',
  'Open to US relocation',
  'Open to roles',
  'non-developers',
  '44 blockers',
]) {
  if (root.includes(banned) || html.includes(banned)) fail(`homepage still contains "${banned}"`)
}

const about = await readFile(resolve('dist/about/index.html'), 'utf8')
for (const needle of [
  'Full-Stack &amp; Cloud-Native',
  `content="${profile.about.metaDescription}"`,
  'rel="canonical" href="https://davidebert.it/about"',
  profile.about.h1,
  profile.about.subtitle,
  'Who I am &amp; what I build',
  'Engineering career at a glance',
  'Technical writing',
  'Open-source projects &amp; upstream contributions',
  'Engineering principles &amp; verified profiles',
  '"@type": "ProfilePage"',
  '"@type": "Person"',
  '"@id": "https://davidebert.it/#person"',
  '"alternateName": "dcbert"',
  profile.about.portraitAlt,
  '5,700+',
  'MinerSentinel',
  'AppaltiWatch',
  'source repository is currently private',
  'zed-dotnet-debugger',
  'archived',
  'jcass77/django-apscheduler',
  '#167',
  'Comfy-Org/ComfyUI',
  '#16608',
  'getumbrel/umbrel-apps',
  '6 merged PRs',
  'xai-org/xai-sdk-python',
  '#101',
  'Five-year IT technical diploma (Italy)',
  'I am a senior full-stack software engineer',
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
if (about.includes(' He ') || about.includes(' he ')) fail('About page still uses third-person "he"')
for (const banned of ['AWS', 'Terraform', 'Material UI', 'Node.js backend', 'Open to remote']) {
  if (about.includes(banned)) fail(`dist/about/index.html mentions banned stack term ${banned}`)
}

const banned = ['AWS', 'Terraform', 'Material UI', 'Node.js backend', 'Doge Astronaut']

async function checkInnerPage(page, extraNeedles) {
  const file = `dist/${page.distDir}/index.html`
  const doc = await readFile(resolve(file), 'utf8')
  const needles = [
    page.h1,
    `content="${page.metaDescription}"`,
    `rel="canonical" href="https://davidebert.it${page.path}"`,
    `"@type": "${page.schema}"`,
    '"@id": "https://davidebert.it/#person"',
    'By ',
    'href="/about"',
    'href="/"',
    ...extraNeedles,
  ]
  for (const needle of needles) {
    if (!doc.includes(needle)) fail(`${file} is missing ${JSON.stringify(needle)}`)
  }
  const pageH1s = doc.match(/<h1[\s>][\s\S]*?<\/h1>/g) ?? []
  if (pageH1s.length !== 1) fail(`${file}: expected exactly one <h1>, found ${pageH1s.length}`)
  if (doc.includes('{{')) fail(`unreplaced template token in ${file}`)
  if (!doc.includes('<h2')) fail(`${file} is missing <h2> headings`)
  if (doc.includes('Direct answers')) fail(`${file} still has a Direct answers box`)
  for (const term of banned) {
    if (doc.includes(term)) fail(`${file} mentions banned term ${term}`)
  }
  try {
    const json = doc.match(/<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/)
    if (!json) fail(`${file} is missing JSON-LD`)
    const data = JSON.parse(json[1])
    if (data['@type'] !== page.schema) fail(`${file} JSON-LD @type is ${data['@type']}`)
    const authorId = data.author?.['@id']
    if (authorId !== 'https://davidebert.it/#person') {
      fail(`${file} JSON-LD author is not https://davidebert.it/#person`)
    }
  } catch (err) {
    fail(`${file} JSON-LD is invalid: ${err.message}`)
  }
}

await checkInnerPage(profile.pages.writing, [
  'href="/writing/iis-dotnet-to-kubernetes-gcp-pulumi"',
  'href="/writing/smart-factory-iiot-django-postgresql"',
])

await checkInnerPage(profile.pages.projects, [
  'MinerSentinel',
  'href="/projects/minersentinel"',
  'AppaltiWatch',
])

await checkInnerPage(profile.pages.iis, [
  'The starting point: a prototype that had outgrown IIS',
  'Refactor to Linux containers on GKE, rather than lift-and-shift',
  'Infrastructure as code with Pulumi in Python',
  'Golden-walk tests and the A/B latency check',
  'Measured before-and-after results',
  'What I would repeat',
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
  'Datadog',
  'dotnet-trace',
  'EXPLAIN ANALYZE',
  '8-person digital department',
])

await checkInnerPage(profile.pages.iiot, [
  'Two worlds of factory data on one platform',
  'Core modules that share line, shift, and plant',
  'Django REST Framework, Vue.js, and PostgreSQL',
  'Application leadership, then infrastructure as well',
  'Custom platform vs. off-the-shelf MES: practical trade-offs',
  'Lessons I carry into later platform work',
  '22 plants',
  '400+',
  '~300 GB',
  '~10 GB/month',
  'system of record',
  'Team Leader',
  'Specialist',
  'href="/writing/iis-dotnet-to-kubernetes-gcp-pulumi"',
  'href="/projects/minersentinel"',
])

await checkInnerPage(profile.pages.brt, [
  'One run where green tests were not enough',
  'What it costs:',
  'What BRT cannot know',
  'with rare cases still open',
  'not customer data',
  '"name": "BRT Orchestrator"',
  'https://github.com/dcbert/brt-orchestrator',
  '/brt/payments-board.webp',
])

await checkInnerPage(profile.pages.minersentinel, [
  '"name": "MinerSentinel"',
  'Why mixed home ASIC fleets break single-vendor dashboards',
  'Supported hardware, protocols, and canonical units',
  'Alerts, controls, and solo-pool analytics',
  'How MinerSentinel compares to HashWatcher and Bitaxe Baller',
  'Install on Umbrel or Docker',
  'Install on Umbrel',
  '5,700+',
  'Bitaxe',
  'Avalon',
  'GH/s',
  'applicationCategory',
  'UtilitiesApplication',
  'https://github.com/dcbert/miner-sentinel',
  '/minersentinel/overview-dashboard.webp',
  '23 December 2026',
])

for (const page of Object.values(profile.pages)) {
  // The canonical address has no trailing slash, so it needs its own .html file.
  await access(resolve(`dist/${page.distDir}.html`)).catch(() =>
    fail(`dist/${page.distDir}.html is missing`),
  )
  if (page.html !== `${page.distDir}.html`) {
    const stray = await access(resolve('dist', page.html)).then(
      () => true,
      () => false,
    )
    if (stray) fail(`dist/${page.html} is a duplicate of ${page.path}`)
  }
}

const sitemap = await readFile(resolve('dist/sitemap.xml'), 'utf8')
for (const loc of [
  'https://davidebert.it/',
  'https://davidebert.it/about',
  'https://davidebert.it/writing',
  'https://davidebert.it/projects',
  'https://davidebert.it/writing/iis-dotnet-to-kubernetes-gcp-pulumi',
  'https://davidebert.it/writing/smart-factory-iiot-django-postgresql',
  'https://davidebert.it/projects/minersentinel',
  'https://davidebert.it/projects/brt-orchestrator',
]) {
  if (!sitemap.includes(loc)) fail(`dist/sitemap.xml is missing ${loc}`)
}

console.log(
  `check-prerender: ok (${root.length} bytes in #root, one <h1>, about page and inner pages present)`,
)
