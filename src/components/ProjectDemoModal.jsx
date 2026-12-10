import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { X, Github, Play, CheckCircle2, Terminal, TrendingUp, HeartPulse, GraduationCap, Building2, FileSearch, ExternalLink, Layers, Factory } from 'lucide-react'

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

function ManufacturingDemo() {
  const samples = [
    { id: 'inspection_001.png', label: 'Normal', prob: 0.12, conf: 0.88, sop: 'No defect detected' },
    { id: 'inspection_014.jpg', label: 'Defective', prob: 0.94, conf: 0.94, sop: 'Q-PLATE-01 & Q-PLATE-02 Containment' }
  ]
  const [role, setRole] = useState('engineer')
  const [idx, setIdx] = useState(1)
  const [incidentStatus, setIncidentStatus] = useState('Open (Pending Supervisor Review)')
  const [comment, setComment] = useState('')
  const cur = samples[idx]
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="flex items-center gap-2 text-xs text-slate-300"><Factory size={16} className="text-cyan-300" /> P-PLATE01 Inspection &amp; Incident Flow</span>
        <div className="flex gap-1.5">
          {['engineer', 'supervisor'].map((r) => (
            <button key={r} onClick={() => setRole(r)} className={`rounded-full px-3 py-1 text-xs capitalize ${role === r ? 'bg-cyan-400 font-semibold text-slate-950' : 'bg-white/5 text-slate-300'}`}>{r}</button>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {samples.map((s, i) => (
          <button key={s.id} onClick={() => setIdx(i)} className={`glass rounded-xl px-3 py-2 text-xs ${idx === i ? 'border border-cyan-400 text-cyan-200' : 'text-slate-300'}`}>Sample: {s.id}</button>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="glass rounded-xl p-3"><p className="text-[11px] text-slate-400">PREDICTED CLASS</p><p className={`text-lg font-bold ${cur.label === 'Defective' ? 'text-rose-400' : 'text-emerald-400'}`}>{cur.label}</p></div>
        <div className="glass rounded-xl p-3"><p className="text-[11px] text-slate-400">CONFIDENCE</p><p className="text-lg font-bold text-cyan-300">{cur.conf}</p></div>
        <div className="glass rounded-xl p-3"><p className="text-[11px] text-slate-400">SOP EVIDENCE</p><p className="text-xs font-semibold text-violet-200 mt-1">{cur.sop}</p></div>
      </div>
      {cur.label === 'Defective' && (
        <div className="glass space-y-2 rounded-2xl p-3.5 text-xs">
          <p className="text-slate-300">Quality Incident Status: <span className="font-semibold text-cyan-300">{incidentStatus}</span></p>
          {role === 'engineer' ? (
            <button onClick={() => setIncidentStatus('Submitted with Q-PLATE-01 & Q-PLATE-02 citations')} className="rounded-xl bg-violet-500 px-3.5 py-1.5 font-semibold text-white">Submit Quality Incident (Engineer)</button>
          ) : (
            <div className="flex flex-wrap gap-2">
              <input value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Supervisor review comment..." className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-white" />
              <button onClick={() => comment.trim() && setIncidentStatus(`Reviewed by Supervisor: "${comment.trim()}"`)} className="rounded-xl bg-emerald-500 px-3.5 py-1.5 font-semibold text-slate-950">Approve Review</button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function SimulationDemo({ title }) {
  const t = title.toLowerCase()
  if (t.includes('manufacturing') || t.includes('repual')) return <ManufacturingDemo />
  if (t.includes('resume')) return <ResumeDemo />
  if (t.includes('hostel')) return <BookingDemo mode="hostel" />
  if (t.includes('hotel')) return <BookingDemo mode="hotel" />
  if (t.includes('grade')) return <GradeDemo />
  if (t.includes('stock')) return <StockDemo />
  if (t.includes('health')) return <HealthDemo />
  return <BashWatcherDemo />
}

export default function ProjectDemoModal({ project, initialTab = 'demo', onClose }) {
  const [tab, setTab] = useState(initialTab)

  useEffect(() => {
    setTab(initialTab)
  }, [project, initialTab])

  useEffect(() => {
    if (!project) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [project, onClose])

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-6">
          <motion.div initial={{ scale: 0.95, y: 12 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 12 }} onClick={(e) => e.stopPropagation()} className="glass flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#070d20]/95 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-400">
                  <CheckCircle2 size={13} /> {project.demo ? 'Live Hosted Web Application' : 'Interactive Portfolio Demo'}
                </span>
                <h3 className="font-display text-lg font-bold text-white">{project.title}</h3>
              </div>
              <button onClick={onClose} aria-label="Close demo" className="glass rounded-full p-2 text-slate-300 hover:text-white"><X size={18} /></button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-5 py-2.5">
              <div className="flex gap-2">
                <button onClick={() => setTab('demo')} className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${tab === 'demo' ? 'bg-gradient-to-r from-sky-400 to-violet-500 text-slate-950' : 'bg-white/5 text-slate-300 hover:bg-white/10'}`}>
                  <Play size={13} /> Live Demo
                </button>
                <button onClick={() => setTab('how')} className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${tab === 'how' ? 'bg-gradient-to-r from-sky-400 to-violet-500 text-slate-950' : 'bg-white/5 text-slate-300 hover:bg-white/10'}`}>
                  <Layers size={13} /> How It Works
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-emerald-300 hover:bg-white/10">
                    <ExternalLink size={13} /> Open Fullscreen
                  </a>
                )}
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-cyan-300 hover:bg-white/10">
                    <Github size={13} /> Source Code
                  </a>
                )}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {tab === 'demo' ? (
                project.demo ? (
                  <div className="space-y-3">
                    <iframe src={project.demo} title={project.title + ' Live Demo'} className="h-[420px] w-full rounded-2xl border border-white/15 bg-white" />
                    <p className="text-[11px] text-slate-400">Running live from <span className="text-cyan-300">{project.demo}</span></p>
                  </div>
                ) : (
                  <SimulationDemo title={project.title} />
                )
              ) : (
                <div className="space-y-5">
                  <p className="text-sm text-slate-300">{project.overview}</p>
                  <div className="space-y-2.5">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-cyan-300">Architecture &amp; Workflow</h4>
                    {(project.howItWorks?.length ? project.howItWorks : project.features || []).map((step, idx) => (
                      <div key={idx} className="glass flex items-start gap-3 rounded-2xl p-3.5 text-sm text-slate-200">
                        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gradient-to-r from-sky-400 to-violet-500 text-xs font-bold text-slate-950">{idx + 1}</span>
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>
                  {project.tech?.length > 0 && (
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-violet-300">Tech Stack</h4>
                      <div className="mt-2 flex flex-wrap gap-2">{project.tech.map((t) => <span key={t} className="rounded-full bg-violet-500/15 px-3 py-1 text-xs text-violet-200">{t}</span>)}</div>
                    </div>
                  )}
                </div>
              )}

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-[11px] text-slate-400">
                <span className="flex items-center gap-1.5"><Terminal size={13} /> {project.demo ? 'Embedded live GitHub Pages deployment' : 'Interactive client-side preview (server/CLI source on GitHub)'}</span>
                <button onClick={() => setTab(tab === 'demo' ? 'how' : 'demo')} className="text-cyan-300 hover:underline">
                  {tab === 'demo' ? 'View How It Works →' : '← Back to Live Demo'}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  )
}
