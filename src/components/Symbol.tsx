const BODY =
  'M8 100C4 84 6 67 14 57C10 50 9 42 11 34L9 13L20 24C24 22 29 22 33 24L44 13L42 34C44 42 43 50 39 57C47 67 49 84 45 100Z'
const TAIL = 'M40 100C54 101 62 93 60 82C59 77 63 76 64 80C67 95 56 104 40 104Z'
/** left edge and size of each cat, standing on the same floor */
const CATS = [
  [0, 1],
  [60, 0.74],
  [106, 0.52],
]

/** Mark beside the name, three sitting cats: decorative, takes its colour from the text. */
export default function Symbol() {
  return (
    <svg className="brand-mark" viewBox="0 0 140 104" fill="currentColor" aria-hidden="true">
      {CATS.map(([x, s]) => (
        <g key={x} transform={`translate(${x} ${104 - 104 * s}) scale(${s})`}>
          <path d={BODY} />
          <path className="tail" d={TAIL} />
        </g>
      ))}
    </svg>
  )
}
