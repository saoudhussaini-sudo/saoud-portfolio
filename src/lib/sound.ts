// Sound is opt-in. All interaction sounds are synthesized locally.
let context: AudioContext | undefined
export async function unlockAudio() {
  if (!window.AudioContext) throw new Error("No Web Audio support")
  context ??= new AudioContext()
  if (context.state === "suspended") await context.resume()
  return context
}

export async function tick(high = false) {
  try {
    const audio = await unlockAudio()
    const oscillator = audio.createOscillator(),
      out = audio.createGain()
    const t = audio.currentTime
    oscillator.frequency.setValueAtTime(high ? 960 : 520, t)
    oscillator.frequency.exponentialRampToValueAtTime(high ? 1220 : 360, t + 0.065)
    out.gain.setValueAtTime(0.0001, t)
    out.gain.exponentialRampToValueAtTime(0.054, t + 0.006)
    out.gain.exponentialRampToValueAtTime(0.0001, t + 0.12)
    oscillator.connect(out).connect(audio.destination)
    oscillator.start(t)
    oscillator.stop(t + 0.13)
  } catch {
    /* No sounds on devices without a Web Audio implementation. */
  }
}
