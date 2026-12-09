import { profile } from '@/data/profile'
import CvLink from '@/components/CvLink'

const NAV = [
  ['Experience', '#experience'],
  ['Case studies', '#case-studies'],
  ['Projects', '#work'],
  ['Contact', '#contact'],
]

export default function TopBar({ onNavigate }) {
  const go = (hash) => (e) => {
    if (onNavigate) {
      e.preventDefault()
      onNavigate(hash)
    }
  }

  return (
    <header className="top-bar">
      <a
        href="#hero"
        aria-label={`${profile.site.name} — home`}
        className="font-display text-2xl leading-none text-fg"
        onClick={go('#hero')}
      >
        db<span className="text-accent">.</span>
      </a>
      <nav aria-label="Primary" className="flex items-center gap-1 sm:gap-5">
        {NAV.map(([label, hash]) => (
          <a
            key={hash}
            href={hash}
            onClick={go(hash)}
            className={`top-bar__link ${hash === '#contact' ? '' : 'top-bar__link--wide'}`}
          >
            {label}
          </a>
        ))}
        <CvLink className="top-bar__link top-bar__cv">CV</CvLink>
      </nav>
    </header>
  )
}
