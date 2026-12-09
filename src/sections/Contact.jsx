import { ArrowUpRight, Download, Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '@/data/profile'
import CvLink from '@/components/CvLink'

const { links, offTheClock } = profile

export default function Contact() {
  return (
    <section
      id="contact"
      className="chapter px-5 pt-24 pb-16 md:px-10 md:pt-36"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-7xl">
        <h2 id="contact-heading" className="statement max-w-[16ch]">
          Show me something <em>I don’t understand yet.</em>
        </h2>
        <p className="narrow-body mt-6">
          A system, a protocol, a machine that won’t talk to anything else. Write to me.
        </p>
        <p className="mt-3 max-w-xl text-base text-fg">{profile.site.contactLine}</p>

        <a
          href={`mailto:${links.email}`}
          className="contact-email group mt-10 inline-flex min-h-11 items-center gap-3 border-b border-line pb-2 font-display text-3xl transition-colors hover:border-accent hover:text-accent-lift md:text-5xl"
        >
          <Mail size={28} strokeWidth={1.5} aria-hidden="true" />
          <span className="email-text">
            <span>{links.email.slice(0, links.email.indexOf('@') + 1)}</span>
            <span>{links.email.slice(links.email.indexOf('@') + 1)}</span>
          </span>
        </a>

        <div className="mt-8">
          <CvLink className="cta">
            <Download size={16} aria-hidden="true" />
            {profile.cv.label}
          </CvLink>
        </div>

        <div className="mt-24 flex flex-col gap-4 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-x-6">
            <a href={links.github} target="_blank" rel="noopener noreferrer" className="quiet-link">
              <Github size={16} aria-hidden="true" />
              dcbert
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="quiet-link">
              <Linkedin size={16} aria-hidden="true" />
              LinkedIn
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a href={links.x} target="_blank" rel="noopener noreferrer" className="quiet-link">
              X @bertdev
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
          <span>
            Trentino-Alto Adige, Italy · ©{' '}
            <span suppressHydrationWarning>{new Date().getFullYear()}</span> {profile.site.name}
          </span>
        </div>

        <p className="mt-4 text-xs text-muted">
          Off the clock:{' '}
          {offTheClock.map((o, i) => (
            <span key={o.name}>
              {i > 0 && ' · '}
              <a
                href={o.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block min-h-6 py-1 underline decoration-line underline-offset-4 transition-colors hover:text-accent-lift"
              >
                {o.name}
              </a>{' '}
              ({o.blurb})
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}
