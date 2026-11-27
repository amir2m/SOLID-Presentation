import { BadgePercent, Calculator, Lock, Pencil, Plug, Plus } from 'lucide-react'
import { AnimatePresence } from 'motion/react'
import { useSection } from '../section/SectionContext'
import { DiagramStage, type StepCaption } from './DiagramStage'
import { FloatTag, Scene, type EdgeSpec, type NodeSpec } from './primitives'
import { elbowH, left, right, type Rect } from './geometry'

const W = 880
const H = 440

const captions: StepCaption[] = [
  {
    title: 'همه تخفیف ها در یک متد',
    text: 'ماشین حساب قیمت با زنجیره ای از شرط ها نوع مشتری را بررسی میکند: عادی بدون تخفیف، VIP ده درصد و طلایی بیست درصد.',
    tone: 'info',
  },
  {
    title: 'مشتری تازه = ویرایش کد قدیمی',
    text: 'برای مشتری `premium` باید همان متد قدیمی را باز کنیم و یک شرط دیگر اضافه کنیم. این کار با هر نوع تازه تکرار میشود و هر بار ممکن است حالت های قبلی خراب شوند.',
    tone: 'problem',
  },
  {
    title: 'هر تخفیف، یک کلاس',
    text: 'هر نوع تخفیف به یک کلاس جدا با قرارداد مشترک `calculate(price)` تبدیل میشود. ماشین حساب فقط با این قرارداد کار میکند و هیچ شرطی ندارد.',
    tone: 'contract',
  },
  {
    title: 'گسترش بدون ویرایش',
    text: '`PremiumDiscount` به عنوان یک کلاس تازه اضافه میشود. ماشین حساب و تخفیف های قبلی حتی یک خط هم تغییر نکرده اند. این یعنی «باز برای گسترش، بسته برای تغییر».',
    tone: 'good',
  },
]

const kinds = [
  { id: 'normal', cond: 'if (type === "normal")', label: 'مشتری عادی', cls: 'NormalDiscount', pct: '0%' },
  { id: 'vip', cond: 'else if (type === "vip")', label: 'مشتری VIP', cls: 'VipDiscount', pct: '10%' },
  { id: 'gold', cond: 'else if (type === "gold")', label: 'مشتری طلایی', cls: 'GoldDiscount', pct: '20%' },
  { id: 'premium', cond: 'else if (type === "premium")', label: 'مشتری پریمیوم', cls: 'PremiumDiscount', pct: '30%' },
]

const CALC_BIG = (rows: number): Rect => ({ x: 36, y: 40, w: 410, h: 72 + rows * 70 })
const condRow = (i: number): Rect => ({ x: 52, y: 100 + i * 70, w: 378, h: 58 })
const CALC: Rect = { x: 14, y: 168, w: 226, h: 104 }
const CONTRACT: Rect = { x: 330, y: 168, w: 236, h: 104 }
const slot = (i: number): Rect => ({ x: 630, y: 61 + i * 84, w: 226, h: 66 })

function Pct({ value }: { value: string }) {
  return (
    <span dir="ltr" className="shrink-0 rounded-md bg-ink-700 px-2 py-0.5 font-mono text-[12px] text-fg-soft">
      {value}
    </span>
  )
}

function scene(step: number): { nodes: NodeSpec[]; edges: EdgeSpec[] } {
  const split = step >= 2
  const nodes: NodeSpec[] = []
  const edges: EdgeSpec[] = []

  if (!split) {
    const rows = step === 1 ? 4 : 3
    nodes.push({
      id: 'calc',
      ...CALC_BIG(rows),
      title: 'PriceCalculator',
      label: 'calculateDiscount',
      icon: Calculator,
      tone: step === 1 ? 'problem' : 'neutral',
      pulse: step === 1 ? 'edit' : false,
      badge: step === 1 ? { text: 'متد قدیمی دوباره ویرایش شد', tone: 'problem', icon: Pencil } : null,
      z: 1,
    })
    kinds.slice(0, rows).forEach((k, i) => {
      const isNew = k.id === 'premium'
      nodes.push({
        id: k.id,
        ...condRow(i),
        variant: 'row',
        title: k.cond,
        label: k.label,
        tone: isNew ? 'problem' : 'neutral',
        children: <Pct value={k.pct} />,
        z: 3,
      })
    })
  } else {
    nodes.push(
      {
        id: 'calc',
        ...CALC,
        variant: 'center',
        title: 'PriceCalculator',
        label: 'بدون هیچ شرطی',
        code: 'discount.calculate(price)',
        icon: Calculator,
        tone: step === 3 ? 'good' : 'info',
        badge: step === 3 ? { text: 'بدون تغییر', tone: 'good', icon: Lock } : null,
        z: 2,
      },
      {
        id: 'contract',
        ...CONTRACT,
        variant: 'center',
        title: 'DiscountStrategy',
        label: 'قرارداد مشترک',
        code: 'calculate(price)',
        icon: Plug,
        tone: 'contract',
        z: 2,
      },
    )
    edges.push({
      id: 'calc-uses',
      points: [right(CALC), left(CONTRACT)],
      tone: 'info',
      label: 'استفاده میکند',
      labelAt: [(CALC.x + CALC.w + CONTRACT.x) / 2, CALC.y + CALC.h / 2 - 16],
      delay: 0.7,
    })
    const count = step === 3 ? 4 : 3
    kinds.slice(0, count).forEach((k, i) => {
      const isNew = k.id === 'premium'
      nodes.push({
        id: isNew ? 'premium-strategy' : k.id,
        ...slot(i),
        variant: 'row',
        title: k.cls,
        label: k.label,
        icon: BadgePercent,
        tone: isNew ? 'good' : 'neutral',
        enterFrom: isNew ? { x: 900 } : undefined,
        badge: isNew ? { text: 'کلاس تازه', tone: 'good', icon: Plus } : null,
        children: <Pct value={k.pct} />,
        z: 3,
      })
      edges.push({
        id: `impl-${k.id}`,
        points: elbowH(left(slot(i)), right(CONTRACT, 0.2 + i * 0.2), 0.5),
        tone: isNew ? 'good' : 'contract',
        dashed: true,
        hollow: true,
        delay: isNew ? 1.1 : 0.8 + i * 0.08,
      })
    })
  }

  return { nodes, edges }
}

function EditHistory() {
  return (
    <FloatTag id="history" x={486} y={96} delay={0.7}>
      <div dir="rtl" className="w-[360px] rounded-xl border border-amber/35 bg-ink-800/95 p-4 font-sans shadow-xl shadow-black/40">
        <p className="mb-2 text-[13px] font-semibold text-amber-soft">تاریخچه ویرایش همین یک متد</p>
        <ul className="m-0 flex list-none flex-col gap-1.5 p-0 text-[13px] text-fg-soft">
          {['نسخه ۱: مشتری عادی', 'نسخه ۲: افزودن VIP', 'نسخه ۳: افزودن طلایی', 'نسخه ۴: افزودن پریمیوم'].map((t, i) => (
            <li key={t} className={`flex items-center gap-2 ${i === 3 ? 'text-amber-soft' : ''}`}>
              <Pencil className="size-3.5 shrink-0 text-amber" aria-hidden />
              {t}
              {i === 3 && <span className="ms-auto text-[11.5px] text-amber">همین حالا</span>}
            </li>
          ))}
        </ul>
        <p className="mt-3 mb-0 border-t border-ink-600 pt-2 text-[12.5px] leading-6 text-muted">
          هر بار: باز کردن کد پایدار و تست دوباره همه حالت ها
        </p>
      </div>
    </FloatTag>
  )
}

export function StrategyDiagram() {
  const { step } = useSection()
  const s = scene(step)
  return (
    <DiagramStage captions={captions}>
      <Scene
        scene={{ ...s, extras: <AnimatePresence>{step === 1 && <EditHistory key="history" />}</AnimatePresence> }}
        width={W}
        height={H}
        label="نمودار تبدیل زنجیره شرط ها به استراتژی های تخفیف"
      />
    </DiagramStage>
  )
}
