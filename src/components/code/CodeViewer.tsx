import { Check, Copy, FileCode, Terminal, TriangleExclamationPoint } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { cleanCode, diffKeys, parseCode } from '../../lib/code'
import { fa } from '../../lib/fa'
import { tones } from '../../lib/tone'
import type { CodeExample, CodeNote, CodeStateKey, Lang } from '../../types'
import { useHighlighted, type TokenLine } from './highlighter'
import { LanguageSelector } from './LanguageSelector'

interface CodeViewerProps {
  example: CodeExample
  state: CodeStateKey
  lang: Lang
  onLangChange: (lang: Lang) => void
  activeNote: number | null
  showDiff: boolean
  /** Fixed height for the scrolling code area (presentation slides). */
  bodyHeight?: number
  compact?: boolean
}

const ADDED_RGB = '79, 214, 156'
const REMOVED_RGB = '244, 122, 122'

export function CodeViewer({
  example,
  state,
  lang,
  onLangChange,
  activeNote,
  showDiff,
  bodyHeight,
  compact,
}: CodeViewerProps) {
  const current = state === 'before' && example.before ? example.before : example.after
  const source = current.code[lang]
  const copyText = useMemo(() => cleanCode(source), [source])

  return (
    <div className="flex min-w-0 flex-col overflow-hidden rounded-[var(--radius-card)] border border-ink-600 bg-[#0b1122] shadow-[0_24px_60px_-30px_rgba(0,0,0,0.8)]">
      <div className="flex items-center gap-2 border-b border-ink-600 bg-ink-850/80 px-3 py-2" dir="ltr">
        <div className="flex min-w-0 items-center gap-2 rounded-md bg-ink-750 px-2.5 py-1 font-mono text-[12.5px] text-fg-soft">
          <FileCode className="size-3.5 shrink-0 text-cyan" aria-hidden />
          <span className="truncate">{example.fileName[lang]}</span>
        </div>
        <StateBadge state={state} hasBefore={Boolean(example.before)} />
        <div className="ms-auto flex items-center gap-2">
          <LanguageSelector value={lang} onChange={onLangChange} />
          <CopyButton text={copyText} />
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={lang}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22, ease: [0.25, 0.8, 0.25, 1] }}
          className="flex min-h-0 flex-col"
        >
          <CodeLines
            example={example}
            lang={lang}
            state={state}
            activeNote={activeNote}
            notes={current.notes}
            showDiff={showDiff}
            bodyHeight={bodyHeight}
            compact={compact}
          />
          <Output text={current.output[lang]} compact={compact} />
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

function StateBadge({ state, hasBefore }: { state: CodeStateKey; hasBefore: boolean }) {
  if (!hasBefore) return null
  const before = state === 'before'
  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.span
        key={state}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.2 }}
        dir="rtl"
        className={`hidden rounded-full border px-2 py-0.5 text-[11.5px] sm:inline-block ${
          before ? 'border-amber/30 bg-amber/10 text-amber-soft' : 'border-green/30 bg-green/10 text-green-soft'
        }`}
      >
        {before ? 'نسخه مشکل دار' : 'نسخه بهتر'}
      </motion.span>
    </AnimatePresence>
  )
}

function CopyButton({ text }: { text: string }) {
  const [status, setStatus] = useState<'idle' | 'done' | 'failed'>('idle')
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  async function copy() {
    let ok = false
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text)
        ok = true
      }
    } catch {
      ok = false
    }
    if (!ok) {
      // Fallback for insecure origins (for example opening over a LAN IP)
      const area = document.createElement('textarea')
      area.value = text
      area.setAttribute('readonly', '')
      area.style.position = 'fixed'
      area.style.opacity = '0'
      document.body.appendChild(area)
      area.select()
      try {
        ok = document.execCommand('copy')
      } catch {
        ok = false
      }
      area.remove()
    }
    setStatus(ok ? 'done' : 'failed')
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setStatus('idle'), 1800)
  }

  const label = status === 'done' ? 'کپی شد' : status === 'failed' ? 'کپی نشد' : 'کپی'
  return (
    <button
      type="button"
      onClick={copy}
      aria-label="کپی کردن کد"
      aria-live="polite"
      className={`flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-[12.5px] transition-colors ${
        status === 'done'
          ? 'border-green/40 bg-green/10 text-green-soft'
          : status === 'failed'
            ? 'border-red/40 bg-red/10 text-red-soft'
            : 'border-ink-500/80 bg-ink-800 text-fg-soft hover:border-ink-500 hover:bg-ink-700'
      }`}
    >
      {status === 'done' ? <Check className="size-3.5" aria-hidden /> : <Copy className="size-3.5" aria-hidden />}
      <span dir="rtl">{label}</span>
    </button>
  )
}

interface CodeLinesProps {
  example: CodeExample
  lang: Lang
  state: CodeStateKey
  activeNote: number | null
  notes: CodeNote[]
  showDiff: boolean
  bodyHeight?: number
  compact?: boolean
}

function CodeLines({ example, lang, state, activeNote, notes, showDiff, bodyHeight, compact }: CodeLinesProps) {
  const beforeLines = useMemo(() => (example.before ? parseCode(example.before.code[lang]) : []), [example, lang])
  const afterLines = useMemo(() => parseCode(example.after.code[lang]), [example, lang])
  const keys = useMemo(
    () =>
      diffKeys(
        beforeLines.map((l) => l.text),
        afterLines.map((l) => l.text),
      ),
    [beforeLines, afterLines],
  )

  const beforeHl = useHighlighted(beforeLines.map((l) => l.text).join('\n'), lang)
  const afterHl = useHighlighted(afterLines.map((l) => l.text).join('\n'), lang)

  const isAfter = state === 'after' || !example.before
  const lines = isAfter ? afterLines : beforeLines
  const lineKeys = isAfter ? keys.afterKeys : keys.beforeKeys
  const hl = isAfter ? afterHl : beforeHl
  const tokens: TokenLine[] | null = hl.status === 'ready' ? hl.lines : null

  const afterKeySet = useMemo(() => new Set(keys.afterKeys), [keys])
  const toneOf = useMemo(() => new Map(notes.map((n) => [n.id, n.tone])), [notes])

  const scroller = useRef<HTMLDivElement>(null)
  // Keep the lines of the selected note in view inside the code panel.
  useEffect(() => {
    if (activeNote === null || !scroller.current) return
    const el = scroller.current.querySelector<HTMLElement>(`[data-notes~="${activeNote}"]`)
    if (!el) return
    const box = scroller.current
    const top = el.offsetTop - box.clientHeight * 0.25
    box.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
  }, [activeNote, state, lang])

  // Mark the first line of each contiguous note group for its number badge.
  const badgeAt = new Map<number, number>()
  lines.forEach((line, i) => {
    for (const id of line.notes) {
      if (!lines[i - 1]?.notes.includes(id) && !badgeAt.has(i)) badgeAt.set(i, id)
    }
  })

  const size = compact ? 'text-[13px] leading-[21px]' : 'text-[13.5px] leading-[22px]'

  return (
    <div
      ref={scroller}
      dir="ltr"
      className={`scroll-thin relative overflow-auto py-3 font-mono ${size}`}
      style={{ height: bodyHeight, maxHeight: bodyHeight ? undefined : 560 }}
      tabIndex={0}
      role="region"
      aria-label={`کد ${lang === 'js' ? 'JavaScript' : lang === 'cs' ? 'C#' : 'Python'}`}
    >
      {hl.status === 'error' && (
        <p dir="rtl" className="px-4 pb-2 text-[12px] text-amber-soft">
          رنگ آمیزی کد بارگذاری نشد؛ کد بدون رنگ نمایش داده میشود.
        </p>
      )}
      <div className="min-w-max">
        <AnimatePresence initial={false}>
          {lines.map((line, i) => {
            const key = lineKeys[i]
            const added = isAfter && Boolean(example.before) && key.startsWith('a')
            const removedLater = !isAfter && !afterKeySet.has(key)
            const lit = activeNote !== null && line.notes.includes(activeNote)
            const dim = activeNote !== null && !lit
            const tone = line.notes.length ? toneOf.get(line.notes[0]) : undefined
            const litTone = lit && activeNote !== null ? toneOf.get(activeNote) : undefined
            const diffTint = showDiff && added ? ADDED_RGB : showDiff && removedLater ? REMOVED_RGB : null
            const restBg = litTone
              ? `rgba(${tones[litTone].rgb}, 0.13)`
              : diffTint
                ? `rgba(${diffTint}, 0.12)`
                : 'rgba(0,0,0,0)'

            return (
              <motion.div
                key={key}
                data-notes={line.notes.join(' ')}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{
                  height: 0,
                  opacity: 0,
                  backgroundColor: `rgba(${REMOVED_RGB}, 0.32)`,
                  transition: {
                    backgroundColor: { duration: 0.18 },
                    height: { delay: 0.32, duration: 0.38, ease: [0.45, 0, 0.1, 1] },
                    opacity: { delay: 0.3, duration: 0.3 },
                  },
                }}
                transition={{
                  height: { delay: 0.55, duration: 0.42, ease: [0.45, 0, 0.1, 1] },
                  opacity: { delay: 0.55, duration: 0.35 },
                }}
                className="relative overflow-hidden"
              >
                {added && (
                  <motion.span
                    aria-hidden
                    className="pointer-events-none absolute inset-0"
                    style={{ backgroundColor: `rgba(${ADDED_RGB}, 0.28)` }}
                    initial={{ opacity: 1 }}
                    animate={{ opacity: 0 }}
                    transition={{ delay: 1.15, duration: 1.2 }}
                  />
                )}
                <div
                  className="relative flex pe-6 transition-[background-color,opacity] duration-200"
                  style={{ backgroundColor: restBg, opacity: dim ? 0.45 : 1 }}
                >
                <span
                  className={`w-11 shrink-0 select-none pe-3 text-end tabular-nums ${lit ? 'text-fg-soft' : 'text-faint/70'}`}
                  aria-hidden
                >
                  {i + 1}
                </span>
                <span className="relative w-8 shrink-0 select-none" aria-hidden>
                  {tone && (
                    <span className={`absolute inset-y-0 start-1 w-[3px] rounded-full ${tones[tone].bar} ${lit ? 'opacity-100' : 'opacity-35'}`} />
                  )}
                  {badgeAt.has(i) && (
                    <span
                      className={`absolute start-2.5 top-1/2 flex size-[17px] -translate-y-1/2 items-center justify-center rounded-full font-sans text-[10px] font-bold text-ink-950 ${tones[toneOf.get(badgeAt.get(i)!) ?? 'info'].bar}`}
                    >
                      {fa(badgeAt.get(i)!)}
                    </span>
                  )}
                </span>
                {showDiff && (added || removedLater) && (
                  <span className={`absolute start-1 w-3 select-none ${added ? 'text-green' : 'text-red'}`} aria-hidden>
                    {added ? '+' : '−'}
                  </span>
                )}
                <code className="whitespace-pre ps-1.5">
                  {tokens?.[i] && tokens[i].length
                    ? tokens[i].map((t, j) => (
                        <span key={j} style={{ color: t.color, fontStyle: t.fontStyle === 1 ? 'italic' : undefined }}>
                          {t.content}
                        </span>
                      ))
                    : line.text || ' '}
                </code>
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </div>
  )
}

function Output({ text, compact }: { text: string; compact?: boolean }) {
  const lines = text.split('\n')
  return (
    <div className="border-t border-ink-600 bg-ink-950/70 px-4 py-2.5" dir="ltr">
      <div className="mb-1 flex items-center gap-1.5 text-[11.5px] text-muted" dir="rtl">
        <Terminal className="size-3.5" aria-hidden />
        <span>خروجی برنامه</span>
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.pre
          key={text}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, delay: 0.1 }}
          className={`m-0 whitespace-pre-wrap font-mono ${compact ? 'text-[12px] leading-[19px]' : 'text-[12.5px] leading-5'}`}
        >
          {lines.map((line, i) => {
            const isError = /^(?:Error:|Unhandled exception\.|Traceback |[A-Z]\w*(?:Error|Exception):)/.test(line)
            return (
              <div key={i} className={`flex items-center gap-1.5 ${isError ? 'text-red-soft' : 'text-fg-soft'}`}>
                {isError ? (
                  <TriangleExclamationPoint className="size-3.5 shrink-0 text-red" aria-label="خطا" />
                ) : (
                  <span className="text-faint" aria-hidden>
                    ›
                  </span>
                )}
                <span>{line}</span>
              </div>
            )
          })}
        </motion.pre>
      </AnimatePresence>
    </div>
  )
}
