import { useEffect, useRef } from 'react'
import { Stage } from '../components/Stage'
import { depositPanels, wealthProducts } from '../data/content'

function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const stars = Array.from({ length: 340 }, () => ({
      x: Math.random() * 2 - 1,
      y: Math.random() * 2 - 1,
      z: Math.random(),
      hue: Math.random(),
    }))
    let raf = 0
    const fit = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, parent.clientWidth * dpr)
      canvas.height = Math.max(1, parent.clientHeight * dpr)
    }
    fit()
    const observer = new ResizeObserver(fit)
    if (canvas.parentElement) observer.observe(canvas.parentElement)
    const draw = () => {
      const w = canvas.width
      const h = canvas.height
      ctx.fillStyle = '#050814'
      ctx.fillRect(0, 0, w, h)
      const nebula = ctx.createRadialGradient(w * 0.78, h * 0.12, 0, w * 0.78, h * 0.12, w * 0.42)
      nebula.addColorStop(0, 'rgba(40, 130, 230, 0.32)')
      nebula.addColorStop(1, 'rgba(40, 130, 230, 0)')
      ctx.fillStyle = nebula
      ctx.fillRect(0, 0, w, h)
      const pink = ctx.createRadialGradient(w * 0.12, h * 0.86, 0, w * 0.12, h * 0.86, w * 0.32)
      pink.addColorStop(0, 'rgba(255, 140, 190, 0.08)')
      pink.addColorStop(1, 'rgba(255, 140, 190, 0)')
      ctx.fillStyle = pink
      ctx.fillRect(0, 0, w, h)
      const cx = w / 2
      const cy = h / 2
      for (const star of stars) {
        star.z -= 0.0035
        if (star.z <= 0.02) {
          star.x = Math.random() * 2 - 1
          star.y = Math.random() * 2 - 1
          star.z = 1
          star.hue = Math.random()
        }
        const scale = 0.9 / star.z
        const px = cx + star.x * scale * cx
        const py = cy + star.y * scale * cy
        if (px < -20 || py < -20 || px > w + 20 || py > h + 20) continue
        const radius = Math.max(0.7, (1 - star.z) * 3.4)
        const alpha = 0.25 + (1 - star.z) * 0.75
        ctx.beginPath()
        ctx.fillStyle = star.hue > 0.97
          ? `rgba(255, 160, 190, ${alpha})`
          : star.hue > 0.93
            ? `rgba(190, 150, 255, ${alpha})`
            : `rgba(210, 236, 255, ${alpha})`
        ctx.arc(px, py, radius, 0, Math.PI * 2)
        ctx.fill()
      }
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
    }
  }, [])
  return <canvas ref={ref} className="starfield" aria-hidden />
}

const insure = '保障本息合计50万元以内全额偿付'

function RateTable({ title, rows }: { title: string; rows: { term: string; rate: string }[] }) {
  return (
    <section className="gold-table">
      <h3>{title}<em>{rows.length}</em></h3>
      <table>
        <thead>
          <tr><th>期限</th><th>年利率</th></tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={`${title}-${i}`}>
              <td>{r.term}</td>
              <td>{r.rate}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>{insure}</p>
    </section>
  )
}

export function ScreenA() {
  const [demand, term, agreement, notice, structured] = depositPanels

  return (
    <Stage tone="viz">
      <div className="bleed hall-bleed is-tech">
        <Starfield />
        <div className="bleed-wash is-soft" />
        <div className="hall-board">
          <header className="hall-head">
            <span>存款利率 · 自营理财</span>
            <h2>行内数据</h2>
          </header>
          <aside className="hall-col">
            <RateTable title={demand.title} rows={demand.rows} />
            <RateTable title={term.title} rows={term.rows} />
          </aside>
          <section className="hall-center">
            {wealthProducts.map((item) => (
              <article key={item.series} className="hall-product">
                <b>{item.series}</b>
                <p>{item.name}</p>
                <em>{item.tag}</em>
                <div>
                  {item.metrics.map((m) => (
                    <span key={m.k}><strong className="num">{m.v}</strong><i>{m.k}</i></span>
                  ))}
                </div>
              </article>
            ))}
          </section>
          <aside className="hall-col">
            <RateTable title={agreement.title} rows={agreement.rows} />
            <RateTable title={notice.title} rows={notice.rows} />
            <RateTable title={structured.title} rows={structured.rows} />
          </aside>
        </div>
      </div>
    </Stage>
  )
}
