import { useEffect, useRef } from 'react'
import { ArrowUpRight, Box } from 'lucide-react'
import gsap from 'gsap'
import MinerDashboard from '@/visuals/MinerDashboard'
import { COLORS, prefersReducedMotion, wipeBg } from '@/lib/motion'
import { profile } from '@/data/profile'

const { flagship, projects } = profile

export default function Work() {
  const featureRef = useRef(null)
  const indexRef = useRef(null)

  useEffect(() => {
    const feature = featureRef.current
    const index = indexRef.current
    if (!feature || !index || prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      gsap.to(
        {},
        {
          scrollTrigger: {
            trigger: feature,
            start: 'top 60%',
            end: 'bottom 40%',
            onEnter: () => wipeBg(COLORS.surface),
            onEnterBack: () => wipeBg(COLORS.surface),
            onLeaveBack: () => wipeBg(COLORS.void),
          },
        },
      )

      gsap.fromTo(
        '[data-ms-dash]',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: { trigger: feature, start: 'top 80%', end: 'top 30%', scrub: 0.5 },
        },
      )

      gsap.utils.toArray('[data-row]', index).forEach((row) => {
        gsap.fromTo(
          row,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: { trigger: row, start: 'top 95%', end: 'top 65%', scrub: 0.5 },
          },
        )
      })

      gsap.to(
        {},
        {
          scrollTrigger: {
            trigger: index,
            start: 'top 60%',
            end: 'bottom 40%',
            onEnter: () => wipeBg(COLORS.void),
            onEnterBack: () => wipeBg(COLORS.void),
          },
        },
      )
    })

    return () => ctx.revert()
  }, [])

  return (
    <section id="work" aria-labelledby="work-heading">
      <div
        ref={featureRef}
        className="chapter flex flex-col justify-center px-5 py-20 md:px-10 md:py-28"
      >
        <div className="mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-12 lg:items-center">
          <div className="min-w-0 lg:col-span-5 [container-type:inline-size]">
            <p className="kicker mb-4">
              <b>03</b> · Projects
            </p>
            <h2 id="work-heading" className="statement project-title">
              <a href="/projects/minersentinel">{flagship.name}</a>
            </h2>
            <p className="mt-5 max-w-md text-lg leading-snug text-fg/90">{flagship.pitch}</p>

            <ul className="mt-7 space-y-2.5">
              {flagship.facts.map(([k, v]) => (
                <li key={k} className="grid grid-cols-[7.5rem_1fr] gap-3 text-sm">
                  <span className="text-fg">{k}</span>
                  <span className="text-muted">{v}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={flagship.umbrel}
                target="_blank"
                rel="noopener noreferrer"
                className="umbrel-badge"
              >
                <Box size={13} aria-hidden="true" />
                {flagship.badge}
              </a>
              <a href="/projects/minersentinel" className="case-link">
                MinerSentinel project page
                <span aria-hidden="true"> →</span>
              </a>
              <a
                href={flagship.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="quiet-link font-mono text-[0.8rem]!"
              >
                {flagship.repoLabel}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div data-ms-dash className="lg:col-span-7">
            <MinerDashboard />
          </div>
        </div>
      </div>

      <div ref={indexRef} className="chapter px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="kicker mb-4">More projects</p>
              <h3 className="font-display text-4xl leading-none md:text-5xl">
                Each one started <em className="text-accent-lift">with a question.</em>
              </h3>
              <p className="narrow-body mt-5">
                Building the answer was the fastest way to understand it. All on GitHub.
              </p>
            </div>
          </div>

          <ol className="lg:col-span-8">
            {projects.map((p, i) => (
              <li key={p.name} data-row>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="index-row group"
                >
                  <span className="font-mono text-xs text-muted">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="index-row__name">{p.name}</span>
                  <ArrowUpRight
                    size={22}
                    className="index-row__arrow self-center"
                    aria-hidden="true"
                  />
                  <span className="font-display col-start-2 col-end-4 mt-3 max-w-xl text-xl leading-snug text-accent-lift italic">
                    {p.question}
                  </span>
                  <span className="col-start-2 col-end-4 mt-1 max-w-xl text-[0.95rem] text-fg/75">
                    {p.line}
                  </span>
                  <span className="col-start-2 col-end-4 font-mono text-[0.75rem] text-muted">
                    {p.archived && (
                      <span className="mr-2 rounded-full border border-line px-2 py-0.5 text-muted">
                        Archived
                      </span>
                    )}
                    {p.tags}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
