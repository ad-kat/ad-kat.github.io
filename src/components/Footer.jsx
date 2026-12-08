import { profile } from '../data/data.js'

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-line bg-panel/40">
      <div className="mx-auto max-w-7xl px-6 py-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-pink">contact</p>
        <div className="mt-2 flex items-center gap-4">
          <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
            Let's build something meaningful.
          </h2>
        </div>
        <p className="mt-2 text-xs text-mute">
          Open to 2027 new graduate opportunities in software engineering, backend systems, AI infrastructure and cloud engineering. · Stony Brook, New York, United States
        </p>

        <div className="mt-4 flex flex-wrap gap-5 justify-between items-end">
          <a href={`mailto:${profile.email}`} className="text-xs font-medium text-violet underline underline-offset-2 hover:text-orchid transition-colors">email me</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-xs font-medium text-violet underline underline-offset-2 hover:text-orchid transition-colors">linkedin</a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="text-xs font-medium text-violet underline underline-offset-2 hover:text-orchid transition-colors">github</a>
          <a href={profile.orcid} target="_blank" rel="noreferrer" className="text-xs font-medium text-violet underline underline-offset-2 hover:text-orchid transition-colors">orcid</a>
          <a href={profile.researchgate} target="_blank" rel="noreferrer" className="text-xs font-medium text-violet underline underline-offset-2 hover:text-orchid transition-colors">researchgate</a>
          <img src="/crest.png" alt="crest" className="ml-auto h-8 w-8 opacity-50" />
        </div>
      </div>
    </footer>
  )
}