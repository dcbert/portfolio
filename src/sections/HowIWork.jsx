import { profile } from '@/data/profile'

const PRINCIPLES = profile.principles

const SOURCES = {
  ewo: { label: 'ewo' },
  roechling: { label: 'Röchling' },
  fercam: { label: 'FERCAM' },
  miner: { label: 'MinerSentinel' },
  racc: { label: 'RaccBuddy' },
  brt: { label: 'BRT Orchestrator' },
}

const SKILLS = [
  {
    group: 'Work stack',
    items: [
      {
        name: 'C# / .NET',
        proof:
          'Where I started in 2018, and what I ship every day now: the product configurators at ewo.',
        seen: ['ewo', 'fercam'],
      },
      {
        name: 'React',
        proof:
          'Configurator front ends at work, in TypeScript, and the dashboard of MinerSentinel.',
        seen: ['ewo', 'miner'],
      },
      {
        name: 'Kubernetes · Pulumi · GCP',
        proof: 'Where ewo’s services run, with the infrastructure written as code.',
        seen: ['ewo'],
      },
      {
        name: 'MySQL · PostgreSQL',
        proof:
          'MySQL behind the configurators at ewo. PostgreSQL for Röchling’s ~300 GB platform database, device time-series in MinerSentinel and vector memory in RaccBuddy.',
        seen: ['ewo', 'roechling', 'miner', 'racc'],
      },
      {
        name: 'Python · Django',
        proof: 'Röchling’s central platform, and the Django REST backend of MinerSentinel.',
        seen: ['roechling', 'miner'],
      },
    ],
  },
  {
    group: 'Factory floor',
    items: [
      {
        name: 'IIoT / Industry 4.0',
        proof:
          'Five years on Röchling’s smart factory platform: 22 plants and 400+ production lines on one system.',
        seen: ['roechling'],
      },
      {
        name: 'Team leadership',
        proof:
          'Specialist from Aug 2020, then Team Leader of the 4-person Smart Factory Applications team from Sep 2022.',
        seen: ['roechling'],
      },
    ],
  },
  {
    group: 'Side projects',
    items: [
      {
        name: 'AI coding agents · TypeScript',
        proof:
          'BRT Orchestrator: an agent writes the change, a second session reviews it, and code decides if the tests passed.',
        seen: ['brt'],
      },
      {
        name: 'Docker · Umbrel',
        proof:
          'MinerSentinel ships as a compose file and is listed in the Umbrel App Store, so it runs the same on a NAS as on my desk.',
        seen: ['miner'],
      },
      {
        name: 'LangGraph · Ollama · pgvector',
        proof:
          'RaccBuddy’s agent graph, local models and long-term memory, with no cloud required.',
        seen: ['racc'],
      },
    ],
  },
]

function SourceTag({ id }) {
  const s = SOURCES[id]
  return (
    <span className="inline-flex min-h-8 items-center rounded-full border border-line px-2.5 font-mono text-[0.75rem] text-muted">
      {s.label}
    </span>
  )
}

export default function HowIWork() {
  return (
    <section
      id="how"
      className="chapter px-5 py-16 md:px-10 md:py-24"
      aria-labelledby="how-heading"
    >
      <div className="mx-auto max-w-7xl">
        <p className="kicker mb-4">
          <b>05</b> · Habits
        </p>
        <h2 id="how-heading" className="font-display text-4xl leading-none md:text-5xl">
          How I work
        </h2>

        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {PRINCIPLES.map((p, i) => (
            <li key={p.title} className="border-t border-line pt-6">
              <span className="font-mono text-xs text-accent">
                {String(i + 1).padStart(2, '0')}
              </span>
              <p className="font-display mt-3 text-3xl leading-[1.05]">{p.title}</p>
              <p className="mt-3 text-[0.95rem] text-muted">{p.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <h3 className="font-display text-4xl leading-none md:text-5xl">
                Skills, <em className="text-accent-lift">with receipts.</em>
              </h3>
              <p className="narrow-body mt-5">
                No logo wall. Each skill sits next to the job or the repo where you can see it in
                use.
              </p>
              <p className="mt-4 flex flex-col items-start gap-2">
                <a href="#experience" className="case-link">
                  Paid work
                  <span aria-hidden="true">&nbsp;→</span>
                </a>
                <a
                  href="https://github.com/dcbert/miner-sentinel"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="case-link"
                >
                  MinerSentinel repository
                  <span aria-hidden="true">&nbsp;→</span>
                </a>
                <a
                  href="https://github.com/raccbuddy-labs/raccbuddy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="case-link"
                >
                  RaccBuddy repository
                  <span aria-hidden="true">&nbsp;→</span>
                </a>
              </p>
            </div>
          </div>

          <div className="space-y-10 lg:col-span-8">
            {SKILLS.map((g) => (
              <div key={g.group}>
                <h4 className="kicker mb-2 text-accent!">{g.group}</h4>
                <ul>
                  {g.items.map((s) => (
                    <li
                      key={s.name}
                      className="grid gap-2 border-t border-line py-5 md:grid-cols-[13rem_1fr] md:gap-6"
                    >
                      <p className="font-display text-2xl leading-tight">{s.name}</p>
                      <div>
                        <p className="text-[0.95rem] text-fg/80">{s.proof}</p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <span className="sr-only">Seen in:</span>
                          {s.seen.map((id) => (
                            <SourceTag key={id} id={id} />
                          ))}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
