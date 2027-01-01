import { profile } from '@/data/profile'
import { Byline, DataTable, ExtLink } from '@/components/ArticleBits'

const page = profile.pages.brt
const { brt } = profile
const docs = (path) => `${brt.docs}${path}`

export default function BrtOrchestratorPage() {
  return (
    <article className="article-page chapter px-5 pt-28 pb-20 md:px-10 md:pt-36 md:pb-28">
      <header className="mx-auto max-w-3xl">
        <p className="kicker mb-4">
          <b>Projects</b> · Engineering case study
        </p>
        <h1 className="article-title text-fg">{page.h1}</h1>
        <Byline date={page.datePublished} />
        <p className="article-lede">
          All 41 tests passed. A customer could still pay twice. In that run, BRT Orchestrator
          stopped and asked me. I built this self-hosted web app to run AI agents on tickets without
          taking their word for the result.
        </p>
        <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href={brt.docs} target="_blank" rel="noopener noreferrer" className="case-link">
            See how BRT works
            <span aria-hidden="true">&nbsp;→</span>
          </a>
          <a href={brt.repo} target="_blank" rel="noopener noreferrer" className="case-link">
            Source on GitHub
            <span aria-hidden="true">&nbsp;→</span>
          </a>
        </p>
      </header>

      <div className="about-prose article-prose mx-auto mt-12 max-w-3xl">
        <aside className="scope-box" aria-labelledby="brt-scope">
          <h2 id="brt-scope">Scope</h2>
          <dl>
            <div>
              <dt>What it does</dt>
              <dd>
                You give it an issue. A Claude agent works on it in its own clone, your tests check
                the change, and a second session reviews it. By default, no pull request opens
                before you approve it.
              </dd>
            </div>
            <div>
              <dt>Made by</dt>
              <dd>Me, as a side project. TypeScript, Node.js, React, SQLite.</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>{brt.status}</dd>
            </div>
            <div>
              <dt>Four decisions</dt>
              <dd>
                <a href="#brt-code" className="about-inline-link">
                  Code moves the run, not the model
                </a>
                .{' '}
                <a href="#brt-tree" className="about-inline-link">
                  What you approve is what gets pushed
                </a>
                .{' '}
                <a href="#brt-restart" className="about-inline-link">
                  A lost connection must not repeat work
                </a>
                .{' '}
                <a href="#brt-stop" className="about-inline-link">
                  An agent can stop a run, never allow it
                </a>
                .
              </dd>
            </div>
          </dl>
        </aside>

        <section aria-labelledby="brt-run">
          <h2 id="brt-run">One run where green tests were not enough</h2>
          <p>
            The ticket was ordinary: retry failed payments automatically. The agent wrote the job,
            and all tests passed. The second session read the change and found a blocker. When
            support had told a customer to place a new order, the job could still charge the old
            one.
          </p>
          <p>
            BRT sent the blocker back to the agent once. After the fix, 41 of 41 tests passed, and
            the agent wrote that such an order “is never charged by the job”. The second review did
            not agree, so BRT stopped and asked a person. Checks after the run showed that the
            review was right: in this version, a customer could still pay twice.
          </p>
          <figure className="article-figure">
            <picture>
              <source
                media="(max-width: 639px)"
                srcSet="/brt/payments-board-phone.webp"
                width="680"
                height="1448"
              />
              <img
                src="/brt/payments-board.webp"
                alt="The Board of BRT. One run needs a person: Retry failed payments automatically. The reviewer still found one blocker after one round of fixes. Below are the words of the agent, the blocker, three choices the agent made, and the button Decide what happens."
                width="1360"
                height="1220"
                loading="lazy"
                decoding="async"
              />
            </picture>
            <figcaption>
              The stopped run on the Board. Recorded run on an example shop, not customer data.
            </figcaption>
          </figure>
          <p>
            This is an example, not a statistic. I made the shop for it, the payment provider is
            fake, and I was the person who decided. I asked for changes twice, and one of my own
            requests brought back a rare problem. Then I approved with rare cases still open. The
            result was a patch file, not a pull request. In another run of the same ticket, with a
            plan first, the review missed the same danger. A review without findings is not proof.{' '}
            <ExtLink href={docs('examples/retry-failed-payments')}>
              Read the whole run, with its limits
            </ExtLink>
            .
          </p>
        </section>

        <section aria-labelledby="brt-code">
          <h2 id="brt-code">Decision 1: code moves the run, not the model</h2>
          <p>
            The pipeline is a pure function. It takes the run, the stored facts and one input, and
            returns the next commands. A model works inside a stage. It never decides that the stage
            passed.
          </p>
          <p>
            The tests run once on the unchanged code and again on the change. Where the test tool
            gives names, BRT compares the names of the failing tests and not the totals. A test that
            was red before does not count against the agent. A new red test does.
          </p>
          <DataTable
            caption="Who does what in a ticket run"
            columns={['Who', 'Does', 'Cannot']}
            rows={[
              [
                'The agent',
                'Writes the change and lists its own choices',
                'Commit, push or end a stage',
              ],
              [
                'The reviewer',
                'Reads the change in a new session and names blockers',
                'Edit or approve',
              ],
              [
                'The code of BRT',
                'Compares the tests and picks the next stage',
                'Know if the change is right',
              ],
              [
                'The person',
                'Approves, asks for changes or discards',
                'Prove that the reported results are true',
              ],
            ]}
          />
          <p>
            <strong>What it costs:</strong> BRT is only as good as the tests of the repo. Without
            tests it can show a change, but it cannot check it, and it says so.{' '}
            <ExtLink href={docs('architecture/run-pipeline')}>The pipeline in detail</ExtLink>.
          </p>
        </section>

        <section aria-labelledby="brt-tree">
          <h2 id="brt-tree">Decision 2: what you approve is what gets pushed</h2>
          <p>
            An agent can change a file after the tests ran. So BRT captures the change as one git
            tree before the tests. The result names that tree, the page shows its diff, the approval
            names it again, and the delivery commits exactly that tree. It never looks at the
            working files again.
          </p>
          <p>
            <strong>What it costs:</strong> an approval can be refused. If the run has a newer tree
            than the one on your screen, you have to look again.
          </p>
        </section>

        <section aria-labelledby="brt-restart">
          <h2 id="brt-restart">Decision 3: a lost connection must not repeat work</h2>
          <p>
            The agents can run on other machines than the server, and connections drop. The worker
            writes each event to disk before it sends it, and it does not run the same command
            twice. If the server comes back from an old backup, BRT does not guess what is missing:
            a person decides about every later delivery.
          </p>
          <p>
            <strong>What it costs:</strong> one forced disk write for each event, and a strict order
            in the server: store first, act second.{' '}
            <ExtLink href={docs('architecture/protocol')}>The protocol in detail</ExtLink>.
          </p>
        </section>

        <section aria-labelledby="brt-stop">
          <h2 id="brt-stop">Decision 4: an agent can stop a run, never allow it</h2>
          <p>
            A ticket can contain text from a stranger, and the agent reads it. So BRT treats the
            agent as a program that can do harm. What an agent writes can send a run to a person. It
            can never replace the approval. By default, a worker without a working sandbox does not
            start.
          </p>
          <p>
            <strong>What it costs:</strong> more runs wait for a person. BRT also has a mode that
            merges without one. It is experimental and off by default, because green tests do not
            prove that a change is right.
          </p>
        </section>

        <section aria-labelledby="brt-limits">
          <h2 id="brt-limits">What BRT cannot know</h2>
          <ul>
            <li>
              The server never sees the code run. A dishonest worker could report green tests that
              never ran, or show you another change than the one it pushes, and BRT cannot find that
              out.
            </li>
            <li>
              An agent can weaken a test. The tests then pass, and only the diff shows it, when
              somebody looks.
            </li>
            <li>
              The agent writes the list of its own choices. Nothing proves that it is complete.
            </li>
            <li>
              It is made for one person or a team that trusts each other. There are no roles, and
              there is one server with one SQLite file.
            </li>
          </ul>
          <p>
            I keep these limits in the docs, next to the design.{' '}
            <ExtLink href={docs('architecture/trust')}>What the server knows and believes</ExtLink>.
          </p>
        </section>

        <section aria-labelledby="brt-team">
          <h2 id="brt-team">What this means for your team</h2>
          <p>
            You do not need BRT to use these ideas. If your team works with coding agents, start
            with four questions. Which tests must pass, and were they green before? Who reads what
            the agent decided alone? Is the approved version the one that gets merged? What can the
            agent reach when a ticket is hostile?
          </p>
          <p>
            The rules I give agents in a terminal are a separate project,{' '}
            <ExtLink href="https://github.com/dcbert/prime-directive-workflow">
              prime-directive-workflow
            </ExtLink>
            . BRT is built on it. If you want this way of working in your team,{' '}
            <a href={`mailto:${profile.links.email}`} className="about-inline-link">
              write to me
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  )
}
