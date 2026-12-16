import headshot from './assets/headshot.jpg'

const RESUME_URL = '/Michael-Dunn-OConnor-Resume.pdf'
const LINKEDIN_URL = 'https://www.linkedin.com/in/michael-dunn-o-connor'
const GITHUB_URL = 'https://github.com/dunnoconnor'

const projects = [
  {
    title: 'Mojo GPU Puzzles',
    org: 'Modular',
    description:
      'The primary onramp for GPU programming in Mojo: a hands-on series of puzzles I improved, updated, and refactored.',
    link: 'https://puzzles.modular.com/',
  },
  {
    title: 'MAX LLM Book',
    org: 'Modular',
    description:
      'An interactive text I co-created on building transformer models from scratch in MAX.',
    link: 'https://llm.modular.com/',
  },
  {
    title: 'Mojo Quest',
    org: 'Modular',
    description:
      'A browser game I designed and built that teaches Mojo syntax through the compiler.',
    link: 'https://github.com/modular/mojo-quest',
  },
]

const talks = [
  {
    title: 'ChatGPT for Data Analysis',
    detail: 'Workshop for 555 data analysts, the most attended event in the Multiverse community series',
    link: 'https://vimeo.com/1074339613/e6a0683bec',
  },
  {
    title: 'GitHub Copilot + Jira via MCP',
    detail: 'Demo of connecting a code assistant to project tooling with the Model Context Protocol',
    link: 'https://www.youtube.com/watch?v=RHwBF22mFn4',
  },
  {
    title: 'Introduction to Algorithmic Problem Solving',
    detail: 'Lesson on problem-solving strategies for interviews and everyday programming',
    link: 'https://www.youtube.com/watch?v=OgI2jbfDLNg',
  },
  {
    title: 'UI Design Principles',
    detail: 'Lesson on visual hierarchy, accessibility, and design patterns for web apps',
    link: 'https://www.youtube.com/watch?v=1X2pfSdiopw',
  },
]

const highlights = [
  'Live Mojo programming course on YouTube, X, and LinkedIn with over 15,000 views',
  'Speaker on AI adoption at the 2025 Chief AI Officer Summit in New York',
  'Software engineering bootcamps for 100+ developers with a 96% completion rate',
  'Grew Computer Science enrollment 600% as a public high school teacher in Lawrence, MA',
]

function ExternalLink({ href, children, ...rest }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
    </a>
  )
}

function App() {
  return (
    <main className="page">
      <header className="hero">
        <img src={headshot} alt="Michael Dunn-OConnor" className="headshot" />
        <h1>Michael Dunn-OConnor</h1>
        <p className="role">Developer Advocate at Modular · Boston, MA</p>
        <p className="bio">
          As a software engineer and technical educator, I bridge the gap between emerging
          technology and the developer community. I&rsquo;ve taught workshops on programming and
          generative AI to thousands of developers and created games and tools that software
          engineers use to learn new skills.
        </p>
        <nav className="links" aria-label="Profiles">
          <ExternalLink href={RESUME_URL} className="button primary">Resume</ExternalLink>
          <ExternalLink href={LINKEDIN_URL} className="button">LinkedIn</ExternalLink>
          <ExternalLink href={GITHUB_URL} className="button">GitHub</ExternalLink>
        </nav>
      </header>

      <section>
        <h2>Technical education</h2>
        <p className="lead">Learning resources I&rsquo;ve built for developers.</p>
        <div className="cards">
          {projects.map((p) => (
            <ExternalLink key={p.title} href={p.link} className="card">
              <span className="org">{p.org}</span>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
            </ExternalLink>
          ))}
        </div>

        <ul className="highlights">
          {highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Workshops &amp; lessons</h2>
        <ul className="talks">
          {talks.map((t) => (
            <li key={t.title}>
              <ExternalLink href={t.link}>{t.title}</ExternalLink>
              <span>{t.detail}</span>
            </li>
          ))}
        </ul>
      </section>

      <footer>© {new Date().getFullYear()} Michael Dunn-OConnor</footer>
    </main>
  )
}

export default App
