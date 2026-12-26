import { useEffect } from 'react'
import SiteFooter from '@/components/SiteFooter'
import SkipLink from '@/components/SkipLink'
import TopBar from '@/components/TopBar'
import About from '@/pages/About'

const BAR_SCROLLED_AFTER = 8

export default function AboutApp() {
  useEffect(() => {
    const sync = () => {
      document
        .querySelector('.top-bar')
        ?.toggleAttribute('data-scrolled', window.scrollY > BAR_SCROLLED_AFTER)
    }
    window.addEventListener('scroll', sync, { passive: true })
    sync()
    return () => window.removeEventListener('scroll', sync)
  }, [])

  return (
    <>
      <SkipLink />
      <TopBar page="about" />
      <main id="main" className="page">
        <About />
      </main>
      <SiteFooter />
    </>
  )
}
