import { motion } from 'framer-motion'
import { projects, profile } from '../data/data.js'

const GitHubIcon = () => (
  <svg height="16" width="16" viewBox="0 0 16 16" fill="currentColor" aria-label="GitHub">
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
  </svg>
)

const Row = ({ label, children }) => (
  <div className="mt-3">
    <span className="text-xs font-semibold uppercase tracking-widest text-violet">{label} </span>
    <span className="text-sm text-mute leading-relaxed">{children}</span>
  </div>
)

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-7xl px-6 py-20">
      <p className="text-xs font-semibold uppercase tracking-widest text-orchid">selected work</p>
      <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">Projects</h2>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {projects.map((p) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4 }}
            className="rounded-lg border border-line bg-panel p-6 transition-colors hover:border-orchid/50"
          >
            {p.domains && (
              <p className="text-xs text-orchid">{p.domains}</p>
            )}

            <div className="mt-1 flex items-start justify-between gap-3">
              <div className="flex items-center gap-2">
                <h3 className="font-display text-lg font-medium text-ink">{p.title}</h3>
                {p.github && (
                  <a href={p.github} target="_blank" rel="noreferrer" title="GitHub" className="shrink-0 text-violet hover:text-ink transition-colors">
                    <GitHubIcon />
                  </a>
                )}
              </div>
              <span className="shrink-0 rounded-md border border-line bg-panel2 px-2 py-1 font-mono text-xs font-medium text-orchid">
                {p.metric}
              </span>
            </div>

            <Row label="Problem.">{p.problem}</Row>
            <Row label="Implementation.">{p.implementation}</Row>
            <Row label="Results.">{p.results}</Row>
            <Row label="Stack.">{p.stack}</Row>
          </motion.div>
        ))}
      </div>

      <p className="mt-6 text-xs text-mute">
        full source on{' '}
        <a href={profile.github} target="_blank" rel="noreferrer" className="text-violet hover:underline">
          github.com/ad-kat
        </a>
      </p>
    </section>
  )
}