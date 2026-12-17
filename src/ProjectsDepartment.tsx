import { useEffect, useState, type MouseEvent } from 'react'
import '@fontsource/bricolage-grotesque/latin-800.css'
import '@fontsource/fraunces/latin-400-italic.css'
import '@fontsource/instrument-sans/latin-400.css'
import '@fontsource/shantell-sans/latin-500.css'
import { projects, type Project } from './projects'
import s from './pd.module.css'

type Props = { slug?: string | null; onOpenProject?: (slug: string | null) => void }
type Open = (to: string | null) => (e: MouseEvent<HTMLAnchorElement>) => void
const readHash = () => window.location.hash.slice(1) || null
const excuses = ['I told you not to.', 'Now you’re just testing it. Respect.', 'Yes, it actually works.', 'Fine. One of these projects had no business taking this long.']
const replies = ['lol depends. if my code behaves', 'give me 5 min (it will be 40)', 'wait I can explain the bug']

export default function ProjectsDepartment({ slug, onOpenProject }: Props) {
  const [hash, setHash] = useState(readHash)
  const [showTop, setShowTop] = useState(false)
  useEffect(() => {
    const updateHash = () => setHash(readHash())
    window.addEventListener('hashchange', updateHash)
    return () => window.removeEventListener('hashchange', updateHash)
  }, [])
  useEffect(() => {
    const updateTopButton = () => setShowTop(window.scrollY > 600)
    updateTopButton()
    window.addEventListener('scroll', updateTopButton, { passive: true })
    return () => window.removeEventListener('scroll', updateTopButton)
  }, [])
  const current = slug !== undefined ? slug : hash
  const projectIndex = projects.findIndex(project => project.slug === current)
  useEffect(() => {
    const scroll = window.setTimeout(() => window.scrollTo(0, 0), 0)
    return () => window.clearTimeout(scroll)
  }, [current])
  const open: Open = to => event => {
    if (onOpenProject) {
      event.preventDefault()
      onOpenProject(to)
    }
  }

  return <main className={s.root} id="projects-department">
    {projectIndex < 0 ? <Index /> : <Case i={projectIndex} open={open} />}
    <button
      type="button"
      className={`${s.toTop} ${showTop ? s.toTopVisible : ''}`}
      onClick={() => window.scrollTo({
        top: 0,
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      })}
      aria-label="Go to the top"
      title="Tap to go to top"
      tabIndex={showTop ? 0 : -1}
    >
      <span aria-hidden="true">↑</span>
      <span>Top</span>
    </button>
  </main>
}

function Stack({ p }: { p: Project }) {
  if (!p.stack.length) return null
  return <section className={s.stack} aria-labelledby={`${p.slug}-stack-title`}>
    <div className={s.stackHeading}>
      <p className={s.sectionLabel}>Portfolio target</p>
      <h2 id={`${p.slug}-stack-title`}>Technology stack</h2>
    </div>
    <div className={s.stackGroups}>
      {p.stack.map(([group, items]) => <div className={s.stackGroup} key={group}>
        <p className={s.stackLabel}>{group}</p>
        <ul className={s.stackItems}>{items.map(item => <li key={item}>{item}</li>)}</ul>
      </div>)}
    </div>
  </section>
}

function Index() {
  const [pressed, setPressed] = useState(0)
  const [reply, setReply] = useState(0)
  const jump = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  return <>
    <header className={s.hero}>
      <div className={s.heroTopline}>
        <p className={s.hand}>The Projects Department</p>
        <div className={s.heroLinks}>
          <a className={s.homeLink} href="../about/">About</a>
          <a className={s.homeLink} href="../experience/field-notes.html">Experience</a>
          <a className={s.homeLink} href="../skills/index.html">Skills</a>
          <a className={s.homeLink} href="./index.html" aria-current="page">Projects</a>
          <a className={s.homeLink} href="../contact/index.html">Contact</a>
          <a className={s.homeLink} href="../">← Back to Home</a>
        </div>
        <p className={s.issue}>A working collection <span>—</span> 01–05</p>
      </div>
      <div className={s.heroCopy}>
        <p className={s.kicker}>Curiosity, filed under “let’s see”</p>
        <h1>Things I made instead of <em>minding my business.</em></h1>
        <p className={s.intro}>Some were client requests. Some were questionable decisions. All of them taught me something, usually after midnight.</p>
        <span className={s.sticker}>Too curious to leave things alone</span>
      </div>
      <nav className={s.directory} aria-label="Project directory">
        <div className={s.directoryHeading}>
          <span>Contents</span>
          <span>Five things worth a closer look</span>
        </div>
        <ol>
          {projects.map((project, index) => <li key={project.slug}>
            <button type="button" onClick={() => jump(project.slug)} aria-label={`Jump to ${project.name}`}>
              <span className={s.directoryNumber}>{String(index + 1).padStart(2, '0')}</span>
              <span className={s.directoryName}>{project.name}</span>
              <span className={s.directoryCategory}>{project.category}</span>
              <span className={s.directoryArrow} aria-hidden="true">↘</span>
              <span className={s.directoryPreview} aria-hidden="true">
                <img src={project.image} alt="" loading="lazy" />
                <span>Open file <b>↗</b></span>
              </span>
            </button>
          </li>)}
        </ol>
      </nav>
      <p className={s.marginNote}>Filed with varying levels of sleep.</p>
    </header>

    {projects.map((project, index) => <section key={project.slug} id={project.slug} className={`${s.project} ${s[project.look]}`} aria-labelledby={`${project.slug}-title`}>
      <header className={s.projectHead}>
        <p className={s.projectMeta}><span className={s.num}>No. {String(index + 1).padStart(2, '0')}</span>{project.category}</p>
        <h2 id={`${project.slug}-title`}>{project.name}</h2>
        <p className={s.tagline}>{project.tagline}</p>
      </header>
      <figure className={s.projectFigure}>
        <img src={project.image} alt={`${project.name} project preview`} loading="lazy" decoding="async" />
        <span className={s.sticker}>{project.sticker}</span>
        <figcaption>Project file / {String(index + 1).padStart(2, '0')}</figcaption>
      </figure>
      <div className={s.projectBody}>
        <p className={s.projectDescription}>{project.description}</p>
        {project.look === 'manual'
          ? <ol className={s.details}>{project.details.map(item => <li key={item}>{item}</li>)}</ol>
          : <ul className={s.details}>{project.details.map(item => <li key={item}>{item}</li>)}</ul>}
        {project.look === 'lab' && <div className={s.chat}>
          <p className={s.chatLabel}>NotMe <span>sample exchange</span></p>
          <p className={s.chatReply} aria-live="polite">“{replies[reply]}”</p>
          <button type="button" onClick={() => setReply((reply + 1) % replies.length)}>Try another sample <span aria-hidden="true">↗</span></button>
        </div>}
        <div className={s.projectActions}>
          <a className={s.caseLink} href={`#${project.slug}`}>Read the case file <span aria-hidden="true">↗</span></a>
          {project.link && <a className={s.externalLink} href={project.link.url} target="_blank" rel="noopener noreferrer">{project.link.label} <span aria-hidden="true">↗</span></a>}
        </div>
        <p className={`${s.hand} ${s.secret}`}>{project.note}</p>
      </div>
      <Stack p={project} />
    </section>)}

    <footer className={s.foot}>
      <p className={s.sectionLabel}>End of the current file</p>
      <h2>That’s the pile.</h2>
      <p>Built with curiosity. Debugged with frustration.</p>
      <p><a href="https://github.com/rakshitmagan-rgb/my-portfolio" target="_blank" rel="noopener noreferrer">Rummage through my GitHub <span aria-hidden="true">↗</span></a></p>
      <button type="button" onClick={() => setPressed(pressed + 1)}>Do not press</button>
      <p className={s.hand} aria-live="polite">{pressed ? excuses[(pressed - 1) % excuses.length] : 'This button is mostly a test of character.'}</p>
    </footer>
  </>
}

function Case({ i, open }: { i: number; open: Open }) {
  const project = projects[i]
  const count = projects.length
  const previous = projects[(i + count - 1) % count]
  const next = projects[(i + 1) % count]

  return <article className={`${s.case} ${s[project.look]}`}>
    <nav className={s.caseTop} aria-label="Case study navigation">
      <a href="#" onClick={open(null)}><span aria-hidden="true">←</span> Back to the department</a>
      <a className={s.homeLink} href="../">Back to Home</a>
      <a className={s.homeLink} href="../contact/index.html">Contact</a>
      <p>Project file / {String(i + 1).padStart(2, '0')} of {String(count).padStart(2, '0')}</p>
    </nav>
    <header className={s.caseHead}>
      <p className={s.projectMeta}><span className={s.num}>No. {String(i + 1).padStart(2, '0')}</span>{project.category}</p>
      <h1>{project.name}</h1>
      <p className={s.tagline}>{project.tagline}</p>
      <p className={s.caseIntro}>{project.description}</p>
    </header>
    <figure className={s.caseFigure}>
      <img src={project.image} alt={`${project.name} project preview`} loading="eager" decoding="async" />
      <figcaption>{project.name} / Preview</figcaption>
    </figure>
    <div className={s.caseDetails}>
      <section>
        <p className={s.sectionLabel}>01 / The idea</p>
        <h2>What it set out to do</h2>
        <p>{project.objective}</p>
      </section>
      <section>
        <p className={s.sectionLabel}>02 / In the build</p>
        <h2>What’s inside</h2>
        <ul className={s.details}>{project.details.map(item => <li key={item}>{item}</li>)}</ul>
      </section>
    </div>
    <Stack p={project} />
    {project.link && <p className={s.caseExternal}><a href={project.link.url} target="_blank" rel="noopener noreferrer">{project.link.label} <span aria-hidden="true">↗</span></a></p>}
    <nav className={s.casePager} aria-label="Previous and next projects">
      <a href={`#${previous.slug}`} onClick={open(previous.slug)}>
        <span>← Previous file</span><strong>{previous.name}</strong>
      </a>
      <a href={`#${next.slug}`} onClick={open(next.slug)}>
        <span>Next file →</span><strong>{next.name}</strong>
      </a>
    </nav>
  </article>
}
