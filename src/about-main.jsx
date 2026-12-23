import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import AboutApp from './AboutApp.jsx'
import './fonts.css'
import './index.css'

const container = document.getElementById('root')
const app = (
  <StrictMode>
    <AboutApp />
  </StrictMode>
)

if (container.hasChildNodes()) {
  hydrateRoot(container, app)
} else {
  createRoot(container).render(app)
}
