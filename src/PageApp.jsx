import { useEffect } from 'react'
import SiteFooter from '@/components/SiteFooter'
import SkipLink from '@/components/SkipLink'
import TopBar from '@/components/TopBar'
import IisCaseStudy from '@/pages/IisCaseStudy'
import IiotCaseStudy from '@/pages/IiotCaseStudy'
import BrtOrchestratorPage from '@/pages/BrtOrchestratorPage'
import MinerSentinelPage from '@/pages/MinerSentinelPage'
import WritingIndex from '@/pages/WritingIndex'
import ProjectsIndex from '@/pages/ProjectsIndex'

const BAR_SCROLLED_AFTER = 8

const PAGES = {
  iis: IisCaseStudy,
  iiot: IiotCaseStudy,
  brt: BrtOrchestratorPage,
  minersentinel: MinerSentinelPage,
  writing: WritingIndex,
  projects: ProjectsIndex,
}

export default function PageApp({ page }) {
  const View = PAGES[page]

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

  if (!View) {
    throw new Error(`Unknown inner page "${page}"`)
  }

  return (
    <>
      <SkipLink />
      <TopBar page={page} />
      <main id="main" className="page">
        <View />
      </main>
      <SiteFooter />
    </>
  )
}
