/**
 * CI smoke test: dist/index.html must contain the server-rendered page, not an empty root.
 */
import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { profile } from '../src/data/profile.js'

const html = await readFile(resolve('dist/index.html'), 'utf8')
const fail = (msg) => {
  console.error(`check-prerender: ${msg}`)
  process.exit(1)
}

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
]) {
  if (!root.includes(needle)) fail(`#root is missing "${needle}"`)
}
if (root.includes('{{')) fail('unreplaced template token in #root')

console.log(`check-prerender: ok (${root.length} bytes in #root, one <h1>)`)
