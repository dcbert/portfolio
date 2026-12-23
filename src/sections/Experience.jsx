import { profile, roleLine } from '@/data/profile'

export default function Experience() {
  return (
    <section
      id="experience"
      className="chapter px-5 py-20 md:px-10 md:py-28"
      aria-labelledby="experience-heading"
    >
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="kicker mb-4">
            <b>01</b> · Paid work
          </p>
          <h2 id="experience-heading" className="font-display text-4xl leading-none md:text-5xl">
            Experience
          </h2>
        </div>

        <ol className="lg:col-span-8">
          {profile.experience.map((r) => (
            <li key={r.when} className="timeline-row">
              <span className="font-mono text-xs text-muted">{r.when}</span>
              <div>
                <p className="font-display text-2xl leading-tight md:text-3xl">{r.title}</p>
                <p className="mt-1 text-sm text-accent-lift">{roleLine(r)}</p>
                {r.bullets.length > 0 && (
                  <ul className="mt-4 max-w-2xl space-y-2.5 text-[0.95rem] text-muted">
                    {r.bullets.map((b) => (
                      <li key={b} className="grid grid-cols-[1rem_1fr] gap-1">
                        <span className="text-accent" aria-hidden="true">
                          •
                        </span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {r.company === 'ewo' && (
                  <p className="mt-4">
                    <a
                      href="/writing/iis-dotnet-to-kubernetes-gcp-pulumi"
                      className="quiet-link font-mono text-[0.8rem]!"
                    >
                      Read the architecture case study
                    </a>
                  </p>
                )}
                {r.company === 'Röchling Automotive' && (
                  <p className="mt-4">
                    <a
                      href="/writing/smart-factory-iiot-django-postgresql"
                      className="quiet-link font-mono text-[0.8rem]!"
                    >
                      Read the architecture case study
                    </a>
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
