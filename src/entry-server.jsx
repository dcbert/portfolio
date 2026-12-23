import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import AboutApp from './AboutApp.jsx'
import PageApp from './PageApp.jsx'
import { profile } from './data/profile.js'

const normalize = (url = '/') => String(url).split('?')[0].replace(/\/$/, '') || '/'

const innerPageId = (url = '/') => {
  const path = normalize(url)
  if (path === '/about' || path === '/about.html' || path.endsWith('/about.html')) return 'about'
  for (const page of Object.values(profile.pages)) {
    if (
      path === page.path ||
      path === `/${page.html}` ||
      path.endsWith(`/${page.html}`) ||
      path === `/${page.distDir}` ||
      path === `/${page.distDir}/index.html`
    ) {
      return page.id
    }
  }
  return null
}

/** Used by scripts/prerender.mjs (build) and scripts/profile-plugin.js (dev). */
export function render(url = '/') {
  const id = innerPageId(url)
  if (id === 'about') return renderToString(<AboutApp />)
  if (id) return renderToString(<PageApp page={id} />)
  return renderToString(<App />)
}
