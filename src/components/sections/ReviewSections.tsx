import { CircleCheck, CircleX, Heart, MessagesSquare, Scale, Sprout } from 'lucide-react'
import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { principleOrder, principles } from '../../data/principles'
import { useSection } from '../section/SectionContext'
import { RichText } from '../ui/RichText'
import { Untangle } from './HeroSection'

const arrive = { duration: 0.6, ease: [0.25, 0.8, 0.25, 1] as const }

export function SummarySection() {
  const { mode, goToChapter } = useSection()
  const slide = mode !== 'explore'
  return (
    <ul className={`@container m-0 grid list-none gap-3 p-0 ${slide ? 'h-full grid-cols-5' : 'grid-cols-1 @md:grid-cols-2 @4xl:grid-cols-5'}`}>
      {principleOrder.map((id, i) => {
        const p = principles[id]
        return (
          <motion.li
            key={id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...arrive, delay: 0.08 + i * 0.09 }}
            className="flex flex-col rounded-[var(--radius-card)] border border-ink-600 bg-ink-800/60 p-5"
          >
            <div dir="ltr" className="flex items-baseline gap-2 text-left">
              <span className="text-[44px] leading-none font-black text-cyan">{p.letter}</span>
              <span className="font-mono text-[13px] text-cyan-soft">{p.abbr}</span>
            </div>
            <span dir="ltr" className="mt-2 block text-left text-[12.5px] leading-snug text-muted">
              {p.en}
            </span>
            <span className="mt-2 block text-[17px] font-bold text-fg">{p.fa}</span>
            <p className="m-0 mt-2 flex-1 text-[14.5px] leading-[1.9] text-fg-soft">{p.tagline}</p>
            <div className="mt-3 rounded-lg border border-green/20 bg-green/[0.06] px-3 py-2 text-[13px] leading-[1.9] text-fg-soft">
              <span className="block text-[11.5px] font-semibold text-green-soft">مثال</span>
              <RichText text={p.reviewExample} />
            </div>
            {mode === 'explore' && (
              <button
                type="button"
                onClick={() => goToChapter(id)}
                className="mt-3 self-start text-[13px] text-cyan hover:underline"
              >
                مرور دوباره فصل
              </button>
            )}
          </motion.li>
        )
      })}
    </ul>
  )
}

const doList = [
  'کد مدام تغییر میکند و هر تغییر چند جای دیگر را هم خراب میکند.',
  'چند نفر روی یک بخش کار میکنند و مدام به فایل های هم دست میزنند.',
  'تست کردن یک کلاس بدون پایگاه داده یا سرویس واقعی ممکن نیست.',
  'برای بار سوم همان زنجیره شرط را ویرایش میکنید.',
]

const dontList = [
  'اسکریپتی کوچک که یک بار اجرا میشود و تغییری در راه ندارد.',
  'ساختن interface برای چیزی که فقط یک پیاده سازی دارد و خواهد داشت.',
  'وقتی تعداد کلاس ها و لایه ها از خود مسئله بیشتر شده است.',
  'وقتی خواندن کد بعد از «بهتر کردن» سخت تر شده است.',
]

const myths = [
  { letter: 'S', myth: 'هر کلاس یک متد', truth: 'یک دلیل اصلی برای تغییر' },
  { letter: 'O', myth: 'کد هرگز تغییر نکند', truth: 'تغییر غیرضروری در بخش پایدار نه' },
  { letter: 'L', myth: 'فقط درباره ارث بری', truth: 'درباره رفتار سازگار' },
  { letter: 'I', myth: 'interface ها هرچه کوچک تر بهتر', truth: 'نبود وابستگی غیرضروری' },
  { letter: 'D', myth: 'یعنی همان DI', truth: 'DI فقط یک راه رسیدن به آن است' },
]

export function BalanceSection() {
  const { mode } = useSection()
  const slide = mode !== 'explore'
  return (
    <div className={`@container flex flex-col gap-4 ${slide ? 'h-full' : ''}`}>
      <div className={`grid gap-4 ${slide ? 'grid-cols-2' : '@2xl:grid-cols-2'}`}>
        <ListCard
          tone="good"
          title="وقت به کار بردن SOLID است، وقتی…"
          items={doList}
          delay={0}
          icon={<Sprout className="size-5 text-green" aria-hidden />}
        />
        <ListCard
          tone="problem"
          title="احتمالا زیاده روی است، وقتی…"
          items={dontList}
          delay={0.08}
          icon={<Scale className="size-5 text-amber" aria-hidden />}
        />
      </div>
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...arrive, delay: 0.18 }}
        className="rounded-[var(--radius-card)] border border-violet/30 bg-violet/[0.05] p-4"
      >
        <h4 className="m-0 mb-3 text-[15px] font-bold text-fg">پنج برداشت اشتباه رایج</h4>
        <ul className={`m-0 grid list-none gap-2.5 p-0 ${slide ? 'grid-cols-5' : 'grid-cols-1 @md:grid-cols-2 @3xl:grid-cols-5'}`}>
          {myths.map((m) => (
            <li key={m.letter} className="rounded-xl border border-ink-600 bg-ink-800/70 p-3">
              <span dir="ltr" className="block text-left text-[22px] leading-none font-black text-violet">
                {m.letter}
              </span>
              <span className="mt-2 flex items-start gap-1.5 text-[13px] leading-6 text-fg-soft">
                <CircleX className="mt-1 size-3.5 shrink-0 text-red" aria-label="نادرست" />
                {m.myth}
              </span>
              <span className="mt-1 flex items-start gap-1.5 text-[13px] leading-6 text-fg">
                <CircleCheck className="mt-1 size-3.5 shrink-0 text-green" aria-label="درست" />
                {m.truth}
              </span>
            </li>
          ))}
        </ul>
      </motion.section>
    </div>
  )
}

function ListCard({
  title,
  items,
  tone,
  delay,
  icon,
}: {
  title: string
  items: string[]
  tone: 'good' | 'problem'
  delay: number
  icon: ReactNode
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...arrive, delay }}
      className={`rounded-[var(--radius-card)] border p-5 ${tone === 'good' ? 'border-green/25 bg-green/[0.05]' : 'border-amber/25 bg-amber/[0.05]'}`}
    >
      <h4 className="m-0 mb-3 flex items-center gap-2 text-[16px] font-bold text-fg">
        {icon}
        {title}
      </h4>
      <ul className="m-0 flex list-none flex-col gap-2 p-0">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-[14.5px] leading-[1.9] text-fg-soft">
            <span className={`mt-[0.8em] size-1.5 shrink-0 rounded-full ${tone === 'good' ? 'bg-green' : 'bg-amber'}`} aria-hidden />
            {item}
          </li>
        ))}
      </ul>
    </motion.section>
  )
}

export function ClosingSection() {
  const { mode } = useSection()
  const slide = mode !== 'explore'
  return (
    <div className={`@container grid items-center gap-8 ${slide ? 'h-full grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] px-16' : '@3xl:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]'}`}>
      <div>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={arrive}
          className="m-0 flex items-center gap-2 text-[15px] text-cyan-soft"
        >
          <Heart className="size-4" aria-hidden />
          ممنون از همراهی شما
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...arrive, delay: 0.06 }}
          className={`m-0 mt-3 font-black text-fg ${slide ? 'text-[54px] leading-[1.4]' : 'text-[clamp(32px,5vw,46px)] leading-[1.45]'}`}
        >
          کدی بنویسید که بشود با خیال راحت تغییرش داد.
        </motion.h2>
        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25, duration: 0.6 }}
          className="m-0 mt-6 flex list-none flex-col gap-2 p-0"
        >
          {principleOrder.map((id) => (
            <li key={id} className="flex items-center gap-3 text-[15.5px] text-fg-soft">
              <span dir="ltr" className="w-5 text-center font-black text-cyan">
                {principles[id].letter}
              </span>
              {principles[id].tagline}
            </li>
          ))}
        </motion.ul>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="m-0 mt-8 flex items-center gap-2 text-[17px] font-bold text-fg"
        >
          <MessagesSquare className="size-5 text-violet" aria-hidden />
          پرسش و پاسخ
        </motion.p>
      </div>
      <div className={slide ? 'h-[320px]' : 'h-[240px] @3xl:h-[300px]'}>
        <Untangle delay={0.3} />
      </div>
    </div>
  )
}
