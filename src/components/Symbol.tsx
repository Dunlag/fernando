/** Mark beside the name: replace the drawing here; it is decorative and takes its colour from the text. */
export default function Symbol() {
  return (
    <svg className="brand-mark" viewBox="-50 -50 100 100" fill="currentColor" aria-hidden="true">
      <circle r="16" />
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d="M0 0V-50A50 50 0 0 1 12.1-48.5Z" transform={`rotate(${30 * i})`} />
      ))}
    </svg>
  )
}
