/**
 * Build step: renders <App /> to HTML (dist-ssr/entry-server.js, built by `vite build --ssr`)
 * and writes it into the empty #root of dist/index.html. Fails if anything is missing.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import { injectRoot } from './render.js'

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

await prerenderPage(resolve('dist/index.html'), '/')

const aboutHtmlPath = resolve('dist/about.html')
const aboutHtml = await prerenderPage(aboutHtmlPath, '/about')
await mkdir(resolve('dist/about'), { recursive: true })
await writeFile(resolve('dist/about/index.html'), aboutHtml)
console.log('prerender: copied about markup to dist/about/index.html')
