import { profile } from '@/data/profile'
import { Byline, InternalLink } from '@/components/ArticleBits'

const page = profile.pages.writing

export default function WritingIndex() {
  return (
    <article className="article-page chapter px-5 pt-28 pb-20 md:px-10 md:pt-36 md:pb-28">
      <header className="mx-auto max-w-3xl">
        <p className="kicker mb-4">
          <b>Writing</b>
        </p>
        <h1 className="article-title text-fg">{page.h1}</h1>
        <Byline />
        <p className="article-lede">
          Architecture notes from paid work, and one case study about my own tool for AI coding
          agents.
        </p>
      </header>
      <div className="about-prose article-prose mx-auto mt-12 max-w-3xl">
        <h2>Paid work</h2>
        <ul>
          <li>
            <InternalLink href={profile.pages.iis.path}>{profile.pages.iis.h1}</InternalLink>
          </li>
          <li>
            <InternalLink href={profile.pages.iiot.path}>{profile.pages.iiot.h1}</InternalLink>
          </li>
        </ul>
        <h2>Side project</h2>
        <ul>
          <li>
            <InternalLink href={profile.pages.brt.path}>{profile.pages.brt.h1}</InternalLink>
          </li>
        </ul>
      </div>
    </article>
  )
}
