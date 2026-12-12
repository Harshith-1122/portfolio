import { lazy, Suspense, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Download, Mail, QrCode, Rocket } from 'lucide-react'
import { usePortfolio } from '../PortfolioContext'
import { Btn, Magnetic } from './ui'
import { Socials } from './Layout'
const Hero3D = lazy(() => import('./Hero3D'))

function useTyper(words) {
  const [t, setT] = useState(''), [i, setI] = useState(0), [del, setDel] = useState(false)
  useEffect(() => {
    const w = words[i % words.length]
    const id = setTimeout(() => {
      if (!del && t === w) return setDel(true)
      if (del && t === '') { setDel(false); return setI(i + 1) }
      setT(del ? w.slice(0, t.length - 1) : w.slice(0, t.length + 1))
    }, !del && t === w ? 1400 : del ? 35 : 80)
    return () => clearTimeout(id)
  }, [t, del, i, words])
  return t
}

export default function Hero({ onSelectFrame, onOpenQr }) {
  const { data: { profile } } = usePortfolio()
  const typed = useTyper(profile.roles?.length ? profile.roles : ['Full Stack Developer'])
  return (
    <section id="home" className="relative mx-auto grid min-h-[calc(100vh-10rem)] max-w-6xl items-center gap-6 px-5 py-6 md:grid-cols-2">
      <div>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-slate-400">Hi, I'm</motion.p>
        <h1 className="mt-1 text-4xl font-bold text-white sm:text-6xl">{profile.name}</h1>
        <p className="mt-3 h-8 font-display text-xl text-cyan-300 sm:text-2xl" aria-live="off">{typed}<span className="animate-pulse">|</span></p>
        <h2 className="grad mt-6 text-2xl font-bold sm:text-3xl">Building Digital Experiences Through Code &amp; Creativity.</h2>
        <p className="mt-4 max-w-lg leading-relaxed">I'm a passionate Full Stack Developer who loves building innovative web applications, solving real-world problems, and transforming ideas into meaningful digital experiences.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Magnetic><Btn onClick={() => onSelectFrame?.(3)}><Rocket size={16} />Explore My Work</Btn></Magnetic>
          <Magnetic><Btn href={profile.resume} variant="glass" download><Download size={16} />Download My Resume</Btn></Magnetic>
          <Magnetic><Btn onClick={() => onOpenQr?.('resume')} variant="glass"><QrCode size={16} />Resume QR</Btn></Magnetic>
          <Magnetic><Btn onClick={() => onSelectFrame?.(6)} variant="glass"><Mail size={16} />Contact Me</Btn></Magnetic>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Socials />
          <button
            onClick={() => onSelectFrame?.(1)}
            className="glass inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold text-cyan-300 transition hover:bg-white/10"
          >
            Start Presentation <ArrowRight size={14} />
          </button>
        </div>
      </div>
      <div className="relative h-[340px] sm:h-[460px]" aria-hidden="true">
        <Suspense fallback={<div className="grid h-full place-items-center text-slate-500">Loading 3D…</div>}><Hero3D /></Suspense>
        <pre className="glass absolute bottom-4 left-0 hidden rounded-xl p-3 text-[11px] leading-5 text-cyan-200 sm:block">{`@app.route("/book")\ndef book_room():\n    return "Hello, world"`}</pre>
      </div>
    </section>
  )
}
