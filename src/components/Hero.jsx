import { motion } from 'framer-motion'
import { profile, engineeringMetrics } from '../data/data.js'

const btnClass = "rounded-md border border-line px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-violet hover:text-violet"

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-36">

      <div className="relative mx-auto max-w-7xl px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.5 }}
          className="font-display text-5xl font-semibold leading-[1.05] text-ink sm:text-6xl"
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
          <a href="#projects" className={btnClass}>view projects</a>
          {profile.resumeSDE && (
            <a href={profile.resumeSDE} target="_blank" rel="noreferrer" className={btnClass}>Resume SDE</a>
          )}
          {profile.resumeAI && (
            <a href={profile.resumeAI} target="_blank" rel="noreferrer" className={btnClass}>Resume AI</a>
          )}
          <a href={profile.github} target="_blank" rel="noreferrer" className={btnClass}>github</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className={btnClass}>linkedin</a>
          <a href={`mailto:${profile.email}`} className={btnClass}>email me</a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.5 }}
          className="mt-12 mx-auto max-w-3xl grid grid-cols-2 gap-4 sm:grid-cols-4"
        >
          {engineeringMetrics.map((m) => (
            <div key={m.value} className="rounded-lg border border-line bg-panel p-4 text-center">
              <p className="font-mono text-lg font-semibold text-violet sm:text-xl">{m.value}</p>
              <p className="mt-1 font-mono text-xs text-mute">{m.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}