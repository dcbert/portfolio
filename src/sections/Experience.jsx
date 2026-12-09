const ROLES = [
  {
    when: 'Oct 2025 — now',
    title: 'Senior Software Developer',
    place: 'ewo · Cortaccia (BZ)',
    detail:
      'Product configurator refactored into .NET + React 19 and moved from Windows VMs/IIS to Kubernetes on Google Cloud.',
  },
  {
    when: 'Aug 2020 — Sep 2025',
    title: 'Team Leader, Smart Factory Applications',
    place: 'Röchling Automotive · Laives (BZ)',
    detail:
      'Built and ran the central IIoT platform for 22 plants and 400+ production lines (Django, PostgreSQL, Vue.js); led a 4-person team.',
  },
  {
    when: 'Feb 2018 — Jul 2020',
    title: 'Software Developer (intern, then Junior .NET developer)',
    place: 'FERCAM · Bolzano',
  },
]

export default function Experience() {
  return (
    <section
      id="experience"
      className="chapter px-5 py-24 md:px-10 md:py-32"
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
          {ROLES.map((r) => (
            <li key={r.when} className="timeline-row">
              <span className="font-mono text-xs text-muted">{r.when}</span>
              <div>
                <p className="font-display text-2xl leading-tight md:text-3xl">{r.title}</p>
                <p className="mt-1 text-sm text-accent-lift">{r.place}</p>
                {r.detail && <p className="mt-3 max-w-xl text-[0.95rem] text-muted">{r.detail}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
