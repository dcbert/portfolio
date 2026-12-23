import { profile } from '@/data/profile'
import CvLink from '@/components/CvLink'

const NAV = [
  ['Experience', '#experience'],
  ['Case studies', '#case-studies'],
  ['Projects', '#work'],
  ['Contact', '#contact'],
]

export default function TopBar({ onNavigate, page = 'home' }) {
  const onInner = page !== 'home'
  const homeHref = onInner ? '/' : '#hero'
  const sectionHref = (hash) => (onInner ? `/${hash}` : hash)

  const go = (hash) => (e) => {
    if (onNavigate) {
      e.preventDefault()
      onNavigate(hash)
    }
  }

  return (
    <header className="top-bar">
      <a
        href={homeHref}
        aria-label={`${profile.site.name} — home`}
        className="font-display text-2xl leading-none text-fg"
        onClick={onInner ? undefined : go('#hero')}
      >
        db<span className="text-accent">.</span>
      </a>
      <nav aria-label="Primary" className="flex items-center gap-1 sm:gap-5">
        {NAV.map(([label, hash]) => (
          <a
            key={hash}
            href={sectionHref(hash)}
            onClick={onInner ? undefined : go(hash)}
            className={`top-bar__link ${hash === '#contact' ? '' : 'top-bar__link--wide'}`}
          >
            {label}
          </a>
        ))}
        <a href="/about" className="top-bar__link" aria-current={page === 'about' ? 'page' : undefined}>
          About
        </a>
        <CvLink className="top-bar__link top-bar__cv">CV</CvLink>
      </nav>
    </header>
  )
}
