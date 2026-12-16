import headshot from './assets/headshot.jpg'

const RESUME_URL = '/Michael-Dunn-OConnor-Resume.pdf'
const LINKEDIN_URL = 'https://www.linkedin.com/in/michael-dunn-o-connor'
const GITHUB_URL = 'https://github.com/dunnoconnor'

const projects = [
  {
    title: 'Mojo 101',
    org: 'Modular',
    description:
      'A live Mojo programming course I led on YouTube, X, and LinkedIn, with over 15,000 views.',
    link: 'https://www.youtube.com/playlist?list=PLephU2ASKbuw',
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

      </section>

      <footer>© {new Date().getFullYear()} Michael Dunn-OConnor</footer>
    </main>
  )
}

export default App
