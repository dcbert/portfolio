import { ArrowUpRight } from 'lucide-react'
import { profile } from '@/data/profile'

const { openSource } = profile

export default function OpenSource() {
  return (
    <section
      id="open-source"
      className="chapter px-5 py-20 md:px-10 md:py-24"
      aria-labelledby="open-source-heading"
    >
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="kicker mb-4">
            <b>04</b> · Open source
          </p>
          <h2 id="open-source-heading" className="font-display text-4xl leading-none md:text-5xl">
            Merged upstream
          </h2>
          <p className="narrow-body mt-5">Fixes and features in other people’s projects.</p>
        </div>

        <ul className="lg:col-span-8">
          {openSource.map((o) => (
            <li key={o.href} className="border-t border-line first:border-t-0">
              <a
                href={o.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid min-h-11 gap-1 py-4 md:grid-cols-[16rem_1fr_auto] md:items-baseline md:gap-6"
              >
                <span className="font-mono text-sm text-fg transition-colors group-hover:text-accent-lift">
                  {o.repo} <span className="text-muted">{o.ref}</span>
                </span>
                <span className="text-[0.95rem] text-muted">{o.line}</span>
                <ArrowUpRight
                  size={18}
                  className="hidden text-muted transition-colors group-hover:text-accent-lift md:block"
                  aria-hidden="true"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
