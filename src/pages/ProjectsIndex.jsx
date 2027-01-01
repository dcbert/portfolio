import { profile } from '@/data/profile'
import { Byline, ExtLink, InternalLink } from '@/components/ArticleBits'

const page = profile.pages.projects
const { flagship, brt, projects, aboutProjects } = profile

export default function ProjectsIndex() {
  return (
    <article className="article-page chapter px-5 pt-28 pb-20 md:px-10 md:pt-36 md:pb-28">
      <header className="mx-auto max-w-3xl">
        <p className="kicker mb-4">
          <b>Projects</b>
        </p>
        <h1 className="article-title text-fg">{page.h1}</h1>
        <Byline />
        <p className="article-lede">
          Open-source tools I build and run. MinerSentinel is in public use on the Umbrel App Store.
          BRT Orchestrator is a new public beta.
        </p>
      </header>
      <div className="about-prose article-prose mx-auto mt-12 max-w-3xl">
        <h2>MinerSentinel</h2>
        <p>
          {flagship.summary}{' '}
          <InternalLink href={profile.pages.minersentinel.path}>Project page</InternalLink>
          {' · '}
          <ExtLink href={flagship.repo}>{flagship.repoLabel}</ExtLink>
        </p>
        <h2>{brt.name}</h2>
        <p>
          {brt.summary}{' '}
          <InternalLink href={profile.pages.brt.path}>Engineering case study</InternalLink>
          {' · '}
          <ExtLink href={brt.repo}>{brt.repoLabel}</ExtLink>
        </p>
        <h2>Other projects</h2>
        <ul>
          {projects.map((p) => (
            <li key={p.name}>
              <ExtLink href={p.href}>{p.name}</ExtLink>
              {p.archived ? ' (archived)' : ''}: {p.line}
            </li>
          ))}
          {aboutProjects.map((p) => (
            <li key={p.name}>
              {p.href ? <ExtLink href={p.href}>{p.name}</ExtLink> : p.name}: {p.line}
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}
