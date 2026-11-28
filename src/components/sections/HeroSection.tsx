import { BookOpen, Clock, Code, Presentation } from 'lucide-react'
import { motion } from 'motion/react'
import { chapters, totalMinutes } from '../../data/chapters'
import { fa } from '../../lib/fa'
import { usePrefs } from '../../hooks/usePrefs'
import { useSection } from '../section/SectionContext'

const LETTERS = ['S', 'O', 'L', 'I', 'D']

/**
 * Five tangled strands straighten into five parallel lines, one per letter:
 * "from tangled code to maintainable software".
 */
export function Untangle({ width = 520, height = 300, delay = 0.6 }: { width?: number; height?: number; delay?: number }) {
  const gap = height / 6
  const tangled = [
    `M 0 ${gap * 1} C ${width * 0.3} ${gap * 5.2}, ${width * 0.55} ${gap * -0.5}, ${width} ${gap * 3.4}`,
    `M 0 ${gap * 2} C ${width * 0.25} ${gap * -0.4}, ${width * 0.7} ${gap * 6}, ${width} ${gap * 1.2}`,
    `M 0 ${gap * 3} C ${width * 0.4} ${gap * 0.2}, ${width * 0.45} ${gap * 6.2}, ${width} ${gap * 4.6}`,
    `M 0 ${gap * 4} C ${width * 0.2} ${gap * 6.3}, ${width * 0.65} ${gap * -0.3}, ${width} ${gap * 2.3}`,
    `M 0 ${gap * 5} C ${width * 0.35} ${gap * 1.2}, ${width * 0.6} ${gap * 3.5}, ${width} ${gap * 5.5}`,
  ]
  const straight = LETTERS.map((_, i) => {
    const y = gap * (i + 1)
    return `M 0 ${y} C ${width * 0.3} ${y}, ${width * 0.6} ${y}, ${width} ${y}`
  })
  const colors = ['#5cc8ff', '#7fd6ff', '#a99bff', '#c4b5ff', '#4fd69c']

  return (
    <svg viewBox={`0 0 ${width + 40} ${height}`} width="100%" height="100%" aria-hidden className="overflow-visible">
      {tangled.map((d, i) => (
        <motion.path
          key={i}
          fill="none"
          stroke={colors[i]}
          strokeWidth={2.4}
          strokeLinecap="round"
          initial={{ d, opacity: 0.0, pathLength: 0 }}
          animate={{ d: [d, d, straight[i]], opacity: 0.9, pathLength: 1 }}
          transition={{
            d: { duration: 2.6, delay, times: [0, 0.35, 1], ease: [0.45, 0, 0.1, 1] },
            pathLength: { duration: 1, delay: delay * 0.4 + i * 0.08 },
            opacity: { duration: 0.4, delay: delay * 0.4 },
          }}
        />
      ))}
      {LETTERS.map((letter, i) => (
        <motion.text
          key={letter}
          x={width + 16}
          y={gap * (i + 1) + 6}
          fill={colors[i]}
          fontSize={18}
          fontWeight={800}
          fontFamily="Vazirmatn Variable, sans-serif"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: delay + 2.3 + i * 0.08, duration: 0.4 }}
        >
          {letter}
        </motion.text>
      ))}
    </svg>
  )
}

export function HeroSection({ onStart, onPresent }: { onStart?: () => void; onPresent?: () => void }) {
  const { mode } = useSection()
  const { arrowNext } = usePrefs()
  const slide = mode !== 'explore'

  return (
    <div
      className={`@container relative grid items-center gap-8 ${
        slide ? 'h-full grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] px-16' : '@3xl:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]'
      }`}
    >
      <div className="min-w-0">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="m-0 mb-4 inline-flex items-center gap-2 rounded-full border border-cyan/25 bg-cyan/[0.07] px-3 py-1 text-[13px] text-cyan-soft"
        >
          ارائه دانشگاهی · مهندسی نرم افزار
        </motion.p>
        <motion.h1
          dir="ltr"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05 }}
          className={`m-0 text-right leading-[1.05] font-black tracking-tight whitespace-nowrap text-fg ${slide ? 'text-[84px]' : 'text-[clamp(38px,4.6vw,66px)]'}`}
        >
          <span className="text-cyan">SOLID</span> Principles
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12 }}
          className={`m-0 mt-4 font-bold text-fg ${slide ? 'text-[31px] leading-[1.6]' : 'text-[clamp(22px,2.6vw,30px)] leading-[1.6]'}`}
        >
          اصول طراحی نرم افزار برای کدی که رشد میکند
        </motion.p>
        <motion.p
          dir="ltr"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="m-0 mt-2 text-right text-[18px] text-muted"
        >
          From Tangled Code to Maintainable Software
        </motion.p>

        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="m-0 mt-7 flex list-none flex-wrap gap-x-5 gap-y-2 p-0 text-[14px] text-fg-soft"
        >
          <li className="flex items-center gap-1.5">
            <BookOpen className="size-4 text-cyan" aria-hidden />
            {fa(chapters.length)} فصل
          </li>
          <li className="flex items-center gap-1.5">
            <Clock className="size-4 text-cyan" aria-hidden />
            حدود {fa(Math.round(totalMinutes))} دقیقه
          </li>
          <li className="flex items-center gap-1.5">
            <Code className="size-4 text-cyan" aria-hidden />
            مثال ها به <bdi className="en">JavaScript</bdi>، <bdi className="en">C#</bdi> و <bdi className="en">Python</bdi>
          </li>
        </motion.ul>

        {!slide && (onStart || onPresent) && (
          <div className="mt-8 flex flex-wrap gap-3">
            {onStart && (
              <button
                type="button"
                onClick={onStart}
                className="flex h-11 items-center gap-2 rounded-xl bg-cyan px-5 text-[15px] font-bold text-ink-950 transition hover:brightness-110"
              >
                <BookOpen className="size-4.5" aria-hidden />
                شروع یادگیری
              </button>
            )}
            {onPresent && (
              <button
                type="button"
                onClick={onPresent}
                className="flex h-11 items-center gap-2 rounded-xl border border-ink-500 bg-ink-800 px-5 text-[15px] font-semibold text-fg transition hover:bg-ink-700"
              >
                <Presentation className="size-4.5" aria-hidden />
                شروع ارائه
              </button>
            )}
          </div>
        )}
        {slide && (
          <p className="m-0 mt-10 text-[14px] text-muted">
            برای ادامه کلید <span className="kbd">{arrowNext === 'left' ? '←' : '→'}</span> یا <span className="kbd">Space</span> را بزنید.
          </p>
        )}
      </div>
      <div className={`min-w-0 ${slide ? 'h-[340px]' : 'h-[260px] @3xl:h-[320px]'}`}>
        <Untangle />
      </div>
    </div>
  )
}
