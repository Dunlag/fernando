import { create } from 'zustand'
import { startTape, stopTape } from './tape'

/** State of the live demos; it survives closing a panel. Audio never does. */
export const useDemo = create(() => ({
  steps: [true, false, true, true, false, false, true, false],
  bpm: 110,
  playing: false,
  step: -1,
  cycles: 3,
  damping: 5,
  jumps: 0,
  email: '',
  message: '',
}))

export function stop() {
  stopTape()
  useDemo.setState({ playing: false, step: -1 })
}

export function togglePlay() {
  if (useDemo.getState().playing) return stop()
  if (startTape(useDemo.getState, (step) => useDemo.setState({ step }))) useDemo.setState({ playing: true })
}
