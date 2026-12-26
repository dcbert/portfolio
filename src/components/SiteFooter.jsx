import { profile } from '@/data/profile'
import { EmailLink, FooterLinks } from '@/components/ContactLinks'

/** Closes the inner pages with a way to get in touch. The homepage ends with its Contact section. */
export default function SiteFooter() {
  return (
    <footer className="px-5 pb-12 md:px-10">
      <div className="mx-auto max-w-3xl border-t border-line pt-12">
        <h2 className="font-display text-3xl leading-tight md:text-4xl">
          Have a system <em className="text-accent-lift not-italic">that needs work?</em>
        </h2>
        <p className="mt-4 text-muted">{profile.site.contactLine}</p>
        <EmailLink className="mt-6 text-2xl md:text-3xl" />
        <FooterLinks className="mt-14" />
      </div>
    </footer>
  )
}
