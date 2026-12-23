import { useState, useRef } from "react"
import { Check, Copy, Gamepad2, Mail, Plus } from "lucide-react"
import { Socials, Sound } from "./Hero"
import { personalData as me } from "../data/personal"
import { experienceData } from "../data/experience"
import { servicesData } from "../data/services"
import { technologiesData } from "../data/technologies"

const focus = [
  {
    label: "Web apps",
    body: "I build responsive interfaces with React and Next.js. I like making the small details work well, from keyboard navigation to the moment a form confirms a check-in.",
    project: "AttendEase",
    slug: "attendease-smart-management",
  },
  {
    label: "Software",
    body: "I design the data model, API and interface together. For InternScout, I connected job listings with developer profiles so each person could see a shortlist of relevant roles.",
    project: "InternScout",
    slug: "internscout-talent-engine",
  },
  {
    label: "Automation",
    body: "I use Python to connect APIs, schedule tasks and handle retries. I want people to be able to see which step ran, where it failed and how to try again.",
    project: "AI Automation Platform",
    slug: "ai-automation-platform",
  },
  {
    label: "AI tools",
    body: "I use language models to turn everyday requests into structured actions. One example is translating a sentence into a series of tasks that a worker can run.",
    project: "AI Automation Platform",
    slug: "ai-automation-platform",
  },
]

export function About() {
  const [area, choose] = useState(0)
  const [tech, inspect] = useState(technologiesData[0])
  const chosen = focus[area]
  return (
    <section id="about" className="wrap section ruled" tabIndex={-1}>
      <h2>
        About me<em>.</em>
      </h2>
      <p className="about-intro">
        I’m {me.name}, a computer science student in Hyderabad. I started with Python scripts in 2024.
        Now I build tools for problems I run into, from taking attendance to finding internships.
      </p>
      <div className="about-grid">
        <div id="services">
          <h3>What I build</h3>
          <div className="chapters">
            {focus.map((f, i) => (
              <button
                className="choice"
                key={f.label}
                aria-pressed={area === i}
                onClick={() => choose(i)}
              >
                {f.label}
              </button>
            ))}
          </div>
          <div className="chapter" key={area}>
            <p>{chosen.body}</p>
            <a className="line-link" href={"#work/" + chosen.slug}>
              Explore {chosen.project}
            </a>
            <details className="more">
              <summary>
                What I can deliver
                <Plus size={19} />
              </summary>
              <ul>
                {servicesData[area].deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </details>
          </div>
        </div>
        <div id="tech-stack">
          <h3>My toolkit</h3>
          <div className="chapters">
            {technologiesData.map((t) => (
              <button
                className="choice"
                key={t.id}
                aria-pressed={t === tech}
                onClick={() => inspect(t)}
              >
                {t.name}
              </button>
            ))}
          </div>
          <p className="tech-note" aria-live="polite">
            <strong>{tech.name}</strong> · {tech.tagline}
          </p>
        </div>
      </div>
    </section>
  )
}

export function Experience() {
  return (
    <section id="experience" className="wrap section ruled" tabIndex={-1}>
      <h2>
        Experience<em>.</em>
      </h2>
      <div className="timeline">
        {experienceData.map((e) => (
          <details name="journey" key={e.id}>
            <summary>
              <span className="kicker">{e.year}</span>
              <span>{e.title}</span>
              <Plus />
            </summary>
            <div>
              <p>{e.description}</p>
              <div className="tags">
                {e.skills?.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
            </div>
          </details>
        ))}
      </div>
      <a className="play-invite" href="#playground">
        <Gamepad2 size={40} />
        <span>Playground</span>
        <span>Try my experiments with type, drawing and sound</span>
      </a>
    </section>
  )
}

export function Contact() {
  const [feedback, notify] = useState("")
  const timer = useRef<number>(0)
  const address = useRef<HTMLAnchorElement>(null)
  async function copy() {
    try {
      await navigator.clipboard.writeText(me.email)
      notify("Email copied")
    } catch {
      const selection = getSelection(),
        range = document.createRange()
      range.selectNodeContents(address.current!)
      selection?.removeAllRanges()
      selection?.addRange(range)
      notify("Select and copy the email address")
    }
    clearTimeout(timer.current)
    timer.current = window.setTimeout(() => notify(""), 3200)
  }
  function draft(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get("name")).trim(),
      message = String(data.get("message")).trim()
    if (!message || !name) {
      notify("Enter a name and message first.")
      return
    }
    const body = message + "\n\n" + name + "\n" + data.get("reply")
    location.href =
      "mailto:" +
      me.email +
      "?subject=" +
      encodeURIComponent("Portfolio enquiry from " + name) +
      "&body=" +
      encodeURIComponent(body)
    notify("Finish sending in your email app. If it didn’t open, copy the address instead.")
  }
  return (
    <section id="contact" className="contact" tabIndex={-1}>
      <div className="wrap section contact-grid">
        <div>
          <div className="availability">
            <i />
            {me.availability}
          </div>
          <h2>
            Let’s talk<em>.</em>
          </h2>
          <p>Have a project in mind or an opportunity to share?</p>
          <div className="email">
            <a className="line-link" ref={address} href={"mailto:" + me.email}>
              {me.email}
            </a>
            <button
              className="icon-btn"
              onClick={copy}
              aria-label="Copy email address"
              data-tip="Copy email"
            >
              {feedback === "Email copied" ? <Check size={20} /> : <Copy size={19} />}
            </button>
          </div>
          <p className="feedback" role="status">
            {feedback}
          </p>
          <Socials />
        </div>
        <form onSubmit={draft}>
          <label>
            Your name
            <input required name="name" autoComplete="name" maxLength={80} placeholder="Full name" />
          </label>
          <label>
            Your email
            <input
              type="email"
              name="reply"
              required
              autoComplete="email"
              maxLength={160}
              placeholder="you@example.com"
            />
          </label>
          <label>
            Message
            <textarea
              name="message"
              required
              maxLength={1200}
              rows={3}
              placeholder="Tell me about your idea…"
            />
          </label>
          <button className="pill" type="submit">
            <Mail size={18} />
            Open email draft
          </button>
        </form>
      </div>
    </section>
  )
}

export function Footer({ sound, toggle }: { sound: boolean; toggle: () => void }) {
  return (
    <footer className="wrap">
      <span>© {new Date().getFullYear()} Saoud Hussaini</span>
      <Sound enabled={sound} onToggle={toggle} />
      <a className="line-link" href="#contact">
        Contact
      </a>
      <a className="line-link" href="#hero">
        Back home
      </a>
    </footer>
  )
}
