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
  journey: structuredClone(defaults.journey)
})

const mergeWithDefaults = (saved) => {
  const base = getDefaultData()
  if (!saved || typeof saved !== 'object') return base
  return {
    profile: { ...base.profile, ...(saved.profile || {}) },
    aboutPoints: Array.isArray(saved.aboutPoints) ? saved.aboutPoints : base.aboutPoints,
    skills: Array.isArray(saved.skills) ? saved.skills : base.skills,
    projects: Array.isArray(saved.projects) ? saved.projects : base.projects,
    education: Array.isArray(saved.education) ? saved.education : base.education,
    achievements: Array.isArray(saved.achievements) ? saved.achievements : base.achievements,
    journey: Array.isArray(saved.journey) ? saved.journey : base.journey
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
    const merged = mergeWithDefaults(nextData)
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
