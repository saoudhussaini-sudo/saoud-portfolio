import { useState, useRef, useEffect } from "react"
import { Play, Pause, Shuffle, RotateCcw, Trash2 } from "lucide-react"
import { unlockAudio } from "../lib/sound"

const tracks = ["Kick", "Snare", "Hi-hat", "Tone"]
const initial = [
  [1, 0, 0, 0, 1, 0, 0, 1],
  [0, 0, 1, 0, 0, 0, 1, 0],
  [1, 1, 0, 1, 1, 1, 0, 1],
  [1, 0, 0, 1, 0, 1, 0, 0],
]
const notes = [220, 261.63, 329.63, 392, 440, 392, 329.63, 293.66]

function hit(audio: AudioContext, track: number, step: number, time: number) {
  const gain = audio.createGain()
  const duration = [0.32, 0.16, 0.06, 0.27][track]
  const level = [0.34, 0.17, 0.082, 0.12][track]
  gain.gain.setValueAtTime(0.0001, time)
  gain.gain.exponentialRampToValueAtTime(level, time + 0.003)
  gain.gain.exponentialRampToValueAtTime(0.0001, time + duration)
  gain.connect(audio.destination)
  if (track === 0 || track === 3) {
    const osc = audio.createOscillator()
    osc.type = track === 0 ? "sine" : "triangle"
    osc.frequency.setValueAtTime(track === 0 ? 150 : notes[step], time)
    if (track === 0) osc.frequency.exponentialRampToValueAtTime(42, time + 0.12)
    osc.connect(gain)
    osc.start(time)
    osc.stop(time + duration)
  } else {
    const noise = audio.createBuffer(1, Math.ceil(audio.sampleRate * duration), audio.sampleRate)
    const values = noise.getChannelData(0)
    for (let i = 0; i < values.length; i++) values[i] = Math.random() * 2 - 1
    const source = audio.createBufferSource(),
      filter = audio.createBiquadFilter()
    source.buffer = noise
    filter.type = track === 1 ? "bandpass" : "highpass"
    filter.frequency.value = track === 1 ? 1650 : 6200
    source.connect(filter).connect(gain)
    source.start(time)
  }
}

export default function Sequencer() {
  const [grid, setGrid] = useState(initial)
  const [tempo, setTempo] = useState(114)
  const [playing, setPlaying] = useState(false)
  const [step, setStep] = useState(-1)
  const [error, report] = useState("")
  const audio = useRef<AudioContext | null>(null)
  const pattern = useRef(grid),
    speed = useRef(tempo)
  useEffect(() => {
    pattern.current = grid
  }, [grid])
  useEffect(() => {
    speed.current = tempo
  }, [tempo])

  useEffect(() => {
    const ctx = audio.current
    if (!playing || !ctx) {
      setStep(-1)
      return
    }
    let col = 0,
      time = ctx.currentTime + 0.03,
      show = 0
    // Schedule shortly ahead on the audio clock so layout changes cannot shift the beat.
    function schedule() {
      if (!ctx || ctx.state !== "running") return
      if (time < ctx.currentTime - 0.04) time = ctx.currentTime
      if (time > ctx.currentTime + 0.08) return
      const idx = col
      pattern.current.forEach((row, i) => {
        if (row[idx]) hit(ctx, i, idx, time)
      })
      show = window.setTimeout(() => setStep(idx), Math.max(0, time - ctx.currentTime) * 1000)
      time += 30 / speed.current
      col = (col + 1) % 8
    }
    const hide = () => {
      if (document.hidden) setPlaying(false)
    }
    document.addEventListener("visibilitychange", hide)
    schedule()
    const timer = setInterval(schedule, 22)
    return () => {
      clearInterval(timer)
      clearTimeout(show)
      document.removeEventListener("visibilitychange", hide)
    }
  }, [playing])

  function toggle(row: number, col: number) {
    setGrid(grid.map((r, i) => (i === row ? r.map((v, j) => (j === col ? 1 - v : v)) : r)))
    if (!grid[row][col] && !playing)
      unlockAudio()
        .then((a) => hit(a, row, col, a.currentTime))
        .catch(() => report("Audio is unavailable in this browser."))
  }
  async function play() {
    if (playing) {
      setPlaying(false)
      return
    }
    try {
      audio.current = await unlockAudio()
      report("")
      setPlaying(true)
    } catch {
      report("Please enable audio in your browser to play this loop.")
    }
  }

  return (
    <div className="experiment sequencer">
      <div className="drums">
        {tracks.map((track, i) => (
          <div key={track} className="track">
            <span>{track}</span>
            {grid[i].map((v, j) => (
              <button
                key={j}
                aria-label={track + " step " + (j + 1)}
                aria-pressed={!!v}
                className={j === step ? "lit" : ""}
                onClick={() => toggle(i, j)}
              />
            ))}
          </div>
        ))}
        <div className="track counts">
          <span />
          {grid[0].map((_, j) => (
            <span key={j} className={j === step ? "lit" : ""}>
              {j + 1}
            </span>
          ))}
        </div>
      </div>
      <div className="control-row">
        <button className="pill small" onClick={play}>
          {playing ? (
            <>
              <Pause size={17} />
              Pause
            </>
          ) : (
            <>
              <Play size={17} />
              Play
            </>
          )}
        </button>
        <label className="tempo">
          <input
            aria-label="Tempo"
            type="range"
            min="65"
            max="175"
            value={tempo}
            onChange={(e) => setTempo(+e.target.value)}
          />
          <span>{tempo} BPM</span>
        </label>
        <div className="experiment-buttons">
          <button
            className="pill outline small"
            onClick={() =>
              setGrid(grid.map((r, i) => r.map(() => +(Math.random() < (i === 2 ? 0.65 : 0.36)))))
            }
          >
            <Shuffle size={16} />
            Shuffle
          </button>
          <button
            className="icon-btn"
            title="Clear steps"
            aria-label="Clear steps"
            onClick={() => {
              setPlaying(false)
              setGrid(grid.map((r) => r.map(() => 0)))
            }}
          >
            <Trash2 size={19} />
          </button>
          <button
            className="icon-btn"
            title="Reset beat"
            aria-label="Reset beat"
            onClick={() => {
              setGrid(initial)
              setTempo(114)
              setPlaying(false)
            }}
          >
            <RotateCcw size={19} />
          </button>
        </div>
      </div>
      {error && <p role="alert">{error}</p>}
    </div>
  )
}
