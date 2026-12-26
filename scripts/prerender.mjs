/**
 * Build step: renders each React entry to HTML (dist-ssr/entry-server.js, built by `vite build --ssr`)
 * and writes it into the empty #root of the matching dist HTML file. Fails if anything is missing.
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import { injectRoot } from './render.js'
import { profile } from '../src/data/profile.js'

const { render } = await import(pathToFileURL(resolve('dist-ssr/entry-server.js')).href)

async function prerenderPage(filePath, url) {
  const markup = render(url)
  if (!markup || !markup.includes('<h1')) {
    throw new Error(`prerender: server render for ${url} returned no <h1>`)
  }
  const html = injectRoot(await readFile(filePath, 'utf8'), markup)
  await writeFile(filePath, html)
  console.log(`prerender: wrote ${Buffer.byteLength(markup)} bytes of markup into ${filePath}`)
  return html
}

async function writePrettyUrl(distDir, html) {
  const out = resolve('dist', distDir, 'index.html')
  await mkdir(dirname(out), { recursive: true })
  await writeFile(out, html)
  console.log(`prerender: copied markup to dist/${distDir}/index.html`)
}

await prerenderPage(resolve('dist/index.html'), '/')

const aboutHtml = await prerenderPage(resolve('dist/about.html'), '/about')
await writePrettyUrl('about', aboutHtml)

for (const page of Object.values(profile.pages)) {
  const html = await prerenderPage(resolve('dist', page.html), page.path)
  await writePrettyUrl(page.distDir, html)
  // Same page as <path>.html, so GitHub Pages answers the canonical address (no trailing slash)
  // directly. With only the folder it redirects. The folder copy keeps old slash links working.
  const canonicalFile = resolve('dist', `${page.distDir}.html`)
  await writeFile(canonicalFile, html)
  if (canonicalFile !== resolve('dist', page.html)) await rm(resolve('dist', page.html))
}
