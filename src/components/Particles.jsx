import { useEffect, useRef } from 'react'
export default function Particles() {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current, ctx = c.getContext('2d')
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let w, h, raf
    const n = innerWidth < 768 ? 28 : 60
    const ps = Array.from({ length: n }, () => ({ x: Math.random(), y: Math.random(), vx: (Math.random() - 0.5) * 2e-4, vy: (Math.random() - 0.5) * 2e-4 }))
    const size = () => { w = c.width = innerWidth; h = c.height = innerHeight }
    size(); addEventListener('resize', size)
    const tick = () => {
      ctx.clearRect(0, 0, w, h)
      ps.forEach((p, i) => {
        p.x = (p.x + p.vx + 1) % 1; p.y = (p.y + p.vy + 1) % 1
        ctx.fillStyle = 'rgba(125,211,252,.7)'; ctx.fillRect(p.x * w, p.y * h, 1.8, 1.8)
        for (let j = i + 1; j < n; j++) {
          const q = ps[j], d = Math.hypot((p.x - q.x) * w, (p.y - q.y) * h)
          if (d < 110) { ctx.strokeStyle = `rgba(129,140,248,${0.18 * (1 - d / 110)})`; ctx.beginPath(); ctx.moveTo(p.x * w, p.y * h); ctx.lineTo(q.x * w, q.y * h); ctx.stroke() }
        }
      })
      raf = requestAnimationFrame(tick)
    }
    tick()
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', size) }
  }, [])
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10" />
}
