import { useEffect, useRef, useState, type RefObject } from "react"
import {
  AudioLines,
  Dices,
  Download,
  PenTool,
  RotateCcw,
  Sparkles,
  Trash2,
  Type,
  Undo2,
} from "lucide-react"
import Sequencer from "./Sequencer"
import "../playground.css"

const experiments = [
  {
    id: "type",
    name: "Particle type",
    icon: Type,
    help: "Type a word, then brush through the letters to scatter them.",
  },
  {
    id: "ink",
    name: "Mirror ink",
    icon: PenTool,
    help: "Draw on the canvas. Every stroke is mirrored around the centre.",
  },
  {
    id: "beats",
    name: "Beat maker",
    icon: AudioLines,
    help: "Switch steps on or off, set the tempo and press play to hear your loop.",
  },
]
const palette = [
  ["Tangerine", "#ff682d"],
  ["Mint", "#57e6ac"],
  ["Iris", "#aa95ff"],
  ["Pearl", "#f8f5ea"],
]
type Point = { x: number; y: number }
type Particle = Point & { vx: number; vy: number; home: Point; size: number; light: number }
type Stroke = { points: Point[]; hue: string; copies: number }
const width = 1440,
  height = 552
const blank = (ctx: CanvasRenderingContext2D) => {
  const { width: w, height: h } = ctx.canvas
  ctx.fillStyle = "#101011"
  ctx.fillRect(0, 0, w, h)
  ctx.fillStyle = "#2b2b2c"
  for (let y = 16; y < h; y += 32) for (let x = 16; x < w; x += 32) ctx.fillRect(x, y, 1.8, 1.8)
}
function getPoint(event: React.PointerEvent<HTMLCanvasElement>) {
  const { left, top, width: w, height: h } = event.currentTarget.getBoundingClientRect()
  const canvas = event.currentTarget
  const scale = Math.min(w / canvas.width, h / canvas.height)
  return {
    x: canvas.width / 2 + (event.clientX - left - w / 2) / scale,
    y: canvas.height / 2 + (event.clientY - top - h / 2) / scale,
  }
}

function Colors({ color, pick }: { color: string; pick: (v: string) => void }) {
  return (
    <div className="colors" role="group" aria-label="Ink color">
      {palette.map(([name, hex]) => (
        <button
          key={hex}
          title={name}
          aria-label={name}
          aria-pressed={color === hex}
          onClick={() => pick(hex)}
        >
          <span style={{ background: hex }} />
        </button>
      ))}
    </div>
  )
}
function Save({ canvas, name }: { canvas: RefObject<HTMLCanvasElement | null>; name: string }) {
  function save() {
    canvas.current?.toBlob((blob) => {
      if (!blob) return
      const url = URL.createObjectURL(blob)
      const link = document.createElement("a")
      link.href = url
      link.download = "saoud-" + name + ".png"
      link.click()
      setTimeout(() => URL.revokeObjectURL(url), 2500)
    })
  }
  return (
    <button className="pill small" onClick={save}>
      <Download size={17} />
      Save PNG
    </button>
  )
}

function makeParticles(text: string, w: number, h: number): Particle[] {
  const stencil = document.createElement("canvas")
  stencil.width = w
  stencil.height = h
  const ctx = stencil.getContext("2d", { willReadFrequently: true })!
  const label = text.trim().toUpperCase() || "SAOUD"
  const font = (size: number) => "850 " + size + "px Inter, sans-serif"
  ctx.font = font(300)
  const size = Math.min(h * 0.83, (300 * w * 0.86) / ctx.measureText(label).width)
  ctx.font = font(size)
  ctx.textAlign = "center"
  const metrics = ctx.measureText(label)
  ctx.fillText(
    label,
    w / 2,
    (h + metrics.actualBoundingBoxAscent - metrics.actualBoundingBoxDescent) / 2,
  )
  const data = ctx.getImageData(0, 0, w, h).data
  const particles: Particle[] = []
  const step = size < 185 ? 4 : 6
  for (let y = 0; y < h; y += step)
    for (let x = 0; x < w; x += step) {
      if (data[4 * (y * w + x) + 3] < 90) continue
      const home = { x: x + (Math.random() - 0.5) * 1.1, y: y + (Math.random() - 0.5) * 1.1 }
      particles.push({
        ...home,
        vx: 0,
        vy: 0,
        home,
        light: Math.random(),
        size: step * (0.5 + Math.random() * 0.32),
      })
    }
  return particles
}
function ParticleType() {
  const [word, write] = useState("Saoud")
  const [color, pick] = useState(palette[0][1])
  const canvas = useRef<HTMLCanvasElement>(null)
  const pointer = useRef<Point | null>(null)
  const pulse = useRef(() => {})
  const hue = useRef(color)
  const redraw = useRef(() => {})
  useEffect(() => {
    hue.current = color
    redraw.current()
  }, [color])
  useEffect(() => {
    const ctx = canvas.current!.getContext("2d")!
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches
    let particles: Particle[] = []
    let handle = 0,
      live = true,
      energy = 0
    const scatter = () => {
      for (const p of particles) {
        const a = Math.random() * 2 * Math.PI,
          s = 5 + Math.random() * (reduced ? 5 : 57)
        p.vx = Math.cos(a) * s
        p.vy = Math.sin(a) * s
      }
      energy = 1
      wake()
    }
    const layer = document.createElement("canvas")
    layer.width = width
    layer.height = height
    const layerCtx = layer.getContext("2d")!
    blank(layerCtx)
    // Quiet star field behind the type. It is redrawn only when the word changes.
    for (let i = 0; i < 560; i++) {
      layerCtx.fillStyle = "rgba(255,255,255," + Math.random() * 0.32 + ")"
      layerCtx.fillRect(Math.random() * width, Math.random() * height, Math.random() * 3, 2)
    }
    function draw() {
      handle = 0
      ctx.drawImage(layer, 0, 0)
      const pt = pointer.current
      let moving = false
      for (const p of particles) {
        p.vx += (p.home.x - p.x) * 0.058
        p.vy += (p.home.y - p.y) * 0.058
        if (pt) {
          const dx = p.x - pt.x,
            dy = p.y - pt.y,
            d2 = dx * dx + dy * dy
          if (d2 < 16800) {
            const d = Math.sqrt(d2) || 0.2,
              force = (1 - d / 130) * (reduced ? 4 : 14)
            p.vx += (dx / d) * force
            p.vy += (dy / d) * force
          }
        }
        p.vx *= 0.84
        p.vy *= 0.84
        p.x += p.vx
        p.y += p.vy
        if (Math.abs(p.vx) + Math.abs(p.vy) > 0.05) moving = true
        const v = Math.abs(p.x - p.home.x) + Math.abs(p.y - p.home.y)
        ctx.fillStyle = p.light > 0.97 || v > 85 ? "#fcf5e6" : hue.current
        ctx.globalAlpha = Math.min(1, 0.64 + p.light * 0.52 + energy)
        ctx.fillRect(p.x, p.y, p.size, p.size)
      }
      ctx.globalAlpha = 1
      energy *= 0.88
      if (moving || energy > 0.02) wake()
    }
    function wake() {
      if (!handle && live) handle = requestAnimationFrame(draw)
    }
    pulse.current = scatter
    const el = canvas.current!
    el.addEventListener("pointermove", wake)
    el.addEventListener("pointerdown", wake)

    redraw.current = wake
    draw()
    document.fonts.ready.then(() => {
      if (live) {
        particles = makeParticles(word, width, height)
        if (!reduced) {
          for (const p of particles) {
            p.vx = (Math.random() - 0.5) * 14
            p.vy = (Math.random() - 0.5) * 14
          }
        }
        wake()
      }
    })
    return () => {
      live = false
      cancelAnimationFrame(handle)
      el.removeEventListener("pointermove", wake)
      el.removeEventListener("pointerdown", wake)

      redraw.current = () => {}
    }
  }, [word])
  return (
    <div className="experiment">
      <canvas
        width={width}
        height={height}
        ref={canvas}
        aria-label={"Interactive particle lettering of " + (word.trim() || "Saoud")}
        onPointerMove={(e) => {
          pointer.current = getPoint(e)
        }}
        onPointerDown={(e) => {
          pointer.current = getPoint(e)
          pulse.current()
        }}
        onPointerUp={(e) => {
          if (e.pointerType !== "mouse") {
            pointer.current = null
            redraw.current()
          }
        }}
        onPointerLeave={() => {
          pointer.current = null
          redraw.current()
        }}
        onPointerCancel={() => {
          pointer.current = null
          redraw.current()
        }}
      />
      <div className="control-row">
        <label className="type-input">
          Text
          <input
            aria-label="Particle text"
            maxLength={12}
            value={word}
            onChange={(e) => write(e.target.value)}
            placeholder="Saoud"
            onFocus={(e) => e.target.select()}
          />
        </label>
        <Colors color={color} pick={pick} />
        <div className="experiment-buttons">
          <button className="pill outline small" onClick={() => pulse.current()}>
            <Sparkles size={16} />
            Scatter
          </button>
          <Save canvas={canvas} name="particles" />
        </div>
      </div>
    </div>
  )
}

function sampleInk(n = 8): Stroke[] {
  const lines: Stroke[] = []
  for (let i = 0; i < 18; i++) {
    const points = []
    for (let j = 0; j <= 110; j++) {
      const t = j / 110
      const r = 42 + 186 * Math.sin(Math.PI * t) - i * 2.75
      const angle = 0.83 * t + i * 0.012 + Math.sin(Math.PI * t * 0.94) * 0.47
      points.push({ x: Math.cos(angle) * r, y: Math.sin(angle) * r })
    }
    lines.push({ points, hue: i % 6 === 0 ? "#ffdfbe" : "#ff682d", copies: n })
  }
  return lines
}
function strokePath(ctx: CanvasRenderingContext2D, stroke: Stroke, lineWidth: number) {
  const { points, hue, copies } = stroke
  if (!points.length) return
  ctx.save()
  ctx.translate(ctx.canvas.width / 2, ctx.canvas.height / 2)
  ctx.lineCap = "round"
  ctx.lineJoin = "round"
  ctx.lineWidth = lineWidth
  ctx.strokeStyle = hue
  ctx.beginPath()
  for (let i = 0; i < copies; i++) {
    ctx.rotate((2 * Math.PI) / copies)
    for (const side of [-1, 1]) {
      ctx.moveTo(side * points[0].x, points[0].y)
      if (points.length === 1) ctx.lineTo(side * points[0].x + 0.1, points[0].y + 0.1)
      for (const pt of points) ctx.lineTo(side * pt.x, pt.y)
    }
  }
  ctx.stroke()
  ctx.restore()
}
function MirrorInk() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [color, pick] = useState(palette[0][1])
  const [copies, setCopies] = useState(8)
  const [strokes, setStrokes] = useState<Stroke[]>([])
  const [demo, sample] = useState(true)
  const drawing = useRef<Stroke | null>(null)
  const pen = useRef<number | null>(null)
  const [narrow, setNarrow] = useState(() => window.innerWidth < 740)
  useEffect(() => {
    const resize = () => setNarrow(window.innerWidth < 740)
    window.addEventListener("resize", resize)
    return () => window.removeEventListener("resize", resize)
  }, [])
  useEffect(() => {
    const ctx = canvas.current!.getContext("2d")!
    blank(ctx)
    if (demo) sampleInk(copies).forEach((s) => strokePath(ctx, s, 1.1))
    else strokes.forEach((s) => strokePath(ctx, s, 3.7))
    if (drawing.current) strokePath(ctx, drawing.current, 3.7)
  }, [strokes, demo, narrow, copies])
  function draw(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!drawing.current || pen.current !== e.pointerId) return
    const point = getPoint(e)
    point.x -= e.currentTarget.width / 2
    point.y -= e.currentTarget.height / 2
    const ctx = e.currentTarget.getContext("2d")!
    const points = drawing.current.points
    const last = points.at(-1)
    if (last && Math.hypot(last.x - point.x, last.y - point.y) < 1.5) return
    points.push(point)
    strokePath(ctx, { ...drawing.current, points: points.slice(-2) }, 3.7)
  }
  function finish(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!drawing.current || pen.current !== e.pointerId) return
    const stroke = drawing.current
    setStrokes((prev) => [...prev, stroke])
    drawing.current = null
    pen.current = null
  }
  return (
    <div className="experiment">
      <canvas
        width={narrow ? height : width}
        height={height}
        ref={canvas}
        aria-label="Drag to make a symmetrical ink drawing"
        onPointerDown={(e) => {
          if (pen.current !== null || e.button !== 0) return
          e.currentTarget.setPointerCapture(e.pointerId)
          pen.current = e.pointerId
          if (demo) {
            sample(false)
            blank(e.currentTarget.getContext("2d")!)
          }
          drawing.current = { hue: color, copies, points: [] }
          draw(e)
        }}
        onPointerMove={draw}
        onPointerCancel={finish}
        onPointerUp={finish}
        onLostPointerCapture={finish}
      />
      <div className="control-row">
        <label className="select-control">
          <select
            aria-label="Number of reflections"
            value={copies}
            onChange={(e) => setCopies(Number(e.target.value))}
          >
            {[2, 4, 6, 8, 10, 12].map((n) => (
              <option key={n} value={n}>
                {n} folds
              </option>
            ))}
          </select>
        </label>
        <Colors color={color} pick={pick} />
        <div className="experiment-buttons">
          <button
            className="icon-btn"
            disabled={!strokes.length}
            onClick={() => setStrokes(strokes.slice(0, -1))}
            title="Undo"
            aria-label="Undo"
          >
            <Undo2 size={19} />
          </button>
          <button
            className="icon-btn"
            onClick={() => {
              sample(false)
              setStrokes([])
            }}
            title="Clear canvas"
            aria-label="Clear canvas"
          >
            <Trash2 size={19} />
          </button>
          <button
            className="icon-btn"
            onClick={() => {
              sample(true)
              setStrokes([])
              setCopies(8)
              pick(palette[0][1])
            }}
            title="Restore example"
            aria-label="Restore example"
          >
            <RotateCcw size={19} />
          </button>
          <Save canvas={canvas} name="mirror-ink" />
        </div>
      </div>
    </div>
  )
}

export default function Playground({ experiment }: { experiment?: string }) {
  const current = experiments.find((exp) => exp.id === experiment) || experiments[0]
  const next = experiments[(experiments.indexOf(current) + 1) % experiments.length]
  return (
    <section className="playground wrap">
      <div className="play-title">
        <h1>
          Playground<span className="title-dot">.</span>
        </h1>
        <a
          href={"#playground/" + next.id}
          className="icon-btn"
          data-tip="Next experiment"
          aria-label="Next experiment"
        >
          <Dices size={22} />
        </a>
      </div>
      <nav className="lab-tabs" aria-label="Experiments">
        {experiments.map(({ id, name, icon: Icon }) => (
          <a
            key={id}
            href={"#playground/" + id}
            aria-current={current.id === id ? "page" : undefined}
          >
            <Icon size={18} />
            {name}
          </a>
        ))}
      </nav>
      <p className="lead">{current.help}</p>
      {current.id === "type" ? (
        <ParticleType />
      ) : current.id === "ink" ? (
        <MirrorInk />
      ) : (
        <Sequencer />
      )}
    </section>
  )
}
