import { useEffect, useRef } from 'react'
import SkipLink from '@/components/SkipLink'
import TopBar from '@/components/TopBar'
import ProgressRail from '@/components/ProgressRail'
import Hero from '@/sections/Hero'
import Manifest from '@/sections/Manifest'
import Work from '@/sections/Work'
import CaseStudies from '@/sections/CaseStudies'
import OpenSource from '@/sections/OpenSource'
import Services from '@/sections/Services'
import Experience from '@/sections/Experience'
import HowIWork from '@/sections/HowIWork'
import Contact from '@/sections/Contact'
import { createMotion } from '@/lib/motion'

export default function App() {
  const motionRef = useRef(null)

  useEffect(() => {
    const motion = createMotion()
    motionRef.current = motion
    return () => motion.destroy()
  }, [])

  const navigate = (hash) => {
    const section = document.querySelector(hash)
    if (!section) return

    // Keep the address in step with the section, so it can be shared and Back works.
    const url = hash === '#hero' ? window.location.pathname : hash
    if (window.location.hash !== (hash === '#hero' ? '' : hash)) {
      window.history.pushState(null, '', url)
    }

    const motion = motionRef.current
    if (motion?.scrollTo) {
      motion.scrollTo(hash)
    } else {
      section.scrollIntoView({ behavior: 'smooth' })
    }

    // Move keyboard focus with the view, without a second jump.
    section.setAttribute('tabindex', '-1')
    section.focus({ preventScroll: true })
  }

  return (
    <>
      <div className="color-field" aria-hidden="true" />
      <SkipLink />
      <TopBar onNavigate={navigate} />
      <ProgressRail />

      <main id="main" className="page">
        <Hero onNavigate={navigate} />
        <Services />
        <Experience />
        <CaseStudies />
        <Work />
        <OpenSource />
        <HowIWork />
        <Manifest />
        <Contact />
      </main>
    </>
  )
}
