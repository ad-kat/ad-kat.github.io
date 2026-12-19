import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { experience } from '../data/data.js'

const DEFAULT_OPEN = new Set(['DevRev'])

export default function Experience() {
  const [open, setOpen] = useState(() =>
    Object.fromEntries(experience.map((j) => [j.company, DEFAULT_OPEN.has(j.company)]))
  )

  const toggle = (company) => setOpen((v) => ({ ...v, [company]: !v[company] }))

  return (
    <section id="work" className="mx-auto max-w-7xl px-6 py-20">
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-xs font-semibold uppercase tracking-widest text-violet"
      >
        work
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl"
      >
        Experience
      </motion.h2>

      <div className="mt-10 border-l border-line">
        {experience.map((job, i) => (
          <motion.div
            key={job.company}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="relative pb-8 pl-8 last:pb-0"
          >
            <span className="absolute -left-[5px] top-1.5 h-[9px] w-[9px] rounded-full border-2 border-canvas bg-violet" />

            <button
              onClick={() => toggle(job.company)}
              aria-expanded={open[job.company]}
              className="flex w-full items-start justify-between gap-3 text-left"
            >
              <div>
                <p className="text-sm text-mute">{job.period}</p>
                <h3 className="mt-0.5 font-display text-xl font-medium text-ink">{job.company}</h3>
                <p className="text-sm text-orchid">{job.role} · {job.location}</p>
              </div>
              <span aria-hidden="true" className="mt-2 shrink-0 text-xs text-mute select-none">
                {open[job.company] ? '▲' : '▼'}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {open[job.company] && (
                <motion.div
                  key="body"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <ul className="mt-3 space-y-1.5">
                    {job.bullets.map((b) => (
                      <li key={b} className="flex gap-2 text-base text-mute">
                        <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-line" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  {job.tags && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {job.tags.map((t) => (
                        <span key={t} className="rounded-full border border-line bg-panel2 px-2.5 py-0.5 text-sm text-mute">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </section>
  )
}