import { GitCompareArrows } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { setPrefs, usePrefs } from '../../hooks/usePrefs'
import type { CodeExample, CodeStateKey, Lang } from '../../types'
import { useSection } from '../section/SectionContext'
import { RichText } from '../ui/RichText'
import { BeforeAfterToggle } from './BeforeAfterToggle'
import { CodeNotes } from './CodeNotes'
import { CodeViewer } from './CodeViewer'

/**
 * The full code block of a lesson: before/after switch, language switch,
 * highlighted code with animated line changes, output and line notes.
 * Before/after is the section step, so presentation arrows drive it too.
 */
export function CodeLesson({ example }: { example: CodeExample }) {
  const { mode, step, setStep } = useSection()
  const prefs = usePrefs()
  const [lang, setLangState] = useState<Lang>(prefs.lang)
  const [pinned, setPinned] = useState<number | null>(null)
  const [hovered, setHovered] = useState<number | null>(null)
  const [showDiff, setShowDiff] = useState(false)

  const hasBefore = Boolean(example.before)
  const state: CodeStateKey = hasBefore && step === 0 ? 'before' : 'after'
  const current = state === 'before' && example.before ? example.before : example.after
  const active = hovered ?? pinned
  const slide = mode !== 'explore'

  function setLang(next: Lang) {
    setLangState(next)
    setPrefs({ lang: next })
  }

  function setState(next: CodeStateKey) {
    setPinned(null)
    setHovered(null)
    setStep(next === 'before' ? 0 : 1)
  }

  return (
    <div className={`@container grid gap-5 ${slide ? 'h-full grid-cols-[380px_minmax(0,1fr)]' : '@4xl:grid-cols-[minmax(300px,380px)_minmax(0,1fr)]'}`}>
      <div className={`flex min-w-0 flex-col gap-4 ${slide ? 'min-h-0' : ''}`}>
        {hasBefore && (
          <div className="flex flex-wrap items-center gap-2">
            <BeforeAfterToggle value={state} onChange={setState} />
          </div>
        )}
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={state}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className={`m-0 text-fg-soft ${slide ? 'text-[15px] leading-[1.95]' : 'text-[15.5px] leading-[2]'}`}
          >
            <RichText text={current.summary} />
          </motion.p>
        </AnimatePresence>
        <div className={slide ? 'scroll-thin -me-2 min-h-0 flex-1 overflow-y-auto pe-2' : ''}>
          <CodeNotes
            notes={current.notes}
            active={active}
            pinned={pinned}
            onHover={setHovered}
            onPin={setPinned}
            listKey={`${state}`}
            compact={slide}
          />
        </div>
        {hasBefore && (
          <label className="flex cursor-pointer items-center gap-2.5 text-[13px] text-muted select-none">
            <input
              type="checkbox"
              checked={showDiff}
              onChange={(e) => setShowDiff(e.target.checked)}
              className="peer sr-only"
            />
            <span
              aria-hidden
              className="relative h-5 w-9 rounded-full bg-ink-600 transition-colors peer-checked:bg-cyan/70 peer-focus-visible:outline-2 peer-focus-visible:outline-cyan after:absolute after:top-0.5 after:start-0.5 after:size-4 after:rounded-full after:bg-fg after:transition-all peer-checked:after:start-[18px]"
            />
            <GitCompareArrows className="size-4" aria-hidden />
            همیشه تفاوت ها را نشان بده (خط حذف شده و خط تازه)
          </label>
        )}
      </div>

      <div className="min-w-0">
        <CodeViewer
          example={example}
          state={state}
          lang={lang}
          onLangChange={setLang}
          activeNote={active}
          showDiff={showDiff}
          bodyHeight={slide ? 436 : undefined}
          compact={slide}
        />
      </div>
    </div>
  )
}
