import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import AboutApp from './AboutApp.jsx'

const isAbout = (url = '/') => {
  const path = String(url).split('?')[0].replace(/\/$/, '') || '/'
  return path === '/about' || path === '/about.html' || path.endsWith('/about.html')
}

/** Used by scripts/prerender.mjs (build) and scripts/profile-plugin.js (dev). */
export function render(url = '/') {
  return renderToString(isAbout(url) ? <AboutApp /> : <App />)
}
