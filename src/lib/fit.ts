/** Binary search of the biggest font size that fits each title or fact in its cell. */
export function fitText(root: HTMLElement) {
  const items = [...root.querySelectorAll<HTMLElement>('.fit-text')].flatMap((el) => {
    const cell = el.parentElement
    if (!cell?.clientHeight || !cell.clientWidth) return []
    return [{ el, lo: 6, hi: Math.min(155, cell.clientHeight * 0.74), maxH: cell.clientHeight * 0.93 }]
  })
  for (let step = 0; step < 9; step++) {
    for (const it of items) it.el.style.fontSize = `${(it.lo + it.hi) / 2}px`
    const fits = items.map((it) => it.el.scrollWidth <= it.el.clientWidth && it.el.scrollHeight <= it.maxH)
    items.forEach((it, i) => {
      const mid = (it.lo + it.hi) / 2
      if (fits[i]) it.lo = mid
      else it.hi = mid
    })
  }
  for (const it of items) it.el.style.fontSize = `${Math.floor(it.lo * 9.8) / 10}px`
}
