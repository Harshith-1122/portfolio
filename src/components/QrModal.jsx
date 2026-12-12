import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Copy, Download, ExternalLink, QrCode, X } from 'lucide-react'

const QR_MODES = {
  resume: {
    label: 'Resume / CV',
    title: 'Scan for Resume / CV',
    desc: 'Point your phone camera at this QR code to open the resume PDF directly.',
    url: 'https://harshith-1122.github.io/portfolio/resume.pdf',
    svgSrc: './qr/resume-qr.svg',
    pngSrc: './qr/resume-qr.png',
    fileName: 'resume-qr-code.png'
  },
  portfolio: {
    label: 'Portfolio',
    title: 'Scan for Portfolio',
    desc: 'Point your phone camera at this QR code to open the portfolio website.',
    url: 'https://harshith-1122.github.io/portfolio/',
    svgSrc: './qr/portfolio-qr.svg',
    pngSrc: './qr/portfolio-qr.png',
    fileName: 'portfolio-qr-code.png'
  }
}

/**
 * Modal displaying scannable Resume/CV and Portfolio QR codes.
 */
export default function QrModal({ open, initialMode = 'resume', onClose }) {
  const [mode, setMode] = useState(initialMode)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (open) {
      setMode(QR_MODES[initialMode] ? initialMode : 'resume')
      setCopied(false)
    }
  }, [open, initialMode])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const cfg = QR_MODES[mode] || QR_MODES.resume

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(cfg.url)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.prompt('Copy this link:', cfg.url)
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="qr-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="glass relative w-full max-w-md rounded-3xl border border-white/15 bg-[#0b1224]/95 p-6 text-center shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close QR modal"
              className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white/5 text-slate-300 transition hover:bg-white/15 hover:text-white"
            >
              <X size={18} />
            </button>

            <div className="mb-4 inline-flex rounded-full border border-white/10 bg-white/5 p-1" role="tablist" aria-label="QR target">
              {Object.entries(QR_MODES).map(([key, item]) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={mode === key}
                  onClick={() => { setMode(key); setCopied(false) }}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    mode === key
                      ? 'bg-gradient-to-r from-sky-500 to-violet-500 text-white shadow'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <h2 id="qr-modal-title" className="text-xl font-bold text-white">{cfg.title}</h2>
            <p className="mt-1 text-xs text-slate-400">{cfg.desc}</p>

            <div className="my-5 inline-flex rounded-2xl bg-white p-3 shadow-lg">
              <img
                src={cfg.svgSrc}
                alt={`QR code for ${cfg.url}`}
                className="h-52 w-52 select-none"
              />
            </div>

            <a
              href={cfg.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mx-auto block max-w-full truncate rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-cyan-300 transition hover:border-cyan-400/50 hover:underline"
            >
              {cfg.url}
            </a>

            <div className="mt-5 flex flex-wrap justify-center gap-2">
              <a
                href={cfg.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-sky-500 to-violet-500 px-4 py-2 text-xs font-semibold text-white transition hover:opacity-90"
              >
                <ExternalLink size={14} /> Open
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="glass inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/50"
              >
                {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                {copied ? 'Copied!' : 'Copy Link'}
              </button>
              <a
                href={cfg.pngSrc}
                download={cfg.fileName}
                className="glass inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/50"
              >
                <Download size={14} /> PNG
              </a>
              <a
                href="./qr/"
                className="glass inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-cyan-300 transition hover:border-cyan-400/50"
              >
                <QrCode size={14} /> QR Page
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
