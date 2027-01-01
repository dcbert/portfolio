import { Download } from 'lucide-react'
import { cvUrl, profile, roleLine } from '@/data/profile'
import CvLink from '@/components/CvLink'
import { ExtLink, InternalLink } from '@/components/ArticleBits'

const {
  site,
  links,
  about,
  experience,
  flagship,
  projects,
  aboutProjects,
  openSource,
  principles,
  caseStudies,
} = profile

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '')
const PORTRAIT = `${BASE}${site.portrait}`
const PORTRAIT_WEBP = `${BASE}${site.portraitWebp}`

const minerCase = caseStudies.find((c) => c.id === 'minersentinel')
/** Stack and article link per job; the facts themselves come from profile.experience. */
const JOB_EXTRAS = {
  'Senior Software Developer': {
    stack: caseStudies.find((c) => c.id === 'ewo').stack.join(', '),
    link: caseStudies.find((c) => c.id === 'ewo').links[0],
  },
  'Team Leader, Smart Factory Applications': {
    link: caseStudies.find((c) => c.id === 'roechling').links[0],
  },
}

export default function About() {
  const cv = cvUrl()

  return (
    <article className="about-page chapter px-5 pt-28 pb-20 md:px-10 md:pt-36 md:pb-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
        <header className="lg:col-span-8">
          <p className="kicker mb-4">
            <b>About</b> · {site.location}
          </p>
          <h1 className="hero-name max-w-[16ch] text-fg">{about.h1}</h1>
          <p className="role-title mt-4 text-fg">{about.subtitle}</p>
          <p className="mt-6 max-w-xl text-base text-fg">{site.education}</p>
        </header>

        <figure className="lg:col-span-4">
          <picture>
            <source srcSet={PORTRAIT_WEBP} type="image/webp" />
            <img
              src={PORTRAIT}
              alt={about.portraitAlt}
              width="400"
              height="600"
              className="portrait aspect-[4/5] w-full max-w-sm shrink-0 rounded-[14px] object-cover object-top"
            />
          </picture>
          <figcaption className="kicker mt-3">Trento, IT · Since {site.experienceSince}</figcaption>
        </figure>
      </div>

      <div className="about-prose mx-auto mt-16 max-w-3xl">
        <section aria-labelledby="about-who">
          <h2 id="about-who">Who I am & what I build</h2>
          <p>
            I am a senior full-stack software engineer in Trento, Italy. I build cloud-native web
            platforms and industrial software systems across React, Vue.js, .NET, Python/Django,
            PostgreSQL, and Kubernetes on Google Cloud, with infrastructure written as code in
            Pulumi. I publish open-source tools under the GitHub handle{' '}
            <ExtLink href={links.github}>dcbert</ExtLink>.
          </p>
          <p>
            I have shipped software since {site.experienceSince}. At ewo, a lighting manufacturer, I
            am the primary engineer who moved a product configurator from Windows VMs/IIS to
            Kubernetes on Google Cloud. Before that I worked on Röchling Automotive’s smart-factory
            platform across 22 plants, first as a specialist and then as team leader of a 4-person
            application team. The through-line is the same on paid work and side projects: learn how
            a system actually behaves, then build a version other people can run. {site.motto}
          </p>
        </section>

        <section aria-labelledby="about-career">
          <h2 id="about-career">Engineering career at a glance</h2>
          {experience.map((job) => {
            const { stack, link } = JOB_EXTRAS[job.title] ?? {}
            return (
              <div key={job.when}>
                <h3>{job.title}</h3>
                <p className="job-meta">
                  {roleLine(job)} · {job.when}
                </p>
                <ul>
                  {job.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                  {stack ? <li>Stack: {stack}.</li> : null}
                </ul>
                {link ? (
                  <p className="job-link">
                    <InternalLink href={link.href}>{link.label}</InternalLink>
                  </p>
                ) : null}
              </div>
            )
          })}
        </section>

        <section aria-labelledby="about-writing">
          <h2 id="about-writing">Technical writing</h2>
          <p>
            Longer architecture notes for the paid-work platforms live on this site:{' '}
            <a href="/writing/iis-dotnet-to-kubernetes-gcp-pulumi" className="about-inline-link">
              migrating Windows IIS / .NET to Kubernetes on Google Cloud with Pulumi
            </a>
            {' and '}
            <a href="/writing/smart-factory-iiot-django-postgresql" className="about-inline-link">
              the 22-plant smart-factory platform
            </a>
            . Index:{' '}
            <a href="/writing" className="about-inline-link">
              writing
            </a>
            .
          </p>
        </section>

        <section aria-labelledby="about-oss">
          <h2 id="about-oss">Open-source projects & upstream contributions</h2>
          <h3>
            <a href="/projects/minersentinel" className="about-inline-link">
              {flagship.name}
            </a>
          </h3>
          <p>
            {flagship.summary.replace(/\s*Published on the Umbrel App Store\./, '')}{' '}
            {minerCase.result}{' '}
            <a href="/projects/minersentinel" className="about-inline-link">
              Project page
            </a>
            {' · '}
            <ExtLink href={flagship.repo}>{flagship.repoLabel}</ExtLink>
            {flagship.umbrel ? (
              <>
                {' '}
                · <ExtLink href={flagship.umbrel}>Umbrel App Store</ExtLink>
              </>
            ) : null}
            . Stack: Django, React, PostgreSQL, Docker.
          </p>

          <h3>
            <a href={profile.pages.brt.path} className="about-inline-link">
              {profile.brt.name}
            </a>
          </h3>
          <p>{profile.brt.summary} Stack: TypeScript, Node.js, React, SQLite.</p>

          {projects.map((p) => (
            <div key={p.name}>
              <h3>
                <ExtLink href={p.href}>{p.name}</ExtLink>
                {p.archived ? ' (archived)' : ''}
              </h3>
              <p>
                {p.line} {p.tags}.
              </p>
            </div>
          ))}

          {aboutProjects.map((p) => (
            <div key={p.name}>
              <h3>{p.href ? <ExtLink href={p.href}>{p.name}</ExtLink> : p.name}</h3>
              <p>{p.line}</p>
            </div>
          ))}

          <h3>Merged upstream pull requests</h3>
          <ul>
            {openSource.map((o) => (
              <li key={o.href}>
                <ExtLink href={o.href}>
                  {o.repo} {o.ref}
                </ExtLink>
                : {o.line}.
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="about-principles">
          <h2 id="about-principles">Engineering principles & verified profiles</h2>
          <ul>
            {principles.map((p) => (
              <li key={p.title}>
                <strong>{p.title}</strong> {p.body}
              </li>
            ))}
          </ul>
          <p>
            I read the docs, the source, and the packets, then build my own. The gaps show up when a
            line, a miner, a GPU, or a model has to talk to something else.
          </p>
          <ul>
            <li>
              GitHub: <ExtLink href={links.github}>{links.github}</ExtLink>
            </li>
            <li>
              LinkedIn: <ExtLink href={links.linkedin}>{links.linkedin}</ExtLink>
            </li>
            <li>
              X: <ExtLink href={links.x}>{links.x}</ExtLink>
            </li>
            <li>
              Email: <a href={`mailto:${links.email}`}>{links.email}</a>
            </li>
            {cv ? (
              <li>
                CV:{' '}
                <CvLink className="about-inline-link">
                  <Download size={14} aria-hidden="true" />
                  {profile.cv.label}
                </CvLink>
              </li>
            ) : null}
          </ul>
        </section>
      </div>
    </article>
  )
}
