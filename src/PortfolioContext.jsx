import { createContext, useContext, useEffect, useState } from 'react'
import * as defaults from './data'

const STORAGE_KEY = 'portfolio_dashboard_v1'
const API_BASE = import.meta.env.VITE_API_URL || ''

const getDefaultData = () => ({
  profile: structuredClone(defaults.profile),
  aboutPoints: structuredClone(defaults.aboutPoints),
  skills: structuredClone(defaults.skills),
  projects: structuredClone(defaults.projects),
  education: structuredClone(defaults.education),
  achievements: structuredClone(defaults.achievements),
  journey: structuredClone(defaults.journey),
  deletedProjects: []
})

const BROKEN_DEMOS = new Set([
  'https://business-personal-management-suite.vercel.app',
  'https://harshith-1122.github.io/hostel-room-booking-system/'
])

const mergeProjects = (savedProjects, baseProjects, deletedProjects = []) => {
  if (!Array.isArray(savedProjects)) return baseProjects
  const byTitle = new Map(baseProjects.map((p) => [p.title, p]))
  const deletedSet = new Set(Array.isArray(deletedProjects) ? deletedProjects : [])
  const cleanedSaved = Array.isArray(deletedProjects)
    ? savedProjects
    : savedProjects.filter((p) => p.title !== 'Automated File Watcher Script')
  const savedTitles = new Set(cleanedSaved.map((p) => p.title))
  const missingNew = baseProjects.filter((p) => !savedTitles.has(p.title) && !deletedSet.has(p.title))
  const updated = cleanedSaved.map((p) => {
    const def = byTitle.get(p.title)
    if (!def) return p
    const cleanDemo = BROKEN_DEMOS.has(p.demo) ? def.demo : (p.demo || def.demo)
    return {
      ...def,
      ...p,
      image: p.image && !p.image.startsWith('/shots/') ? p.image : def.image,
      demo: cleanDemo,
      howItWorks: Array.isArray(p.howItWorks) && p.howItWorks.length ? p.howItWorks : def.howItWorks
    }
  })
  return [...missingNew, ...updated]
}

const mergeWithDefaults = (saved) => {
  const base = getDefaultData()
  if (!saved || typeof saved !== 'object') return base
  const mergedProfile = { ...base.profile, ...(saved.profile || {}) }
  if (mergedProfile.photo === '/me.jpg') mergedProfile.photo = base.profile.photo
  if (mergedProfile.resume === '/resume.pdf') mergedProfile.resume = base.profile.resume
  const deletedProjects = Array.isArray(saved.deletedProjects) ? saved.deletedProjects : []
  return {
    profile: mergedProfile,
    aboutPoints: Array.isArray(saved.aboutPoints) ? saved.aboutPoints : base.aboutPoints,
    skills: Array.isArray(saved.skills) ? saved.skills : base.skills,
    projects: mergeProjects(saved.projects, base.projects, saved.deletedProjects),
    education: Array.isArray(saved.education) ? saved.education : base.education,
    achievements: Array.isArray(saved.achievements) ? saved.achievements : base.achievements,
    journey: Array.isArray(saved.journey) ? saved.journey : base.journey,
    deletedProjects
  }
}

const PortfolioContext = createContext(null)

export function PortfolioProvider({ children }) {
  const [data, setData] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? mergeWithDefaults(JSON.parse(raw)) : getDefaultData()
    } catch {
      return getDefaultData()
    }
  })
  const [status, setStatus] = useState('')

  useEffect(() => {
    let active = true
    fetch(`${API_BASE}/api/portfolio`)
      .then((r) => (r.ok ? r.json() : null))
      .then((res) => {
        if (active && res?.data) {
          const merged = mergeWithDefaults(res.data)
          setData(merged)
          try { localStorage.setItem(STORAGE_KEY, JSON.stringify(merged)) } catch {}
        }
      })
      .catch(() => {})
    return () => { active = false }
  }, [])

  const savePortfolio = async (nextData) => {
    const nextTitles = new Set((nextData.projects || []).map((p) => p.title))
    const deletedProjects = defaults.projects.map((p) => p.title).filter((t) => !nextTitles.has(t))
    const merged = mergeWithDefaults({ ...nextData, deletedProjects })
    setData(merged)
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(merged)) } catch {}
    setStatus('Saving…')
    try {
      const r = await fetch(`${API_BASE}/api/portfolio`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(merged)
      })
      setStatus(r.ok ? 'Saved to browser & backend' : 'Saved locally (backend offline)')
    } catch {
      setStatus('Saved locally (backend offline)')
    }
  }

  const resetPortfolio = async () => {
    const fresh = getDefaultData()
    setData(fresh)
    try { localStorage.removeItem(STORAGE_KEY) } catch {}
    try { await fetch(`${API_BASE}/api/portfolio`, { method: 'DELETE' }) } catch {}
    setStatus('Reset to default portfolio data')
  }

  return (
    <PortfolioContext.Provider value={{ data, savePortfolio, resetPortfolio, status, setStatus }}>
      {children}
    </PortfolioContext.Provider>
  )
}

export const usePortfolio = () => useContext(PortfolioContext)
