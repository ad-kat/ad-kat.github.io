import { useState } from 'react'
import { motion } from 'framer-motion'
import { projects, projectTags, profile } from '../data/data.js'

const GitHubIcon = () => (
  <svg height="16" width="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
  </svg>
)

const Row = ({ label, children }) => (
  <div className="mt-3">
    <span className="text-xs font-semibold uppercase tracking-widest text-violet">{label} </span>
    <span className="break-words text-base text-mute leading-relaxed">{children}</span>
  </div>
)

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function CaseStudy({ id, study, open }) {
  return (
    <div id={id} className="mt-5 border-t border-line pt-5">
      {study.video && open && (
        <video
          className="w-full rounded-xl border border-line bg-panel2"
          src={study.video}
          poster={study.poster}
          aria-label={study.videoAlt}
          controls
          muted
          loop
          playsInline
          autoPlay={!prefersReducedMotion()}
          preload="metadata"
        />
      )}

      {study.diagrams.length > 0 && (
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {study.diagrams.map((d) => (
            <figure key={d.src} className="rounded-xl border border-line bg-white p-2">
              <img src={d.src} alt={d.alt} loading="lazy" className="h-auto w-full" />
              <figcaption className="mt-1 text-center text-sm text-mute">{d.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}

      <h4 className="mt-6 text-xs font-semibold uppercase tracking-widest text-violet">Design decisions</h4>
      <dl className="mt-2 space-y-3">
        {study.decisions.map(([term, desc]) => (
          <div key={term}>
            <dt className="font-display text-base font-medium text-ink">{term}</dt>
            <dd className="text-base leading-relaxed text-mute">{desc}</dd>
          </div>
        ))}
      </dl>

      <h4 className="mt-6 text-xs font-semibold uppercase tracking-widest text-violet">Methodology</h4>
      <p className="mt-2 text-base leading-relaxed text-mute">{study.methodology}</p>

      <h4 className="mt-6 text-xs font-semibold uppercase tracking-widest text-violet">Known limitations</h4>
      <ul className="mt-2 space-y-1.5">
        {study.limitations.map((l) => (
          <li key={l} className="flex gap-2 text-base text-mute">
            <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-[9999px] bg-gold" />
            <span>{l}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [openStudy, setOpenStudy] = useState({})
  const [openDetails, setOpenDetails] = useState({})

  const visible = projects.filter((p) => filter === 'All' || p.tags.includes(filter))

  return (
    <section id="projects" className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20">
      <p className="text-xs font-semibold uppercase tracking-widest text-orchid">selected work</p>
      <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">Featured projects</h2>

      <div role="group" aria-label="Filter projects" className="mt-6 flex flex-wrap gap-2">
        {projectTags.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setFilter(t)}
            aria-pressed={filter === t}
            className={`rounded-[9999px] border px-4 py-1.5 text-sm font-medium ${
              filter === t
                ? 'border-violet bg-violet text-canvas'
                : 'border-line bg-panel text-mute hover:border-violet hover:text-violet'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {visible.map((p) => {
          const studyId = `case-${p.title.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`
          const open = !!openStudy[p.title]
          const details = !!openDetails[p.title]
          return (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4 }}
              className={`min-w-0 rounded-[8px] border border-line bg-panel p-4 sm:p-6 hover:border-orchid/50 ${open ? 'sm:col-span-2' : ''}`}
            >
              {p.domains && <p className="text-sm font-semibold text-orchid">{p.domains}</p>}

              <div className="mt-1 flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
                <h3 className="font-display text-2xl font-bold leading-tight text-violet sm:text-3xl">{p.title}</h3>
                <span className="max-w-full rounded-[9999px] border border-line bg-panel2 px-3 py-1 font-mono text-xs font-medium text-orchid">
                  {p.metric}
                </span>
              </div>

              <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-medium">
                {p.github && (
                  <a href={p.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-violet underline underline-offset-2 hover:text-orchid">
                    <GitHubIcon /> Source
                  </a>
                )}
                {p.live && (
                  <a href={p.live} target="_blank" rel="noreferrer" className="text-violet underline underline-offset-2 hover:text-orchid">
                    Live demo
                  </a>
                )}
              </div>

              {p.caseStudy?.poster && (
                <img
                  src={p.caseStudy.gif || p.caseStudy.poster}
                  alt={p.caseStudy.videoAlt || `${p.title} preview`}
                  loading="lazy"
                  className="mt-4 w-full rounded-xl border border-line bg-panel2"
                />
              )}

              <button
                type="button"
                onClick={() => setOpenDetails((v) => ({ ...v, [p.title]: !v[p.title] }))}
                aria-expanded={details}
                className="mt-4 flex w-full items-center justify-between gap-3 border-t border-line pt-3 text-left sm:hidden"
              >
                <span className="text-xs font-semibold uppercase tracking-widest text-violet">Problem, implementation &amp; results</span>
                <span aria-hidden="true" className="text-2xl font-light leading-none text-violet">{details ? '×' : '+'}</span>
              </button>
              <div className={`${details ? 'block' : 'hidden'} sm:block`}>
                <Row label="Problem.">{p.problem}</Row>
                <Row label="Implementation.">{p.implementation}</Row>
                <Row label="Results.">{p.results}</Row>
              </div>
              <Row label="Stack.">{p.stack}</Row>

              {p.caseStudy && (
                <>
                  <button
                    type="button"
                    onClick={() => setOpenStudy((v) => ({ ...v, [p.title]: !v[p.title] }))}
                    aria-expanded={open}
                    aria-controls={studyId}
                    className="mt-5 rounded-[9999px] border border-violet px-4 py-2 text-sm font-medium text-violet hover:bg-violet hover:text-canvas"
                  >
                    {open ? 'Hide case study' : 'Read case study'}
                  </button>
                  <div hidden={!open}><CaseStudy id={studyId} study={p.caseStudy} open={open} /></div>
                </>
              )}
            </motion.article>
          )
        })}
      </div>

      <p className="mt-6 text-sm text-mute">
        Full source on{' '}
        <a href={profile.github} target="_blank" rel="noreferrer" className="text-violet underline underline-offset-2 hover:text-orchid">
          github.com/ad-kat
        </a>
      </p>
    </section>
  )
}
