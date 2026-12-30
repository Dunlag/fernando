import type { CSSProperties } from 'react'

/** Sticker QR to https://github.com/Dunlag (error level M). Regenerate the rows with `qrencode` if the address changes. */
const ROWS = `
1111111001110100101111111
1000001000110011101000001
1011101011010010101011101
1011101010000100001011101
1011101011001100101011101
1000001010101111101000001
1111111010101010101111111
0000000011000010000000000
1011111000100011001111100
1001110001001000100100010
0111001101010011000111011
0010100100111000111100001
1101001011011110011010111
1010010100100010010101010
1001001100111011011111011
1011100101010010001110001
1001001011111111111110100
0000000011101101100011000
1111111001100110101010111
1000001011110000100011011
1011101010001111111110100
1011101010010100011011111
1011101010000010000001101
1000001001001000100111001
1111111011001110001111111
`
  .trim()
  .split('\n')

const N = ROWS.length
const S = N + 4 // two modules of quiet zone on each side
const EYES = [
  [0, 0],
  [N - 7, 0],
  [0, N - 7],
]
const inEye = (x: number, y: number) => EYES.some(([ex, ey]) => x >= ex && x < ex + 7 && y >= ey && y < ey + 7)

export default function QrSticker() {
  return (
    <svg className="qr" viewBox={`-3 -3 ${S + 7} ${S + 7}`} preserveAspectRatio="xMinYMax meet" aria-hidden="true">
      <g transform={`rotate(-5 ${S / 2} ${S / 2})`}>
        <rect x="1.2" y="1.2" width={S} height={S} className="qr-shadow" />
        <rect width={S} height={S} className="qr-paper" strokeWidth=".35" />
        <rect x={S / 2 - 3.5} y="-1.1" width="7" height="2.2" className="qr-tape" transform={`rotate(4 ${S / 2} 0)`} />
        <g transform="translate(2 2)" className="qr-ink">
          {ROWS.flatMap((row, y) =>
            [...row].map(
              (bit, x) => bit === '1' && !inEye(x, y) && <circle key={`${x}-${y}`} cx={x + 0.5} cy={y + 0.5} r=".48" />,
            ),
          )}
          {EYES.map(([x, y]) => (
            <g key={`${x}-${y}`}>
              <rect x={x + 0.5} y={y + 0.5} width="6" height="6" rx="1.4" className="qr-eye" />
              <rect x={x + 2} y={y + 2} width="3" height="3" rx=".8" />
            </g>
          ))}
        </g>
        <rect className="qr-scan" width={S} height=".5" style={{ '--qr-s': `${S}px` } as CSSProperties} />
      </g>
    </svg>
  )
}
