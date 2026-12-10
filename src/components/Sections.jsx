import { useState } from 'react'
import { Code2, Database, Layout, Server, BarChart3, Sparkles, Github, ExternalLink, GraduationCap, Award, Send, ImageIcon, Check, Heart, Play, Layers } from 'lucide-react'
import { usePortfolio } from '../PortfolioContext'
import { Section, Reveal, Tilt, Btn, Magnetic } from './ui'
import { Socials } from './Layout'
import ProjectDemoModal from './ProjectDemoModal'

export const About = () => {
  const { data: { profile, aboutPoints } } = usePortfolio()
  return (
    <Section id="about" title="A Little About Me">
      <div className="grid items-center gap-10 md:grid-cols-[320px_1fr]">
        <Tilt className="glass mx-auto w-full max-w-xs rounded-3xl p-4" max={15}>
          <div className="grid aspect-[4/5] place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-900/60 to-cyan-900/30">
            {profile.photo ? <img src={profile.photo} alt={profile.name} loading="lazy" className="h-full w-full object-cover" /> : <span className="text-sm text-slate-400">Add photo in Dashboard</span>}
          </div>
          <p className="mt-3 text-center font-display text-white">{profile.name}</p><p className="text-center text-sm text-cyan-300">Full Stack Developer</p>
        </Tilt>
        <Reveal>
          <p className="leading-relaxed">I'm an aspiring Full Stack Developer passionate about software development and technology.</p>
          <ul className="mt-5 grid gap-2 sm:grid-cols-2">{aboutPoints.map((p) => <li key={p} className="glass flex gap-2 rounded-xl p-3 text-sm"><Check size={16} className="mt-0.5 shrink-0 text-cyan-300" />{p}</li>)}</ul>
          {profile.hobbies?.length > 0 && (
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400"><Heart size={13} className="text-rose-400" /> Hobbies:</span>
              {profile.hobbies.map((h) => <span key={h} className="glass rounded-full px-3 py-1 text-xs text-cyan-200">{h}</span>)}
            </div>
          )}
          <blockquote className="mt-6 border-l-2 border-violet-400 pl-4 italic">{profile.objective}</blockquote>
        </Reveal>
      </div>
    </Section>
  )
}

const icons = [Code2, Layout, Server, Database, BarChart3, Sparkles]
export const Skills = () => {
  const { data: { skills } } = usePortfolio()
  return (
    <Section id="skills" title="My Technical Arsenal">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s, i) => { const I = icons[i % icons.length]; return (
          <Reveal key={s.group + i} delay={i * 0.05}><Tilt className="glass h-full rounded-2xl p-6">
            <I className="text-cyan-300" /><h3 className="mt-3 font-semibold text-white">{s.group}</h3>
            <div className="mt-3 flex flex-wrap gap-2">{s.items.map((t) => <span key={t} className="rounded-full bg-indigo-500/15 px-3 py-1 text-xs text-indigo-200">{t}</span>)}</div>
          </Tilt></Reveal>) })}
      </div>
    </Section>
  )
}

const Shot = ({ src, title }) => src
  ? <img src={src} alt={title + ' screenshot'} loading="lazy" className="h-full w-full object-cover" />
  : <div className="grid h-full place-items-center gap-1 text-center text-xs text-slate-400"><ImageIcon className="mx-auto" />Add screenshot in Dashboard</div>

export const Projects = () => {
  const { data: { projects } } = usePortfolio()
  const [modalState, setModalState] = useState({ project: null, tab: 'demo' })
  const openModal = (project, tab = 'demo') => setModalState({ project, tab })
  return (
    <Section id="projects" title="Projects That Define My Journey">
      <div className="grid gap-8 lg:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.title + i}><Tilt className="glass flex h-full flex-col rounded-3xl p-6" max={6}>
            <button type="button" onClick={() => openModal(p, 'demo')} className="group relative aspect-video w-full overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-900/50 to-cyan-900/20 text-left">
              <Shot src={p.image} title={p.title} />
              <span className="glass absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-cyan-200 opacity-90 transition group-hover:scale-105">
                <Play size={12} /> Open Live Demo
              </span>
            </button>
            <h3 className="mt-5 text-2xl font-bold text-white">{p.title}</h3>
            <p className="mt-2 text-sm">{p.overview}</p>
            <ul className="mt-4 grid gap-1.5 text-sm">{p.features.map((f) => <li key={f} className="flex gap-2"><Check size={14} className="mt-1 shrink-0 text-cyan-300" />{f}</li>)}</ul>
            <div className="mt-4 flex flex-wrap gap-2">{p.tech.map((t) => <span key={t} className="rounded-full bg-violet-500/15 px-3 py-1 text-xs text-violet-200">{t}</span>)}</div>
            <div className="mt-auto flex flex-wrap gap-2.5 pt-6">
              <Btn onClick={() => openModal(p, 'demo')}><Play size={16} />Live Demo</Btn>
              <Btn onClick={() => openModal(p, 'how')} variant="glass"><Layers size={16} />How It Works</Btn>
              {p.github && <Btn href={p.github} variant="glass"><Github size={16} />GitHub</Btn>}
              {p.demo && <Btn href={p.demo} variant="glass"><ExternalLink size={16} />Open Site</Btn>}
            </div>
          </Tilt></Reveal>))}
      </div>
      <ProjectDemoModal project={modalState.project} initialTab={modalState.tab} onClose={() => setModalState({ project: null, tab: 'demo' })} />
    </Section>
  )
}

export const Education = () => {
  const { data: { education } } = usePortfolio()
  return (
    <Section id="education" title="My Academic Journey">
      <ol className="relative ml-3 border-l border-indigo-400/40">
        {education.map((e, i) => (
          <li key={e.school + i} className="mb-10 ml-8"><span className="absolute -left-3 grid h-6 w-6 place-items-center rounded-full bg-indigo-500 shadow-[0_0_16px_#6366f1]"><GraduationCap size={13} className="text-white" /></span>
            <Reveal><div className="glass rounded-2xl p-6"><h3 className="text-xl font-bold text-white">{e.school}</h3><p className="text-cyan-300">{e.degree}</p><p className="text-sm text-slate-400">{e.years}</p>
              {(e.cgpa || e.sgpa) && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {e.cgpa && <span className="rounded-full bg-cyan-500/15 px-3 py-1 text-xs font-semibold text-cyan-200">Present CGPA: {e.cgpa}</span>}
                  {e.sgpa && <span className="rounded-full bg-violet-500/15 px-3 py-1 text-xs font-semibold text-violet-200">SGPA: {e.sgpa}</span>}
                </div>
              )}
              {e.coursework && <p className="mt-3 text-sm"><b className="text-slate-200">Coursework:</b> {e.coursework}</p>}
              {e.achievements && <p className="mt-1 text-sm"><b className="text-slate-200">Achievements:</b> {e.achievements}</p>}
            </div></Reveal></li>))}
      </ol>
    </Section>
  )
}

export const Achievements = () => {
  const { data: { achievements, journey } } = usePortfolio()
  return (
    <Section id="achievements" title="Achievements & Recognition">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {achievements.map((a, i) => (
          <Reveal key={a.type + i} delay={i * 0.05}><Tilt className="glass flex h-full flex-col rounded-2xl p-6">
            {a.image && <div className="mb-4 aspect-video overflow-hidden rounded-xl bg-black/20"><img src={a.image} alt={a.type} loading="lazy" className="h-full w-full object-cover" /></div>}
            <Award className="text-violet-300" /><h3 className="mt-3 font-semibold text-white">{a.type}</h3><p className="mt-1 text-sm text-slate-400">{a.text}</p>
          </Tilt></Reveal>
        ))}
      </div>
      <div className="mt-24" id="journey">
        <Reveal><h2 className="grad text-3xl font-bold md:text-5xl">My Professional Journey</h2></Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{journey.map(([t, d]) => <Reveal key={t}><div className="glass h-full rounded-2xl p-6"><h3 className="font-semibold text-white">{t}</h3><p className="mt-1 text-sm">{d}</p></div></Reveal>)}</div>
      </div>
    </Section>
  )
}

const empty = { name: '', email: '', subject: '', message: '' }
export function Contact() {
  const { data: { profile } } = usePortfolio()
  const [f, setF] = useState(empty), [err, setErr] = useState({}), [st, setSt] = useState({ s: 'idle', m: '' })
  const validate = () => {
    const e = {}
    if (f.name.trim().length < 2) e.name = 'Enter your full name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = 'Enter a valid email address.'
    if (f.subject.trim().length < 3) e.subject = 'Enter a subject.'
    if (f.message.trim().length < 10) e.message = 'Message must be at least 10 characters.'
    return e
  }
  const submit = async (ev) => {
    ev.preventDefault()
    const e = validate(); setErr(e); if (Object.keys(e).length) return
    setSt({ s: 'sending', m: '' })
    try {
      const r = await fetch((import.meta.env.VITE_API_URL || '') + '/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(f) })
      const d = await r.json().catch(() => ({}))
      if (!r.ok) throw new Error(d.error || 'The message could not be sent.')
      setSt({ s: 'ok', m: 'Message sent. Thank you!' }); setF(empty)
    } catch (x) { setSt({ s: 'error', m: x.message === 'Failed to fetch' ? 'Cannot reach the server. Check that the backend is running.' : x.message }) }
  }
  const field = (k, label, props = {}) => (
    <div><label htmlFor={k} className="text-sm text-slate-300">{label}</label>
      {k === 'message' ? <textarea id={k} rows={5} {...props} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 p-3 text-white" aria-invalid={!!err[k]} />
        : <input id={k} {...props} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 p-3 text-white" aria-invalid={!!err[k]} />}
      {err[k] && <p className="mt-1 text-xs text-rose-400" role="alert">{err[k]}</p>}</div>)
  return (
    <Section id="contact" title="Let's Build Something Amazing Together">
      <div className="grid gap-10 md:grid-cols-[1fr_1.4fr]">
        <Reveal><p>Open to internships and placement opportunities. Send a message and I'll get back to you.</p>
          <a href={'mailto:' + profile.email} className="mt-4 block text-cyan-300 hover:underline">{profile.email}</a><div className="mt-6"><Socials /></div></Reveal>
        <form onSubmit={submit} noValidate className="glass grid gap-4 rounded-3xl p-6">
          {field('name', 'Full Name', { autoComplete: 'name' })}{field('email', 'Email Address', { type: 'email', autoComplete: 'email' })}
          {field('subject', 'Subject')}{field('message', 'Message')}
          <Magnetic><Btn type="submit" disabled={st.s === 'sending'}><Send size={16} />{st.s === 'sending' ? 'Sending…' : 'Send Message'}</Btn></Magnetic>
          <p role="status" className={st.s === 'ok' ? 'text-emerald-400' : 'text-rose-400'}>{st.m}</p>
        </form>
      </div>
    </Section>
  )
}
