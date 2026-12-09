/**
 * Build step: renders <App /> to HTML (dist-ssr/entry-server.js, built by `vite build --ssr`)
 * and writes it into the empty #root of dist/index.html. Fails if anything is missing.
 */
import { readFile, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import { injectRoot } from './render.js'

const indexPath = resolve('dist/index.html')
const { render } = await import(pathToFileURL(resolve('dist-ssr/entry-server.js')).href)

const markup = render()
if (!markup || !markup.includes('<h1')) throw new Error('prerender: server render returned no <h1>')

const html = injectRoot(await readFile(indexPath, 'utf8'), markup)
await writeFile(indexPath, html)
console.log(`prerender: wrote ${Buffer.byteLength(markup)} bytes of markup into dist/index.html`)
