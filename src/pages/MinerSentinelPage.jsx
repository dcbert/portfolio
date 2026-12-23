import { profile } from '@/data/profile'
import { AnswerBlock, Byline, DataTable, ExtLink, InternalLink } from '@/components/ArticleBits'

const page = profile.pages.minersentinel
const miner = profile.caseStudies.find((c) => c.id === 'minersentinel')
const { flagship } = profile

export default function MinerSentinelPage() {
  return (
    <article className="article-page chapter px-5 pt-28 pb-20 md:px-10 md:pt-36 md:pb-28">
      <header className="mx-auto max-w-3xl">
        <p className="kicker mb-4">
          <b>Project</b> · Open source
        </p>
        <h1 className="article-title text-fg">{page.h1}</h1>
        <Byline />
        <p className="article-lede">
          MinerSentinel is an MIT-licensed, self-hosted monitor for mixed home Bitcoin ASIC
          fleets. It puts Bitaxe, Avalon, NMAxe, and NerdNOS in one registry with canonical
          units, alerts, and controls. It is published on the Umbrel App Store and has 4,700+
          Docker Hub pulls per service image.
        </p>
      </header>

      <div className="about-prose article-prose mx-auto mt-12 max-w-3xl">
        <AnswerBlock
          items={[
            {
              q: 'What is MinerSentinel?',
              a: 'MinerSentinel is an MIT-licensed, self-hosted monitoring and control dashboard for mixed home Bitcoin ASIC fleets, built by software engineer Davide Bert with Django, React, PostgreSQL, and Docker. Published on the Umbrel App Store with 4,700+ Docker Hub pulls per service image, it runs 100% locally on Umbrel or Docker with no cloud dependency or paid tier.',
            },
            {
              q: 'How do you monitor Bitaxe and Avalon miners in one dashboard on Umbrel?',
              a: 'Install MinerSentinel from the Umbrel App Store (or run it via Docker Compose). It discovers and normalizes HTTP-based miners (Bitaxe, NerdQAxe, NMAxe, NerdNOS) alongside cgminer TCP 4028 devices (Avalon Nano 3, 3S, and Q) into a single registry using canonical units—GH/s, W, °C, and J/TH—with unified controls, solo-pool tracking, and alerts over Telegram, Discord, ntfy, Gotify, or webhooks.',
            },
            {
              q: 'How is MinerSentinel different from HashWatcher or Bitaxe Baller?',
              a: 'HashWatcher is a mobile-first app: local monitoring is free, remote access typically uses HashWatcher Hub hardware or an always-on Desktop Gateway, and optional Premium exists. Bitaxe Baller’s free tier keeps a 1-hour in-memory history window and puts Discord alerts behind Pro at $29/year, and the product is built around Bitaxe miners. MinerSentinel is MIT-licensed and self-hosted on Umbrel or Docker, with PostgreSQL history over any range and five built-in alert channels at zero cost, across mixed makes.',
            },
          ]}
        />

        <section aria-labelledby="ms-why">
          <h2 id="ms-why">Why mixed home ASIC fleets break single-vendor dashboards</h2>
          <p>
            Every miner vendor answers the same question differently: what is this device
            actually doing? AxeOS HTTP devices such as Bitaxe and NerdQAxe, NMAxe, NerdNOS, and
            cgminer TCP 4028 devices such as Avalon Nano 3 / 3S / Q do not share a protocol or a
            unit system. One UI reports a hash rate one way. Another reports temperature and
            power in a different shape. A mixed fleet on one LAN becomes a pile of tabs.
          </p>
          <p>
            Mobile apps can paper over a single make. They do not become a local system of
            record for a mixed fleet, and remote alerts often add a subscription or extra Hub
            hardware. MinerSentinel translates the vendors into one fleet on hardware you
            already run.
          </p>
          <figure className="article-figure">
            <img
              src="/minersentinel/overview-dashboard.png"
              alt="MinerSentinel overview dashboard showing fleet hashrate, acceptance rate, best share, power usage, and 30-day charts"
              width="1433"
              height="772"
            />
            <figcaption>
              Overview: fleet hashrate, acceptance, best share, power, and history on one local
              dashboard.
            </figcaption>
          </figure>
        </section>

        <section aria-labelledby="ms-hardware">
          <h2 id="ms-hardware">Supported hardware, protocols, and canonical units</h2>
          <p>
            Supported miners, from the public project documentation: Bitaxe and NerdQAxe
            (AxeOS, HTTP), NMAxe / NMAxeGamma (HTTP), NerdNOS (HTTP), and Avalon Nano 3 / 3S / Q
            (cgminer TCP 4028). LAN discovery finds devices on the local network. The registry
            stores one set of units—GH/s, W, °C, J/TH—whatever the vendor sends.
          </p>
          <DataTable
            caption="Supported makes and how MinerSentinel talks to them"
            columns={['Make', 'Protocol', 'Notes']}
            rows={[
              ['Bitaxe / NerdQAxe', 'HTTP (AxeOS)', 'Hashrate, temperature, power, fans, shares'],
              ['NMAxe / NMAxeGamma', 'HTTP', 'Normalized into the same registry units'],
              ['NerdNOS', 'HTTP', 'Normalized into the same registry units'],
              [
                'Avalon Nano 3 / 3S / Q',
                'cgminer TCP 4028',
                'Avalon Q hardware values can show 0 until the pending support fix ships',
              ],
            ]}
          />
        </section>

        <section aria-labelledby="ms-alerts">
          <h2 id="ms-alerts">Alerts, controls, and solo-pool analytics—100% local</h2>
          <p>
            The dashboard is useful only if it can tell you when something is wrong and let you
            act without opening five vendor pages. All of this stays on the Umbrel or Docker
            host.
          </p>

          <h3>Multi-channel alerting with guardrails</h3>
          <p>
            Alerts go to Telegram, Discord, ntfy, Gotify, or a webhook. Quiet hours and repeat
            limits keep a flapping miner from paging you all night. An Activity journal records
            every alert so the history is inspectable after the notification is gone.
          </p>

          <h3>Fleet controls from one UI</h3>
          <p>
            Where the firmware supports them, controls include reboot, fan speed,
            frequency/voltage presets, pause/resume, pool switching, and Avalon work modes.
            Destructive actions ask for confirmation, and every action is written to Activity.
          </p>
          <figure className="article-figure">
            <img
              src="/minersentinel/device-controls.png"
              alt="MinerSentinel device controls for a Bitaxe, including reboot and fan speed"
              width="1433"
              height="772"
            />
            <figcaption>
              Device controls: reboot and fan settings on a Bitaxe, with live hashrate,
              temperature, power, and efficiency.
            </figcaption>
          </figure>

          <h3>Solo pool tracking & odds</h3>
          <p>
            Solo pool tracking covers CKPool, Public Pool, BTC PoW Lab, and Parasite, with a
            check that miners point to the pool you track. Analytics include history over any
            range, efficiency, energy cost, and solo-mining odds: pool best shares, energy
            cost, and probability of a block.
          </p>
          <figure className="article-figure">
            <img
              src="/minersentinel/analytics-dashboard.png"
              alt="MinerSentinel analytics view with solo mining outlook, best-share predictions, and top shares"
              width="1433"
              height="772"
            />
            <figcaption>
              Analytics: solo-mining outlook, best-share predictions, and all-time top shares.
            </figcaption>
          </figure>
        </section>

        <section aria-labelledby="ms-compare">
          <h2 id="ms-compare">How MinerSentinel compares to HashWatcher and Bitaxe Baller</h2>
          <p>
            The comparison below uses each project’s public pages. HashWatcher is a free
            mobile app for local monitoring; remote access away from home uses HashWatcher Hub
            hardware or a Desktop Gateway, and Premium is optional. Bitaxe Baller is a desktop
            and Umbrel dashboard focused on Bitaxe miners; its free tier keeps a 1-hour
            in-memory history window, and Discord alerts plus 90-day history sit in Pro at
            $29/year.
          </p>
          <DataTable
            caption="Factual comparison of mixed-fleet monitoring options"
            columns={['', 'MinerSentinel', 'HashWatcher', 'Bitaxe Baller']}
            rows={[
              [
                'Supported fleets',
                'Bitaxe, NerdQAxe, NMAxe, NerdNOS, Avalon Nano',
                'AxeOS / Bitaxe-class devices',
                'Bitaxe miners',
              ],
              [
                'Where it runs',
                'Self-hosted Umbrel or Docker, local-only',
                'Mobile app; remote access via Hub or Desktop Gateway',
                'Desktop app, Umbrel, mobile companion',
              ],
              [
                'History',
                'PostgreSQL history over any range',
                'App dashboards; remote path depends on Hub/Gateway',
                'Free: 1 hour in-memory; Pro: 90 days',
              ],
              [
                'Alert channels',
                'Telegram, Discord, ntfy, Gotify, webhook',
                'In-app alerts; remote alerts need Hub or Gateway',
                'Discord alerts on Pro',
              ],
              [
                'License / cost',
                'MIT, no paid tier',
                'Free app, optional Premium, Hub hardware extra',
                'Free tier; Pro $29/year',
              ],
            ]}
          />
        </section>

        <section aria-labelledby="ms-arch">
          <h2 id="ms-arch">
            Under the hood: full-stack architecture (Django + React + PostgreSQL + Docker)
          </h2>
          <p>
            MinerSentinel is a full-stack product: Django on the backend, React on the
            dashboard, PostgreSQL for device history, and Docker for packaging. Collectors
            speak each miner protocol, then write a canonical record. The React UI never has to
            know whether a temperature arrived over HTTP or cgminer TCP 4028.
          </p>
          <p>
            PostgreSQL stores the registry and the time-series history that analytics query
            over any range. Umbrel App Store packaging is a second delivery path on top of the
            same compose-based services. The same Django + PostgreSQL habits show up in larger
            industrial telemetry work on the{' '}
            <InternalLink href={profile.pages.iiot.path}>
              22-plant smart-factory platform
            </InternalLink>
            .
          </p>
          <p>Public stack: {miner.stack.join(', ')}. {miner.result}</p>
        </section>

        <section aria-labelledby="ms-install">
          <h2 id="ms-install">Install in two minutes on Umbrel or Docker</h2>
          <p>
            On Umbrel, install <ExtLink href={flagship.umbrel}>MinerSentinel from the App Store</ExtLink>.
            With Docker:
          </p>
          <pre className="article-code">{`git clone https://github.com/dcbert/miner-sentinel.git && cd miner-sentinel
cp .env.example .env    # set POSTGRES_PASSWORD, SECRET_KEY, ALLOWED_HOSTS
docker compose up -d --build`}</pre>
          <p>
            Then open the local dashboard and add the first miner. Source:{' '}
            <ExtLink href={flagship.repo}>{flagship.repoLabel}</ExtLink>. Full documentation:{' '}
            <ExtLink href="https://dcbert.github.io/miner-sentinel/">
              dcbert.github.io/miner-sentinel
            </ExtLink>
            . Troubleshooting lives in those docs.
          </p>
          <p>
            Author hub: <InternalLink href="/about">about Davide Bert</InternalLink>. Portfolio:{' '}
            <InternalLink href="/">davidebert.it</InternalLink>.
          </p>
        </section>
      </div>
    </article>
  )
}
