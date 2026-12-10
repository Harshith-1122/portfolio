import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { X, Plus, Trash2, Save, RotateCcw, Upload, LayoutDashboard } from 'lucide-react'
import { usePortfolio } from '../PortfolioContext'

const TABS = [
  ['profile', 'Profile & Hobbies'],
  ['education', 'Education'],
  ['projects', 'Projects'],
  ['achievements', 'Certificates & Awards'],
  ['skills', 'Skills']
]

const inputCls = 'mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none'

function Field({ label, value, onChange, multiline = false, placeholder = '' }) {
  return (
    <label className="block text-xs text-slate-300">
      {label}
      {multiline ? (
        <textarea rows={3} value={value || ''} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className={inputCls} />
      ) : (
        <input value={value || ''} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className={inputCls} />
      )}
    </label>
  )
}

function ImageInput({ label, value, onChange }) {
  const handleFile = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') onChange(reader.result)
    }
    reader.readAsDataURL(file)
  }
  return (
    <div className="space-y-1.5">
      <span className="block text-xs text-slate-300">{label}</span>
      <div className="flex flex-wrap items-center gap-2">
        <input value={value || ''} onChange={(e) => onChange(e.target.value)} placeholder="/shots/example.png or upload image" className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none" />
        <label className="glass inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3 py-2 text-xs text-cyan-300 hover:bg-white/10">
          <Upload size={14} /> Upload Photo
          <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
        </label>
      </div>
      {value && <img src={value} alt={label} className="mt-1 h-20 w-32 rounded-lg border border-white/10 object-cover" />}
    </div>
  )
}

const toList = (str) => str.split(',').map((s) => s.trim()).filter(Boolean)
const toLines = (str) => str.split('\n').map((s) => s.trim()).filter(Boolean)

export default function Dashboard({ open, onClose }) {
  const { data, savePortfolio, resetPortfolio, status, setStatus } = usePortfolio()
  const [tab, setTab] = useState('profile')
  const [draft, setDraft] = useState(() => structuredClone(data))

  useEffect(() => {
    if (open) {
      setDraft(structuredClone(data))
      setStatus('')
    }
  }, [open, data, setStatus])

  const setProfile = (key, val) => setDraft((d) => ({ ...d, profile: { ...d.profile, [key]: val } }))
  const updateListItem = (section, idx, patch) =>
    setDraft((d) => ({ ...d, [section]: d[section].map((item, i) => (i === idx ? { ...item, ...patch } : item)) }))
  const removeListItem = (section, idx) =>
    setDraft((d) => ({ ...d, [section]: d[section].filter((_, i) => i !== idx) }))
  const addListItem = (section, item) =>
    setDraft((d) => ({ ...d, [section]: [item, ...d[section]] }))

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-3 backdrop-blur-md sm:p-6">
          <motion.div initial={{ scale: 0.96, y: 12 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96, y: 12 }} className="glass flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#070d20]/95 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <LayoutDashboard size={20} className="text-cyan-300" />
                <div>
                  <h2 className="font-display text-lg font-bold text-white">Portfolio Dashboard</h2>
                  <p className="text-xs text-slate-400">Edit your profile, education, hobbies, projects, and upload certificate photos</p>
                </div>
              </div>
              <button onClick={onClose} aria-label="Close dashboard" className="glass rounded-full p-2 text-slate-300 hover:text-white"><X size={18} /></button>
            </div>

            <div className="flex flex-wrap gap-2 border-b border-white/10 px-5 py-3">
              {TABS.map(([id, label]) => (
                <button key={id} onClick={() => setTab(id)} className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${tab === id ? 'bg-gradient-to-r from-sky-400 to-violet-500 text-slate-950' : 'bg-white/5 text-slate-300 hover:bg-white/10'}`}>
                  {label}
                </button>
              ))}
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto p-5">
              {tab === 'profile' && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Full Name" value={draft.profile.name} onChange={(v) => setProfile('name', v)} />
                  <Field label="Email Address" value={draft.profile.email} onChange={(v) => setProfile('email', v)} />
                  <Field label="GitHub URL" value={draft.profile.github} onChange={(v) => setProfile('github', v)} />
                  <Field label="LinkedIn URL" value={draft.profile.linkedin} onChange={(v) => setProfile('linkedin', v)} />
                  <Field label="Resume File / URL" value={draft.profile.resume} onChange={(v) => setProfile('resume', v)} />
                  <Field label="Roles (comma-separated)" value={(draft.profile.roles || []).join(', ')} onChange={(v) => setProfile('roles', toList(v))} />
                  <div className="sm:col-span-2">
                    <Field label="Hobbies (comma-separated)" value={(draft.profile.hobbies || []).join(', ')} onChange={(v) => setProfile('hobbies', toList(v))} placeholder="Cooking, Playing Games" />
                  </div>
                  <div className="sm:col-span-2">
                    <ImageInput label="Profile Photo" value={draft.profile.photo} onChange={(v) => setProfile('photo', v)} />
                  </div>
                  <div className="sm:col-span-2">
                    <Field label="Career Objective" multiline value={draft.profile.objective} onChange={(v) => setProfile('objective', v)} />
                  </div>
                  <div className="sm:col-span-2">
                    <Field label="About Highlights (one per line)" multiline value={(draft.aboutPoints || []).join('\n')} onChange={(v) => setDraft((d) => ({ ...d, aboutPoints: toLines(v) }))} />
                  </div>
                </div>
              )}

              {tab === 'education' && (
                <div className="space-y-4">
                  <button onClick={() => addListItem('education', { school: '', degree: '', years: '', cgpa: '', sgpa: '', coursework: '', achievements: '' })} className="glass inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium text-cyan-300 hover:bg-white/10">
                    <Plus size={14} /> Add Education
                  </button>
                  {draft.education.map((e, i) => (
                    <div key={i} className="glass space-y-3 rounded-2xl p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-white">{e.school || `Education #${i + 1}`}</span>
                        <button onClick={() => removeListItem('education', i)} className="text-rose-400 hover:text-rose-300" aria-label="Delete education"><Trash2 size={15} /></button>
                      </div>
                      <div className="grid gap-3 sm:grid-cols-2">
                        <Field label="College / University" value={e.school} onChange={(v) => updateListItem('education', i, { school: v })} />
                        <Field label="Degree & Specialization" value={e.degree} onChange={(v) => updateListItem('education', i, { degree: v })} />
                        <Field label="Year / Semester" value={e.years} onChange={(v) => updateListItem('education', i, { years: v })} placeholder="3rd Year · 5th Semester" />
                        <div className="grid grid-cols-2 gap-2">
                          <Field label="Present CGPA" value={e.cgpa} onChange={(v) => updateListItem('education', i, { cgpa: v })} placeholder="8.89" />
                          <Field label="Latest SGPA" value={e.sgpa} onChange={(v) => updateListItem('education', i, { sgpa: v })} placeholder="9.0" />
                        </div>
                        <Field label="Coursework" value={e.coursework} onChange={(v) => updateListItem('education', i, { coursework: v })} />
                        <Field label="Academic Achievements" value={e.achievements} onChange={(v) => updateListItem('education', i, { achievements: v })} />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {tab === 'projects' && (
                <div className="space-y-4">
                  <button onClick={() => addListItem('projects', { title: 'New Project', overview: '', features: [], tech: [], image: '', github: '', demo: '' })} className="glass inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium text-cyan-300 hover:bg-white/10">
                    <Plus size={14} /> Add Project
                  </button>
                  {draft.projects.map((p, i) => (
                    <div key={i} className="glass space-y-3 rounded-2xl p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-white">{p.title || `Project #${i + 1}`}</span>
                        <button onClick={() => removeListItem('projects', i)} className="text-rose-400 hover:text-rose-300" aria-label="Delete project"><Trash2 size={15} /></button>
                      </div>
                      <div className="grid gap-3 sm:grid-cols-2">
                        <Field label="Project Title" value={p.title} onChange={(v) => updateListItem('projects', i, { title: v })} />
                        <Field label="Tech Stack (comma-separated)" value={(p.tech || []).join(', ')} onChange={(v) => updateListItem('projects', i, { tech: toList(v) })} />
                        <Field label="GitHub Repo URL" value={p.github} onChange={(v) => updateListItem('projects', i, { github: v })} />
                        <Field label="Live Demo URL" value={p.demo} onChange={(v) => updateListItem('projects', i, { demo: v })} />
                        <div className="sm:col-span-2">
                          <Field label="Overview" multiline value={p.overview} onChange={(v) => updateListItem('projects', i, { overview: v })} />
                        </div>
                        <div className="sm:col-span-2">
                          <Field label="Features (one per line)" multiline value={(p.features || []).join('\n')} onChange={(v) => updateListItem('projects', i, { features: toLines(v) })} />
                        </div>
                        <div className="sm:col-span-2">
                          <ImageInput label="Project Screenshot / Photo" value={p.image} onChange={(v) => updateListItem('projects', i, { image: v })} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {tab === 'achievements' && (
                <div className="space-y-4">
                  <button onClick={() => addListItem('achievements', { type: 'Hackathon / Workshop Certificate', text: '', image: '' })} className="glass inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium text-cyan-300 hover:bg-white/10">
                    <Plus size={14} /> Add Certificate / Achievement
                  </button>
                  {draft.achievements.map((a, i) => (
                    <div key={i} className="glass space-y-3 rounded-2xl p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-white">{a.type || `Achievement #${i + 1}`}</span>
                        <button onClick={() => removeListItem('achievements', i)} className="text-rose-400 hover:text-rose-300" aria-label="Delete achievement"><Trash2 size={15} /></button>
                      </div>
                      <div className="grid gap-3 sm:grid-cols-2">
                        <Field label="Category (Hackathon, Workshop, Certification, Award)" value={a.type} onChange={(v) => updateListItem('achievements', i, { type: v })} />
                        <Field label="Details / Event & Issuer" value={a.text} onChange={(v) => updateListItem('achievements', i, { text: v })} />
                        <div className="sm:col-span-2">
                          <ImageInput label="Certificate Photo" value={a.image} onChange={(v) => updateListItem('achievements', i, { image: v })} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {tab === 'skills' && (
                <div className="space-y-4">
                  <button onClick={() => addListItem('skills', { group: 'New Skill Group', items: [] })} className="glass inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium text-cyan-300 hover:bg-white/10">
                    <Plus size={14} /> Add Skill Group
                  </button>
                  {draft.skills.map((s, i) => (
                    <div key={i} className="glass space-y-3 rounded-2xl p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-white">{s.group || `Group #${i + 1}`}</span>
                        <button onClick={() => removeListItem('skills', i)} className="text-rose-400 hover:text-rose-300" aria-label="Delete skill group"><Trash2 size={15} /></button>
                      </div>
                      <div className="grid gap-3 sm:grid-cols-2">
                        <Field label="Group Name" value={s.group} onChange={(v) => updateListItem('skills', i, { group: v })} />
                        <Field label="Skills (comma-separated)" value={(s.items || []).join(', ')} onChange={(v) => updateListItem('skills', i, { items: toList(v) })} />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-3.5">
              <span className="text-xs text-emerald-400">{status}</span>
              <div className="flex flex-wrap gap-2">
                <button onClick={resetPortfolio} className="glass inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs text-slate-300 hover:text-white">
                  <RotateCcw size={14} /> Reset Defaults
                </button>
                <button onClick={() => savePortfolio(draft)} className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-400 to-violet-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:opacity-95">
                  <Save size={14} /> Save Changes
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
