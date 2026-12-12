import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, ChevronLeft, ChevronRight, Github, Linkedin, Mail, LayoutDashboard, QrCode } from 'lucide-react'
import { usePortfolio } from '../PortfolioContext'

export const frames = [
  { id: 'home', label: 'Introduction', nav: 'Home' },
  { id: 'about', label: 'About & Hobbies', nav: 'About' },
  { id: 'skills', label: 'Technical Skills', nav: 'Skills' },
  { id: 'projects', label: 'Completed Projects', nav: 'Projects' },
  { id: 'education', label: 'Education', nav: 'Education' },
  { id: 'achievements', label: 'Achievements & Journey', nav: 'Achievements' },
  { id: 'contact', label: 'Contact', nav: 'Contact' }
]

export function Loader({ done }) {
  return (
    <AnimatePresence>
      {!done && (
        <motion.div exit={{ opacity: 0 }} transition={{ duration: 0.6 }} className="fixed inset-0 z-[100] grid place-items-center bg-[#050816]" role="status" aria-label="Loading">
          <div className="text-center">
            <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="grad font-display text-6xl font-bold">HG</motion.div>
            <p className="mt-3 text-sm text-slate-400">Harshith Gowda YS</p>
            <div className="mx-auto mt-5 h-0.5 w-40 overflow-hidden rounded bg-white/10"><motion.div className="h-full bg-gradient-to-r from-sky-400 to-violet-500" initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 1.4 }} /></div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function Navbar({ activeIndex, onSelectFrame, onOpenDashboard, onOpenQr }) {
  const [open, setOpen] = useState(false)
  const select = (idx) => {
    onSelectFrame(idx)
    setOpen(false)
  }
  return (
    <header className="glass fixed inset-x-0 top-0 z-50">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5" aria-label="Main">
        <button onClick={() => select(0)} className="grad font-display text-xl font-bold">HG.</button>
        <div className="hidden items-center gap-2 md:flex">
          <ul className="flex gap-1">
            {frames.map((f, idx) => (
              <li key={f.id}>
                <button
                  onClick={() => select(idx)}
                  className={`relative rounded-full px-3 py-1.5 text-sm transition hover:text-white ${activeIndex === idx ? 'text-white' : 'text-slate-300'}`}
                >
                  {activeIndex === idx && <motion.span layoutId="pill" className="absolute inset-0 -z-10 rounded-full bg-white/15" />}
                  {f.nav}
                </button>
              </li>
            ))}
          </ul>
          <button onClick={onOpenQr} className="glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-cyan-300 transition hover:bg-white/10">
            <QrCode size={14} /> CV QR
          </button>
          <button onClick={onOpenDashboard} className="glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-cyan-300 transition hover:bg-white/10">
            <LayoutDashboard size={14} /> Dashboard
          </button>
        </div>
        <div className="flex items-center gap-2 md:hidden">
          <button onClick={onOpenQr} aria-label="Open CV QR Code" className="glass rounded-full p-2 text-cyan-300"><QrCode size={16} /></button>
          <button onClick={onOpenDashboard} aria-label="Open Dashboard" className="glass rounded-full p-2 text-cyan-300"><LayoutDashboard size={16} /></button>
          <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="glass mx-4 mb-3 rounded-2xl p-3 md:hidden">
            {frames.map((f, idx) => (
              <li key={f.id}>
                <button onClick={() => select(idx)} className={`block w-full rounded-xl px-4 py-2.5 text-left text-sm hover:bg-white/10 ${activeIndex === idx ? 'bg-white/10 text-cyan-300' : ''}`}>
                  {idx + 1}. {f.label}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  )
}

export const Socials = () => {
  const { data: { profile } } = usePortfolio()
  return (
    <div className="flex gap-3">
      {[[Github, profile.github, 'GitHub'], [Linkedin, profile.linkedin, 'LinkedIn'], [Mail, 'mailto:' + profile.email, 'Email']].map(([I, h, n]) => (
        <a key={n} href={h} target={n === 'Email' ? undefined : '_blank'} rel="noopener noreferrer" aria-label={n} className="glass grid h-11 w-11 place-items-center rounded-full transition hover:-translate-y-1 hover:text-cyan-300"><I size={18} /></a>
      ))}
    </div>
  )
}

export function FrameBar({ activeIndex, onSelectFrame }) {
  const current = frames[activeIndex]
  const hasPrev = activeIndex > 0
  const hasNext = activeIndex < frames.length - 1
  return (
    <div className="fixed inset-x-0 bottom-4 z-40 flex justify-center px-4 pointer-events-none">
      <div className="glass pointer-events-auto flex items-center gap-3 rounded-full px-3 py-2 shadow-xl shadow-black/40">
        <button
          onClick={() => hasPrev && onSelectFrame(activeIndex - 1)}
          disabled={!hasPrev}
          aria-label="Previous frame"
          className="grid h-8 w-8 place-items-center rounded-full bg-white/5 text-slate-200 transition hover:bg-white/15 disabled:opacity-30"
        >
          <ChevronLeft size={16} />
        </button>

        <div className="flex items-center gap-1.5" role="tablist" aria-label="Portfolio frames">
          {frames.map((f, idx) => (
            <button
              key={f.id}
              onClick={() => onSelectFrame(idx)}
              aria-label={`Frame ${idx + 1}: ${f.label}`}
              title={`${idx + 1}. ${f.label}`}
              className={`h-2 rounded-full transition-all ${activeIndex === idx ? 'w-6 bg-gradient-to-r from-sky-400 to-violet-500' : 'w-2 bg-white/25 hover:bg-white/50'}`}
            />
          ))}
        </div>

        <span className="hidden text-xs font-medium text-slate-300 sm:inline">
          <span className="text-cyan-300">{activeIndex + 1}/{frames.length}</span> · {current.label}
        </span>

        <button
          onClick={() => hasNext && onSelectFrame(activeIndex + 1)}
          disabled={!hasNext}
          aria-label="Next frame"
          className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-r from-sky-500 to-violet-500 text-white transition hover:opacity-90 disabled:opacity-30"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  )
}
