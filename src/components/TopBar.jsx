import { useEffect, useId, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { profile } from '@/data/profile'
import CvLink from '@/components/CvLink'

const NAV = [
  ['Experience', '#experience'],
  ['Case studies', '#case-studies'],
  ['Projects', '#work'],
  ['Writing', '/writing'],
  ['Contact', '#contact'],
]

export default function TopBar({ onNavigate, page = 'home' }) {
  const onInner = page !== 'home'
  const homeHref = onInner ? '/' : '#hero'
  const sectionHref = (hash) => (hash.startsWith('/') ? hash : onInner ? `/${hash}` : hash)
  const [open, setOpen] = useState(false)
  const menuId = useId()
  const headerRef = useRef(null)
  const current = (href) => {
    if (href !== '/writing') return undefined
    if (page === 'writing') return 'page'
    return page === 'iis' || page === 'iiot' ? 'true' : undefined
  }

  const go = (hash) => (e) => {
    if (hash.startsWith('/')) {
      setOpen(false)
      return
    }
    if (onNavigate) {
      e.preventDefault()
      onNavigate(hash)
    }
    setOpen(false)
  }

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const onPointer = (e) => {
      if (!headerRef.current?.contains(e.target)) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [open])

  const links = (
    <>
      {NAV.map(([label, hash]) => (
        <a
          key={hash}
          href={sectionHref(hash)}
          onClick={onInner && !hash.startsWith('/') ? undefined : go(hash)}
          className="top-bar__link"
          aria-current={current(hash)}
        >
          {label}
        </a>
      ))}
      <a
        href="/about"
        className="top-bar__link"
        aria-current={page === 'about' ? 'page' : undefined}
      >
        About
      </a>
      <CvLink className="top-bar__link top-bar__cv">CV</CvLink>
    </>
  )

  return (
    <header ref={headerRef} className="top-bar" data-menu-open={open ? '' : undefined}>
      <a
        href={homeHref}
        aria-label={`db. ${profile.site.name}, home`}
        className="font-display text-2xl leading-none text-fg"
        onClick={onInner ? undefined : go('#hero')}
      >
        db<span className="text-accent">.</span>
      </a>
      <nav aria-label="Primary" className="top-bar__desktop">
        {links}
      </nav>
      <div className="top-bar__mobile">
        <CvLink className="top-bar__link top-bar__cv">CV</CvLink>
        <button
          type="button"
          className="top-bar__menu-btn"
          aria-expanded={open}
          aria-controls={open ? menuId : undefined}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        </button>
      </div>
      {open ? (
        <nav id={menuId} aria-label="Primary" className="top-bar__drawer">
          {NAV.map(([label, hash]) => (
            <a
              key={hash}
              href={sectionHref(hash)}
              onClick={onInner && !hash.startsWith('/') ? undefined : go(hash)}
              className="top-bar__drawer-link"
              aria-current={current(hash)}
            >
              {label}
            </a>
          ))}
          <a
            href="/about"
            className="top-bar__drawer-link"
            aria-current={page === 'about' ? 'page' : undefined}
            onClick={() => setOpen(false)}
          >
            About
          </a>
        </nav>
      ) : null}
    </header>
  )
}
