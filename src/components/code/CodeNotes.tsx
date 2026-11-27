import { AnimatePresence, motion } from 'motion/react'
import { fa } from '../../lib/fa'
import { tones } from '../../lib/tone'
import type { CodeNote } from '../../types'
import { RichText } from '../ui/RichText'

interface CodeNotesProps {
  notes: CodeNote[]
  active: number | null
  pinned: number | null
  onHover: (id: number | null) => void
  onPin: (id: number | null) => void
  listKey: string
  compact?: boolean
}

export function CodeNotes({ notes, active, pinned, onHover, onPin, listKey, compact }: CodeNotesProps) {
  return (
    <div>
      <p className="mb-2 text-[12.5px] text-muted">توضیح خط به خط: روی هر مورد بزنید تا خط هایش در کد روشن شود.</p>
      <AnimatePresence mode="wait" initial={false}>
        <motion.ol
          key={listKey}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: [0.25, 0.8, 0.25, 1] }}
          className="flex flex-col gap-2"
        >
          {notes.map((note, i) => {
            const tone = tones[note.tone]
            const Icon = tone.icon
            const isActive = active === note.id
            return (
              <motion.li
                key={note.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 + i * 0.06, duration: 0.3 }}
              >
                <button
                  type="button"
                  aria-pressed={pinned === note.id}
                  onMouseEnter={() => onHover(note.id)}
                  onMouseLeave={() => onHover(null)}
                  onFocus={() => onHover(note.id)}
                  onBlur={() => onHover(null)}
                  onClick={() => onPin(pinned === note.id ? null : note.id)}
                  className={`group flex w-full items-start gap-3 rounded-xl border px-3 text-start transition-colors ${
                    compact ? 'py-2' : 'py-2.5'
                  } ${isActive ? `${tone.border} ${tone.bg}` : 'border-ink-600 bg-ink-800/60 hover:border-ink-500'}`}
                >
                  <span
                    className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-[12px] font-bold text-ink-950 ${tone.bar}`}
                    aria-hidden
                  >
                    {fa(note.id)}
                  </span>
                  <span className={`min-w-0 flex-1 text-fg-soft ${compact ? 'text-[13.5px] leading-[1.85]' : 'text-[14.5px] leading-[1.9]'}`}>
                    <span className={`me-1.5 inline-flex items-center gap-1 align-[-2px] text-[12px] font-semibold ${tone.text}`}>
                      <Icon className="size-3.5" aria-hidden />
                      {tone.label}
                    </span>
                    <RichText text={note.text} terms={false} />
                  </span>
                </button>
              </motion.li>
            )
          })}
        </motion.ol>
      </AnimatePresence>
    </div>
  )
}
