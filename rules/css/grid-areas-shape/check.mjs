/*
 * css/grid-areas-shape: reports a grid-template-areas value whose rows have different lengths or whose named area
 * is not one filled rectangle. Values with var() or a preprocessor variable are skipped.
 */
export default {
  check(ctx) {
    for (const b of ctx.css())
      for (const d of b.decls) {
        if (d.prop !== 'grid-template-areas' || /var\(|[#$@]/.test(d.value)) continue
        const rows = [...d.value.matchAll(/"([^"]*)"|'([^']*)'/g)].map((m) => (m[1] ?? m[2]).trim().split(/\s+/))
        if (!rows.length) continue
        const odd = rows.findIndex((r) => r.length !== rows[0].length)
        if (odd > 0) {
          ctx.report(d, `Row ${odd + 1} has ${rows[odd].length} cells and row 1 has ${rows[0].length}, so the browser drops the whole declaration.`)
          continue
        }
        const box = new Map()
        rows.forEach((row, y) => {
          row.forEach((name, x) => {
            if (/^\.+$/.test(name)) return
            const a = box.get(name) || { x1: x, x2: x, y1: y, y2: y, n: 0 }
            box.set(name, { x1: Math.min(a.x1, x), x2: Math.max(a.x2, x), y1: a.y1, y2: y, n: a.n + 1 })
          })
        })
        for (const [name, a] of box)
          if ((a.x2 - a.x1 + 1) * (a.y2 - a.y1 + 1) !== a.n) {
            ctx.report(d, `The area "${name}" is not one rectangle, so the browser drops the whole declaration.`)
            break
          }
      }
  }
}
