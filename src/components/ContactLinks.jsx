import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '@/data/profile'

const { links, site } = profile
const at = links.email.indexOf('@') + 1

/** Large email link. It can only break after the @. Size and spacing come from className. */
export function EmailLink({ className = '' }) {
  return (
    <a
      href={`mailto:${links.email}`}
      className={`contact-email inline-flex min-h-11 items-center gap-3 border-b border-line pb-2 font-display transition-colors hover:border-accent hover:text-accent-lift ${className}`}
    >
      <Mail size={28} strokeWidth={1.5} aria-hidden="true" />
      <span className="email-text">
        <span>{links.email.slice(0, at)}</span>
        <span>{links.email.slice(at)}</span>
      </span>
    </a>
  )
}

/** Profile links and copyright line that close every page. */
export function FooterLinks({ className = '' }) {
  return (
    <div
      className={`flex flex-col gap-4 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between ${className}`}
    >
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
        <span suppressHydrationWarning>{new Date().getFullYear()}</span> {site.name}
      </span>
    </div>
  )
}
