import { profile } from '@/data/profile'

export default function Services() {
  return (
    <section
      id="services"
      className="chapter px-5 py-16 md:px-10 md:py-24"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto max-w-7xl">
        <h2 id="services-heading" className="font-display text-4xl leading-none md:text-5xl">
          Where I <em className="text-accent-lift">can help</em>
        </h2>
        <ul className="mt-10 grid gap-10 md:grid-cols-2 md:gap-8">
          {profile.services.map((s) => (
            <li key={s.title} className="flex flex-col border-t border-line pt-6">
              <h3 className="font-display text-2xl leading-tight">{s.title}</h3>
              <p className="mt-3 text-[0.95rem] text-muted">{s.body}</p>
              <p className="mt-3">
                <a
                  href={s.href}
                  {...(s.href.startsWith('http')
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                  className="case-link"
                >
                  {s.proof}
                  <span aria-hidden="true">&nbsp;→</span>
                </a>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
