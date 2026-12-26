import { Download } from 'lucide-react'
import { profile } from '@/data/profile'
import CvLink from '@/components/CvLink'
import { EmailLink, FooterLinks } from '@/components/ContactLinks'

const { offTheClock } = profile

export default function Contact() {
  return (
    <section
      id="contact"
      className="chapter px-5 pt-24 pb-16 md:px-10 md:pt-36"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-7xl">
        <h2 id="contact-heading" className="statement max-w-[16ch]">
          Have a system <em>that needs work?</em>
        </h2>
        <p className="mt-6 max-w-xl text-base text-fg">
          {profile.site.availability} {profile.site.contactLine}
        </p>

        <EmailLink className="mt-10 text-3xl md:text-5xl" />

        <div className="mt-8">
          <CvLink className="cta">
            <Download size={16} aria-hidden="true" />
            {profile.cv.label}
          </CvLink>
        </div>

        <FooterLinks className="mt-24" />

        <p className="mt-4 text-xs text-muted">
          Off the clock:{' '}
          {offTheClock.map((o, i) => (
            <span key={o.name}>
              {i > 0 && ' · '}
              <a
                href={o.href}
                target="_blank"
                rel="noopener noreferrer"
                className="about-inline-link inline-block! min-h-6"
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
