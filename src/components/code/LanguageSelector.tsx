import { motion } from 'motion/react'
import { useId, useRef } from 'react'
import type { Lang } from '../../types'

const LANGS: { id: Lang; label: string; dot: string }[] = [
  { id: 'js', label: 'JavaScript', dot: '#f7df1e' },
  { id: 'cs', label: 'C#', dot: '#a179dc' },
  { id: 'py', label: 'Python', dot: '#3776ab' },
]

export function LanguageSelector({ value, onChange }: { value: Lang; onChange: (lang: Lang) => void }) {
  const group = useId()
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([])

  return (
    <div
      role="radiogroup"
      aria-label="زبان برنامه نویسی"
      dir="ltr"
      className="relative flex items-center rounded-lg border border-ink-500/80 bg-ink-850 p-0.5"
    >
      {LANGS.map((lang, index) => {
        const active = lang.id === value
        return (
          <button
            key={lang.id}
            ref={(el) => {
              buttonRefs.current[index] = el
            }}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(lang.id)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
                e.preventDefault()
                e.stopPropagation()
                const step = e.key === 'ArrowRight' ? 1 : -1
                const nextIndex = (index + step + LANGS.length) % LANGS.length
                onChange(LANGS[nextIndex].id)
                buttonRefs.current[nextIndex]?.focus()
              }
            }}
            className={`relative z-10 flex h-7 items-center gap-1.5 rounded-md px-2.5 font-mono text-[12.5px] transition-colors ${
              active ? 'text-fg' : 'text-muted hover:text-fg-soft'
            }`}
          >
            {active && (
              <motion.span
                layoutId={`lang-pill-${group}`}
                className="absolute inset-0 -z-10 rounded-md bg-ink-600"
                transition={{ type: 'spring', bounce: 0.15, duration: 0.4 }}
              />
            )}
            <span className="size-1.5 rounded-full" style={{ background: lang.dot }} aria-hidden />
            {lang.label}
          </button>
        )
      })}
    </div>
  )
}
