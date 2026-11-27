import { BookOpen, RotateCcw, Trophy } from 'lucide-react'
import { motion } from 'motion/react'
import { principleOrder, principles } from '../../data/principles'
import { letterToPrinciple, quizQuestions } from '../../data/quizQuestions'
import { useProgress } from '../../hooks/useProgress'
import { fa } from '../../lib/fa'
import type { PrincipleId } from '../../types'
import { useSection } from '../section/SectionContext'
import type { QuizResponse } from './QuizQuestion'

function verdict(score: number, total: number) {
  const ratio = score / total
  if (ratio >= 0.9) return { title: 'عالی بود!', text: 'پنج اصل را خوب فهمیده اید و میتوانید مشکل های طراحی را در کد تشخیص دهید.' }
  if (ratio >= 0.7) return { title: 'خیلی خوب', text: 'بیشتر مفاهیم جا افتاده اند. یک مرور کوتاه روی اصلی که اشتباه داشتید کافی است.' }
  if (ratio >= 0.5) return { title: 'شروع خوبی است', text: 'ایده کلی را گرفته اید. مثال های کد و نمودارهای فصل هایی که اشتباه داشتید را دوباره ببینید.' }
  return { title: 'بیایید دوباره مرور کنیم', text: 'نگران نباشید؛ این مفاهیم با دیدن چند مثال جا میافتند. از فصل پیشنهادی شروع کنید و دوباره امتحان کنید.' }
}

export function QuizResults({
  responses,
  score,
  onRestart,
  compact,
}: {
  responses: Record<string, QuizResponse>
  score: number
  onRestart: () => void
  compact?: boolean
}) {
  const { goToChapter, mode } = useSection()
  const { quizBest } = useProgress()
  const total = quizQuestions.length
  const v = verdict(score, total)

  // Per-principle tally. Matching rows count toward the principle of each row.
  const tally: Record<PrincipleId, { right: number; total: number }> = {
    srp: { right: 0, total: 0 },
    ocp: { right: 0, total: 0 },
    lsp: { right: 0, total: 0 },
    isp: { right: 0, total: 0 },
    dip: { right: 0, total: 0 },
  }
  for (const q of quizQuestions) {
    const r = responses[q.id]
    if (q.type === 'match') {
      q.items.forEach((item, i) => {
        const id = letterToPrinciple[item.answer]
        tally[id].total++
        if (r?.matches?.[i] === item.answer) tally[id].right++
      })
    } else if (q.principle !== 'general') {
      tally[q.principle].total++
      if (r?.correct) tally[q.principle].right++
    }
  }
  const weakest = principleOrder.reduce((worst, id) =>
    tally[id].right / tally[id].total < tally[worst].right / tally[worst].total ? id : worst,
  )
  const allPerfect = principleOrder.every((id) => tally[id].right === tally[id].total)

  const radius = 54
  const circumference = 2 * Math.PI * radius

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.25, 0.8, 0.25, 1] }}
      className={`@container grid gap-6 rounded-[var(--radius-card)] border border-ink-600 bg-ink-800/40 p-6 ${compact ? 'h-full grid-cols-[300px_minmax(0,1fr)]' : '@3xl:grid-cols-[280px_minmax(0,1fr)]'}`}
    >
      <div className="flex flex-col items-center justify-center text-center">
        <div className="relative size-[150px]">
          <svg viewBox="0 0 128 128" className="size-full -rotate-90" aria-hidden>
            <circle cx="64" cy="64" r={radius} fill="none" stroke="#222c45" strokeWidth="10" />
            <motion.circle
              cx="64"
              cy="64"
              r={radius}
              fill="none"
              stroke="#4fd69c"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: circumference * (1 - score / total) }}
              transition={{ duration: 1.4, delay: 0.3, ease: [0.45, 0, 0.1, 1] }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-[40px] leading-none font-black text-fg">{fa(score)}</span>
            <span className="mt-1 text-[13px] text-muted">از {fa(total)}</span>
          </div>
        </div>
        <p className="m-0 mt-4 flex items-center gap-2 text-[22px] font-black text-fg">
          <Trophy className="size-5 text-amber" aria-hidden />
          {v.title}
        </p>
        <p className="m-0 mt-2 text-[14.5px] leading-[1.9] text-fg-soft">{v.text}</p>
        {quizBest !== null && (
          <p className="m-0 mt-2 text-[12.5px] text-faint">
            بهترین امتیاز شما: {fa(Math.max(quizBest, score))} از {fa(total)}
          </p>
        )}
      </div>

      <div className="flex min-w-0 flex-col gap-4">
        <h4 className="m-0 text-[16px] font-bold text-fg">فهم شما از هر اصل</h4>
        <ul className="m-0 flex list-none flex-col gap-3 p-0">
          {principleOrder.map((id, i) => {
            const t = tally[id]
            const ratio = t.total ? t.right / t.total : 0
            return (
              <li key={id} className="grid grid-cols-[28px_minmax(0,1fr)_auto] items-center gap-3">
                <span dir="ltr" className="text-center text-[20px] font-black text-cyan">
                  {principles[id].letter}
                </span>
                <div className="min-w-0">
                  <div className="mb-1 flex items-baseline justify-between text-[13.5px]">
                    <span className="text-fg-soft">{principles[id].fa}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-ink-700" role="img" aria-label={`${fa(t.right)} از ${fa(t.total)} درست`}>
                    <motion.div
                      className={`h-full rounded-full ${ratio === 1 ? 'bg-green' : ratio >= 0.5 ? 'bg-cyan' : 'bg-amber'}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${ratio * 100}%` }}
                      transition={{ duration: 0.9, delay: 0.4 + i * 0.08, ease: [0.45, 0, 0.1, 1] }}
                    />
                  </div>
                </div>
                <span className="text-[13px] text-muted tabular-nums">
                  {fa(t.right)} از {fa(t.total)}
                </span>
              </li>
            )
          })}
        </ul>
        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          <button
            type="button"
            onClick={onRestart}
            className="flex h-10 items-center gap-2 rounded-xl bg-cyan px-5 text-[14px] font-bold text-ink-950 transition hover:brightness-110"
          >
            <RotateCcw className="size-4" aria-hidden />
            دوباره امتحان کنید
          </button>
          {!allPerfect && mode !== 'preview' && (
            <button
              type="button"
              onClick={() => goToChapter(weakest)}
              className="flex h-10 items-center gap-2 rounded-xl border border-ink-500 bg-ink-800 px-4 text-[14px] text-fg transition hover:bg-ink-700"
            >
              <BookOpen className="size-4" aria-hidden />
              مرور فصل {principles[weakest].fa}
            </button>
          )}
        </div>
      </div>
    </motion.div>
  )
}
