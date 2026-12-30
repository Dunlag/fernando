/** Eight-step Web Audio sequencer: the audio clock schedules notes ahead, the UI follows. */
const FREQS = [220, 330, 440, 392, 262, 392, 330, 494]

let ctx: AudioContext | null = null
let timer = 0
let visuals: number[] = []

export function stopTape() {
  window.clearInterval(timer)
  visuals.forEach((id) => window.clearTimeout(id))
  visuals = []
  void ctx?.close()
  ctx = null
}

export function startTape(read: () => { steps: boolean[]; bpm: number }, onStep: (step: number) => void): boolean {
  if (!window.AudioContext) return false
  stopTape()
  const audio = new AudioContext()
  ctx = audio
  void audio.resume()
  let step = 0
  let next = audio.currentTime + 0.03

  const schedule = () => {
    const now = audio.currentTime
    if (next < now) next = now + 0.01
    while (next < now + 0.11) {
      const { steps, bpm } = read()
      if (steps[step]) {
        const osc = audio.createOscillator()
        const gain = audio.createGain()
        osc.frequency.setValueAtTime(FREQS[step], next)
        gain.gain.setValueAtTime(0, next)
        gain.gain.linearRampToValueAtTime(0.13, next + 0.012)
        gain.gain.exponentialRampToValueAtTime(0.0001, next + 0.25)
        osc.connect(gain).connect(audio.destination)
        osc.start(next)
        osc.stop(next + 0.26)
      }
      const shown = step
      visuals.push(window.setTimeout(() => ctx === audio && onStep(shown), Math.max(0, (next - now) * 1000)))
      step = (step + 1) % 8
      next += 30 / bpm
    }
  }
  schedule()
  timer = window.setInterval(schedule, 25)
  return true
}
