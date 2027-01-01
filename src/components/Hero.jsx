import { motion } from 'framer-motion'
import { profile, engineeringMetrics } from '../data/data.js'

const btnClass = "rounded-[9999px] border border-line px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-violet hover:text-violet"

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-16 pt-12 sm:pb-20 sm:pt-20">

      <div className="relative mx-auto max-w-7xl px-5 text-center sm:px-6">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.5 }}
          className="font-display text-4xl font-semibold leading-[1.05] text-ink sm:text-6xl"
        >
          {profile.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.5 }}
          className="mt-4 mx-auto max-w-2xl text-sm font-medium text-orchid sm:text-base"
        >
          {profile.role}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="mt-3 text-base text-mute sm:text-lg"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.35, duration: 0.5 }}
          className="mt-8 flex flex-wrap gap-3 justify-center"
        >
          <a href="#projects" className={btnClass}>View Projects</a>
          {profile.resumeSDE && (
            <a href={profile.resumeSDE} target="_blank" rel="noreferrer" className={btnClass}>Resume SDE</a>
          )}
          {profile.resumeAI && (
            <a href={profile.resumeAI} target="_blank" rel="noreferrer" className={btnClass}>Resume AI</a>
          )}
          <a href={profile.github} target="_blank" rel="noreferrer" className={btnClass}>GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className={btnClass}>LinkedIn</a>
          <a href={`mailto:${profile.email}`} className={btnClass}>Email Me</a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.5 }}
          className="mt-12 mx-auto grid max-w-5xl grid-cols-2 overflow-hidden rounded-2xl bg-violet text-left lg:grid-cols-4"
        >
          {engineeringMetrics.map((m, i) => (
            <div key={m.label} className={`min-w-0 px-5 py-6 sm:px-7 sm:py-8 ${i % 2 === 1 ? 'border-l border-canvas/20' : ''} ${i > 1 ? 'border-t border-canvas/20 lg:border-t-0' : ''} ${i > 0 ? 'lg:border-l lg:border-canvas/20' : ''}`}>
              <p className="font-display text-4xl font-bold leading-none !text-gold-soft sm:text-5xl">
                {m.value}
                <span className="ml-1.5 text-lg font-semibold italic text-gold-soft sm:text-xl">{m.unit}</span>
              </p>
              <p className="mt-3 text-sm font-medium leading-snug text-canvas/85 sm:text-base">{m.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}