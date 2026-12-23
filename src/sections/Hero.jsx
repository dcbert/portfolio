import { useEffect } from 'react'
import { ArrowDown, Download, Github, Linkedin, Mail } from 'lucide-react'
import { COLORS, wipeBg } from '@/lib/motion'
import { locationLine, profile } from '@/data/profile'
import CvLink from '@/components/CvLink'

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '')
const { site, links } = profile
const PORTRAIT = `${BASE}${site.portrait}`
const PORTRAIT_WEBP = `${BASE}${site.portraitWebp}`

export default function Hero({ onNavigate }) {
  useEffect(() => {
    wipeBg(COLORS.void)
  }, [])

  const go = (hash) => (e) => {
    e.preventDefault()
    onNavigate?.(hash)
  }

  return (
    <section
      id="hero"
      className="chapter flex min-h-[90dvh] items-end overflow-hidden px-5 pt-28 pb-14 md:px-10 md:pb-16"
      aria-labelledby="hero-title"
    >
      <div className="mx-auto grid w-full max-w-7xl items-end gap-10 lg:grid-cols-12">
        <div className="relative z-10 lg:col-span-8">
          <div data-hero-in style={{ '--hi': 0 }} className="flex items-center gap-4">
            <picture className="hero-portrait lg:hidden">
              <source srcSet={PORTRAIT_WEBP} type="image/webp" />
              <img
                src={PORTRAIT}
                alt=""
                width="56"
                height="56"
                className="portrait size-14 shrink-0 rounded-full object-cover object-top lg:hidden"
              />
            </picture>
            <h1 id="hero-title" className="hero-name text-fg">
              {site.name}
            </h1>
          </div>

          <p data-hero-in style={{ '--hi': 1 }} className="role-title mt-3 text-fg lg:mt-4">
            {site.headline}
          </p>

          <p
            data-hero-in
            style={{ '--hi': 2 }}
            className="mt-4 font-display text-lg text-muted italic md:text-xl"
          >
            {site.motto}
          </p>

          <p data-hero-in style={{ '--hi': 3 }} className="kicker mt-6 text-accent-lift!">
            {locationLine()}
          </p>

          <p data-hero-in style={{ '--hi': 4 }} className="mt-3 max-w-xl text-sm text-muted">
            {site.education}
          </p>

          <p data-hero-in style={{ '--hi': 5 }} className="mt-4 text-base text-fg">
            Configurator project open: 4 s → 0.9 s
          </p>

          <p data-hero-in style={{ '--hi': 6 }} className="narrow-body mt-4">
            {site.summary}
          </p>

          <div
            data-hero-in
            style={{ '--hi': 7 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <CvLink className="cta cta--accent">
              <Download size={16} aria-hidden="true" />
              {profile.cv.label}
            </CvLink>
            <a href="#experience" className="cta" onClick={go('#experience')}>
              See the work
              <ArrowDown size={16} aria-hidden="true" />
            </a>
            <a href="/about" className="cta">
              About
            </a>
            <span className="mx-1 hidden h-5 w-px bg-line sm:block" aria-hidden="true" />
            <a
              href={links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="quiet-link px-2"
            >
              <Linkedin size={16} aria-hidden="true" />
              LinkedIn
            </a>
            <a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="quiet-link px-2"
            >
              <Github size={16} aria-hidden="true" />
              GitHub
            </a>
            <a href={`mailto:${links.email}`} className="quiet-link px-2">
              <Mail size={16} aria-hidden="true" />
              Email
            </a>
          </div>
        </div>

        <div className="relative hidden lg:col-span-4 lg:block">
          <figure className="relative">
            <picture data-hero-in style={{ '--hi': 8 }}>
              <source srcSet={PORTRAIT_WEBP} type="image/webp" />
              <img
                src={PORTRAIT}
                alt={site.name}
                width="400"
                height="600"
                fetchPriority="high"
                className="portrait aspect-[4/5] w-full rounded-[14px] object-cover object-top"
              />
            </picture>
            <figcaption className="kicker mt-3 flex justify-between">
              <span>Trento, IT</span>
              <span>Since {site.experienceSince}</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
