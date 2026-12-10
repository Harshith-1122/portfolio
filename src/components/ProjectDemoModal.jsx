import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, Github, Play, CheckCircle2, Terminal, TrendingUp, HeartPulse, GraduationCap, Building2, FileSearch } from 'lucide-react'

function ResumeDemo() {
  const [resume, setResume] = useState('Python, Flask, React, JavaScript, MySQL, HTML, CSS, Git, REST API')
  const [jd, setJd] = useState('Looking for a Full Stack Developer skilled in Python, Flask, React, MySQL, Docker, and JavaScript.')
  const tokenize = (s) => [...new Set(s.toLowerCase().match(/[a-z0-9+#.]+/g) || [])].filter((w) => w.length > 1)
  const jdWords = tokenize(jd)
  const resSet = new Set(tokenize(resume))
  const matched = jdWords.filter((w) => resSet.has(w))
  const missing = jdWords.filter((w) => !resSet.has(w))
  const score = jdWords.length ? Math.round((matched.length / jdWords.length) * 100) : 0
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-xs text-slate-300">Resume Skills / Text
          <textarea rows={3} value={resume} onChange={(e) => setResume(e.target.value)} className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 p-2.5 text-xs text-white" />
        </label>
        <label className="text-xs text-slate-300">Job Description
          <textarea rows={3} value={jd} onChange={(e) => setJd(e.target.value)} className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 p-2.5 text-xs text-white" />
        </label>
      </div>
      <div className="glass flex items-center justify-between rounded-2xl p-4">
        <div className="flex items-center gap-2 text-sm text-white"><FileSearch size={18} className="text-cyan-300" /> Match Score</div>
        <span className="font-display text-2xl font-bold text-cyan-300">{score}%</span>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="glass rounded-xl p-3">
          <p className="text-xs font-semibold text-emerald-400">Matched ({matched.length})</p>
          <div className="mt-2 flex flex-wrap gap-1.5">{matched.slice(0, 12).map((w) => <span key={w} className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] text-emerald-200">{w}</span>)}</div>
        </div>
        <div className="glass rounded-xl p-3">
          <p className="text-xs font-semibold text-rose-400">Missing ({missing.length})</p>
          <div className="mt-2 flex flex-wrap gap-1.5">{missing.slice(0, 12).map((w) => <span key={w} className="rounded-full bg-rose-500/20 px-2.5 py-0.5 text-[11px] text-rose-200">{w}</span>)}</div>
        </div>
      </div>
    </div>
  )
}

function BookingDemo({ mode }) {
  const initial = mode === 'hostel'
    ? [
        { id: 'H-101', name: 'Block A · Single Room', price: '₹4,500/mo', booked: false },
        { id: 'H-204', name: 'Block B · Twin Sharing', price: '₹3,200/mo', booked: false },
        { id: 'H-308', name: 'Block C · 3-Bed Dorm', price: '₹2,400/mo', booked: true }
      ]
    : [
        { id: 'R-201', name: 'Deluxe King Suite', price: '₹3,800/night', booked: false },
        { id: 'R-305', name: 'Executive Twin Room', price: '₹2,900/night', booked: false },
        { id: 'R-402', name: 'Presidential Suite', price: '₹6,500/night', booked: true }
      ]
  const [rooms, setRooms] = useState(initial)
  const [filter, setFilter] = useState('all')
  const toggle = (id) => setRooms((rs) => rs.map((r) => (r.id === id ? { ...r, booked: !r.booked } : r)))
  const shown = rooms.filter((r) => filter === 'all' || (filter === 'open' ? !r.booked : r.booked))
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="flex items-center gap-2 text-xs text-slate-300"><Building2 size={16} className="text-cyan-300" /> {mode === 'hostel' ? 'Hostel Room Allocation' : 'Hotel Manager & Guest Booking'}</span>
        <div className="flex gap-1.5">
          {[['all', 'All'], ['open', 'Available'], ['booked', 'Booked']].map(([k, l]) => (
            <button key={k} onClick={() => setFilter(k)} className={`rounded-full px-3 py-1 text-xs ${filter === k ? 'bg-cyan-400 text-slate-950 font-semibold' : 'bg-white/5 text-slate-300'}`}>{l}</button>
          ))}
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {shown.map((r) => (
          <div key={r.id} className="glass flex flex-col justify-between rounded-2xl p-4">
            <div>
              <span className="text-xs text-cyan-300">{r.id}</span>
              <h4 className="mt-1 text-sm font-semibold text-white">{r.name}</h4>
              <p className="mt-1 text-xs text-slate-400">{r.price}</p>
            </div>
            <button onClick={() => toggle(r.id)} className={`mt-3 rounded-xl px-3 py-1.5 text-xs font-semibold ${r.booked ? 'bg-rose-500/20 text-rose-200' : 'bg-emerald-500/20 text-emerald-200'}`}>
              {r.booked ? 'Booked (Release)' : 'Book Now'}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

function GradeDemo() {
  const [rows, setRows] = useState([
    { name: 'Harshith', score: 92 },
    { name: 'Ananya', score: 88 },
    { name: 'Rohan', score: 79 }
  ])
  const [name, setName] = useState('')
  const [score, setScore] = useState('')
  const avg = rows.length ? (rows.reduce((a, b) => a + b.score, 0) / rows.length).toFixed(1) : '0'
  const add = (e) => {
    e.preventDefault()
    const n = Number(score)
    if (!name.trim() || Number.isNaN(n) || n < 0 || n > 100) return
    setRows((r) => [...r, { name: name.trim(), score: n }])
    setName(''); setScore('')
  }
  return (
    <div className="space-y-4">
      <form onSubmit={add} className="flex flex-wrap gap-2">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Student / Subject" className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-white" />
        <input type="number" min="0" max="100" value={score} onChange={(e) => setScore(e.target.value)} placeholder="Score (0-100)" className="w-28 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-white" />
        <button className="rounded-xl bg-cyan-400 px-4 py-2 text-xs font-semibold text-slate-950">Add Grade</button>
      </form>
      <div className="glass flex items-center justify-between rounded-xl px-4 py-2.5 text-xs">
        <span className="flex items-center gap-2 text-slate-300"><GraduationCap size={16} className="text-cyan-300" /> Class Average</span>
        <span className="font-bold text-cyan-300">{avg}%</span>
      </div>
      <div className="space-y-2">{rows.map((r, i) => (
        <div key={i} className="glass flex items-center justify-between rounded-xl px-4 py-2 text-xs">
          <span className="text-white">{r.name}</span>
          <span className="text-cyan-300 font-semibold">{r.score} / 100</span>
        </div>
      ))}</div>
    </div>
  )
}

function StockDemo() {
  const [cash, setCash] = useState(50000)
  const [shares, setShares] = useState(5)
  const [price, setPrice] = useState(1420)
  const tick = () => setPrice((p) => Math.max(800, p + Math.round((Math.random() - 0.45) * 90)))
  const buy = () => { if (cash >= price) { setCash((c) => c - price); setShares((s) => s + 1) } }
  const sell = () => { if (shares > 0) { setCash((c) => c + price); setShares((s) => s - 1) } }
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="glass rounded-xl p-3"><p className="text-[11px] text-slate-400">STOCK PRICE</p><p className="text-xl font-bold text-cyan-300">₹{price}</p></div>
        <div className="glass rounded-xl p-3"><p className="text-[11px] text-slate-400">SHARES HELD</p><p className="text-xl font-bold text-white">{shares}</p></div>
        <div className="glass rounded-xl p-3"><p className="text-[11px] text-slate-400">CASH BALANCE</p><p className="text-xl font-bold text-emerald-400">₹{cash.toLocaleString()}</p></div>
      </div>
      <div className="flex flex-wrap gap-2">
        <button onClick={buy} className="rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950">Buy 1 Share</button>
        <button onClick={sell} className="rounded-xl bg-rose-500 px-4 py-2 text-xs font-semibold text-white">Sell 1 Share</button>
        <button onClick={tick} className="glass inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs text-cyan-300"><TrendingUp size={14} /> Next Market Tick</button>
      </div>
    </div>
  )
}

function HealthDemo() {
  const [q, setQ] = useState('How can I improve daily hydration and sleep?')
  const [ans, setAns] = useState('Drink 2.5–3L of water spaced across the day and maintain a consistent 7–8 hour sleep schedule.')
  const presets = [
    ['Hydration & Sleep', 'Drink 2.5–3L of water spaced across the day and maintain a consistent 7–8 hour sleep schedule.'],
    ['Eye Strain Break', 'Follow the 20-20-20 rule during coding: every 20 minutes, look 20 feet away for 20 seconds.'],
    ['Stress Recovery', 'Take short walks, practice slow deep breathing (4-4-4), and avoid screens 30 minutes before bed.']
  ]
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">{presets.map(([label, reply]) => (
        <button key={label} onClick={() => { setQ(label); setAns(reply) }} className="glass rounded-full px-3 py-1 text-xs text-cyan-300 hover:bg-white/10">{label}</button>
      ))}</div>
      <div className="glass rounded-2xl p-4 space-y-2">
        <p className="flex items-center gap-2 text-xs text-slate-400"><HeartPulse size={15} className="text-violet-300" /> Prompt: <span className="text-white">{q}</span></p>
        <p className="rounded-xl bg-indigo-500/15 p-3 text-xs text-indigo-100">{ans}</p>
      </div>
    </div>
  )
}

function BashWatcherDemo() {
  const [created, setCreated] = useState(false)
  return (
    <div className="space-y-3">
      <div className="rounded-2xl border border-white/10 bg-[#050816] p-4 font-mono text-xs text-slate-300 space-y-1.5">
        <p className="text-cyan-300">$ ./watch_file.sh</p>
        <p>Waiting for &apos;data_output.txt&apos; to be created by another program...</p>
        {!created ? (
          <p className="animate-pulse text-amber-300">[while ! -f &quot;data_output.txt&quot;] sleeping 2s...</p>
        ) : (
          <>
            <p className="text-emerald-400">-&gt; File &apos;data_output.txt&apos; has been created successfully!</p>
            <p className="text-slate-400">--- Contents of the File ---</p>
            <p className="text-white">Pipeline completed at 10:30 AM · Status: OK</p>
          </>
        )}
      </div>
      <div className="flex gap-2">
        <button onClick={() => setCreated(true)} disabled={created} className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 disabled:opacity-40"><Play size={14} /> Create data_output.txt</button>
        <button onClick={() => setCreated(false)} className="glass rounded-xl px-4 py-2 text-xs text-slate-300">Reset Watcher</button>
      </div>
    </div>
  )
}

function DemoBody({ title }) {
  const t = title.toLowerCase()
  if (t.includes('resume')) return <ResumeDemo />
  if (t.includes('hostel')) return <BookingDemo mode="hostel" />
  if (t.includes('hotel')) return <BookingDemo mode="hotel" />
  if (t.includes('grade')) return <GradeDemo />
  if (t.includes('stock')) return <StockDemo />
  if (t.includes('health')) return <HealthDemo />
  return <BashWatcherDemo />
}

export default function ProjectDemoModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[85] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md">
          <motion.div initial={{ scale: 0.95, y: 12 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 12 }} className="glass w-full max-w-2xl overflow-hidden rounded-3xl border border-white/15 bg-[#070d20]/95 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-400"><CheckCircle2 size={13} /> Interactive Portfolio Demo</span>
                <h3 className="font-display text-lg font-bold text-white">{project.title}</h3>
              </div>
              <button onClick={onClose} aria-label="Close demo" className="glass rounded-full p-2 text-slate-300 hover:text-white"><X size={18} /></button>
            </div>
            <div className="p-5">
              <DemoBody title={project.title} />
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                <span className="flex items-center gap-1.5 text-[11px] text-slate-400"><Terminal size={13} /> Client-side preview for server/CLI project</span>
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="glass inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-cyan-300 hover:bg-white/10">
                    <Github size={14} /> View Full Source on GitHub
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
