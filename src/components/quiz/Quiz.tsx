import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { quizQuestions } from '../../data/quizQuestions'
import { recordQuizScore } from '../../hooks/useProgress'
import { fa } from '../../lib/fa'
import { useSection } from '../section/SectionContext'
import { QuizQuestion, type QuizResponse } from './QuizQuestion'
import { QuizResults } from './QuizResults'

export function Quiz() {
  const { mode } = useSection()
  const slide = mode !== 'explore'
  const [index, setIndex] = useState(0)
  const [responses, setResponses] = useState<Record<string, QuizResponse>>({})
  const [finished, setFinished] = useState(false)

  const question = quizQuestions[index]
  const response = responses[question.id]
  const score = quizQuestions.filter((q) => responses[q.id]?.correct).length
  const answered = quizQuestions.filter((q) => responses[q.id]?.submitted).length
  const isLast = index === quizQuestions.length - 1

  useEffect(() => {
    if (finished) recordQuizScore(score)
  }, [finished, score])

  function restart() {
    setResponses({})
    setIndex(0)
    setFinished(false)
  }

  if (finished) {
    return <QuizResults responses={responses} score={score} onRestart={restart} compact={slide} />
  }

  return (
    <div className={`flex flex-col gap-4 ${slide ? 'h-full' : ''}`}>
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-[14px] font-semibold text-fg">
          سوال {fa(index + 1)} از {fa(quizQuestions.length)}
        </span>
        <ol className="m-0 flex list-none items-center gap-1.5 p-0" aria-label="وضعیت سوال ها">
          {quizQuestions.map((q, i) => {
            const r = responses[q.id]
            const state = r?.submitted ? (r.correct ? 'right' : 'wrong') : 'open'
            return (
              <li key={q.id}>
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`سوال ${fa(i + 1)}${state === 'right' ? '، درست' : state === 'wrong' ? '، نادرست' : ''}`}
                  aria-current={i === index ? 'step' : undefined}
                  className={`block h-2.5 rounded-full transition-all ${i === index ? 'w-6' : 'w-2.5'} ${
                    state === 'right' ? 'bg-green' : state === 'wrong' ? 'bg-red' : i === index ? 'bg-cyan' : 'bg-ink-600 hover:bg-ink-500'
                  }`}
                />
              </li>
            )
          })}
        </ol>
        <span className="ms-auto rounded-full border border-ink-600 bg-ink-800 px-3 py-1 text-[13px] text-fg-soft" aria-live="polite">
          امتیاز: <span className="font-bold text-green-soft">{fa(score)}</span> از {fa(answered)} پاسخ
        </span>
      </div>

      <div className={`rounded-[var(--radius-card)] border border-ink-600 bg-ink-800/40 p-5 ${slide ? 'scroll-thin min-h-0 flex-1 overflow-y-auto' : ''}`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={question.id}
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 24 }}
            transition={{ duration: 0.3, ease: [0.25, 0.8, 0.25, 1] }}
          >
            <QuizQuestion
              question={question}
              response={response}
              onChange={(update) =>
                setResponses((prev) => ({
                  ...prev,
                  [question.id]: typeof update === 'function' ? update(prev[question.id]) : update,
                }))
              }
              compact={slide}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
          disabled={index === 0}
          className="flex h-10 items-center gap-1.5 rounded-xl border border-ink-500 bg-ink-800 px-4 text-[14px] text-fg-soft transition hover:bg-ink-700 disabled:opacity-35"
        >
          <ArrowRight className="size-4" aria-hidden />
          قبلی
        </button>
        {isLast ? (
          <button
            type="button"
            onClick={() => setFinished(true)}
            disabled={answered < quizQuestions.length}
            className="flex h-10 items-center gap-1.5 rounded-xl bg-cyan px-5 text-[14px] font-bold text-ink-950 transition hover:brightness-110 disabled:bg-ink-600 disabled:text-muted"
          >
            {answered < quizQuestions.length ? `${fa(quizQuestions.length - answered)} سوال بی پاسخ مانده` : 'دیدن نتیجه'}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setIndex((i) => Math.min(quizQuestions.length - 1, i + 1))}
            className={`flex h-10 items-center gap-1.5 rounded-xl px-4 text-[14px] font-semibold transition ${
              response?.submitted ? 'bg-cyan text-ink-950 hover:brightness-110' : 'border border-ink-500 bg-ink-800 text-fg-soft hover:bg-ink-700'
            }`}
          >
            {response?.submitted ? 'سوال بعدی' : 'رد شدن'}
            <ArrowLeft className="size-4" aria-hidden />
          </button>
        )}
        {answered > 0 && (
          <button
            type="button"
            onClick={restart}
            className="ms-auto flex h-10 items-center gap-1.5 rounded-xl px-3 text-[13px] text-muted transition hover:text-fg"
          >
            <RotateCcw className="size-4" aria-hidden />
            از اول
          </button>
        )}
      </div>
    </div>
  )
}
