/** 52 bars of |sin(u·f·π)·cos(u·1.35π)| */
export default function Waveform({ cycles, className, label }: { cycles: number; className: string; label?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 240 78"
      preserveAspectRatio={className === 'waveform' ? 'none' : undefined}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {Array.from({ length: 52 }, (_, i) => {
        const u = i / 51
        const h = 6 + 68 * Math.abs(Math.sin(u * cycles * Math.PI) * Math.cos(u * Math.PI * 1.35))
        return <rect key={i} x={4.62 * i} y={39 - h / 2} width="3" height={h} fill="currentColor" />
      })}
    </svg>
  )
}
