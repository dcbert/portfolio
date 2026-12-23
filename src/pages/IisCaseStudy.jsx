import { profile } from '@/data/profile'
import { AnswerBlock, Byline, ExtLink, InternalLink, MetricsTable } from '@/components/ArticleBits'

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
          A production product configurator that started as a prototype on Windows VMs and IIS now
          runs as .NET + React 19 on Kubernetes on Google Cloud, with infrastructure written as
          code in Pulumi. Opening a project went from 4 s to 0.9 s. A 20-path A/B comparison kept
          identical results while a production endpoint’s median fell from 685 ms to 92 ms.
        </p>
      </header>

      <div className="about-prose article-prose mx-auto mt-12 max-w-3xl">
        <AnswerBlock
          items={[
            {
              q: 'Should you lift-and-shift a legacy Windows IIS .NET app to Windows containers or refactor to Linux containers on Kubernetes?',
              a: 'Refactoring to modern .NET on Linux containers in Kubernetes (such as GKE) generally outperforms lifting-and-shifting Windows IIS workloads onto Windows node pools: container images are smaller, cold starts and rollouts are faster, and node costs and operational friction drop. The safest path is pairing the runtime and frontend refactor with automated golden-walk regression tests so behavioral parity is proven before switching production traffic.',
            },
            {
              q: 'How do you migrate a legacy .NET application from IIS to Kubernetes without introducing silent regressions?',
              a: 'Build a deterministic golden-walk regression suite against the legacy system’s real outputs—API payloads, database state, downstream exports, and generated PDFs—before rewriting internals. Running 279 golden-walk tests and a 20-path A/B comparison across the refactored .NET + React 19 platform verified zero output differences while cutting median endpoint latency from 685 ms to 92 ms and raising test coverage from 61% to 84%.',
            },
            {
              q: 'Why use Pulumi to deploy a .NET application to Google Kubernetes Engine (GKE)?',
              a: 'Pulumi lets a full-stack .NET engineering team define GKE clusters, workloads, and Google Cloud resources in strongly typed code rather than sprawling YAML templates, catching configuration errors at compile time and integrating cleanly with GitLab CI pipelines alongside application builds and tests.',
            },
          ]}
        />

        <section aria-labelledby="iis-start">
          <h2 id="iis-start">The starting point: why Windows VMs and IIS hit a wall</h2>
          <p>
            The configurator started as a prototype built by non-developers and ran on Windows
            VMs/IIS. That is a common shape for an internal product tool: it works, people depend
            on it, and the original hosting model was never designed for the load or the change
            rate that arrived later. Project opens sat around 4 s. An index query sat around
            1,100 ms. Deployments were manual and fragile, so every release mixed application
            risk with machine risk.
          </p>
          <p>
            The public problem is not “Windows is bad.” The problem is that a configurator has to
            open a project, run expensive catalog queries, export to ERP, and generate PDFs with
            the same product codes every time. When those paths share a slow data model and a
            host that is hard to reproduce, users feel the latency and engineers feel the
            deployment fear. I was the primary engineer who moved the system from that Windows
            VM/IIS footing to Kubernetes on Google Cloud.
          </p>
          <p>
            Hiring managers reading this page usually want two things: whether the migration was
            a container checkbox, and whether the product still produced the same outputs after
            the move. The rest of this case study is the architecture, the Pulumi layout, and the
            verification that made cutover safe. Related industrial platform work is on the{' '}
            <InternalLink href={profile.pages.iiot.path}>
              22-plant smart-factory IIoT write-up
            </InternalLink>
            .
          </p>
        </section>

        <section aria-labelledby="iis-decision">
          <h2 id="iis-decision">
            Architecture decision: refactor to Linux containers on GKE, not lift-and-shift
          </h2>
          <p>
            The standard vendor path for a legacy .NET app on Windows is often “keep Windows,
            change the orchestrator”: Windows node pools, IIS-shaped containers, and a lift of
            the existing process model. That can be the right call when the runtime cannot move.
            Here the runtime could move, and the expensive part of the system was not IIS itself.
            It was the combination of an aging host, a data model that made ordinary reads
            expensive, and a frontend/backend split that had never been drawn cleanly.
          </p>

          <h3>Why Linux containers beat Windows node pools for cost, cold starts, and tooling</h3>
          <p>
            Linux containers on Google Kubernetes Engine are the default operational surface for
            modern .NET. Images are smaller than Windows container images. Nodes are cheaper to
            keep warm. Cold starts and rolling updates are faster because the platform is not
            dragging a Windows userland into every replica. Tooling around health probes,
            GitLab CI image builds, and cluster observability is also the path most Kubernetes
            documentation assumes.
          </p>
          <p>
            Windows node pools still exist for workloads that truly need Windows APIs. Using them
            as a lift-and-shift target for an app that can run on current .NET keeps the original
            operating-system tax: larger images, slower scale-out, and a narrower set of cluster
            habits. The decision here was to refactor onto Linux containers on GKE and spend the
            engineering time on the application and the data model, not on preserving IIS.
          </p>
          <p>
            Official references for the cluster side of that choice are the{' '}
            <ExtLink href="https://cloud.google.com/kubernetes-engine/docs">
              Google Kubernetes Engine documentation
            </ExtLink>{' '}
            and{' '}
            <ExtLink href="https://www.pulumi.com/docs/iac/clouds/kubernetes/">
              Pulumi’s Kubernetes documentation
            </ExtLink>
            .
          </p>

          <h3>Splitting the full-stack surface (.NET API + React 19 frontend + MySQL relational catalog)</h3>
          <p>
            The rewrite was a full-stack modernization, not a host swap. The product configurator
            became .NET on the API side and React 19 on the frontend. MySQL stayed the relational
            store. I designed a product-code model that had to stay consistent across the
            configurator, the database, ERP export, and PDFs, plus a relational catalog of 113
            tables. If those four surfaces disagree on a product code, the migration has failed
            even if the pods are healthy.
          </p>
          <p>
            Splitting frontend and backend responsibilities made the Kubernetes move tractable.
            The React 19 app could ship as its own workload. The .NET API could expose the same
            business operations behind health probes and rolling deploys. The catalog work sat
            underneath both: normalized tables, clearer query paths, and one product-code model
            instead of several almost-the-same encodings. That is why project open time and the
            index query moved as much as they did. Container scheduling did not invent those
            wins; the schema and the query paths did, and Kubernetes made the new shape
            deployable.
          </p>
        </section>

        <section aria-labelledby="iis-pulumi">
          <h2 id="iis-pulumi">Infrastructure as code with Pulumi on Google Cloud</h2>
          <p>
            The cluster and the Google Cloud resources around it are written as code in Pulumi.
            Application builds, tests, and infrastructure changes travel through GitLab CI. The
            point of that pairing is reproducibility: a reviewer can see what will change in the
            cluster the same way they see what will change in the API.
          </p>

          <h3>Why Pulumi over raw YAML for a .NET/full-stack team</h3>
          <p>
            A full-stack team that already lives in typed application code does not get much from
            a second, untyped dialect of YAML for every Deployment, Service, and cloud resource.
            Pulumi keeps infrastructure in a programming language, so missing fields and wrong
            types fail before a pipeline applies them. Reusable abstractions matter once the
            same cluster pattern has to host more than one workload: network and cluster in one
            layer, application workloads in another, secrets referenced rather than copied into
            manifests.
          </p>
          <p>
            The workflow stays cohesive. GitLab CI can build the .NET and React 19 artifacts,
            run the golden-walk suite, and apply the Pulumi stack with the same commit. That is
            the opposite of a hand-edited IIS box whose real configuration lives in someone’s
            memory.
          </p>

          <h3>Cluster, workload, secrets, and CI/CD pipeline layout</h3>
          <p>
            The sanitized layout is deliberately boring. One layer owns the GKE cluster and
            network. Another owns application workloads: container builds, Deployments, Services,
            health probes, and rollouts. Secrets stay in the platform secret store and are
            referenced by the workload, never committed. No internal project names, hostnames,
            or credentials belong in a public write-up, and none are required to understand the
            shape.
          </p>

          <figure className="article-figure">
            <figcaption>Before vs. after architecture</figcaption>
            <div className="article-diagram" role="img" aria-label="Before: Windows VMs and IIS hosting a monolith. After: GKE Linux containers running a .NET API and React 19 frontend, MySQL, Pulumi, and GitLab CI.">
              <div>
                <p className="kicker">Before</p>
                <ol>
                  <li>Users → Windows VMs / IIS</li>
                  <li>Prototype-era configurator process</li>
                  <li>MySQL catalog with expensive reads</li>
                  <li>Manual deployments</li>
                </ol>
              </div>
              <div>
                <p className="kicker">After</p>
                <ol>
                  <li>Users → GKE Linux containers</li>
                  <li>React 19 frontend + .NET API</li>
                  <li>MySQL relational catalog (113 tables)</li>
                  <li>Pulumi + GitLab CI rollouts</li>
                </ol>
              </div>
            </div>
          </figure>

          <figure className="article-figure">
            <figcaption>Sanitized Pulumi stack layout</figcaption>
            <pre className="article-code">{`// Cluster stack: network and GKE only. No app secrets.
const cluster = new gcp.container.Cluster("platform", { /* region, node pool */ })

// Workload stack: images, probes, rollouts. Secrets are referenced, not inlined.
const api = new k8s.apps.v1.Deployment("configurator-api", {
  spec: {
    template: {
      spec: {
        containers: [{
          name: "api",
          image: apiImage,
          readinessProbe: { httpGet: { path: "/health", port: 8080 } },
        }],
      },
    },
  },
})`}</pre>
          </figure>
        </section>

        <section aria-labelledby="iis-verify">
          <h2 id="iis-verify">
            Proving zero regressions before cutover: golden-walk testing & A/B verification
          </h2>
          <p>
            The dangerous failure mode in this kind of migration is silent behavioral drift. The
            new UI can look faster and still emit a different ERP export or a different PDF. I
            treated identical outputs as a release gate, not as a hope.
          </p>

          <h3>Building 279 golden-walk regression tests</h3>
          <p>
            Golden-walk tests walk real configurator paths and freeze the outputs that downstream
            systems actually consume: API payloads, database state, ERP export, and generated
            PDFs. The suite reached 279 tests and recorded 0 differences against the expected
            outputs. Automated test coverage rose from 61% to 84%. The harness had to exist
            before the internals were rewritten; otherwise every refactor argument becomes a
            debate about screenshots.
          </p>
          <p>
            The product-code model made those walks meaningful. A golden walk is only as good as
            the identity it checks. Once configurator, database, ERP export, and PDFs shared one
            product-code model, a difference in any of those four places was a real regression,
            not a formatting quirk.
          </p>

          <h3>20-path A/B latency comparison in production-like conditions</h3>
          <p>
            Latency was measured the same way: side by side, before cutting traffic over. A
            20-path A/B comparison produced identical results and cut a production endpoint’s
            median from 685 ms to 92 ms. That pairing matters. A speedup with different outputs
            is not a successful migration. Identical results with a lower median is.
          </p>
        </section>

        <section aria-labelledby="iis-results">
          <h2 id="iis-results">Measured before-and-after results</h2>
          <p>
            Every figure below is already published on davidebert.it. Nothing here is a new
            benchmark invented for this page.
          </p>
          <MetricsTable
            caption="Public before-and-after figures for the configurator modernization"
            rows={[
              { measure: 'Project open time', before: '4 s', after: '0.9 s' },
              {
                measure: 'Production endpoint median (20-path A/B, identical results)',
                before: '685 ms',
                after: '92 ms',
              },
              { measure: 'Index query', before: '1,100 ms', after: '44 ms' },
              { measure: 'Golden-walk suite', before: '—', after: '279 tests, 0 differences' },
              { measure: 'Automated test coverage', before: '61%', after: '84%' },
              { measure: 'Relational catalog', before: '—', after: '113 tables' },
            ]}
          />
          <p>
            Stack: {ewo.stack.join(', ')}. Result line from the public case study: {ewo.result}
          </p>
        </section>

        <section aria-labelledby="iis-lessons">
          <h2 id="iis-lessons">What I would repeat—and what I would watch out for next time</h2>
          <p>
            Three lessons from this migration are worth carrying to the next legacy platform.
          </p>
          <p>
            <strong>Model the schema before tuning containers.</strong> The 4 s → 0.9 s open
            time and the 1,100 ms → 44 ms index query came from the product-code model, the
            113-table catalog, and the query paths. Kubernetes made the new system operable. It
            did not replace the data-model work.
          </p>
          <p>
            <strong>Build the golden-walk harness first.</strong> 279 tests and 0 differences
            are what made cutover a verification problem instead of a leap of faith. ERP exports
            and PDFs have to be in the harness, because those are the outputs other systems
            trust.
          </p>
          <p>
            <strong>Keep IaC state and CI pipelines boring and reproducible.</strong> Pulumi and
            GitLab CI earned their place by making cluster changes reviewable. The moment
            infrastructure state lives only on a VM or in a console click, the migration has
            recreated the IIS problem on a newer host.
          </p>
          <p>
            More on how I work is on the <InternalLink href="/about">about page</InternalLink>.
            Selected work is on the <InternalLink href="/">homepage</InternalLink>. Code and
            profile links:{' '}
            <ExtLink href={links.github}>GitHub</ExtLink>
            {' · '}
            <ExtLink href={links.linkedin}>LinkedIn</ExtLink>.
          </p>
        </section>
      </div>
    </article>
  )
}
