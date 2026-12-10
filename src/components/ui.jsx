import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

export const Reveal = ({ children, delay = 0, className = '' }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 18 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.45, delay }}
  >
    {children}
  </motion.div>
)

export function Section({ id, title, children }) {
  return (
    <section id={id} className="relative mx-auto max-w-6xl px-5 py-8 sm:py-12" aria-labelledby={id + '-h'}>
      <Reveal><h2 id={id + '-h'} className="grad text-3xl font-bold md:text-5xl">{title}</h2></Reveal>
      <div className="mt-8 sm:mt-10">{children}</div>
    </section>
  )
}

export function Tilt({ children, className = '', max = 12 }) {
  const x = useMotionValue(0), y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 20 }), sy = useSpring(y, { stiffness: 200, damping: 20 })
  const rx = useTransform(sy, [-0.5, 0.5], [max, -max]), ry = useTransform(sx, [-0.5, 0.5], [-max, max])
  const move = (e) => { const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left) / r.width - 0.5); y.set((e.clientY - r.top) / r.height - 0.5) }
  return <motion.div onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0) }}
    style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }} className={className}>{children}</motion.div>
}

export function Magnetic({ children }) {
  const x = useMotionValue(0), y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 250, damping: 18 }), sy = useSpring(y, { stiffness: 250, damping: 18 })
  const move = (e) => { const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * 0.25); y.set((e.clientY - r.top - r.height / 2) * 0.25) }
  return <motion.div className="inline-block" style={{ x: sx, y: sy }} onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0) }}>{children}</motion.div>
}

export function Btn({ href, onClick, variant = 'solid', disabled, children, ...rest }) {
  const base = 'inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition '
  const styles = variant === 'solid'
    ? 'bg-gradient-to-r from-sky-500 via-indigo-500 to-violet-500 text-white shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/60'
    : 'glass text-slate-100 hover:border-cyan-400/60'
  const dis = disabled ? ' pointer-events-none opacity-40' : ''
  const props = { className: base + styles + dis, ...rest }
  return href
    ? <a href={disabled ? undefined : href} target={href.startsWith('#') || href.startsWith('/') ? undefined : '_blank'} rel="noopener noreferrer" aria-disabled={disabled} {...props}>{children}</a>
    : <button type={rest.type || 'button'} onClick={onClick} disabled={disabled} {...props}>{children}</button>
}
