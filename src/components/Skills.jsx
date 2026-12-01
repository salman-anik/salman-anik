import { useState } from 'react'
import { BrainCircuit, Code2, Database, Layers, Smartphone, Terminal } from 'lucide-react'

const skillGroups = [
  {
    id: 'frontend',
    kicker: '01 / CLIENT & MOBILE',
    title: 'Languages, Frontend & Mobile',
    icon: Code2,
    summary: 'Cross-platform mobile apps, 3D WebGL interfaces, and responsive web UI.',
    subgroups: [
      {
        name: 'Languages',
        items: ['Python', 'JavaScript', 'TypeScript', 'C', 'Java', 'HTML5', 'CSS3'],
      },
      {
        name: 'Web & Styling',
        items: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'CSS Modules', 'Redux Toolkit', 'Google Fonts'],
      },
      {
        name: 'Mobile & Publishing',
        items: ['React Native', 'Expo', 'Flutter', 'Android Studio', 'Google Play Console'],
      },
    ],
  },
  {
    id: 'backend',
    kicker: '02 / SYSTEMS & STORAGE',
    title: 'Backend, APIs, CS Core & Databases',
    icon: Database,
    summary: 'REST & real-time services, relational/NoSQL data modeling, and CS fundamentals.',
    subgroups: [
      {
        name: 'Backend & Frameworks',
        items: ['Node.js', 'Express.js', 'Python backend', 'FastAPI', 'Django', 'Flask', 'Laravel'],
      },
      {
        name: 'Protocols & CS Core',
        items: ['REST API', 'WebSockets', 'HTTP / HTTPS', 'JSON', 'Data Structures & Algorithms', 'Object-Oriented Programming'],
      },
      {
        name: 'Databases',
        items: ['SQL', 'MySQL', 'PostgreSQL', 'SQLite', 'MongoDB', 'Firebase'],
      },
    ],
  },
  {
    id: 'ai',
    kicker: '03 / INTELLIGENCE & OPS',
    title: 'AI, Data Science, Cloud & Tooling',
    icon: BrainCircuit,
    summary: 'Agentic workflows, ML pipelines, data analysis, and cloud deployment.',
    subgroups: [
      {
        name: 'AI & Agents',
        items: ['AI agents & tool calling', 'OpenAI / Gemini / Anthropic APIs', 'MCP', 'Ollama'],
      },
      {
        name: 'Data Science & ML',
        items: ['NumPy', 'Pandas', 'Scikit-learn', 'Matplotlib', 'Jupyter Notebook / Lab', 'Kaggle', 'Excel'],
      },
      {
        name: 'DevOps & Design',
        items: ['Git', 'GitHub', 'Linux / Ubuntu', 'Vercel', 'GitHub Pages', 'Figma', 'Canva'],
      },
    ],
  },
]

const totalSkills = skillGroups.reduce(
  (sum, group) => sum + group.subgroups.reduce((s, sub) => s + sub.items.length, 0),
  0,
)

function Skills() {
  const [activeFilter, setActiveFilter] = useState('all')

  const visibleGroups =
    activeFilter === 'all'
      ? skillGroups
      : skillGroups.filter((group) => group.id === activeFilter)

  return (
    <section className="section-shell section" id="skills">
      <div className="section-heading reveal">
        <p className="eyebrow">03 / SKILLS</p>
        <h2>What I Work With</h2>
        <p className="section-intro">
          {totalSkills} technologies across AI &amp; agents, Data Science, full-stack web, mobile apps, databases, and deployment.
        </p>
      </div>

      <div className="skills-filter-bar reveal" role="tablist" aria-label="Filter skills by domain">
        <button
          type="button"
          role="tab"
          aria-selected={activeFilter === 'all'}
          className={`skills-filter-tab ${activeFilter === 'all' ? 'is-active' : ''}`}
          onClick={() => setActiveFilter('all')}
        >
          <Layers size={14} aria-hidden="true" />
          <span>All Domains</span>
          <span className="skills-filter-count">{totalSkills}</span>
        </button>
        {skillGroups.map((group) => {
          const Icon = group.icon
          const count = group.subgroups.reduce((s, sub) => s + sub.items.length, 0)
          return (
            <button
              key={group.id}
              type="button"
              role="tab"
              aria-selected={activeFilter === group.id}
              className={`skills-filter-tab ${activeFilter === group.id ? 'is-active' : ''}`}
              onClick={() => setActiveFilter(group.id)}
            >
              <Icon size={14} aria-hidden="true" />
              <span>{group.title.split(',')[0]}</span>
              <span className="skills-filter-count">{count}</span>
            </button>
          )
        })}
      </div>

      <div className={`skills-bento-grid ${activeFilter !== 'all' ? 'is-single' : ''}`}>
        {visibleGroups.map((group) => {
          const GroupIcon = group.icon
          const count = group.subgroups.reduce((s, sub) => s + sub.items.length, 0)
          return (
            <article className="skills-bento-card reveal" key={group.id}>
              <div className="skills-bento-top">
                <span className="project-kicker-pill">{group.kicker}</span>
                <div className="skills-bento-badge-row">
                  <span className="skills-count-badge">{count} skills</span>
                  <span className="project-icon-badge" aria-hidden="true">
                    <GroupIcon size={16} />
                  </span>
                </div>
              </div>

              <h3 className="skills-bento-title">{group.title}</h3>
              <p className="skills-bento-summary">{group.summary}</p>

              <div className="skills-subgroups">
                {group.subgroups.map((sub) => (
                  <div className="skills-subgroup" key={sub.name}>
                    <div className="skills-subgroup-label">{sub.name}</div>
                    <div className="skills-chip-wrap">
                      {sub.items.map((item) => (
                        <span className="skill-chip" key={item}>
                          <span className="skill-chip-dot" aria-hidden="true" />
                          <span>{item}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </article>
          )
        })}
      </div>

      <div className="skills-focus-strip reveal">
        <span>
          <Smartphone size={14} aria-hidden="true" /> Mobile &amp; Web Engineering
        </span>
        <span>
          <BrainCircuit size={14} aria-hidden="true" /> AI Agents &amp; MCP
        </span>
        <span>
          <Terminal size={14} aria-hidden="true" /> SQL, NoSQL &amp; Data Science
        </span>
      </div>
    </section>
  )
}

export default Skills
