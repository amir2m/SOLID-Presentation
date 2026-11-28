import { Check, CircleCheck, CircleX, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { fa } from '../../lib/fa'
import type { ChoiceQuestion, LetterChoice, MatchQuestion, QuizQuestion as Question } from '../../data/quizQuestions'
import type { Lang } from '../../types'
import { useHighlighted } from '../code/highlighter'
import { RichText } from '../ui/RichText'

export interface QuizResponse {
  choice?: number
  matches?: Record<number, LetterChoice>
  submitted: boolean
  correct: boolean
}

/** A new response, or a function of the previous one (safe for quick successive clicks). */
export type ResponseUpdate = QuizResponse | ((prev: QuizResponse | undefined) => QuizResponse)

const OPTION_LABELS = ['الف', 'ب', 'ج', 'د']
const LETTERS: LetterChoice[] = ['S', 'O', 'L', 'I', 'D']

export function QuizQuestion({
  question,
  response,
  onChange,
  compact,
}: {
  question: Question
  response?: QuizResponse
  onChange: (update: ResponseUpdate) => void
  compact?: boolean
}) {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <span className="mb-2 inline-block rounded-full border border-violet/30 bg-violet/10 px-2.5 py-0.5 text-[12px] text-violet-soft">
          {question.kindLabel}
        </span>
        <p className={`m-0 font-bold text-fg ${compact ? 'text-[18px] leading-[1.85]' : 'text-[18px] leading-[1.9]'}`}>
          <RichText text={question.prompt} />
        </p>
      </div>
      {question.code && <SnippetBlock source={question.code.source} lang={question.code.lang} />}
      {question.type === 'choice' ? (
        <ChoiceOptions question={question} response={response} onChange={onChange} compact={compact} />
      ) : (
        <MatchRows question={question} response={response} onChange={onChange} />
      )}
      <AnimatePresence>
        {response?.submitted && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.25, 0.8, 0.25, 1] }}
            role="status"
            aria-live="polite"
            className={`rounded-[var(--radius-card)] border px-4 py-3 ${
              response.correct ? 'border-green/35 bg-green/[0.07]' : 'border-amber/35 bg-amber/[0.07]'
            }`}
          >
            <p className={`m-0 mb-1 flex items-center gap-2 text-[15px] font-bold ${response.correct ? 'text-green-soft' : 'text-amber-soft'}`}>
              {response.correct ? <CircleCheck className="size-5" aria-hidden /> : <CircleX className="size-5" aria-hidden />}
              {response.correct ? 'درست است!' : question.type === 'match' ? 'بعضی جفت ها درست نبودند.' : 'این گزینه درست نیست.'}
            </p>
            <p className="m-0 text-[14.5px] leading-[1.95] text-fg-soft">
              <RichText text={question.explanation} />
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function ChoiceOptions({
  question,
  response,
  onChange,
  compact,
}: {
  question: ChoiceQuestion
  response?: QuizResponse
  onChange: (update: ResponseUpdate) => void
  compact?: boolean
}) {
  const locked = Boolean(response?.submitted)
  return (
    <div role="radiogroup" aria-label="گزینه ها" className="flex flex-col gap-2">
      {question.options.map((option, i) => {
        const chosen = response?.choice === i
        const isAnswer = i === question.answer
        const state = !locked ? 'idle' : isAnswer ? 'right' : chosen ? 'wrong' : 'dim'
        return (
          <button
            key={i}
            type="button"
            role="radio"
            aria-checked={chosen}
            disabled={locked}
            onClick={() => onChange({ choice: i, submitted: true, correct: isAnswer })}
            className={`flex items-center gap-3 rounded-xl border px-3.5 text-start transition-colors ${compact ? 'py-2.5' : 'py-3'} ${
              state === 'idle'
                ? 'border-ink-600 bg-ink-800/70 hover:border-cyan/40 hover:bg-ink-750'
                : state === 'right'
                  ? 'border-green/50 bg-green/10'
                  : state === 'wrong'
                    ? 'border-red/50 bg-red/10'
                    : 'border-ink-600/60 bg-ink-850/50 opacity-60'
            } disabled:cursor-default`}
          >
            <span
              className={`flex h-7 min-w-7 shrink-0 items-center justify-center rounded-lg px-1.5 text-[12.5px] font-bold ${
                state === 'right' ? 'bg-green text-ink-950' : state === 'wrong' ? 'bg-red text-ink-950' : 'bg-ink-700 text-fg-soft'
              }`}
            >
              {state === 'right' ? <Check className="size-4" aria-label="پاسخ درست" /> : state === 'wrong' ? <X className="size-4" aria-label="پاسخ شما" /> : OPTION_LABELS[i]}
            </span>
            <span className="text-[15px] leading-[1.8] text-fg">
              <RichText text={option} terms={false} />
            </span>
          </button>
        )
      })}
    </div>
  )
}

function MatchRows({
  question,
  response,
  onChange,
}: {
  question: MatchQuestion
  response?: QuizResponse
  onChange: (update: ResponseUpdate) => void
}) {
  const matches = response?.matches ?? {}
  const locked = Boolean(response?.submitted)
  const complete = question.items.every((_, i) => matches[i])

  function pick(row: number, letter: LetterChoice) {
    if (locked) return
    onChange((prev) => ({ matches: { ...(prev?.matches ?? {}), [row]: letter }, submitted: false, correct: false }))
  }

  function submit() {
    const correct = question.items.every((item, i) => matches[i] === item.answer)
    onChange({ matches, submitted: true, correct })
  }

  return (
    <div className="flex flex-col gap-2">
      {question.items.map((item, row) => {
        const chosen = matches[row]
        const right = locked && chosen === item.answer
        const wrong = locked && chosen !== item.answer
        return (
          <div
            key={row}
            className={`flex flex-wrap items-center gap-3 rounded-xl border px-3.5 py-2.5 ${
              right ? 'border-green/45 bg-green/[0.07]' : wrong ? 'border-red/45 bg-red/[0.07]' : 'border-ink-600 bg-ink-800/70'
            }`}
          >
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-ink-700 text-[12px] font-bold text-fg-soft">
              {fa(row + 1)}
            </span>
            <span className="min-w-[200px] flex-1 text-[14.5px] leading-[1.8] text-fg">
              <RichText text={item.text} terms={false} />
            </span>
            <div role="radiogroup" aria-label={`اصل مربوط به مورد ${fa(row + 1)}`} dir="ltr" className="flex gap-1">
              {LETTERS.map((letter) => {
                const active = chosen === letter
                const isAnswer = locked && letter === item.answer
                return (
                  <button
                    key={letter}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    disabled={locked}
                    onClick={() => pick(row, letter)}
                    className={`size-8 rounded-lg border text-[14px] font-black transition-colors ${
                      isAnswer
                        ? 'border-green bg-green text-ink-950'
                        : active
                          ? locked
                            ? 'border-red bg-red/80 text-ink-950'
                            : 'border-cyan bg-cyan text-ink-950'
                          : 'border-ink-500 bg-ink-850 text-fg-soft hover:border-cyan/50'
                    } disabled:cursor-default`}
                  >
                    {letter}
                  </button>
                )
              })}
            </div>
            {locked && (
              <span className="text-[12.5px]" aria-live="polite">
                {right ? (
                  <span className="flex items-center gap-1 text-green-soft">
                    <Check className="size-3.5" aria-hidden /> درست
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-red-soft">
                    <X className="size-3.5" aria-hidden /> پاسخ: <bdi className="en font-bold">{item.answer}</bdi>
                  </span>
                )}
              </span>
            )}
          </div>
        )
      })}
      {!locked && (
        <button
          type="button"
          disabled={!complete}
          onClick={submit}
          className="mt-1 h-10 self-start rounded-xl bg-cyan px-5 text-[14.5px] font-bold text-ink-950 transition hover:brightness-110 disabled:bg-ink-600 disabled:text-muted"
        >
          {complete ? 'بررسی پاسخ' : 'برای همه موارد یک حرف انتخاب کنید'}
        </button>
      )}
    </div>
  )
}

function SnippetBlock({ source, lang }: { source: string; lang: Lang }) {
  const hl = useHighlighted(source, lang)
  const lines = source.split('\n')
  return (
    <div className="overflow-hidden rounded-xl border border-ink-600 bg-[#0b1122]">
      <div dir="ltr" className="flex items-center justify-between border-b border-ink-600 px-3 py-1.5 font-mono text-[11.5px] text-muted">
        <span>{lang === 'js' ? 'JavaScript' : lang === 'cs' ? 'C#' : 'Python'}</span>
      </div>
      <pre dir="ltr" className="scroll-thin m-0 overflow-x-auto px-4 py-3 font-mono text-[13px] leading-[21px]">
        {lines.map((line, i) => (
          <div key={i} className="whitespace-pre">
            {hl.status === 'ready' && hl.lines[i]?.length
              ? hl.lines[i].map((t, j) => (
                  <span key={j} style={{ color: t.color, fontStyle: t.fontStyle === 1 ? 'italic' : undefined }}>
                    {t.content}
                  </span>
                ))
              : line || ' '}
          </div>
        ))}
      </pre>
    </div>
  )
}
