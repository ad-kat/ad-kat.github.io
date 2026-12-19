import { motion } from 'framer-motion'
import { hackathons } from '../data/data.js'

const GitHubIcon = () => (
  <svg height="16" width="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
  </svg>
)

export default function Hackathons() {
  return (
    <section id="hackathons" className="mx-auto max-w-7xl px-6 pb-20">
      <p className="text-xs font-semibold uppercase tracking-widest text-orchid">competitions</p>
      <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">Hackathons</h2>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {hackathons.map((h, i) => (
          <motion.div
            key={h.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="rounded-lg border border-line bg-panel p-6 transition-colors hover:border-orchid/50"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm text-orchid">{h.domains}</p>
                <div className="mt-0.5 flex items-center gap-2">
                  <h3 className="font-display text-lg font-medium text-ink">{h.title}</h3>
                  {h.github && (
                    <a href={h.github} target="_blank" rel="noreferrer" aria-label={`${h.title} source on GitHub`} title="GitHub Repository" className="text-violet hover:text-ink transition-colors">
                      <GitHubIcon />
                    </a>
                  )}
                </div>
              </div>
              <span className="shrink-0 rounded-md border border-line bg-panel2 px-2 py-1 font-mono text-xs font-medium text-orchid whitespace-nowrap">
                {h.event}
              </span>
            </div>

            <p className="mt-2 text-base text-mute leading-relaxed">{h.description}</p>

            <p className="mt-2 text-sm text-violet">
              <span className="text-mute">Stack: </span>{h.stack}
            </p>

            <ul className="mt-4 space-y-1.5">
              {h.bullets.map((b) => (
                <li key={b} className="flex gap-2 text-base text-mute">
                  <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-line" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
