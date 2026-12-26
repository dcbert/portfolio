import { useEffect, useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import gsap from 'gsap'
import { prefersReducedMotion } from '@/lib/motion'
import { profile } from '@/data/profile'

const caseStudies = profile.caseStudies.filter((c) => c.paid)

const BLOCKS = [
  ['Problem', 'problem'],
  ['Approach', 'approach'],
  ['Result', 'result'],
]

export default function CaseStudies() {
  const rootRef = useRef(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-case]', root).forEach((el) => {
        gsap.fromTo(
          el,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 65%', scrub: 0.5 },
          },
        )
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="case-studies"
      ref={rootRef}
      className="chapter px-5 py-20 md:px-10 md:py-28"
      aria-labelledby="case-studies-heading"
    >
      <div className="mx-auto max-w-7xl">
        <p className="kicker mb-4">
          <b>02</b> · Case studies
        </p>
        <h2 id="case-studies-heading" className="font-display text-4xl leading-none md:text-5xl">
          Shipped <em className="text-accent-lift">at work.</em>
        </h2>

        <div className="mt-12">
          {caseStudies.map((c) => (
            <article
              key={c.id}
              data-case
              aria-labelledby={`case-${c.id}`}
              className="grid gap-8 border-t border-line py-10 lg:grid-cols-12 lg:gap-10"
            >
              <header className="lg:col-span-4">
                <p className="font-mono text-xs text-muted">{c.context}</p>
                <h3 id={`case-${c.id}`} className="font-display mt-3 text-3xl leading-[1.05]">
                  {c.title}
                </h3>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Stack">
                  {c.stack.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-line px-2.5 py-1 font-mono text-[0.75rem] text-muted"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
                {c.links.length > 0 && (
                  <p className="mt-5 flex flex-col items-start gap-2">
                    {c.links.map((l) => {
                      const external = l.href.startsWith('http')
                      return (
                        <a
                          key={l.href}
                          href={l.href}
                          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                          className="case-link"
                        >
                          {l.label}
                          {external ? (
                            <ArrowUpRight size={15} aria-hidden="true" />
                          ) : (
                            <span aria-hidden="true">&nbsp;→</span>
                          )}
                        </a>
                      )
                    })}
                  </p>
                )}
              </header>

              <dl className="space-y-6 lg:col-span-8">
                {BLOCKS.map(([label, key]) => (
                  <div key={key} className="grid gap-1 md:grid-cols-[7rem_1fr] md:gap-6">
                    <dt className="kicker text-accent!">{label}</dt>
                    <dd
                      className={`max-w-2xl text-[0.97rem] leading-relaxed ${key === 'result' ? 'text-fg' : 'text-fg/80'}`}
                    >
                      {c[key]}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
