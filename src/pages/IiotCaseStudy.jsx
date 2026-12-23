import { profile } from '@/data/profile'
import { AnswerBlock, Byline, ExtLink, InternalLink } from '@/components/ArticleBits'

const page = profile.pages.iiot
const roechling = profile.caseStudies.find((c) => c.id === 'roechling')
const { links } = profile

export default function IiotCaseStudy() {
  return (
    <article className="article-page chapter px-5 pt-28 pb-20 md:px-10 md:pt-36 md:pb-28">
      <header className="mx-auto max-w-3xl">
        <p className="kicker mb-4">
          <b>Writing</b> · Reference architecture
        </p>
        <h1 className="article-title text-fg">{page.h1}</h1>
        <Byline />
        <p className="article-lede">
          From August 2020 to September 2025 I built and ran Röchling Automotive’s central
          smart-factory (IIoT) platform for 22 plants and 400+ production lines. The stack was
          Django, PostgreSQL, and Vue.js on a ~300 GB database growing ~10 GB/month. I led a
          4-person application team, then also took over infrastructure: DBA work and Linux
          servers.
        </p>
      </header>

      <div className="about-prose article-prose mx-auto mt-12 max-w-3xl">
        <AnswerBlock
          items={[
            {
              q: 'Can Django and PostgreSQL handle a multi-plant smart-factory IIoT platform?',
              a: 'Yes. A central platform built with Django REST Framework, Vue.js, and PostgreSQL can reliably serve 22 manufacturing plants and 400+ production lines on a ~300 GB database growing roughly 10 GB per month—provided shift boundaries, line-level telemetry, and ERP context share a clean relational model and queries for shop-floor writes and global KPI rollups are indexed and isolated deliberately.',
            },
            {
              q: 'How do you architect a multi-plant manufacturing KPI and Andon platform?',
              a: 'Unify shop-floor datacollector streams and ERP data in one central API and relational store, then serve three purpose-built frontend surfaces from it: line stations for operator data entry, sector Andon displays for real-time floor visibility, and a white-collar web app that aggregates shift-based production, maintenance, and KPIs cleanly from a single line up to plant and worldwide levels.',
            },
            {
              q: 'Why does combining application leadership with Linux and PostgreSQL DBA ownership matter in IIoT?',
              a: 'In high-throughput manufacturing systems, performance bottlenecks rarely respect team boundaries: slow KPI dashboards or stalled line stations often span ORM queries, PostgreSQL indexing, and Linux server I/O. Owning both the full-stack application team and the underlying Linux/PostgreSQL infrastructure shortens root-cause diagnosis and keeps reliability high as data grows month over month.',
            },
          ]}
        />

        <section aria-labelledby="iiot-problem">
          <h2 id="iiot-problem">
            The problem space: 22 plants, 400+ production lines, and two worlds of data
          </h2>
          <p>
            A multi-plant manufacturer does not have one data problem. It has two. Shop-floor
            datacollectors emit noisy machine-to-machine telemetry. ERP systems hold the
            commercial and planning context those machines sit inside. If those worlds stay in
            separate tools, every plant invents its own spreadsheet truth, and worldwide KPIs
            become a monthly reconstruction project.
          </p>
          <p>
            The central smart-factory platform existed to put production by shift, maintenance,
            KPIs from line to world level, and Andon on one system across 22 plants and 400+
            production lines. The public result is that scale, on a ~300 GB database growing
            ~10 GB/month from machine-to-machine data. The engineering work was making that
            growth boring.
          </p>
          <p>
            Most public IIoT articles stop at “stream sensors into a time-series database.” That
            is a useful subsystem. It is not a factory platform. Operators still have to enter
            shift data. Supervisors still need Andon. Managers still need hierarchical KPIs.
            Those surfaces fail when telemetry and ERP context cannot be joined on the same line,
            shift, and plant entities.
          </p>
          <p>
            The operational questions that follow from that join are practical. Can Django and
            PostgreSQL carry 22 plants on a ~300 GB database? How do datacollector streams and
            ERP data meet inside production, maintenance, KPIs, and Andon? How does one platform
            serve line stations, sector Andon displays, and white-collar global KPIs? What
            happens when the database grows ~10 GB every month? And what changes when the
            application lead also owns Linux servers and PostgreSQL? The rest of this page
            answers those questions with the public facts from the Röchling years, without
            plant-level secrets or internal system names.
          </p>
        </section>

        <section aria-labelledby="iiot-modules">
          <h2 id="iiot-modules">Core domain modules and why they belong in one central service</h2>
          <p>
            The platform’s core modules were shift-based production, maintenance (logs, machine
            catalog, preventive maintenance), KPIs aggregated from a single line to worldwide,
            a white-collar KPI app, a line station for operator data entry, and sector Andon
            displays. They belong together because they share identity: a line, a shift, a
            plant. Split them across products and every KPI conversation starts with a mapping
            argument.
          </p>

          <h3>Shift-based production & line-station data entry</h3>
          <p>
            Operators interact with line stations in real time. Shift boundaries drive the data
            model because manufacturing reporting is not a raw event log. A count, a stop, or a
            scrap entry belongs to a line and a shift. If the schema treats time as an
            undifferentiated timestamp soup, every later KPI query has to rediscover the shift
            calendar. Putting shift identity in the central model keeps line-station writes
            simple and makes later aggregation honest.
          </p>

          <h3>Maintenance logs, machine catalog, and preventive maintenance</h3>
          <p>
            Equipment health only helps production if it points at the same machines and lines
            the operators already use. Maintenance logs, the machine catalog, and preventive
            maintenance lived on those shared entities. A technician closing a job and a
            supervisor watching Andon were looking at one plant model, not two asset lists that
            drifted apart.
          </p>

          <h3>Hierarchical KPIs (line → sector → plant → worldwide) & sector Andon</h3>
          <p>
            Andon screens and the white-collar KPI app have different jobs. Andon has to be
            glanceable on the floor. The KPI app has to roll a line up through sector and plant
            to a worldwide view. Both still need one source of truth. Computing a worldwide
            number from a different extract than the sector board is how plants lose trust in
            the dashboard.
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
          <h2 id="iiot-stack">
            Full-stack architecture: Django REST Framework, Vue.js, and PostgreSQL at ~300 GB
          </h2>
          <p>
            The public stack is Django, PostgreSQL, Vue.js, and Linux. Django REST Framework
            exposed the API. Vue.js rendered the three user surfaces. PostgreSQL held the
            relational model as the database grew to ~300 GB.
          </p>

          <figure className="article-figure">
            <figcaption>Sanitized system architecture</figcaption>
            <div
              className="article-diagram article-diagram--stack"
              role="img"
              aria-label="Worldwide datacollectors and ERP feed a central Django REST API and a ~300 GB PostgreSQL database, which serves Vue.js line stations, sector Andon displays, and a white-collar global KPI app."
            >
              <p>Worldwide datacollectors + ERP</p>
              <p>Central Django REST API + PostgreSQL (~300 GB)</p>
              <p>Vue.js surfaces: line station · sector Andon · white-collar global KPI app</p>
            </div>
          </figure>

          <h3>Why Django REST Framework + Vue.js worked for a 4-person team</h3>
          <p>
            A 4-person team cannot afford three frontend architectures. Django REST Framework
            gave the domain a clean API contract. Vue.js views could be reused across line
            stations, Andon, and management dashboards without inventing a separate product for
            each audience. Rapid domain modeling mattered more than novelty: plants kept coming
            onto the platform, and the central model had to stay coherent while that happened.
          </p>
          <p>
            I led that 4-person team: technical decisions, sprint planning, and hiring. The
            constraint was not “can Django render a page.” The constraint was keeping plant
            onboarding repeatable while protecting central platform quality.
          </p>

          <h3>Running PostgreSQL at ~300 GB (~10 GB/month growth)</h3>
          <p>
            At this scale the database is the product. Line stations write often. KPI pages read
            widely. Those two workloads fight if every dashboard query scans the same hot tables
            the shop floor is updating. The practical patterns are familiar and still decisive:
            index the shift and time-range queries people actually run, keep OLTP line writes
            fast, and isolate multi-plant aggregations so a worldwide KPI refresh cannot stall a
            line station.
          </p>
          <p>
            Growth of ~10 GB/month is a planning input, not a surprise. Disk, vacuum, index
            bloat, and backup windows all move when machine-to-machine data never stops. A
            platform that only works at the current size is already late. The lessons that
            matter at this growth rate are operational: watch the queries that line stations
            run every shift, keep KPI aggregations from sharing the same hot path as those
            writes, and treat Linux I/O and PostgreSQL maintenance as part of the product
            rather than as a ticket for someone else. When a dashboard slows down, the first
            useful question is which layer moved—the ORM, the index, or the disk—not which
            team owns the symptom.
          </p>
        </section>

        <section aria-labelledby="iiot-ownership">
          <h2 id="iiot-ownership">Owning both the application team and Linux/DBA infrastructure</h2>
          <p>
            After leading the application team, I took over infrastructure: DBA and Linux
            servers. That second ownership changed the debugging loop more than any framework
            choice.
          </p>

          <h3>Technical decisions, sprint planning, and hiring for a 4-person app team</h3>
          <p>
            Team leadership here meant keeping a small group able to onboard plants without
            forking the platform. Sprint planning had to protect the central model. Hiring had
            to add people who could work across Django, Vue.js, and the factory domain, not
            people who only knew one layer. A 4-person team feels every unclear boundary.
          </p>

          <h3>What improved when app leadership also took over Linux servers and PostgreSQL DBA</h3>
          <p>
            Slow KPI dashboards and stalled line stations rarely stop at the ORM. They continue
            into PostgreSQL indexes, Linux I/O, and server tuning. When the same person who
            owns the application also owns the database and the Linux hosts, root-cause work
            stops bouncing between teams. That is the operational reason dual ownership
            mattered: the failure domain of a factory platform is the whole stack.
          </p>
        </section>

        <section aria-labelledby="iiot-mes">
          <h2 id="iiot-mes">Custom platform vs. off-the-shelf MES: practical trade-offs</h2>
          <p>
            An off-the-shelf MES is the right buy when plants already share one process model
            and the vendor’s modules match that model. A custom Django / Vue.js / PostgreSQL
            platform pays off when plants are heterogeneous, when the company needs one KPI
            language from line to worldwide, and when the team can own both the application and
            the database. The cost of custom is permanent: you own upgrades, onboarding, and
            the 3 a.m. query plan. The cost of a mismatch MES is also permanent: every plant
            keeps a shadow system.
          </p>
          <p>
            The honest test is whether the central model can absorb the next plant without a
            rewrite. If it can, the custom platform is an asset. If every onboarding is a
            special case, the team has built a consulting project, not a product.
          </p>
        </section>

        <section aria-labelledby="iiot-lessons">
          <h2 id="iiot-lessons">Lessons I carry into cloud-native platform work</h2>
          <p>
            Three takeaways from this industrial platform still shape later cloud-native work,
            including the{' '}
            <InternalLink href={profile.pages.iis.path}>
              IIS to Kubernetes modernization
            </InternalLink>
            .
          </p>
          <p>
            <strong>Clean domain boundaries.</strong> Line, shift, plant, and KPI rollup have to
            mean the same thing in every surface. Cloud services do not fix a muddy model.
          </p>
          <p>
            <strong>End-to-end observability.</strong> A slow page is an application fact, a
            database fact, and a host fact until proven otherwise.
          </p>
          <p>
            <strong>Boring, reliable foundations.</strong> Django, Vue.js, PostgreSQL, and Linux
            were enough for 22 plants because the team treated operations as part of the
            product. The same instinct shows up in self-hosted monitoring such as{' '}
            <InternalLink href={profile.pages.minersentinel.path}>MinerSentinel</InternalLink>,
            which also uses Django and PostgreSQL for telemetry.
          </p>
          <p>
            Public summary: {roechling.result} More background is on the{' '}
            <InternalLink href="/about">about page</InternalLink> and the{' '}
            <InternalLink href="/">homepage</InternalLink>. Profiles:{' '}
            <ExtLink href={links.github}>GitHub</ExtLink>
            {' · '}
            <ExtLink href={links.linkedin}>LinkedIn</ExtLink>.
          </p>
        </section>
      </div>
    </article>
  )
}
