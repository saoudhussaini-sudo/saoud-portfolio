import { useState, useEffect, useRef } from "react"
import { Globe, LayoutGrid, Mail, ScanFace, LockKeyhole, Mouse } from "lucide-react"
import { GithubIcon, LinkedinIcon } from "./Icons"
import { personalData as me } from "../data/personal"

export function Socials() {
  return (
    <div className="socials">
      <a
        className="icon-btn"
        target="_blank"
        rel="noreferrer"
        href={me.github}
        data-tip="GitHub"
        aria-label="GitHub"
      >
        <GithubIcon size={23} />
      </a>
      <a
        className="icon-btn"
        target="_blank"
        rel="noreferrer"
        href={me.linkedin}
        data-tip="LinkedIn"
        aria-label="LinkedIn"
      >
        <LinkedinIcon size={22} />
      </a>
      <a className="icon-btn" href={"mailto:" + me.email} data-tip="Email me" aria-label="Email me">
        <Mail size={23} />
      </a>
    </div>
  )
}

const formatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
})
function LocalTime() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 10000)
    return () => clearInterval(timer)
  }, [])
  return (
    <div className="clock">
      <Globe size={17} />
      <span>{me.location}</span>
      <i />
      <time dateTime={now.toISOString()}>{formatter.format(now)} IST</time>
    </div>
  )
}

export function Star({ change }: { change: () => void }) {
  const [turns, spin] = useState(0)
  return (
    <button
      className="star"
      aria-label="Change accent color"
      title="Change accent color"
      onClick={() => {
        change()
        spin(turns + 1)
      }}
    >
      <svg
        viewBox="0 0 100 100"
        aria-hidden="true"
        style={{ transform: "rotate(" + (turns * 132 + 12) + "deg)" }}
      >
        {[0, 45, 90, 135].map((a) => (
          <rect
            fill="currentColor"
            key={a}
            x="42"
            y="1"
            width="16"
            height="98"
            transform={"rotate(" + a + " 50 50)"}
          />
        ))}
      </svg>
    </button>
  )
}

function Portrait() {
  const [hover, setHover] = useState(false)
  const [pinned, pin] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [failed, fail] = useState(false)
  const box = useRef<HTMLButtonElement>(null)
  const active = (hover || pinned) && (loaded || failed)
  const place = (x: number, y: number) => {
    const el = box.current!
    const rect = el.getBoundingClientRect()
    el.style.setProperty("--cx", ((x - rect.left) / rect.width) * 100 + "%")
    el.style.setProperty("--cy", ((y - rect.top) / rect.height) * 100 + "%")
  }
  return (
    <button
      ref={box}
      className={"portrait" + (active ? " reveal" : "")}
      aria-pressed={pinned}
      aria-label={pinned ? "Restore photograph of Saoud" : "Show illustrated portrait of Saoud"}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") {
          if (!pinned) place(e.clientX, e.clientY)
          setHover(true)
        }
      }}
      onPointerLeave={() => setHover(false)}
      onClick={(e) => {
        if (e.detail === 0) {
          box.current?.style.setProperty("--cx", "50%")
          box.current?.style.setProperty("--cy", "50%")
        } else if (!hover) place(e.clientX, e.clientY)
        if (pinned) setHover(false)
        pin(!pinned)
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setHover(false)
          pin(false)
        }
      }}
    >
      <img
        alt={me.name}
        src={me.avatarUrl}
        width="1085"
        height="1450"
        fetchPriority="high"
        draggable="false"
      />
      <img
        alt=""
        aria-hidden="true"
        className={"alternate" + (failed ? " colorized" : "")}
        src={failed ? me.avatarUrl : me.alternateUrl}
        onLoad={() => setLoaded(true)}
        onError={() => fail(true)}
        draggable="false"
      />
      <span className="hint">
        {pinned ? <LockKeyhole size={16} /> : <ScanFace size={18} />}
        {pinned ? (
          "Show photo"
        ) : hover ? (
          "Click to pin"
        ) : (
          <>
            <span className="fine">Hover to reveal</span>
            <span className="touch">Tap to reveal</span>
          </>
        )}
      </span>
    </button>
  )
}

export function Sound({ enabled, onToggle }: { enabled: boolean; onToggle: () => void }) {
  return (
    <button
      className="sound"
      data-sound-toggle
      aria-pressed={enabled}
      onClick={onToggle}
      title="Toggle interface sounds"
    >
      <span className="bars">
        {[6, 12, 19, 10, 16, 8, 12].map((n, i) => (
          <i key={i} style={{ height: n, animationDelay: -i * 0.15 + "s" }} />
        ))}
      </span>
      Sound {enabled ? "on" : "off"}
    </button>
  )
}

export default function Hero({
  change,
  sound,
  toggle,
}: {
  change: () => void
  sound: boolean
  toggle: () => void
}) {
  return (
    <section id="hero" tabIndex={-1} className="wrap hero" aria-label="Introduction">
      <div className="hero-grid">
        <div className="intro">
          <a href="#contact" className="availability">
            <i />
            {me.availability}
          </a>
          <div className="name">
            <h1>
              Saoud
              <br />
              Hussaini<span>.</span>
            </h1>
            <Star change={change} />
          </div>
          <p className="bio">
            I’m a <strong>software developer</strong> building web apps, AI tools and automations for
            everyday tasks.
          </p>
          <div className="hero-actions">
            <a href="#work" className="pill view-work">
              <LayoutGrid size={18} />
              View work
            </a>
            <span className="separator" />
            <Socials />
          </div>
        </div>
        <Portrait />
      </div>
      <div className="hero-base">
        <LocalTime />
        <a className="scroll-link" href="#work">
          <Mouse size={18} />
          Scroll to explore
        </a>
        <Sound enabled={sound} onToggle={toggle} />
      </div>
    </section>
  )
}
