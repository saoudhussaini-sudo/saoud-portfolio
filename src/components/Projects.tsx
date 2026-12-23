import { useEffect, useState } from "react"
import { LayoutGrid, List, Plus, X } from "lucide-react"
import { projectsData, type ProjectCaseStudy } from "../data/projects"
import { personalData } from "../data/personal"
import { GithubIcon } from "./Icons"

export function Projects() {
  const [list, toggle] = useState(() => {
    try {
      return sessionStorage.getItem("work") === "list"
    } catch {
      return false
    }
  })
  const [filter, setFilter] = useState(() => {
    try {
      const saved = sessionStorage.getItem("category")
      return saved && projectsData.some((p) => p.category === saved) ? saved : "All projects"
    } catch {
      return "All projects"
    }
  })
  useEffect(() => {
    try {
      sessionStorage.setItem("category", filter)
    } catch {
      /* optional */
    }
  }, [filter])
  function switchLayout(next: boolean) {
    toggle(next)
    try {
      sessionStorage.setItem("work", next ? "list" : "grid")
    } catch {
      /* optional */
    }
  }
  return (
    <section className="wrap section" id="work" tabIndex={-1}>
      <div className="section-head">
        <h2>
          Selected work<em>.</em>
        </h2>
        <div className="work-controls">
          <label className="select-control">
            <select
              aria-label="Project category"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              {["All projects", ...new Set(projectsData.map((p) => p.category))].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <div className="switch">
            <button
              className="icon-btn"
              aria-label="Grid view"
              title="Grid view"
              aria-pressed={!list}
              onClick={() => switchLayout(false)}
            >
              <LayoutGrid size={18} />
            </button>
            <button
              className="icon-btn"
              aria-label="List view"
              title="List view"
              aria-pressed={list}
              onClick={() => switchLayout(true)}
            >
              <List size={19} />
            </button>
          </div>
        </div>
      </div>
      <div className={list ? "list" : "gallery"}>
        {projectsData
          .filter((p) => filter === "All projects" || p.category === filter)
          .map((p) => {
            const { title: name, tagline: text } = p
            return (
              <a href={"#work/" + p.slug} className="project" key={p.slug}>
                <div className="cover">
                  <img src={p.coverImage} alt="" width={1200} height={750} loading="lazy" />
                  <span>Read case study</span>
                </div>
                <div className="project-label">
                  <h3>{name}</h3>
                  <span className="kicker">{p.year}</span>
                </div>
                <p>{text}</p>
                <div className="tags">
                  {p.tags.slice(0, 3).map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
              </a>
            )
          })}
      </div>
    </section>
  )
}

export function ProjectDetail({ project: p }: { project: ProjectCaseStudy }) {
  const next = projectsData[(projectsData.indexOf(p) + 1) % projectsData.length]
  const [details, show] = useState(0)
  const chapters = [
    ["The challenge", p.challenge],
    ["My approach", p.solution],
    ["Architecture", p.architecture],
    ["Development process", p.developmentProcess],
  ] as const
  return (
    <article className="wrap detail" key={p.id}>
      <div className="breadcrumb">
        <a className="line-link" href="#work">
          <X size={17} /> All projects
        </a>
        <span className="kicker">
          {p.category} / {p.year}
        </span>
      </div>
      <h1>
        {p.title}
        <span className="title-dot">.</span>
      </h1>
      <p className="lead">{p.tagline}</p>
      <div className="detail-actions">
        {p.liveUrl && p.liveUrl !== p.githubUrl && (
          <a className="pill" href={p.liveUrl} target="_blank" rel="noreferrer">
            Live demo
          </a>
        )}
        {p.githubUrl && (
          <a className="pill outline" href={p.githubUrl} target="_blank" rel="noreferrer">
            <GithubIcon size={18} />
            {p.githubUrl === personalData.github ? "GitHub profile" : "Source code"}
          </a>
        )}
      </div>
      <img className="case-cover" src={p.coverImage} width="1200" height="750" alt={p.subtitle} />
      <div className="case-body">
        <div>
          <h2>
            Overview<em>.</em>
          </h2>
          <p>{p.overview}</p>
          <div className="tags">
            {p.techStack.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
        </div>
        <div>
          <div className="chapters">
            {chapters.map(([name], idx) => (
              <button
                key={name}
                className="choice"
                aria-pressed={details === idx}
                onClick={() => show(idx)}
              >
                {name}
              </button>
            ))}
          </div>
          <div className="chapter" key={details}>
            {typeof chapters[details][1] === "string" ? (
              <p>{chapters[details][1]}</p>
            ) : (
              <ul>
                {(chapters[details][1] as string[]).map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
      <div className="feature-block">
        <h2>
          Key features<em>.</em>
        </h2>
        <div>
          {p.keyFeatures.map((f) => (
            <details key={f.title}>
              <summary>
                {f.title}
                <Plus />
              </summary>
              <p>{f.description}</p>
            </details>
          ))}
        </div>
      </div>
      <div className="case-next">
        <span className="kicker">Next project</span>
        <a className="line-link" href={"#work/" + next.slug} onClick={() => show(0)}>
          {next.title}
        </a>
      </div>
    </article>
  )
}
