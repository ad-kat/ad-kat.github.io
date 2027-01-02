import { profile } from '../data/data.js'

const linkClass = 'border-b-2 border-gold-soft pb-0.5 text-base font-medium text-canvas hover:text-gold-soft'

export default function Footer() {
  return (
    <footer id="contact" className="bg-violet text-canvas">
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-6 sm:py-8">
        <div className="flex items-center justify-between border-t border-canvas/60 pt-4 font-mono text-xs uppercase tracking-widest text-canvas/90">
          <span>Contact</span>
          <span>Open to opportunities</span>
        </div>

        <h2 className="mt-4 font-display text-3xl font-bold leading-[1.1] !text-canvas sm:text-4xl">
          Let's build something <i className="font-normal text-gold-soft">meaningful.</i>
        </h2>

        <p className="mt-3 max-w-3xl text-base text-canvas/85">
          I'm open to 2027 new graduate opportunities in software engineering, backend systems, AI infrastructure and cloud engineering. {profile.location}.
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-3">
          <a href={`mailto:${profile.email}`} className={linkClass}>Email ↗</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className={linkClass}>LinkedIn ↗</a>
          <a href={profile.github} target="_blank" rel="noreferrer" className={linkClass}>GitHub ↗</a>
          <a href={profile.resumeSDE} target="_blank" rel="noreferrer" className={linkClass}>Resume - SDE ↗</a>
          <a href={profile.resumeAI} target="_blank" rel="noreferrer" className={linkClass}>Resume - AI ↗</a>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-canvas/30 pt-4 font-mono text-xs text-canvas/80">
          <span>© Adri Katyayan</span>
          <img src="/crest.png" alt="" aria-hidden="true" className="h-8 w-8 object-contain" />
          <a href="#top" className="hover:text-gold-soft">Back to top ↑</a>
        </div>
      </div>
    </footer>
  )
}
