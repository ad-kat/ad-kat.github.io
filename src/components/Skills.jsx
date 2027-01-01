import { useState } from 'react'
import { skillGroups } from '../data/data.js'

export default function Skills() {
  const [open, setOpen] = useState(() => new Set([0, 1]))
  const toggle = (i) =>
    setOpen((prev) => {
      const next = new Set(prev)
      next.has(i) ? next.delete(i) : next.add(i)
      return next
    })

  return (
    <section id="skills" className="mx-auto max-w-4xl px-5 py-16 sm:px-6 sm:py-20">
      <p className="text-xs font-semibold uppercase tracking-widest text-lilac">toolbox</p>
      <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">Skills</h2>

      <div className="mt-8 border-t border-line">
        {skillGroups.map((group, i) => {
          const isOpen = open.has(i)
          return (
            <div key={group.label} className="border-b border-line">
              <button
                type="button"
                onClick={() => toggle(i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 py-5 text-left"
              >
                <span className="font-display text-xl font-bold text-ink sm:text-2xl">{group.label}</span>
                <span aria-hidden="true" className="text-3xl font-light leading-none text-violet">{isOpen ? '×' : '+'}</span>
              </button>
              {(
                <div className={`flex-wrap gap-2 pb-6 ${isOpen ? 'flex' : 'hidden'}`}>
                  {group.items.map((item) => (
                    <span key={item} className="rounded-[9999px] border border-line bg-canvas px-4 py-1.5 text-sm text-ink">
                      {item}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
