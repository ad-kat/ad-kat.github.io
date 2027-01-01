import { useState } from 'react'
import { motion } from 'framer-motion'
import { publications, profile } from '../data/data.js'

function Contribution({ text }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="mt-2">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 border-t border-line pt-3 text-left sm:hidden"
      >
        <span className="text-xs font-semibold uppercase tracking-widest text-violet">My contribution</span>
        <span aria-hidden="true" className="text-2xl font-light leading-none text-violet">{open ? '×' : '+'}</span>
      </button>
      <p className={`mt-2 text-base text-mute ${open ? 'block' : 'hidden'} sm:block`}>
        <span className="hidden text-xs font-semibold uppercase tracking-widest text-violet sm:inline">My contribution. </span>
        {text}
      </p>
    </div>
  )
}

export default function Publications() {
  return (
    <section id="publications" className="mx-auto max-w-7xl px-6 py-20">
      <p className="text-xs font-semibold uppercase tracking-widest text-plum">research</p>
      <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">Research and Publications</h2>
      <p className="mt-3 max-w-6xl text-base text-mute">
        Peer-reviewed research on tele-audiology and AI-assisted ear-disease screening, conducted in
        collaboration with an ENT research group in Lucknow, India.
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        <a
          href={profile.orcid}
          target="_blank"
          rel="noreferrer"
          className="rounded-[9999px] border border-line bg-panel px-3 py-1.5 text-sm text-mute transition-colors hover:border-violet hover:text-violet"
        >
          ORCID
        </a>
        <a
          href={profile.researchgate}
          target="_blank"
          rel="noreferrer"
          className="rounded-[9999px] border border-line bg-panel px-3 py-1.5 text-sm text-mute transition-colors hover:border-violet hover:text-violet"
        >
          ResearchGate
        </a>
      </div>

      <div className="mt-8 space-y-5">
        {publications.map((pub, i) => (
          <motion.div
            key={pub.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="rounded-[8px] border border-line bg-panel p-6 transition-colors hover:border-violet/50"
          >
            <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
              <h3 className="font-display text-xl font-bold leading-snug text-violet sm:text-2xl">{pub.title}</h3>
              <a
                href={pub.doi}
                target="_blank"
                rel="noreferrer"
                className="shrink-0 text-sm text-violet underline underline-offset-2 hover:text-orchid"
              >
                view doi
              </a>
            </div>
            <p className="mt-1 text-sm text-mute">
              {pub.venue} · {pub.date}
            </p>
            {pub.contribution && <Contribution text={pub.contribution} />}
            {pub.summary && (
              <p className="mt-2 text-base text-mute leading-relaxed">{pub.summary}</p>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  )
}