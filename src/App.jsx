import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Loader, Navbar, FrameBar, frames } from './components/Layout'
import Particles from './components/Particles'
import Hero from './components/Hero'
import { About, Skills, Projects, Education, Achievements, Contact } from './components/Sections'
import Dashboard from './components/Dashboard'
import QrModal from './components/QrModal'
import { PortfolioProvider, usePortfolio } from './PortfolioContext'

function PortfolioShell() {
  const [done, setDone] = useState(false)
  const [dashOpen, setDashOpen] = useState(false)
  const [qrState, setQrState] = useState(() => {
    const p = new URLSearchParams(window.location.search)
    const qrParam = (p.get('qr') || '').toLowerCase()
    if (qrParam === 'portfolio' || p.get('portfolio') === '1') return { open: true, mode: 'portfolio' }
    if (qrParam === 'resume' || qrParam === 'cv' || p.get('resume') === '1' || p.get('cv') === '1') return { open: true, mode: 'resume' }
    return { open: false, mode: 'resume' }
  })
  const [[frameIdx, dir], setFrame] = useState([0, 1])
  const { data: { profile } } = usePortfolio()

  const openQr = useCallback((mode = 'resume') => setQrState({ open: true, mode }), [])
  const closeQr = useCallback(() => setQrState((prev) => ({ ...prev, open: false })), [])

  useEffect(() => { const t = setTimeout(() => setDone(true), 1600); return () => clearTimeout(t) }, [])

  const selectFrame = useCallback((next) => {
    setFrame(([cur]) => {
      const clamped = Math.max(0, Math.min(frames.length - 1, next))
      if (clamped === cur) return [cur, 1]
      return [clamped, clamped > cur ? 1 : -1]
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (dashOpen || qrState.open) return
      const tag = e.target?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || e.target?.isContentEditable) return
      if (e.key === 'ArrowRight') selectFrame(frameIdx + 1)
      if (e.key === 'ArrowLeft') selectFrame(frameIdx - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [dashOpen, qrState.open, frameIdx, selectFrame])

  const renderFrame = () => {
    switch (frameIdx) {
      case 0: return <Hero onSelectFrame={selectFrame} onOpenQr={openQr} />
      case 1: return <About />
      case 2: return <Skills />
      case 3: return <Projects />
      case 4: return <Education />
      case 5: return <Achievements />
      case 6: return <Contact />
      default: return <Hero onSelectFrame={selectFrame} onOpenQr={openQr} />
    }
  }

  return (
    <>
      <Loader done={done} />
      <Particles />
      <Navbar activeIndex={frameIdx} onSelectFrame={selectFrame} onOpenDashboard={() => setDashOpen(true)} onOpenQr={() => openQr('resume')} />
      <main className="min-h-screen pt-20 pb-24">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={frames[frameIdx].id}
            custom={dir}
            initial={{ opacity: 0, x: dir > 0 ? 36 : -36 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir > 0 ? -36 : 36 }}
            transition={{ duration: 0.32, ease: 'easeOut' }}
          >
            {renderFrame()}
          </motion.div>
        </AnimatePresence>
      </main>
      <footer className="border-t border-white/10 pb-20 pt-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {profile.name}. Built with React, Three.js and Flask.
      </footer>
      <FrameBar activeIndex={frameIdx} onSelectFrame={selectFrame} />
      <Dashboard open={dashOpen} onClose={() => setDashOpen(false)} />
      <QrModal open={qrState.open} initialMode={qrState.mode} onClose={closeQr} />
    </>
  )
}

export default function App() {
  return (
    <PortfolioProvider>
      <PortfolioShell />
    </PortfolioProvider>
  )
}
