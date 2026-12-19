import { motion } from 'framer-motion'
import { education, certifications } from '../data/data.js'

function Reveal({ children, className }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-20">
      <Reveal>
        <p className="text-xs font-semibold uppercase tracking-widest text-orchid">background</p>
        <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
          About me
        </h2>
        <p className="mt-2 text-base leading-relaxed text-mute">
          I am an MS Computer Science candidate at Stony Brook University, graduating in May 2027, with experience building production AI systems, backend services, cloud applications and data infrastructure. At DevRev, I work on AI agent infrastructure, backend integrations, asynchronous processing and engineering automation. Previously, at Rystad Energy, I developed production data pipelines and optimized database performance. My graduate research at Stony Brook University involved multimodal audio and computer vision systems. Beyond professional experience, I enjoy building performance-oriented software, including low-latency matching engines, geospatial routing systems and cloud resource management platforms.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <Reveal>
          <div className="h-full rounded-lg border border-line bg-panel p-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-violet">education</p>
            <ul className="mt-4 space-y-5">
              {education.map((e) => (
                <li key={e.school}>
                  <p className="font-display text-lg font-medium text-ink">{e.school}</p>
                  <p className="text-base text-mute">{e.degree}</p>
                  <p className="mt-1 text-sm text-mute">
                    {e.location} · {e.period}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal>
          <div className="h-full rounded-lg border border-line bg-panel p-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-violet">certifications</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {certifications.map((c) => (
                <a
                  key={c.name}
                  href={c.url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-line bg-panel2 px-3 py-1.5 text-sm text-mute transition-colors hover:border-gold hover:text-gold"
                >
                  {c.name}
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}