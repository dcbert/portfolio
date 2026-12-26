import { profile } from '@/data/profile'
import { Byline, DataTable, ExtLink, InternalLink } from '@/components/ArticleBits'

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
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={flagship.umbrel}
            target="_blank"
            rel="noopener noreferrer"
            className="cta cta--accent"
          >
            Install on Umbrel
          </a>
          <a href="#ms-install" className="cta">
            Docker
          </a>
          <a href={flagship.repo} target="_blank" rel="noopener noreferrer" className="cta">
            GitHub
          </a>
        </div>
        <p className="article-lede">
          MinerSentinel is an MIT-licensed, self-hosted monitor for mixed home Bitcoin ASIC fleets.
          It puts Bitaxe, Avalon, NMAxe, and NerdNOS in one registry with canonical units, alerts,
          and controls. It is published on the Umbrel App Store and has 4,700+ Docker Hub pulls per
          service image.
        </p>
      </header>

      <div className="about-prose article-prose mx-auto mt-12 max-w-3xl">
        <section aria-labelledby="ms-why">
          <h2 id="ms-why">Why mixed home ASIC fleets break single-vendor dashboards</h2>
          <p>
            Every miner vendor answers the same question differently: what is this device actually
            doing? AxeOS HTTP devices such as Bitaxe and NerdQAxe, NMAxe, NerdNOS, and cgminer TCP
            4028 devices such as Avalon Nano 3 / 3S / Q do not share a protocol or a unit system.
            MinerSentinel translates the vendors into one fleet on hardware you already run. It is
            built for home miners on a local network.
          </p>
          <figure className="article-figure">
            <img
              src="/minersentinel/overview-dashboard.webp"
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
            Supported miners, from the public project documentation: Bitaxe and NerdQAxe (AxeOS,
            HTTP), NMAxe / NMAxeGamma (HTTP), NerdNOS (HTTP), and Avalon Nano 3 / 3S / Q (cgminer
            TCP 4028). LAN discovery finds devices on the local network. The registry stores one set
            of units—GH/s, W, °C, J/TH—whatever the vendor sends.
          </p>
          <DataTable
            caption="Supported makes and how MinerSentinel talks to them"
            columns={['Make', 'Protocol', 'Notes']}
            rows={[
              ['Bitaxe / NerdQAxe', 'HTTP (AxeOS)', 'Hashrate, temperature, power, fans, shares'],
              ['NMAxe / NMAxeGamma', 'HTTP', 'Normalized into the same registry units'],
              ['NerdNOS', 'HTTP', 'Add by hand; LAN discovery does not find NerdNOS'],
              [
                'Avalon Nano 3 / 3S / Q',
                'cgminer TCP 4028',
                'Avalon Q hardware values can show 0 until the pending support fix ships',
              ],
            ]}
          />
          <p>
            Avalon Q status:{' '}
            <ExtLink href="https://github.com/dcbert/miner-sentinel/pull/36">
              miner-sentinel pull request 36
            </ExtLink>
            .
          </p>
        </section>

        <section aria-labelledby="ms-alerts">
          <h2 id="ms-alerts">Alerts, controls, and solo-pool analytics</h2>
          <p>
            Miner history stays on the Umbrel or Docker host. Optional features do use the internet:
            alerts you configure (Telegram, Discord, ntfy, Gotify, or a webhook), solo pool
            statistics, and the BTC price and network hashrate read from public APIs. Those outbound
            calls are optional except for the public price and hashrate reads described in the
            project docs.
          </p>

          <h3>Multi-channel alerting with guardrails</h3>
          <p>
            Alerts go to Telegram, Discord, ntfy, Gotify, or a webhook. Quiet hours and repeat
            limits keep a flapping miner from paging you all night. An Activity journal records
            every alert so the history is inspectable after the notification is gone.
          </p>

          <h3>Fleet controls from one UI</h3>
          <p>
            Where the firmware supports them, controls include reboot, fan speed, frequency/voltage
            presets, pause/resume, pool switching, and Avalon work modes. Destructive actions ask
            for confirmation, and every action is written to Activity. Anyone who can open the
            dashboard and sign in can use those controls. Do not expose the default login to the
            internet.
          </p>
          <figure className="article-figure">
            <img
              src="/minersentinel/device-controls.webp"
              loading="lazy"
              alt="MinerSentinel device controls for a Bitaxe, including reboot and fan speed"
              width="1433"
              height="772"
            />
            <figcaption>
              Device controls: reboot and fan settings on a Bitaxe, with live hashrate, temperature,
              power, and efficiency.
            </figcaption>
          </figure>

          <h3>Solo pool tracking and odds</h3>
          <p>
            Solo pool tracking covers CKPool, Public Pool, BTC PoW Lab, and Parasite, with a check
            that miners point to the pool you track. Analytics include history over any range,
            efficiency, energy cost, and solo-mining odds: pool best shares, energy cost, and
            probability of a block.
          </p>
          <figure className="article-figure">
            <img
              src="/minersentinel/analytics-dashboard.webp"
              loading="lazy"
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
            Comparison checked on 23 December 2026 against each project’s public pages:{' '}
            <ExtLink href="https://hashwatcher.app/">hashwatcher.app</ExtLink>,{' '}
            <ExtLink href="https://bitaxeballer.com/">bitaxeballer.com</ExtLink>, and{' '}
            <ExtLink href="https://bitaxeballer.com/support.html">Bitaxe Baller support</ExtLink>.
            HashWatcher is a local-first app; remote access uses HashWatcher Hub hardware or a
            Desktop Gateway. Bitaxe Baller is a desktop and Umbrel community-store dashboard focused
            on Bitaxe miners; Pro is $29/year and adds 90-day SQLite history and Discord webhook
            alerts.
          </p>
          <DataTable
            caption="Factual comparison of mixed-fleet monitoring options"
            columns={['Feature', 'MinerSentinel', 'HashWatcher', 'Bitaxe Baller']}
            rows={[
              [
                'Supported fleets',
                'Bitaxe, NerdQAxe, NMAxe, NerdNOS, Avalon Nano',
                'Bitaxe, NerdQ, Canaan Avalon, and other listed firmware',
                'Bitaxe miners',
              ],
              [
                'Where it runs',
                'Self-hosted Umbrel or Docker',
                'Mobile and Mac app; remote access via Hub or Desktop Gateway',
                'Desktop app, Umbrel community store, mobile companion',
              ],
              [
                'History',
                'PostgreSQL history over any range',
                'App dashboards; remote path depends on Hub/Gateway',
                'CSV logging on the free tier; Pro adds 90-day SQLite history',
              ],
              [
                'Alert channels',
                'Telegram, Discord, ntfy, Gotify, webhook',
                'In-app alerts; remote alerts need Hub or Gateway',
                'Discord webhook alerts on Pro',
              ],
              [
                'License / cost',
                'MIT, no paid tier',
                'Free app; Hub hardware extra',
                'Free tier; Pro $29/year',
              ],
            ]}
          />
        </section>

        <section aria-labelledby="ms-arch">
          <h2 id="ms-arch">Under the hood: Django, React, PostgreSQL, and Docker</h2>
          <p>
            MinerSentinel is a full-stack product: Django on the backend, React on the dashboard,
            PostgreSQL for device history, and Docker for packaging. Collectors speak each miner
            protocol, then write a canonical record. The React UI never has to know whether a
            temperature arrived over HTTP or cgminer TCP 4028.
          </p>
          <p>
            PostgreSQL stores the registry and the time-series history that analytics query over any
            range. Umbrel App Store packaging is a second delivery path on top of the same
            compose-based services. The same Django + PostgreSQL habits show up in larger industrial
            telemetry work on the{' '}
            <InternalLink href={profile.pages.iiot.path}>
              22-plant smart-factory platform
            </InternalLink>
            .
          </p>
          <p>
            To add a miner make, see the{' '}
            <ExtLink href="https://dcbert.github.io/miner-sentinel/contributing/">
              contributing guide
            </ExtLink>
            . Public stack: {miner.stack.join(', ')}. {miner.result}
          </p>
        </section>

        <section aria-labelledby="ms-install">
          <h2 id="ms-install">Install on Umbrel or Docker</h2>
          <p>
            On Umbrel, install{' '}
            <ExtLink href={flagship.umbrel}>MinerSentinel from the App Store</ExtLink>, then open
            the app. Umbrel shows the login: username <code>admin</code>, password the app password
            Umbrel generated (shown on the app page). The web app runs on port 3080.
          </p>
          <p>With Docker, on a machine on the same network as the miners:</p>
          <pre
            className="article-code"
            tabIndex={0}
            role="region"
            aria-label="Docker install commands"
          >{`git clone https://github.com/dcbert/miner-sentinel.git && cd miner-sentinel
cp .env.example .env
# Set POSTGRES_PASSWORD, SECRET_KEY, and ALLOWED_HOSTS.
# Add the server LAN IP to ALLOWED_HOSTS to open the app from other computers.
docker compose up -d --build`}</pre>
          <p>
            Then open <code>http://localhost:3000</code>, or{' '}
            <code>http://&lt;server-ip&gt;:3000</code> from another computer. Docker’s documented
            default login is username <code>satoshi</code>; change the password before exposing the
            app. After login, add a miner under Settings → Devices, by hand or with Discover LAN.
            Full steps: <ExtLink href={flagship.dockerDocs}>Install with Docker</ExtLink>
            {' · '}
            <ExtLink href="https://dcbert.github.io/miner-sentinel/getting-started/umbrel">
              Install on Umbrel
            </ExtLink>
            {' · '}
            <ExtLink href="https://dcbert.github.io/miner-sentinel/getting-started/first-miner">
              First login and first miner
            </ExtLink>
            .
          </p>
          <p>
            Source: <ExtLink href={flagship.repo}>{flagship.repoLabel}</ExtLink>. Full
            documentation:{' '}
            <ExtLink href="https://dcbert.github.io/miner-sentinel/">
              dcbert.github.io/miner-sentinel
            </ExtLink>
            .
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
