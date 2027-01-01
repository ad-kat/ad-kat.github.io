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
          I am an MS Computer Science candidate at Stony Brook University, graduating in May 2027, with experience building production AI systems, backend services, cloud applications and data infrastructure. At DevRev (Jun-Dec 2026), I worked on AI agent infrastructure, backend integrations, asynchronous processing, customer-facing features and engineering automation. Previously, at Rystad Energy, I developed production data pipelines and optimized database performance. My graduate research at Stony Brook University involved multimodal audio and computer vision systems. Beyond professional experience, I enjoy building performance-oriented software, including low-latency matching engines, geospatial routing systems and cloud resource management platforms.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16">
        <Reveal>
          <div className="border-t border-line pt-6">
            <p className="font-mono text-xs uppercase tracking-widest text-mute">Education</p>
            <ul className="mt-6 space-y-8">
              {education.map((e) => (
                <li key={e.school}>
                  <p className="font-display text-2xl font-bold leading-tight text-violet sm:text-3xl">{e.school}</p>
                  <p className="mt-2 text-lg text-mute">{e.degree}</p>
                  <p className="mt-3 font-mono text-xs uppercase tracking-wider text-mute">
                    {e.location} · {e.period}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal>
          <div className="border-t border-line pt-6">
            <p className="font-mono text-xs uppercase tracking-widest text-mute">Certifications</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {certifications.map((c) => (
                <a
                  key={c.name}
                  href={c.url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-[9999px] border border-line bg-canvas px-5 py-2.5 text-base text-ink hover:border-violet hover:text-violet"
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