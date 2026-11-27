import { Calculator, CircleCheck, Database, FileText, Mail, Pencil, ShoppingCart } from 'lucide-react'
import { motion } from 'motion/react'
import { useSection } from '../section/SectionContext'
import { DiagramStage, type StepCaption } from './DiagramStage'
import { Scene, type EdgeSpec, type NodeSpec } from './primitives'
import { bottom, elbowV, top, type Rect } from './geometry'

const W = 880
const H = 440

const captions: StepCaption[] = [
  {
    title: 'یک کلاس برای همه چیز',
    text: 'کلاس `OrderManager` قیمت را حساب میکند، سفارش را ذخیره میکند، ایمیل تایید میفرستد و فاکتور میسازد. این چهار کار به هم گره خورده اند.',
    tone: 'info',
  },
  {
    title: 'یک تغییر کوچک…',
    text: 'فقط قالب ایمیل عوض شده، اما چون همه چیز در یک کلاس است، باید کل کلاس را دوباره بخوانیم، تغییر دهیم و تست کنیم.',
    tone: 'problem',
  },
  {
    title: 'جدا کردن مسئولیت ها',
    text: 'هر کار به کلاس خودش میرود. `OrderService` فقط کارها را هماهنگ میکند و جزئیات هیچ کدام را نمیداند.',
    tone: 'good',
  },
  {
    title: 'اثر تغییر محدود میماند',
    text: 'حالا تغییر قالب ایمیل فقط به `EmailSender` میرسد. بقیه بخش ها دست نخورده اند و لازم نیست دوباره تست شوند.',
    tone: 'good',
  },
]

const rows = [
  { id: 'price', label: 'محاسبه قیمت', method: 'calculatePrice()', cls: 'PriceCalculator', icon: Calculator },
  { id: 'save', label: 'ذخیره سفارش', method: 'saveOrder()', cls: 'OrderRepository', icon: Database },
  { id: 'email', label: 'ارسال ایمیل تایید', method: 'sendConfirmation()', cls: 'EmailSender', icon: Mail },
  { id: 'invoice', label: 'صدور فاکتور', method: 'createInvoice()', cls: 'InvoiceGenerator', icon: FileText },
]

const BIG: Rect = { x: 270, y: 30, w: 340, h: 380 }
const HUB: Rect = { x: 300, y: 26, w: 280, h: 60 }
const rowIn = (i: number): Rect => ({ x: 286, y: 94 + i * 78, w: 308, h: 66 })
const card = (i: number): Rect => ({ x: 18 + i * 216, y: 214, w: 196, h: 118 })

function scene(step: number): { nodes: NodeSpec[]; edges: EdgeSpec[] } {
  const split = step >= 2
  const nodes: NodeSpec[] = [
    split
      ? { id: 'om', ...HUB, title: 'OrderService', label: 'هماهنگ کننده', icon: ShoppingCart, tone: 'info', z: 1 }
      : {
          id: 'om',
          ...BIG,
          title: 'OrderManager',
          label: 'همه کاره',
          icon: ShoppingCart,
          tone: step === 1 ? 'problem' : 'neutral',
          shake: step === 1 ? 'edit' : false,
          badge: step === 1 ? { text: 'کل کلاس باید دوباره تست شود', tone: 'problem' } : null,
          z: 1,
        },
    ...rows.map((row, i): NodeSpec => {
      const isEmail = row.id === 'email'
      if (!split) {
        return {
          id: row.id,
          ...rowIn(i),
          variant: 'row',
          label: row.label,
          title: row.method,
          icon: row.icon,
          tone: step === 1 ? 'problem' : 'neutral',
          pulse: step === 1 && isEmail ? 'email' : false,
          badge: step === 1 && isEmail ? { text: 'قالب ایمیل عوض شد', tone: 'problem', icon: Pencil } : null,
          z: 3,
        }
      }
      return {
        id: row.id,
        ...card(i),
        variant: 'center',
        title: row.cls,
        label: row.label,
        icon: row.icon,
        tone: step === 3 ? (isEmail ? 'problem' : 'good') : 'info',
        pulse: step === 3 && isEmail ? 'email-2' : false,
        badge:
          step === 3
            ? isEmail
              ? { text: 'فقط این جا تغییر کرد', tone: 'problem', icon: Pencil }
              : { text: 'بدون تغییر', tone: 'good', icon: CircleCheck }
            : null,
        z: 3,
      }
    }),
  ]

  const edges: EdgeSpec[] = split
    ? rows.map((row, i) => ({
        id: `hub-${row.id}`,
        points: elbowV(bottom(HUB, 0.2 + i * 0.2), top(card(i)), 0.55),
        tone: 'info',
        delay: 0.7 + i * 0.08,
      }))
    : []

  return { nodes, edges }
}

/** Tangled curves between the four rows while everything lives in one class. */
function Tangle({ step }: { step: number }) {
  if (step >= 2) return null
  const color = step === 1 ? '#f4b250' : '#6c7896'
  const yAt = (i: number) => rowIn(i).y + 33
  const x = BIG.x + BIG.w
  const curves: [number, number, number][] = [
    [0, 2, 70],
    [1, 3, 54],
    [0, 3, 96],
    [1, 2, 36],
    [2, 3, 22],
  ]
  return (
    <svg className="pointer-events-none absolute top-0 left-0" width={W} height={H} aria-hidden style={{ zIndex: 2 }}>
      {curves.map(([a, b, bulge], i) => (
        <motion.path
          key={`${a}-${b}`}
          d={`M ${x - 4} ${yAt(a)} C ${x + bulge} ${yAt(a)}, ${x + bulge} ${yAt(b)}, ${x - 4} ${yAt(b)}`}
          fill="none"
          stroke={color}
          strokeWidth={1.6}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.85 }}
          exit={{ opacity: 0 }}
          transition={{ delay: 0.3 + i * 0.1, duration: 0.8 }}
        />
      ))}
    </svg>
  )
}

export function IntroDiagram() {
  const { step } = useSection()
  const s = scene(step)
  return (
    <DiagramStage captions={captions}>
      <Scene
        scene={{ ...s, extras: <Tangle step={step} /> }}
        width={W}
        height={H}
        label="نمودار جدا شدن مسئولیت های یک کلاس همه کاره"
      />
    </DiagramStage>
  )
}
