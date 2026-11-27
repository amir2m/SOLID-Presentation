import { ChevronDown } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { fa } from '../../lib/fa'
import { useSection } from '../section/SectionContext'
import { RichText } from '../ui/RichText'

const questions = [
  {
    q: 'وقتی پروژه بزرگ میشود چه اتفاقی میافتد؟',
    a: 'کد بیشتر، آدم های بیشتر و تغییرهای بیشتر. چیزی که در صد خط ساده بود، در ده هزار خط به هزارتو تبدیل میشود و هر تغییر زمان بیشتری میگیرد.',
  },
  {
    q: 'چرا تغییر یک بخش، بخش دیگری را خراب میکند؟',
    a: 'چون بخش ها بی آن که متوجه شویم به جزئیات هم وابسته شده اند. وقتی یک کلاس همه کار میکند یا خودش همه چیز را میسازد، اثر هر تغییر به جاهای دیگر هم میرسد.',
  },
  {
    q: 'کد به هم چسبیده یعنی چه؟',
    a: 'کد به هم چسبیده ({{tightly coupled}}) یعنی دو بخش آن قدر به جزئیات هم وابسته اند که نمیشود یکی را بدون دیگری تغییر داد، تست کرد یا جای دیگری دوباره استفاده کرد.',
  },
  {
    q: 'کد قابل نگهداری یعنی چه؟',
    a: 'کد قابل نگهداری ({{maintainable}}) کدی است که میشود فهمید، تغییر داد و تست کرد، بی آن که بترسیم جای دیگری خراب شود.',
  },
  {
    q: 'چرا به اصول طراحی نیاز داریم؟',
    a: 'اصول طراحی تجربه جمع شده برنامه نویس هاست. کمک میکنند پیش از این که کد به هزارتو تبدیل شود، تصمیم های بهتری بگیریم؛ مثل قواعد ترافیک که رانندگی در شهر شلوغ را ممکن میکنند.',
  },
]

export function WhySection() {
  const { mode, step, setStep } = useSection()
  const slide = mode !== 'explore'

  return (
    <div className={`@container grid gap-6 ${slide ? 'h-full grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] items-start' : '@3xl:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] @3xl:items-start'}`}>
      <ol className="m-0 flex list-none flex-col gap-2.5 p-0">
        {questions.map((item, i) => {
          // On a slide only the current answer is open, so all five fit on one screen.
          const open = slide ? i === step : i <= step
          const done = i < step
          const current = i === step
          return (
            <li key={i}>
              <div
                className={`rounded-[var(--radius-card)] border transition-colors duration-300 ${
                  current ? 'border-cyan/40 bg-ink-750' : open ? 'border-ink-600 bg-ink-800/70' : 'border-ink-600/60 bg-ink-850/60'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setStep(open && i === step ? Math.max(0, i - 1) : i)}
                  aria-expanded={open}
                  className="flex w-full items-center gap-3 px-4 py-3 text-start"
                >
                  <span
                    className={`flex size-7 shrink-0 items-center justify-center rounded-full text-[13px] font-bold ${
                      open ? 'bg-cyan text-ink-950' : done ? 'bg-ink-600 text-cyan-soft' : 'bg-ink-700 text-muted'
                    }`}
                  >
                    {fa(i + 1)}
                  </span>
                  <span className={`flex-1 font-bold ${slide ? 'text-[17px]' : 'text-[16.5px]'} ${open || done ? 'text-fg' : 'text-fg-soft'}`}>
                    {item.q}
                  </span>
                  <ChevronDown className={`size-4 shrink-0 text-muted transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden />
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.45, 0, 0.1, 1] }}
                      className="overflow-hidden"
                    >
                      <p className={`m-0 px-4 pb-3.5 ps-14 text-fg-soft ${slide ? 'text-[15px] leading-[1.9]' : 'text-[15px] leading-[2]'}`}>
                        <RichText text={item.a} />
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </li>
          )
        })}
      </ol>
      <CostChart progress={step} />
    </div>
  )
}

/** A conceptual chart: the cost of one change as a project grows. */
function CostChart({ progress }: { progress: number }) {
  const w = 440
  const h = 300
  const pad = { l: 40, r: 16, t: 20, b: 44 }
  const x0 = pad.l
  const x1 = w - pad.r
  const y0 = h - pad.b
  const y1 = pad.t
  const messy = `M ${x0} ${y0 - 6} C ${x0 + 170} ${y0 - 14}, ${x0 + 270} ${y0 - 70}, ${x1} ${y1 + 6}`
  const clean = `M ${x0} ${y0 - 18} C ${x0 + 150} ${y0 - 40}, ${x0 + 260} ${y0 - 62}, ${x1} ${y0 - 92}`
  const showClean = progress >= 4

  return (
    <figure className="m-0 rounded-[var(--radius-card)] border border-ink-600 bg-ink-800/50 p-4">
      <figcaption className="mb-2 flex items-baseline justify-between gap-2">
        <span className="text-[15px] font-bold text-fg">هزینه یک تغییر، با بزرگ شدن پروژه</span>
        <span className="text-[12px] text-faint">نمودار مفهومی</span>
      </figcaption>
      <svg viewBox={`0 0 ${w} ${h}`} width="100%" role="img" aria-label="بدون طراحی خوب هزینه تغییر تند بالا میرود؛ با طراحی خوب آرام تر رشد میکند">
        {[0.25, 0.5, 0.75].map((t) => (
          <line key={t} x1={x0} x2={x1} y1={y0 - (y0 - y1) * t} y2={y0 - (y0 - y1) * t} stroke="#222c45" strokeWidth={1} />
        ))}
        <line x1={x0} x2={x1} y1={y0} y2={y0} stroke="#3a4560" />
        <line x1={x0} x2={x0} y1={y0} y2={y1} stroke="#3a4560" />
        <text x={(x0 + x1) / 2} y={h - 12} textAnchor="middle" fill="#94a0b8" fontSize={13} fontFamily="inherit">
          → اندازه پروژه
        </text>
        <text
          x={14}
          y={(y0 + y1) / 2}
          textAnchor="middle"
          fill="#94a0b8"
          fontSize={13}
          fontFamily="inherit"
          transform={`rotate(-90 14 ${(y0 + y1) / 2})`}
        >
          هزینه هر تغییر
        </text>
        <motion.path
          d={messy}
          fill="none"
          stroke="#f4b250"
          strokeWidth={3}
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.6, delay: 0.3, ease: [0.45, 0, 0.1, 1] }}
        />
        <motion.path
          d={clean}
          fill="none"
          stroke="#4fd69c"
          strokeWidth={3}
          strokeLinecap="round"
          initial={false}
          animate={{ pathLength: showClean ? 1 : 0, opacity: showClean ? 1 : 0 }}
          transition={{ duration: 1.4, ease: [0.45, 0, 0.1, 1] }}
        />
      </svg>
      <div className="mt-1 flex flex-wrap gap-4 text-[13px] text-fg-soft">
        <span className="flex items-center gap-2">
          <span className="h-[3px] w-5 rounded-full bg-amber" aria-hidden />
          بدون طراحی خوب
        </span>
        <span className={`flex items-center gap-2 transition-opacity duration-500 ${showClean ? 'opacity-100' : 'opacity-40'}`}>
          <span className="h-[3px] w-5 rounded-full bg-green" aria-hidden />
          با اصول طراحی
        </span>
      </div>
    </figure>
  )
}
