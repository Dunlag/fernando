/** Placeholder for the ASCII animations: phase 4 replaces this component with the approved ones. */
export default function AsciiSlot({ name }: { name: 'portrait' | 'transition' | 'intro' }) {
  return <span className="ascii-slot" data-ascii={name} aria-hidden="true" />
}
