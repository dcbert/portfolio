import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { profile } from '@/data/profile'
import { COLORS, prefersReducedMotion, wipeBg } from '@/lib/motion'

const LINES = [
  <>First I want to know how it works.</>,
  <>
    So I read the docs, the source, <em>the packets.</em>
  </>,
  <>Then I build my own.</>,
]

const comfy = profile.openSource.find((o) => o.repo === 'Comfy-Org/ComfyUI')

export default function Manifest() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section || prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      gsap.from('[data-line], [data-body]', {
        y: 36,
        opacity: 0,
        duration: 0.7,
        ease: 'power2.out',
        stagger: 0.12,
        scrollTrigger: { trigger: section, start: 'top 75%', once: true },
      })

      gsap.to(
        {},
        {
          scrollTrigger: {
            trigger: section,
            start: 'top 60%',
            end: 'bottom 40%',
            onEnter: () => wipeBg(COLORS.blueField),
            onEnterBack: () => wipeBg(COLORS.blueField),
            onLeave: () => wipeBg(COLORS.void),
            onLeaveBack: () => wipeBg(COLORS.void),
          },
        },
      )
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="manifest"
      ref={sectionRef}
      className="chapter overflow-hidden px-5 py-16 md:px-10 md:py-24"
      aria-labelledby="manifest-heading"
    >
      <div className="mx-auto w-full max-w-7xl">
        <h2 id="manifest-heading" className="kicker mb-8 md:mb-12">
          How I learn
        </h2>

        <div className="space-y-1 md:space-y-2">
          {LINES.map((line, i) => (
            <p
              key={i}
              data-line
              className="statement text-[clamp(2.4rem,5.5vw,5.5rem)]! will-change-transform"
            >
              {line}
            </p>
          ))}
        </div>

        <div className="mt-10 grid gap-6 md:mt-14 md:grid-cols-12">
          <p data-body className="narrow-body md:col-span-5 md:col-start-6">
            Reading alone never sticks for me. The moment I have to make something talk to something
            else — a line, a miner, a GPU, a model — the gaps show up, and those are where I learn.
          </p>
          <p data-body className="narrow-body md:col-span-5 md:col-start-6">
            In my free time I do the same with AI: I look into how the models work and how to get
            more out of them. Most of it is experiments in ComfyUI, where I also have{' '}
            <a
              href={comfy.href}
              target="_blank"
              rel="noopener noreferrer"
              className="about-inline-link"
            >
              a merged pull request
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  )
}
