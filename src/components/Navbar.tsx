import { useState, useEffect, useRef } from "react"
import { Moon, Sun, Menu, X, Gamepad2 } from "lucide-react"

const links = [
  ["hero", "Home"],
  ["work", "Work"],
  ["about", "About"],
  ["experience", "Experience"],
  ["playground", "Playground"],
]

export function Logo() {
  return (
    <a className="logo" href="#hero" aria-label="Saoud Hussaini home">
      <svg viewBox="0 0 71 34" fill="currentColor" aria-hidden="true">
        <g transform="translate(6 1) skewX(-11)">
          <path d="M28.6 10H20c-.25-2.5-2.2-3.4-5.6-3.4-3.05 0-4.8.9-4.8 2.6 0 1.7 2.6 2.2 7.8 3.2 7.1 1.35 11.6 3.5 11.6 9.4 0 7.4-6.5 10.6-14.9 10.6C5.4 32.4.1 28.9 0 21.5h8.8c.3 2.7 2.1 4 5.9 4 3.55 0 5.4-1 5.4-2.7 0-1.65-2.1-2.25-7.8-3.4C5.6 18.05.8 15.9.8 10 .8 3.45 6.6-.2 14.8-.2 22.6-.2 28.3 3.05 28.6 10Z" />
          <path d="M30 .4h8.9v11.7h11.3V.4h8.9v31.4h-8.9V19.6H38.9v12.2H30Z" />
        </g>
        <circle cx="66" cy="28.4" r="4.3" fill="var(--accent)" />
      </svg>
    </a>
  )
}

export default function Navbar({ active }: { active: string }) {
  const [dark, setDark] = useState(document.documentElement.dataset.theme === "dark")
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)
  useEffect(() => {
    const theme = dark ? "dark" : "light"
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem("saoud:theme", theme)
    } catch {
      /* private browsing */
    }
  }, [dark])

  useEffect(() => {
    if (!open) return
    function dismiss(e: Event) {
      if (!header.current?.contains(e.target as Node)) setOpen(false)
    }
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false)
        trigger.current?.focus()
      }
    }
    document.addEventListener("keydown", key)
    document.addEventListener("pointerdown", dismiss)
    document.addEventListener("focusin", dismiss)
    return () => {
      document.removeEventListener("keydown", key)
      document.removeEventListener("pointerdown", dismiss)
      document.removeEventListener("focusin", dismiss)
    }
  }, [open])
  return (
    <header
      ref={header}
      className="header"
      onClick={(e) => {
        if ((e.target as Element).closest("a")) setOpen(false)
      }}
    >
      <div className="wrap top">
        <Logo />
        <div className="tools">
          <button
            className="icon-btn theme"
            onClick={() => setDark(!dark)}
            aria-label={dark ? "Use light theme" : "Use dark theme"}
            title={dark ? "Light mode" : "Dark mode"}
          >
            {dark ? <Sun size={21} /> : <Moon size={21} />}
          </button>
          <a className="pill talk" href="#contact">
            Let’s talk
          </a>
          <button
            className="icon-btn mobile-menu"
            ref={trigger}
            aria-controls="navigation"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <nav id="navigation" className={open ? "open" : ""} aria-label="Main">
          {links.map(([id, label]) => (
            <a key={id} href={"#" + id} aria-current={active === id ? "location" : undefined}>
              {label}
              {id === "playground" && <Gamepad2 className="play-icon" size={18} strokeWidth={2.15} />}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
