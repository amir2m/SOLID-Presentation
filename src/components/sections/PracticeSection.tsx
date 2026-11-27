import { Briefcase, Lightbulb, Scale, TriangleExclamationPoint } from 'lucide-react'
import { motion } from 'motion/react'
import { principles } from '../../data/principles'
import type { PrincipleId } from '../../types'
import { useSection } from '../section/SectionContext'
import { RichText } from '../ui/RichText'

const arrive = { duration: 0.6, ease: [0.25, 0.8, 0.25, 1] as const }

export function PracticeSection({ id }: { id: PrincipleId }) {
  const p = principles[id]
  const { mode } = useSection()
  const slide = mode !== 'explore'
  const body = slide ? 'text-[15px] leading-[1.95]' : 'text-[15.5px] leading-[2]'

  return (
    <div className={`@container flex flex-col gap-4 ${slide ? 'h-full' : ''}`}>
      <div className={`grid gap-4 ${slide ? 'flex-1 grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]' : '@3xl:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]'}`}>
        <div className="flex min-w-0 flex-col gap-4">
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={arrive}
            className="rounded-[var(--radius-card)] border border-cyan/25 bg-ink-800/60 p-5"
          >
            <h4 className="m-0 mb-2 flex items-center gap-2 text-[16px] font-bold text-fg">
              <Briefcase className="size-5 text-cyan" aria-hidden />
              مثال واقعی: {p.practical.title}
            </h4>
            <p className={`m-0 text-fg-soft ${body}`}>
              <RichText text={p.practical.text} />
            </p>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...arrive, delay: 0.08 }}
            className="rounded-[var(--radius-card)] border border-amber/25 bg-ink-800/60 p-5"
          >
            <h4 className="m-0 mb-3 flex items-center gap-2 text-[16px] font-bold text-fg">
              <TriangleExclamationPoint className="size-5 text-amber" aria-hidden />
              نشانه هایی که میگویند این اصل نقض شده
            </h4>
            <ul className="m-0 flex list-none flex-col gap-2 p-0">
              {p.smells.map((smell) => (
                <li key={smell} className={`flex items-start gap-2.5 text-fg-soft ${body}`}>
                  <span className="mt-[0.8em] size-1.5 shrink-0 rounded-full bg-amber" aria-hidden />
                  <span>
                    <RichText text={smell} />
                  </span>
                </li>
              ))}
            </ul>
          </motion.section>
        </div>

        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...arrive, delay: 0.16 }}
          className="min-w-0 rounded-[var(--radius-card)] border border-violet/30 bg-violet/[0.06] p-5"
        >
          <h4 className="m-0 mb-2 flex items-center gap-2 text-[16px] font-bold text-fg">
            <Scale className="size-5 text-violet" aria-hidden />
            {p.distinction.title}
          </h4>
          <p className={`m-0 text-fg-soft ${body}`}>
            <RichText text={p.distinction.text} />
          </p>
        </motion.section>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...arrive, delay: 0.26 }}
        className="flex items-start gap-3 rounded-[var(--radius-card)] border border-green/30 bg-green/[0.07] px-5 py-4"
      >
        <Lightbulb className="mt-1 size-5 shrink-0 text-green" aria-hidden />
        <p className={`m-0 font-semibold text-fg ${slide ? 'text-[18px] leading-[1.9]' : 'text-[17px] leading-[1.9]'}`}>
          <span className="text-green-soft">نکته کلیدی: </span>
          <RichText text={p.takeaway} />
        </p>
      </motion.div>
    </div>
  )
}
