import { useId, useState } from 'react'
import { glossary } from '../../data/glossary'

/**
 * Renders Persian text with two small markups:
 *   `Identifier`  -> isolated LTR code identifier
 *   {{term}}      -> isolated LTR English term (with a glossary tooltip when known)
 */
export function RichText({ text, terms = true }: { text: string; terms?: boolean }) {
  const parts = text.split(/(`[^`]+`|\{\{[^}]+\}\})/g)
  return (
    <>
      {parts.map((part, i) => {
        if (!part) return null
        if (part.startsWith('`') && part.endsWith('`')) {
          return (
            <code key={i} className="ident" dir="ltr">
              {part.slice(1, -1)}
            </code>
          )
        }
        if (part.startsWith('{{') && part.endsWith('}}')) {
          const term = part.slice(2, -2)
          const entry = glossary[term]
          if (entry && terms) return <Term key={i} term={term} fa={entry.fa} text={entry.text} />
          return (
            <bdi key={i} className="en" dir="ltr">
              {term}
            </bdi>
          )
        }
        return <span key={i}>{part}</span>
      })}
    </>
  )
}

function Term({ term, fa, text }: { term: string; fa: string; text: string }) {
  const id = useId()
  const [open, setOpen] = useState(false)
  return (
    <span className="relative inline-block">
      <bdi
        dir="ltr"
        tabIndex={0}
        role="button"
        aria-describedby={id}
        aria-expanded={open}
        className="term en"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === 'Escape') setOpen(false)
        }}
      >
        {term}
      </bdi>
      <span
        id={id}
        role="tooltip"
        dir="rtl"
        className={`pointer-events-none absolute bottom-full start-1/2 z-50 mb-2 w-64 -translate-x-1/2 rounded-xl border border-violet/25 bg-ink-750 px-3.5 py-2.5 text-start text-[13px] leading-6 text-fg-soft shadow-xl shadow-black/40 transition duration-150 rtl:translate-x-1/2 ${
          open ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-1 opacity-0'
        }`}
      >
        <span className="mb-0.5 block font-semibold text-violet-soft">{fa}</span>
        {text}
      </span>
    </span>
  )
}

