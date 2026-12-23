import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import PageApp from './PageApp.jsx'
import './fonts.css'
import './index.css'

const page = document.documentElement.dataset.page
const container = document.getElementById('root')
const app = (
  <StrictMode>
    <PageApp page={page} />
  </StrictMode>
)

if (container.hasChildNodes()) {
  hydrateRoot(container, app)
} else {
  createRoot(container).render(app)
}
