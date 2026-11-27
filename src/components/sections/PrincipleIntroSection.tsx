import { CircleQuestionMark, Lightbulb, MessageSquareQuote } from 'lucide-react'
import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { principles } from '../../data/principles'
import type { PrincipleId } from '../../types'
import { useSection } from '../section/SectionContext'
import { RichText } from '../ui/RichText'

const arrive = { duration: 0.6, ease: [0.25, 0.8, 0.25, 1] as const }

export function PrincipleIntroSection({ id }: { id: PrincipleId }) {
  const p = principles[id]
  const { mode } = useSection()
  const slide = mode !== 'explore'

  return (
    <div className={`@container grid gap-5 ${slide ? 'h-full grid-cols-[300px_minmax(0,1fr)]' : '@3xl:grid-cols-[260px_minmax(0,1fr)]'}`}>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={arrive}
        className="relative flex flex-col justify-between overflow-hidden rounded-[var(--radius-card)] border border-cyan/25 bg-gradient-to-b from-cyan/[0.07] to-transparent p-6"
      >
        <div dir="ltr" className="text-left">
          <span className={`block font-sans leading-none font-black text-cyan ${slide ? 'text-[150px]' : 'text-[120px]'}`}>{p.letter}</span>
          <span className="mt-3 block font-mono text-[15px] text-cyan-soft">{p.abbr}</span>
          <span className="mt-1 block text-[17px] leading-snug font-semibold text-fg">{p.en}</span>
        </div>
        <div className="mt-6 border-t border-cyan/15 pt-4">
          <span className="block text-[22px] font-bold text-fg">{p.fa}</span>
          <span className="mt-1 block text-[14px] leading-7 text-muted">{p.tagline}</span>
        </div>
      </motion.div>

      <div className="flex min-w-0 flex-col gap-4">
        <motion.blockquote
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...arrive, delay: 0.08 }}
          className="m-0 rounded-[var(--radius-card)] border border-ink-600 bg-ink-800/70 px-6 py-5"
        >
          <span className="mb-2 block text-[13px] font-semibold text-cyan">تعریف</span>
          <p className={`m-0 font-semibold text-fg ${slide ? 'text-[25px] leading-[1.8]' : 'text-[21px] leading-[1.9]'}`}>
            <RichText text={p.definition} />
          </p>
          <p className={`mt-3 mb-0 text-fg-soft ${slide ? 'text-[16px] leading-[1.95]' : 'text-[15.5px] leading-[2]'}`}>
            <span className="font-semibold text-fg">به زبان ساده: </span>
            <RichText text={p.plain} />
          </p>
        </motion.blockquote>

        <div className={`grid gap-4 ${slide ? 'grid-cols-2' : '@xl:grid-cols-2'}`}>
          <InfoCard
            delay={0.16}
            icon={<CircleQuestionMark className="size-5 text-amber" />}
            title="چرا این اصل لازم است؟"
            text={p.why}
            slide={slide}
          />
          <InfoCard
            delay={0.24}
            icon={<MessageSquareQuote className="size-5 text-violet" />}
            title={`تشبیه: ${p.analogy.title}`}
            text={p.analogy.text}
            slide={slide}
          />
        </div>
        <p
          className={`m-0 mt-auto flex items-start gap-2.5 rounded-[var(--radius-card)] border border-green/25 bg-green/[0.06] px-5 py-4 text-fg ${slide ? 'text-[16px] leading-[1.9]' : 'text-[15px] leading-[1.9]'}`}
        >
          <Lightbulb className="mt-1 size-5 shrink-0 text-green" aria-hidden />
          <span>
            <span className="font-semibold text-green-soft">نکته کلیدی: </span>
            <RichText text={p.takeaway} />
          </span>
        </p>
      </div>
    </div>
  )
}

function InfoCard({
  icon,
  title,
  text,
  delay,
  slide,
}: {
  icon: ReactNode
  title: string
  text: string
  delay: number
  slide: boolean
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...arrive, delay }}
      className="rounded-[var(--radius-card)] border border-ink-600 bg-ink-800/50 p-5"
    >
      <h4 className="m-0 mb-2 flex items-center gap-2 text-[16px] font-bold text-fg">
        {icon}
        {title}
      </h4>
      <p className={`m-0 text-fg-soft ${slide ? 'text-[15px] leading-[1.95]' : 'text-[15px] leading-[2]'}`}>
        <RichText text={text} />
      </p>
    </motion.div>
  )
}
