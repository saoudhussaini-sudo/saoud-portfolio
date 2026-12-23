import { useCallback, useRef, useEffect, useLayoutEffect, useState, lazy, Suspense } from "react"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import { ProjectDetail, Projects } from "./components/Projects"
import { About, Experience, Contact, Footer } from "./components/Sections"
import { projectsData } from "./data/projects"
import { tick } from "./lib/sound"
import "./sections.css"

const Playground = lazy(() => import("./components/Playground"))
const accents = ["#ff561f", "#6864f7", "#00a781", "#e34483"]
const sections = ["hero", "work", "about", "experience", "contact"]
const aliases: Record<string, string> = { services: "about", "tech-stack": "about" }
function readRoute() {
  return location.hash.slice(1) || "hero"
}

export default function App() {
  const [route, navigate] = useState(readRoute)
  const smooth = useRef(false)
  const [active, select] = useState("hero")
  const [sound, setSound] = useState(false)
  const [accent, change] = useState(0)
  const project = projectsData.find((p) => route === "work/" + p.slug)
  const isPlay = route === "playground" || route.startsWith("playground/")
  const page = isPlay ? "playground" : project ? "work" : "home"

  const jump = useCallback((id: string, animate: boolean) => {
    const node = document.getElementById(aliases[id] || id) || document.getElementById("hero")
    if (!node) return
    const behavior =
      animate && !matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "instant"
    node.focus({ preventScroll: true })
    if (node.id === "hero") window.scrollTo({ top: 0, behavior })
    else node.scrollIntoView({ behavior })
  }, [])

  useEffect(() => {
    const sync = () => {
      smooth.current = false
      navigate(readRoute())
    }
    history.scrollRestoration = "manual"
    window.addEventListener("hashchange", sync)
    return () => window.removeEventListener("hashchange", sync)
  }, [])

  useLayoutEffect(() => {
    const title = project?.title || (isPlay ? "Playground" : "Software Developer")
    document.title =
      page === "home" ? "Saoud Hussaini — Software Developer" : title + " — Saoud Hussaini"
    if (page !== "home") {
      window.scrollTo({ top: 0, behavior: "instant" })
      document.querySelector("main")?.focus({ preventScroll: true })
      return
    }
    if (route !== "hero" || location.hash) jump(route, smooth.current)
    else window.scrollTo({ top: 0 })
    smooth.current = false
  }, [route, page, project, jump, isPlay])

  useEffect(() => {
    if (page !== "home") return
    const nodes = sections.map((s) => document.getElementById(s)!)
    const check = () => {
      const current = nodes.filter((n) => n.getBoundingClientRect().top < innerHeight * 0.35).pop()
      select(
        innerHeight + scrollY >= document.documentElement.scrollHeight - 3
          ? "contact"
          : current?.id || "hero",
      )
    }
    check()
    window.addEventListener("scroll", check, { passive: true })
    window.addEventListener("resize", check)
    return () => {
      window.removeEventListener("scroll", check)
      window.removeEventListener("resize", check)
    }
  }, [page])

  useEffect(() => {
    document.documentElement.style.setProperty("--accent", accents[accent])
  }, [accent])

  // Intercept in-page links only. Keep middle clicks, external URLs and history native.
  function handleClicks(e: React.MouseEvent) {
    const target = e.target as Element
    if (
      sound &&
      target.closest("a,button,summary") &&
      !target.closest("[data-sound-toggle],.sequencer")
    )
      void tick()
    const link = target.closest<HTMLAnchorElement>("a[href^='#']")
    if (
      !link ||
      e.defaultPrevented ||
      e.ctrlKey ||
      e.metaKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0
    )
      return
    const id = link.hash.slice(1)
    if (page === "home" && sections.includes(id)) {
      e.preventDefault()
      if (id !== readRoute()) {
        history.pushState(null, "", "#" + id)
        smooth.current = true
        navigate(id)
      } else jump(id, true)
    } else if (id === readRoute()) {
      e.preventDefault()
      window.scrollTo({ top: 0, behavior: "instant" })
    }
  }
  function toggle() {
    if (!sound) void tick(true)
    setSound(!sound)
  }
  return (
    <div onClick={handleClicks}>
      <a
        href="#main"
        className="skip"
        onClick={(e) => {
          e.preventDefault()
          document.getElementById("main")?.focus()
        }}
      >
        Skip navigation
      </a>
      <Navbar active={page === "home" ? active : page} />
      <main id="main" tabIndex={-1}>
        {isPlay ? (
          <Suspense fallback={<p className="wrap section">Loading playground…</p>}>
            <Playground experiment={route.split("/")[1]} />
          </Suspense>
        ) : project ? (
          <ProjectDetail key={project.id} project={project} />
        ) : (
          <>
            <Hero
              sound={sound}
              toggle={toggle}
              change={() => change((accent + 1) % accents.length)}
            />
            <Projects />
            <About />
            <Experience />
            <Contact />
          </>
        )}
      </main>
      <Footer sound={sound} toggle={toggle} />
    </div>
  )
}
