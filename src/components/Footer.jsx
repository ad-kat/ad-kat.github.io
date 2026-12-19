import { profile } from '../data/data.js'

const linkClass = 'text-base font-medium text-violet underline underline-offset-2 hover:text-orchid'

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-line bg-panel/40">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <p className="text-xs font-semibold uppercase tracking-widest text-pink">contact</p>
        <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
          Let's build something meaningful.
        </h2>
        <p className="mt-3 max-w-3xl text-base text-mute">
          I'm open to 2027 new graduate opportunities in software engineering, backend systems, AI infrastructure and cloud engineering. {profile.location}.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
          <a href={`mailto:${profile.email}`} className={linkClass}>Email</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className={linkClass}>LinkedIn</a>
          <a href={profile.github} target="_blank" rel="noreferrer" className={linkClass}>GitHub</a>
          <a href={profile.resumeSDE} target="_blank" rel="noreferrer" className={linkClass}>Resume – SDE</a>
          <a href={profile.resumeAI} target="_blank" rel="noreferrer" className={linkClass}>Resume – AI</a>
          <img src="/crest.png" alt="" aria-hidden="true" className="ml-auto h-8 w-8 opacity-50" />
        </div>
      </div>
    </footer>
  )
}
