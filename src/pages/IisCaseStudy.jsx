import { profile } from '@/data/profile'
import { Byline, ExtLink, InternalLink, MetricsTable } from '@/components/ArticleBits'

const page = profile.pages.iis
const ewo = profile.caseStudies.find((c) => c.id === 'ewo')
const { links } = profile

export default function IisCaseStudy() {
  return (
    <article className="article-page chapter px-5 pt-28 pb-20 md:px-10 md:pt-36 md:pb-28">
      <header className="mx-auto max-w-3xl">
        <p className="kicker mb-4">
          <b>Writing</b> · Architecture case study
        </p>
        <h1 className="article-title text-fg">{page.h1}</h1>
        <Byline />
        <p className="article-lede">
          At ewo, a lighting manufacturer in Italy, I was the primary engineer on a product
          configurator that had started as an early prototype and had outgrown Windows VMs and IIS.
          I refactored it into .NET + React 19 and moved it to Kubernetes on Google Cloud, with
          infrastructure in Pulumi. Opening a project went from 4 s to 0.9 s.
        </p>
      </header>

      <div className="about-prose article-prose mx-auto mt-12 max-w-3xl">
        <aside className="scope-box" aria-labelledby="iis-scope">
          <h2 id="iis-scope">Scope</h2>
          <dl>
            <div>
              <dt>Team</dt>
              <dd>8-person digital department.</dd>
            </div>
            <div>
              <dt>I did</dt>
              <dd>
                Primary engineer on the configurator refactor and the move from Windows IIS to
                Kubernetes on Google Cloud with Pulumi. Led the .NET 8 → .NET 10 upgrade. Owned
                production support for the configurator, resolving production incidents and
                blockers.
              </dd>
            </div>
            <div>
              <dt>Others did</dt>
              <dd>A colleague handled the .NET 6 → 8 upgrade.</dd>
            </div>
            <div>
              <dt>When I joined</dt>
              <dd>An early prototype that had outgrown its hosting, running on Windows VMs/IIS.</dd>
            </div>
          </dl>
        </aside>

        <section aria-labelledby="iis-start">
          <h2 id="iis-start">The starting point: a prototype that had outgrown IIS</h2>
          <p>
            The configurator ran on Windows VMs/IIS. Project opens sat around 4 s. An index query
            sat around 1,100 ms. Deployments were manual, so every release mixed application risk
            with machine risk.
          </p>
          <p>
            A configurator has to open a project, run catalog queries, export to ERP, and generate
            PDFs with the same product codes every time. When those paths share a slow data model
            and a host that is hard to reproduce, users feel the latency and engineers feel the
            deployment risk.
          </p>
        </section>

        <section aria-labelledby="iis-decision">
          <h2 id="iis-decision">Refactor to Linux containers on GKE, rather than lift-and-shift</h2>
          <p>
            The expensive part of the system was not IIS itself. It was the combination of an aging
            host, a data model that made ordinary reads expensive, and a frontend/backend split that
            had never been drawn cleanly. The runtime could move to current .NET on Linux, so I
            spent the engineering time on the application and the data model.
          </p>

          <h3>Linux containers on GKE</h3>
          <p>
            Linux containers on Google Kubernetes Engine are the default operational surface for
            modern .NET. Images are smaller than Windows container images. Health probes, GitLab CI
            image builds, and cluster observability follow the path most Kubernetes documentation
            assumes. Windows node pools remain the right target when an app truly needs Windows
            APIs. That was not this case.
          </p>
          <p>
            Cluster references:{' '}
            <ExtLink href="https://cloud.google.com/kubernetes-engine/docs">
              Google Kubernetes Engine documentation
            </ExtLink>{' '}
            and{' '}
            <ExtLink href="https://www.pulumi.com/docs/iac/clouds/kubernetes/">
              Pulumi’s Kubernetes documentation
            </ExtLink>
            .
          </p>

          <h3>.NET API, React 19 frontend, MySQL catalog</h3>
          <p>
            The rewrite was a full-stack modernization. The product configurator became .NET on the
            API side and React 19 on the frontend. MySQL stayed the relational store. I designed a
            product-code model that had to stay consistent across the configurator, the database,
            ERP export, and PDFs, plus a relational catalog of 113 tables. If those four surfaces
            disagree on a product code, the migration has failed even if the pods are healthy.
          </p>
          <p>
            Splitting frontend and backend made the Kubernetes move tractable. The React 19 app
            could ship as its own workload. The .NET API could expose the same business operations
            behind health probes and rolling deploys. Container scheduling did not invent the later
            speed wins; the schema and the query paths did, and Kubernetes made the new shape
            deployable.
          </p>
        </section>

        <section aria-labelledby="iis-pulumi">
          <h2 id="iis-pulumi">Infrastructure as code with Pulumi in Python</h2>
          <p>
            The cluster and the Google Cloud resources around it are written as code in Pulumi,
            using Python, matching the public CV. Application builds, tests, and infrastructure
            changes travel through GitLab CI. A reviewer can see what will change in the cluster
            the same way they see what will change in the API.
          </p>
          <p>
            The sanitized layout is deliberately boring. One layer owns the GKE cluster and
            network. Another owns application workloads: container builds, Deployments, Services,
            health probes, and rollouts. Secrets stay in the platform secret store and are
            referenced by the workload. No internal project names, hostnames, or credentials belong
            in a public write-up.
          </p>

          <figure className="article-figure">
            <figcaption>Before and after architecture</figcaption>
            <div
              className="arch-board"
              role="img"
              aria-label="Before: users reach a configurator on Windows VMs and IIS, backed by MySQL, with manual deployments. After: users reach a React 19 frontend and a .NET API on GKE Linux containers, backed by MySQL, deployed with Pulumi and GitLab CI."
            >
              <div className="arch-col">
                <p className="kicker">Before</p>
                <div className="arch-node">Users</div>
                <div className="arch-arrow" aria-hidden="true">
                  ↓
                </div>
                <div className="arch-node">Windows VMs / IIS</div>
                <div className="arch-arrow" aria-hidden="true">
                  ↓
                </div>
                <div className="arch-node">Configurator process</div>
                <div className="arch-arrow" aria-hidden="true">
                  ↓
                </div>
                <div className="arch-node">MySQL catalog</div>
                <div className="arch-node arch-node--muted">Manual deployments</div>
              </div>
              <div className="arch-col">
                <p className="kicker">After</p>
                <div className="arch-node">Users</div>
                <div className="arch-arrow" aria-hidden="true">
                  ↓
                </div>
                <div className="arch-split">
                  <div className="arch-node">React 19 frontend</div>
                  <div className="arch-node">.NET API</div>
                </div>
                <div className="arch-arrow" aria-hidden="true">
                  ↓
                </div>
                <div className="arch-node">MySQL relational catalog</div>
                <div className="arch-node arch-node--muted">GKE · Pulumi (Python) · GitLab CI</div>
              </div>
            </div>
          </figure>
        </section>

        <section aria-labelledby="iis-verify">
          <h2 id="iis-verify">Golden-walk tests and the A/B latency check</h2>
          <p>
            The dangerous failure mode in this kind of migration is silent behavioral drift. The
            new UI can look faster and still emit a different ERP export or a different PDF. I
            treated identical outputs as a release gate.
          </p>

          <h3>279 golden-walk regression tests</h3>
          <p>
            A golden-walk test records a real configuration, replays it, and compares the outputs
            that downstream systems consume: API payloads, database state, ERP export, and
            generated PDFs. The suite reached 279 tests and recorded 0 differences. Automated test
            coverage rose from 61% to 84%. The harness had to exist before the internals were
            rewritten.
          </p>
          <p>
            Once configurator, database, ERP export, and PDFs shared one product-code model, a
            difference in any of those four places was a real regression.
          </p>

          <h3>20-path A/B comparison</h3>
          <p>
            Latency was measured side by side, before cutting traffic over. A 20-path A/B
            comparison produced identical results and cut a production endpoint’s median from
            685 ms to 92 ms. I used Datadog, dotnet-trace and EXPLAIN ANALYZE to find where time
            went; 60% of blocked time was database waits.
          </p>
        </section>

        <section aria-labelledby="iis-results">
          <h2 id="iis-results">Measured before-and-after results</h2>
          <MetricsTable
            caption="Before-and-after figures for the configurator modernization"
            rows={[
              { measure: 'Project open time', before: '4 s', after: '0.9 s' },
              {
                measure: 'Production endpoint median (20-path A/B, identical results)',
                before: '685 ms',
                after: '92 ms',
              },
              { measure: 'Index query', before: '1,100 ms', after: '44 ms' },
              {
                measure: 'Golden-walk suite (recorded real configurations, replayed and compared)',
                before: '—',
                after: '279 tests, 0 differences',
              },
              { measure: 'Automated test coverage', before: '61%', after: '84%' },
              { measure: 'Relational catalog', before: '—', after: '113 tables' },
            ]}
          />
          <p>Stack: {ewo.stack.join(', ')}.</p>
        </section>

        <section aria-labelledby="iis-lessons">
          <h2 id="iis-lessons">What I would repeat</h2>
          <p>
            <strong>Model the schema before tuning containers.</strong> The project-open and index
            query gains came from the product-code model, the catalog, and the query paths.
            Kubernetes made the new system operable. It did not replace the data-model work.
          </p>
          <p>
            <strong>Build the golden-walk harness first.</strong> ERP exports and PDFs have to be
            in the harness, because those are the outputs other systems trust.
          </p>
          <p>
            <strong>Keep IaC state and CI pipelines reviewable.</strong> Pulumi in Python and
            GitLab CI earned their place by making cluster changes reviewable.
          </p>
          <p>
            I use AI coding agents for implementation and first review. I set the scope, review and
            merge every change, and validate it in production.
          </p>
          <p>
            Related factory-platform work is on the{' '}
            <InternalLink href={profile.pages.iiot.path}>
              22-plant smart-factory write-up
            </InternalLink>
            . More on how I work is on the <InternalLink href="/about">about page</InternalLink>.
            Profiles:{' '}
            <ExtLink href={links.github}>GitHub</ExtLink>
            {' · '}
            <ExtLink href={links.linkedin}>LinkedIn</ExtLink>.
          </p>
        </section>
      </div>
    </article>
  )
}
