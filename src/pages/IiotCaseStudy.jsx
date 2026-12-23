import { profile } from '@/data/profile'
import { Byline, ExtLink, InternalLink } from '@/components/ArticleBits'

const page = profile.pages.iiot
const { links } = profile

export default function IiotCaseStudy() {
  return (
    <article className="article-page chapter px-5 pt-28 pb-20 md:px-10 md:pt-36 md:pb-28">
      <header className="mx-auto max-w-3xl">
        <p className="kicker mb-4">
          <b>Writing</b> · Architecture case study
        </p>
        <h1 className="article-title text-fg">{page.h1}</h1>
        <Byline />
        <p className="article-lede">
          From August 2020 to September 2025 I worked on Röchling Automotive’s central smart-factory
          platform for 22 plants and 400+ production lines. IIoT here means industrial internet of
          things: machines, line stations and plant systems sharing one data model. I joined as a
          specialist and became team leader in September 2022. The stack was Django REST Framework,
          PostgreSQL, and Vue.js.
        </p>
      </header>

      <div className="about-prose article-prose mx-auto mt-12 max-w-3xl">
        <aside className="scope-box" aria-labelledby="iiot-scope">
          <h2 id="iiot-scope">Scope</h2>
          <dl>
            <div>
              <dt>Team</dt>
              <dd>
                4-person application team. From Jun 2024 I also led the infrastructure team.
              </dd>
            </div>
            <div>
              <dt>I did</dt>
              <dd>
                Specialist, Smart Factory Applications (Aug 2020 – Aug 2022), then Team Leader
                (Sep 2022 – Sep 2025): technical decisions, sprint planning, and hiring. From Jun
                2024, infrastructure leadership as well (DBA, Linux servers).
              </dd>
            </div>
            <div>
              <dt>Others did</dt>
              <dd>
                The application team built and ran the platform with me. A project manager handled
                plant onboarding.
              </dd>
            </div>
            <div>
              <dt>The platform</dt>
              <dd>
                Central smart-factory service across 22 plants: production by shift, maintenance,
                KPIs, and Andon. The plants’ system of record for maintenance and scrap
                declaration.
              </dd>
            </div>
          </dl>
        </aside>

        <section aria-labelledby="iiot-problem">
          <h2 id="iiot-problem">Two worlds of factory data on one platform</h2>
          <p>
            Shop-floor datacollectors emit machine-to-machine telemetry. ERP systems hold the
            commercial and planning context those machines sit inside. If those worlds stay in
            separate tools, every plant invents its own spreadsheet truth.
          </p>
          <p>
            The central platform put production by shift, maintenance, KPIs from line to world
            level, and Andon (shop-floor status boards) on one system. It was the plants’ system of
            record for maintenance and scrap declaration. The database grew to ~300 GB, at
            ~10 GB/month from machine-to-machine data.
          </p>
        </section>

        <section aria-labelledby="iiot-modules">
          <h2 id="iiot-modules">Core modules that share line, shift, and plant</h2>
          <p>
            The platform’s core modules were shift-based production, maintenance (logs, machine
            catalog, preventive maintenance), KPIs aggregated from a single line to worldwide, a
            white-collar KPI app, a line station for operator data entry, and sector Andon
            displays. They belong together because they share identity: a line, a shift, a plant.
          </p>

          <h3>Shift-based production and line-station data entry</h3>
          <p>
            Operators interact with line stations in real time. A count, a stop, or a scrap entry
            belongs to a line and a shift. Putting shift identity in the central model keeps
            line-station writes simple and makes later aggregation honest.
          </p>

          <h3>Maintenance logs, machine catalog, and preventive maintenance</h3>
          <p>
            Maintenance logs, the machine catalog, and preventive maintenance lived on those shared
            entities. A technician closing a job and a supervisor watching Andon were looking at
            one plant model.
          </p>

          <h3>Hierarchical KPIs and sector Andon</h3>
          <p>
            Andon screens have to be glanceable on the floor. The KPI app has to roll a line up
            through sector and plant to a worldwide view. Both still need one source of truth.
          </p>

          <figure className="article-figure">
            <figcaption>Hierarchical KPI rollup</figcaption>
            <ol className="article-kpi">
              <li>Line</li>
              <li>Sector</li>
              <li>Plant</li>
              <li>Worldwide</li>
            </ol>
          </figure>
        </section>

        <section aria-labelledby="iiot-stack">
          <h2 id="iiot-stack">Django REST Framework, Vue.js, and PostgreSQL</h2>
          <p>
            Django REST Framework exposed the API. Vue.js rendered the three user surfaces.
            PostgreSQL held the relational model.
          </p>

          <figure className="article-figure">
            <figcaption>Sanitized system architecture</figcaption>
            <div
              className="arch-board arch-board--stack"
              role="img"
              aria-label="Plant datacollectors and ERP feed a central Django REST API and PostgreSQL database, which serves Vue.js line stations, sector Andon displays, and a white-collar KPI app."
            >
              <div className="arch-split">
                <div className="arch-node">Plant datacollectors</div>
                <div className="arch-node">ERP context</div>
              </div>
              <div className="arch-arrow" aria-hidden="true">
                ↓
              </div>
              <div className="arch-node">Central Django REST API</div>
              <div className="arch-arrow" aria-hidden="true">
                ↓
              </div>
              <div className="arch-node">PostgreSQL</div>
              <div className="arch-arrow" aria-hidden="true">
                ↓
              </div>
              <div className="arch-split arch-split--3">
                <div className="arch-node">Vue.js line stations</div>
                <div className="arch-node">Sector Andon displays</div>
                <div className="arch-node">White-collar KPI app</div>
              </div>
            </div>
          </figure>

          <h3>A 4-person team on one frontend architecture</h3>
          <p>
            Django REST Framework gave the domain a clean API contract. Vue.js views could be
            reused across line stations, Andon, and management dashboards. As team leader I kept
            plant onboarding from forking the platform; a project manager handled the onboarding
            work itself.
          </p>

          <h3>PostgreSQL as the system of record</h3>
          <p>
            Line stations write often. KPI pages read widely. Those two workloads fight if every
            dashboard query scans the same hot tables the shop floor is updating. The practical
            work was to index the shift and time-range queries people actually run, keep line
            writes fast, and isolate multi-plant aggregations so a worldwide KPI refresh cannot
            stall a line station.
          </p>
        </section>

        <section aria-labelledby="iiot-ownership">
          <h2 id="iiot-ownership">Application leadership, then infrastructure as well</h2>
          <p>
            I joined as a specialist in August 2020. From September 2022 I led the 4-person
            application team: technical decisions, sprint planning, and hiring. From June 2024 I
            also led the infrastructure team, including DBA work and Linux servers.
          </p>
          <p>
            Slow KPI dashboards and stalled line stations rarely stop at the ORM. They continue
            into PostgreSQL indexes, Linux I/O, and server tuning. Owning both the application and
            the hosts shortened that diagnosis loop.
          </p>
        </section>

        <section aria-labelledby="iiot-mes">
          <h2 id="iiot-mes">Custom platform vs. off-the-shelf MES: practical trade-offs</h2>
          <p>
            An off-the-shelf MES is the right buy when plants already share one process model and
            the vendor’s modules match that model. A custom Django / Vue.js / PostgreSQL platform
            pays off when plants are heterogeneous, when the company needs one KPI language from
            line to worldwide, and when the team can own both the application and the database.
            The cost of custom is permanent: you own upgrades, onboarding, and the 3 a.m. query
            plan. The cost of a mismatch MES is also permanent: every plant keeps a shadow system.
          </p>
          <p>
            The honest test is whether the central model can absorb the next plant without a
            rewrite. If it can, the custom platform is an asset. If every onboarding is a special
            case, the team has built a consulting project, not a product.
          </p>
        </section>

        <section aria-labelledby="iiot-lessons">
          <h2 id="iiot-lessons">Lessons I carry into later platform work</h2>
          <p>
            <strong>Clean domain boundaries.</strong> Line, shift, plant, and KPI rollup have to
            mean the same thing in every surface.
          </p>
          <p>
            <strong>End-to-end observability.</strong> A slow page is an application fact, a
            database fact, and a host fact until proven otherwise.
          </p>
          <p>
            <strong>Boring, reliable foundations.</strong> Django, Vue.js, PostgreSQL, and Linux
            were enough for 22 plants because the team treated operations as part of the product.
          </p>
          <p>
            Later cloud-native work is on the{' '}
            <InternalLink href={profile.pages.iis.path}>IIS to Kubernetes write-up</InternalLink>.
            Self-hosted monitoring such as{' '}
            <InternalLink href={profile.pages.minersentinel.path}>MinerSentinel</InternalLink> also
            uses Django and PostgreSQL. More background is on the{' '}
            <InternalLink href="/about">about page</InternalLink>. Profiles:{' '}
            <ExtLink href={links.github}>GitHub</ExtLink>
            {' · '}
            <ExtLink href={links.linkedin}>LinkedIn</ExtLink>.
          </p>
        </section>
      </div>
    </article>
  )
}
