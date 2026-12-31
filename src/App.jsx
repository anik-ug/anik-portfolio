import { useEffect, useRef, useState } from 'react'
import './App.css'

const LINKS = {
  email: 'anik.kumar.iiitr@gmail.com',
  github: 'https://github.com/anik-ug',
  linkedin: 'https://www.linkedin.com/in/anik-kumar-ak1/',
  codolio: 'https://codolio.com/profile/lupin',
  resume: '/Anik-Kumar-CV.pdf',
}

const COMMANDS = [
  { label: 'Go to Work', detail: 'Selected projects', type: 'section', value: 'work' },
  { label: 'Go to Experience', detail: 'Work and education history', type: 'section', value: 'experience' },
  { label: 'Go to Stack', detail: 'Skills and capabilities', type: 'section', value: 'stack' },
  { label: 'Go to Contact', detail: 'Get in touch', type: 'section', value: 'contact' },
  { label: 'Open GitHub', detail: 'github.com/anik-ug', type: 'external', value: LINKS.github },
  { label: 'Open LinkedIn', detail: 'linkedin.com/in/anik-kumar-ak1', type: 'external', value: LINKS.linkedin },
  { label: 'Open Codolio', detail: 'codolio.com/profile/lupin', type: 'external', value: LINKS.codolio },
  {
    label: 'Open AI SEO Rank Tracker demo',
    detail: 'Live project on Vercel',
    type: 'external',
    value: 'https://ai-seo-rank-tracker-full-stack.vercel.app/',
  },
  { label: 'Download résumé', detail: 'Anik-Kumar-CV.pdf', type: 'resume', value: LINKS.resume },
  { label: 'Copy email address', detail: LINKS.email, type: 'copy' },
  { label: 'Email Anik', detail: LINKS.email, type: 'email', value: `mailto:${LINKS.email}` },
]

const projects = [
  {
    index: '01',
    year: '2026',
    kind: 'Full-stack · AI product · Live',
    title: 'AI SEO Rank Tracker',
    tagline: 'Audit any site. Track every keyword. Let AI tell you what to fix.',
    description:
      'A deployed SEO platform with a React 19 + TypeScript frontend and an Express/MongoDB backend. JWT auth, per-user analysis history, Gemini-powered insights, browser-based site analysis, and scheduled rank checks via Node Cron.',
    proof: ['Live on Vercel', 'JWT + protected routes', 'Gemini AI insights', 'Scheduled tracking'],
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Gemini API'],
    flow: ['React UI', 'Express API', 'Gemini + Browserbase', 'MongoDB'],
    live: 'https://ai-seo-rank-tracker-full-stack.vercel.app/',
    code: 'https://github.com/anik-ug/AI-SEO-Rank-Tracker-FullStack',
    accent: 'lime',
  },
  {
    index: '02',
    year: '2026',
    kind: 'Backend · Distributed systems',
    title: 'Distributed Task Queue',
    tagline: 'Slow work leaves the request path. Failures get handled, not hidden.',
    description:
      'An asynchronous producer–worker system on RabbitMQ that decouples task submission from execution, with lifecycle state tracked in MySQL and workers that scale horizontally under Docker Compose.',
    proof: ['Backoff retries', 'Dead-letter queues', 'Idempotency keys', 'Priority + rate limiting'],
    stack: ['Java', 'Spring Boot', 'RabbitMQ', 'MySQL', 'Docker Compose'],
    flow: ['REST Producer', 'RabbitMQ', 'Worker pool', 'Retry / DLQ'],
    code: 'https://github.com/anik-ug/distributed-task-queue-system',
    accent: 'violet',
  },
  {
    index: '03',
    year: '2026',
    kind: 'AI · RAG · Evaluation-first',
    title: 'AI Customer Support Agent',
    tagline: 'A RAG agent that knows when to answer — and when to escalate.',
    description:
      'Built over a 493 MB Twitter support dataset: reconstructs conversations, classifies intent, retrieves similar resolutions via embeddings, and drafts grounded LLM replies. A rule-based guardrail returns AUTO HANDLE or ESCALATE, with a reason, from intent confidence, retrieval strength, and sensitive-request checks.',
    proof: ['493 MB real dataset', 'Guardrails with reasons', 'Golden test set', 'No-leakage eval splits'],
    stack: ['Python', 'Sentence-Transformers', 'scikit-learn', 'OpenAI / Gemini', 'pytest'],
    flow: ['Intent', 'Retrieval', 'Guardrail gate', 'Reply / Escalate'],
    code: 'https://github.com/anik-ug/AI-support-agent',
    accent: 'cyan',
  },
]

const experience = [
  {
    period: 'Apr 2026 — Sep 2026',
    role: 'Software Engineer Intern',
    org: 'Maasi (formerly Urban Parents Club) · Remote',
    stack: 'Node.js · PostgreSQL · Ionic · Firebase · AWS',
    points: [
      'Migrated core application data from Firebase to PostgreSQL, preserving data integrity, and re-engineered the Node.js API and service layers onto the new relational schema.',
      'Built a facial-recognition attendance workflow with securely stored face embeddings for employee verification.',
      'Shipped geolocation storage with geospatial indexing in PostgreSQL, plus an internal ops platform with a Kanban-style ticket workflow.',
    ],
  },
  {
    period: 'Jun 2025 — Aug 2025',
    role: 'Software Engineer Intern',
    org: 'Sanvro · Remote',
    stack: 'Java · Spring Boot · MySQL · JPA/Hibernate',
    points: [
      'Engineered 10+ REST APIs across 3+ backend modules for Livconnect.ai, an AI healthcare platform deployed across institutions in India.',
      'Secured the REST layer with request validation, authentication, and centralized exception handling.',
      'Modelled patient and appointment data in MySQL with 8+ JPA/Hibernate entities; shipped via Git PRs and code reviews.',
    ],
  },
]

const capabilities = [
  {
    title: 'Backend & APIs',
    items: ['Java', 'Spring Boot', 'Node.js', 'Express', 'REST APIs', 'JWT', 'JPA / Hibernate', 'RabbitMQ'],
  },
  {
    title: 'AI & Evaluation',
    items: ['LLM APIs', 'RAG', 'Embeddings', 'Semantic retrieval', 'Guardrails', 'scikit-learn', 'Golden test sets', 'pytest'],
  },
  {
    title: 'Data',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQL', 'Geospatial indexing', 'Schema design'],
  },
  {
    title: 'Frontend & Cloud',
    items: ['React', 'TypeScript', 'JavaScript', 'Docker', 'AWS EC2', 'Linux', 'Git', 'Postman'],
  },
]

const marquee = [
  'Java', 'Spring Boot', 'React', 'TypeScript', 'Node.js', 'Python',
  'PostgreSQL', 'RabbitMQ', 'RAG', 'Docker', 'AWS', 'System Design',
]

function Arrow() {
  return <span aria-hidden="true" className="arrow">↗</span>
}

function App() {
  const [copied, setCopied] = useState(false)
  const [progress, setProgress] = useState(0)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [paletteQuery, setPaletteQuery] = useState('')
  const [activeCommand, setActiveCommand] = useState(0)
  const shellRef = useRef(null)
  const paletteInputRef = useRef(null)
  const restoreFocusRef = useRef(null)
  const filteredCommands = COMMANDS.filter((command) =>
    `${command.label} ${command.detail}`.toLowerCase().includes(paletteQuery.trim().toLowerCase()),
  )

  const openPalette = () => {
    restoreFocusRef.current = document.activeElement
    setPaletteQuery('')
    setActiveCommand(0)
    setPaletteOpen(true)
  }

  const closePalette = () => setPaletteOpen(false)

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? window.scrollY / max : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        restoreFocusRef.current = document.activeElement
        setPaletteQuery('')
        setActiveCommand(0)
        setPaletteOpen(true)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    if (!paletteOpen) return undefined

    const previousOverflow = document.body.style.overflow
    paletteInputRef.current?.focus()
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
      if (restoreFocusRef.current?.isConnected) restoreFocusRef.current.focus()
    }
  }, [paletteOpen])

  useEffect(() => {
    setActiveCommand(0)
  }, [paletteQuery])

  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('in')),
      { threshold: 0.12 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const onPointerMove = (event) => {
    const el = shellRef.current
    if (!el) return
    el.style.setProperty('--mx', `${event.clientX}px`)
    el.style.setProperty('--my', `${event.clientY}px`)
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${LINKS.email}`
    }
  }

  const runCommand = (command) => {
    if (command.type === 'section') {
      window.location.hash = command.value
    } else if (command.type === 'external') {
      window.open(command.value, '_blank', 'noopener,noreferrer')
    } else if (command.type === 'resume') {
      const link = document.createElement('a')
      link.href = command.value
      link.download = ''
      link.click()
    } else if (command.type === 'copy') {
      copyEmail()
    } else if (command.type === 'email') {
      window.location.href = command.value
    }
    closePalette()
  }

  const onPaletteKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      closePalette()
    } else if (event.key === 'ArrowDown' && filteredCommands.length) {
      event.preventDefault()
      setActiveCommand((index) => (index + 1) % filteredCommands.length)
    } else if (event.key === 'ArrowUp' && filteredCommands.length) {
      event.preventDefault()
      setActiveCommand((index) => (index - 1 + filteredCommands.length) % filteredCommands.length)
    } else if (event.key === 'Enter' && filteredCommands[activeCommand]) {
      event.preventDefault()
      runCommand(filteredCommands[activeCommand])
    } else if (event.key === 'Tab') {
      const focusable = event.currentTarget.querySelectorAll('input:not([disabled]), button:not([disabled]):not([tabindex="-1"])')
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
  }

  return (
    <div className="shell" ref={shellRef} onPointerMove={onPointerMove}>
      <div className="progress" style={{ transform: `scaleX(${progress})` }} />
      <div className="cursor-glow" aria-hidden="true" />

      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="nav">
        <a className="brand" href="#main-content" aria-label="Anik Kumar — home">
          <span className="brand-mark">AK</span>
          <span className="brand-name">Anik Kumar</span>
        </a>
        <nav aria-label="Primary">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#stack">Stack</a>
          <a href="#contact">Contact</a>
        </nav>
        <button className="palette-trigger" type="button" onClick={openPalette} aria-label="Open command palette (⌘K)">
          <span aria-hidden="true">⌘K</span>
        </button>
        <a className="nav-cta" href={LINKS.resume} download>
          Résumé <Arrow />
        </a>
      </header>

      <main id="main-content">
        {/* ---------- HERO ---------- */}
        <section className="hero">
          <div className="hero-meta reveal in">
            <span className="status"><span className="dot" /> Open to SDE &amp; Product internships</span>
            <span>Ranchi, India · Ready to relocate</span>
            <span>IIIT Ranchi · B.Tech ’27</span>
          </div>

          <h1 className="hero-title">
            <span className="line">ANIK</span>
            <span className="line outline">KUMAR<span className="period">.</span></span>
          </h1>

          <div className="hero-bottom">
            <p className="hero-lede">
              Software engineer who builds <em>reliable</em> backends and
              LLM-powered products — retries, dead-letter queues, idempotency
              and evaluation built in, not bolted on.
            </p>
            <div className="hero-actions">
              <a className="btn btn-solid" href="#work">See the work <Arrow /></a>
              <a className="btn btn-ghost" href={`mailto:${LINKS.email}`}>Get in touch</a>
            </div>
          </div>

          <div className="bento reveal">
            <div className="tile tile-wide">
              <span className="tile-num">2</span>
              <span className="tile-label">Software engineering internships — healthcare AI &amp; consumer platforms</span>
            </div>
            <div className="tile">
              <span className="tile-num">650+</span>
              <span className="tile-label">DSA problems solved</span>
            </div>
            <div className="tile">
              <span className="tile-num">Knight</span>
              <span className="tile-label">LeetCode · top 5% globally</span>
            </div>
            <div className="tile">
              <span className="tile-num">10+</span>
              <span className="tile-label">Production REST APIs shipped</span>
            </div>
            <div className="tile">
              <span className="tile-num">493 MB</span>
              <span className="tile-label">Real support data behind my RAG agent</span>
            </div>
            <div className="tile tile-accent tile-wide">
              <span className="tile-num">2027</span>
              <span className="tile-label">Graduating May 2027 · can start immediately, full-time</span>
            </div>
          </div>
        </section>

        {/* ---------- MARQUEE ---------- */}
        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[...marquee, ...marquee].map((item, i) => (
              <span key={i}>{item}<i>✦</i></span>
            ))}
          </div>
        </div>

        {/* ---------- WORK ---------- */}
        <section className="section" id="work">
          <div className="section-head reveal">
            <p className="kicker">01 — Selected work</p>
            <h2>Proof, not <em>promises.</em></h2>
            <p className="section-sub">
              Three systems, three different hard problems: a live AI product,
              a reliability-first distributed backend, and an evaluation-first
              RAG agent.
            </p>
          </div>

          <div className="projects">
            {projects.map((project) => (
              <article className={`project accent-${project.accent} reveal`} key={project.title}>
                <div className="project-visual" aria-hidden="true">
                  <div className="visual-top">
                    <span>{project.index}</span>
                    <span>{project.year}</span>
                  </div>
                  <div className="flow">
                    {project.flow.map((node, i) => (
                      <span className="flow-step" key={node}>
                        <span className="flow-node">{node}</span>
                        {i < project.flow.length - 1 && <span className="flow-arrow">→</span>}
                      </span>
                    ))}
                  </div>
                  <div className="visual-grid" />
                </div>

                <div className="project-body">
                  <p className="project-kind">{project.kind}</p>
                  <h3>{project.title}</h3>
                  <p className="project-tagline">{project.tagline}</p>
                  <p className="project-desc">{project.description}</p>

                  <ul className="proof">
                    {project.proof.map((item) => <li key={item}>{item}</li>)}
                  </ul>

                  <div className="chips">
                    {project.stack.map((item) => <span key={item}>{item}</span>)}
                  </div>

                  <div className="project-links">
                    {project.live && (
                      <a className="btn btn-solid btn-small" href={project.live} target="_blank" rel="noreferrer">
                        Live demo <Arrow />
                      </a>
                    )}
                    <a className="btn btn-ghost btn-small" href={project.code} target="_blank" rel="noreferrer">
                      View code <Arrow />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="more-work reveal">
            More experiments, systems and half-finished brilliance on{' '}
            <a href={LINKS.github} target="_blank" rel="noreferrer">GitHub <Arrow /></a>
          </p>
        </section>

        {/* ---------- EXPERIENCE ---------- */}
        <section className="section" id="experience">
          <div className="section-head reveal">
            <p className="kicker">02 — Experience</p>
            <h2>Shipped in the <em>real world.</em></h2>
          </div>

          <div className="timeline">
            {experience.map((job) => (
              <article className="job reveal" key={job.org}>
                <div className="job-meta">
                  <span className="job-period">{job.period}</span>
                  <span className="job-stack">{job.stack}</span>
                </div>
                <div className="job-body">
                  <h3>{job.role}</h3>
                  <p className="job-org">{job.org}</p>
                  <ul>
                    {job.points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                </div>
              </article>
            ))}

            <article className="job reveal">
              <div className="job-meta">
                <span className="job-period">2023 — 2027</span>
                <span className="job-stack">CGPA 7.81 · Latest SGPA 8.39</span>
              </div>
              <div className="job-body">
                <h3>B.Tech, Electronics &amp; Communication Engineering</h3>
                <p className="job-org">Indian Institute of Information Technology, Ranchi</p>
                <ul>
                  <li>Qualified JEE Advanced twice; ranked among the top 5% of candidates nationwide in JEE Main.</li>
                  <li>Certifications: AWS Cloud Practitioner Essentials, System Design (LLD + HLD), Java &amp; Spring Boot 3.</li>
                </ul>
              </div>
            </article>
          </div>
        </section>

        {/* ---------- STACK ---------- */}
        <section className="section" id="stack">
          <div className="section-head reveal">
            <p className="kicker">03 — Capabilities</p>
            <h2>The <em>toolkit.</em></h2>
          </div>

          <div className="cap-grid">
            {capabilities.map((group, i) => (
              <article className="cap reveal" key={group.title} style={{ '--delay': `${i * 70}ms` }}>
                <span className="cap-index">0{i + 1}</span>
                <h3>{group.title}</h3>
                <div className="chips">
                  {group.items.map((item) => <span key={item}>{item}</span>)}
                </div>
              </article>
            ))}
          </div>

          <div className="principles reveal">
            <p><strong>How I build:</strong> reliability first, evaluation before
            opinions, and systems that explain themselves when they fail.
            DSA, system design (LLD + HLD), OOP, DBMS, OS and networks are the
            fundamentals underneath all of it.</p>
          </div>
        </section>

        {/* ---------- CONTACT ---------- */}
        <section className="contact" id="contact">
          <p className="kicker reveal">04 — Contact</p>
          <h2 className="contact-title reveal">
            LET’S<br /><span className="outline">BUILD</span><span className="period">.</span>
          </h2>
          <p className="contact-sub reveal">
            Looking for an SDE or Product intern who can start immediately and
            ship from week one? My inbox is open.
          </p>

          <div className="contact-actions reveal">
            <a className="btn btn-solid btn-big" href={`mailto:${LINKS.email}`}>
              {LINKS.email} <Arrow />
            </a>
            <button className="btn btn-ghost btn-big" type="button" onClick={copyEmail}>
              {copied ? 'Copied ✓' : 'Copy email'}
            </button>
          </div>

          <div className="socials reveal">
            <a href={LINKS.github} target="_blank" rel="noreferrer">GitHub <Arrow /></a>
            <a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow /></a>
            <a href={LINKS.codolio} target="_blank" rel="noreferrer">Codolio <Arrow /></a>
            <a href={LINKS.resume} download>Résumé <Arrow /></a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>© 2026 Anik Kumar</span>
        <span>Built with React + Vite · Deployed on Vercel</span>
        <a href="#main-content">Back to top ↑</a>
      </footer>

      {paletteOpen && (
        <div className="command-backdrop" onMouseDown={(event) => event.target === event.currentTarget && closePalette()}>
          <section
            className="command-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="command-title"
            onKeyDown={onPaletteKeyDown}
          >
            <div className="command-heading">
              <h2 id="command-title">Command palette</h2>
              <button type="button" className="command-close" onClick={closePalette} aria-label="Close command palette">Esc</button>
            </div>
            <label className="visually-hidden" htmlFor="command-search">Search commands</label>
            <input
              ref={paletteInputRef}
              id="command-search"
              className="command-search"
              type="search"
              placeholder="Search pages and actions…"
              value={paletteQuery}
              onChange={(event) => setPaletteQuery(event.target.value)}
              role="combobox"
              aria-autocomplete="list"
              aria-controls="command-list"
              aria-expanded="true"
              aria-activedescendant={filteredCommands[activeCommand] ? `command-${activeCommand}` : undefined}
            />
            <div className="command-results" id="command-list" role="listbox" aria-label="Available actions">
              {filteredCommands.length ? filteredCommands.map((command, index) => (
                <button
                  type="button"
                  className={`command-option${index === activeCommand ? ' is-active' : ''}`}
                  id={`command-${index}`}
                  role="option"
                  aria-selected={index === activeCommand}
                  tabIndex={-1}
                  key={command.label}
                  onMouseMove={() => setActiveCommand(index)}
                  onClick={() => runCommand(command)}
                >
                  <span>{command.label}</span>
                  <small>{command.detail}</small>
                </button>
              )) : <p className="command-empty" role="status">No matching actions.</p>}
            </div>
            <p className="command-hint"><kbd>↑</kbd><kbd>↓</kbd> navigate <kbd>↵</kbd> select <kbd>esc</kbd> close</p>
          </section>
        </div>
      )}
    </div>
  )
}

export default App
