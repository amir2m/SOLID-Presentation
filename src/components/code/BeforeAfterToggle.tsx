import { CircleCheck, TriangleExclamationPoint } from 'lucide-react'
import { motion } from 'motion/react'
import { useId } from 'react'
import type { CodeStateKey } from '../../types'

const OPTIONS: { id: CodeStateKey; label: string; hint: string }[] = [
  { id: 'before', label: 'قبل', hint: 'کد مشکل دار' },
  { id: 'after', label: 'بعد', hint: 'کد بهتر' },
]

export function BeforeAfterToggle({
  value,
  onChange,
}: {
  value: CodeStateKey
  onChange: (value: CodeStateKey) => void
}) {
  const group = useId()
  return (
    <div role="radiogroup" aria-label="نسخه کد" className="flex items-center rounded-xl border border-ink-500/80 bg-ink-850 p-1">
      {OPTIONS.map((option) => {
        const active = option.id === value
        const Icon = option.id === 'before' ? TriangleExclamationPoint : CircleCheck
        const color = option.id === 'before' ? 'text-amber' : 'text-green'
        return (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(option.id)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
                e.preventDefault()
                e.stopPropagation()
                onChange(value === 'before' ? 'after' : 'before')
              }
            }}
            className={`relative z-10 flex h-9 items-center gap-2 rounded-lg px-3.5 text-[14px] transition-colors ${
              active ? 'text-fg' : 'text-muted hover:text-fg-soft'
            }`}
          >
            {active && (
              <motion.span
                layoutId={`ba-pill-${group}`}
                className={`absolute inset-0 -z-10 rounded-lg border ${
                  option.id === 'before' ? 'border-amber/30 bg-amber/12' : 'border-green/30 bg-green/12'
                }`}
                transition={{ type: 'spring', bounce: 0.15, duration: 0.45 }}
              />
            )}
            <Icon className={`size-4 ${active ? color : ''}`} aria-hidden />
            <span className="font-semibold">{option.label}</span>
            <span className={`text-[13px] ${active ? 'text-fg-soft' : 'text-faint'}`}>{option.hint}</span>
          </button>
        )
      })}
    </div>
  )
}
