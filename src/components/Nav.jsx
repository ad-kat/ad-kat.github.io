import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/data.js'

const links = [
  { id: 'projects', label: 'Projects' },
  { id: 'work', label: 'Experience' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact', hideOnMobile: true },
]

const resumes = [
  { label: 'Software Engineering (SDE)', href: profile.resumeSDE, file: 'Resume_Adri_Katyayan_SDE.pdf' },
  { label: 'AI / ML Engineering', href: profile.resumeAI, file: 'Resume_Adri_Katyayan_AI.pdf' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return
    const onDown = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/95 backdrop-blur">
      <nav aria-label="Primary" className="mx-auto flex h-[64px] max-w-7xl items-center justify-between gap-3 px-4 sm:h-[74px] sm:px-6">
        <a href="#top" className="flex shrink-0 items-center gap-2.5 text-sm font-bold leading-tight text-violet" aria-label="Adri Katyayan, home">
          <span className="flex h-10 w-10 items-center justify-center rounded-[9999px] bg-violet sm:h-12 sm:w-12">
            <img src="/crest.png" alt="" className="h-7 w-7 object-contain sm:h-8 sm:w-8" />
          </span>
          <span className="hidden font-display text-lg sm:block">Adri<br />Katyayan</span>
        </a>

        <ul className="flex items-center gap-3 text-xs font-semibold text-ink sm:gap-8 sm:text-sm">
          {links.map((l) => (
            <li key={l.id} className={l.hideOnMobile ? 'hidden md:block' : ''}>
              <a href={`#${l.id}`} className="pb-1 hover:text-violet hover:underline hover:decoration-2 hover:underline-offset-8">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div ref={ref} className="relative shrink-0">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-haspopup="true"
            className="rounded-[9999px] bg-violet px-4 py-2 text-xs font-semibold text-canvas sm:px-5 sm:text-sm"
          >
            Résumé <span aria-hidden="true">{open ? '▴' : '▾'}</span>
          </button>
          {open && (
            <div className="absolute right-0 top-full mt-2 w-72 max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-line bg-panel shadow-lg">
              {resumes.map((r) => (
                <div key={r.href} className="border-b border-line p-4 last:border-b-0">
                  <p className="text-sm font-bold text-ink">{r.label}</p>
                  <p className="mt-0.5 font-mono text-xs text-mute">PDF</p>
                  <div className="mt-3 flex gap-2">
                    <a href={r.href} target="_blank" rel="noreferrer" onClick={() => setOpen(false)} className="rounded-[9999px] bg-violet px-4 py-1.5 text-xs font-semibold text-canvas">View</a>
                    <a href={r.href} download={r.file} onClick={() => setOpen(false)} className="rounded-[9999px] border border-violet px-4 py-1.5 text-xs font-semibold text-violet">Download</a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </nav>
    </header>
  )
}
