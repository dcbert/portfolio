import { renderToString } from 'react-dom/server'
import App from './App.jsx'

/** Used by scripts/prerender.mjs (build) and scripts/profile-plugin.js (dev). */
export function render() {
  return renderToString(<App />)
}
