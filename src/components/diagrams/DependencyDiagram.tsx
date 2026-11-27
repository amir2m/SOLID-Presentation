import { Lock, Mail, Pencil, Plug, ShoppingCart, Smartphone, Wrench } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useSection } from '../section/SectionContext'
import { DiagramStage, type StepCaption } from './DiagramStage'
import { FloatTag, Scene, type EdgeSpec, type NodeSpec } from './primitives'
import { bottom, elbowV, right, left, top, type Rect } from './geometry'

const W = 880
const H = 440

const captions: StepCaption[] = [
  {
    title: 'وابستگی مستقیم',
    text: '`OrderService` منطق اصلی سفارش است، یعنی سطح بالا. اما خودش `EmailService` را میسازد و مستقیم به این جزئیات سطح پایین وابسته است.',
    tone: 'problem',
  },
  {
    title: 'حالا پیامک هم میخواهیم',
    text: 'برای ارسال پیامک باید خود `OrderService` را باز کنیم و تغییر دهیم. برای هر روش تازه، و حتی برای تست، همین کار تکرار میشود.',
    tone: 'problem',
  },
  {
    title: 'یک قرارداد وسط',
    text: 'قرارداد اطلاع رسانی، یعنی «هر چیزی که `send` دارد»، بین دو طرف قرار میگیرد. منطق سفارش به قرارداد وابسته است و ایمیل و پیامک هم. جهت پیکان های پایین وارونه شده است.',
    tone: 'contract',
  },
  {
    title: 'تزریق از بیرون',
    text: 'جای دیگری از برنامه تصمیم میگیرد کدام اطلاع رسان استفاده شود و آن را از راه constructor به `OrderService` میدهد. خود `OrderService` تغییری نکرده است.',
    tone: 'good',
  },
]

const ORDER: Rect = { x: 320, y: 30, w: 240, h: 100 }
const EMAIL_0: Rect = { x: 320, y: 318, w: 240, h: 84 }
const SMS_1: Rect = { x: 610, y: 318, w: 240, h: 84 }
const CONTRACT: Rect = { x: 320, y: 184, w: 240, h: 84 }
const EMAIL_2: Rect = { x: 170, y: 330, w: 240, h: 84 }
const SMS_2: Rect = { x: 470, y: 330, w: 240, h: 84 }
const MAIN: Rect = { x: 14, y: 30, w: 226, h: 100 }

function scene(step: number): { nodes: NodeSpec[]; edges: EdgeSpec[] } {
  const inverted = step >= 2
  const nodes: NodeSpec[] = [
    {
      id: 'order',
      ...ORDER,
      title: 'OrderService',
      label: 'سطح بالا',
      icon: ShoppingCart,
      code: step === 3 ? 'constructor(notifier)' : inverted ? 'notifier.send(…)' : 'new EmailService()',
      tone: step <= 1 ? 'problem' : step === 3 ? 'good' : 'info',
      pulse: step === 1 ? 'edit' : step === 3 ? 'inject' : false,
      shake: step === 1 ? 'edit' : false,
      badge:
        step === 1
          ? { text: 'باید ویرایش شود', tone: 'problem', icon: Pencil }
          : step === 3
            ? { text: 'بدون تغییر', tone: 'good', icon: Lock }
            : null,
      z: 2,
    },
    {
      id: 'email',
      ...(inverted ? EMAIL_2 : EMAIL_0),
      variant: 'center',
      title: inverted ? 'EmailNotification' : 'EmailService',
      label: 'ارسال ایمیل · سطح پایین',
      icon: Mail,
      tone: 'neutral',
      z: 2,
    },
  ]

  if (step >= 1) {
    nodes.push({
      id: 'sms',
      ...(inverted ? SMS_2 : SMS_1),
      variant: 'center',
      title: inverted ? 'SmsNotification' : 'SmsService',
      label: 'ارسال پیامک · سطح پایین',
      icon: Smartphone,
      tone: step === 1 ? 'ghost' : 'neutral',
      enterFrom: step === 1 ? { x: 900 } : undefined,
      z: 2,
    })
  }
  if (inverted) {
    nodes.push({
      id: 'contract',
      ...CONTRACT,
      variant: 'center',
      title: 'INotificationService',
      label: 'قرارداد: هر چیزی که send دارد',
      icon: Plug,
      tone: 'contract',
      z: 2,
    })
  }
  if (step === 3) {
    nodes.push({
      id: 'main',
      ...MAIN,
      title: 'Program',
      label: 'جای ساخت اشیا',
      icon: Wrench,
      code: 'new OrderService(sms)',
      tone: 'info',
      z: 2,
    })
  }

  const edges: EdgeSpec[] = []
  if (!inverted) {
    edges.push({
      id: 'direct-email',
      points: [bottom(ORDER), top(EMAIL_0)],
      tone: 'problem',
      label: 'وابستگی مستقیم',
      labelAt: [ORDER.x + ORDER.w / 2 + 64, (ORDER.y + ORDER.h + EMAIL_0.y) / 2],
    })
    if (step === 1) {
      edges.push({
        id: 'direct-sms',
        points: elbowV(bottom(ORDER, 0.85), top(SMS_1), 0.5),
        tone: 'problem',
        dashed: true,
        label: 'new SmsService()?',
        labelMono: true,
        delay: 0.9,
      })
    }
  } else {
    edges.push(
      {
        id: 'order-contract',
        points: [bottom(ORDER), top(CONTRACT)],
        tone: 'info',
        label: 'فقط قرارداد را میشناسد',
        labelAt: [ORDER.x + ORDER.w / 2 + 92, (ORDER.y + ORDER.h + CONTRACT.y) / 2],
        delay: 0.8,
      },
      {
        id: 'email-contract',
        points: elbowV(top(EMAIL_2), bottom(CONTRACT, 0.3), 0.5),
        tone: 'contract',
        dashed: true,
        hollow: true,
        delay: 0.95,
      },
      {
        id: 'sms-contract',
        points: elbowV(top(SMS_2), bottom(CONTRACT, 0.7), 0.5),
        tone: 'contract',
        dashed: true,
        hollow: true,
        delay: 1.05,
      },
    )
  }
  if (step === 3) {
    edges.push({
      id: 'main-order',
      points: [right(MAIN), left(ORDER)],
      tone: 'good',
      label: 'تزریق از constructor',
      labelAt: [(MAIN.x + MAIN.w + ORDER.x) / 2, ORDER.y + ORDER.h / 2 - 18],
      delay: 0.5,
    })
  }

  return { nodes, edges }
}

function Levels({ step }: { step: number }) {
  return (
    <div className="pointer-events-none absolute inset-0" style={{ zIndex: 0 }} aria-hidden>
      <div className="absolute top-[158px] right-0 left-0 border-t border-dashed border-ink-500/70" />
      <div className="absolute top-[292px] right-0 left-0 border-t border-dashed border-ink-500/70" />
      <span dir="rtl" className="absolute top-[134px] right-4 font-sans text-[12px] text-faint">
        منطق کسب و کار
      </span>
      <span dir="rtl" className="absolute top-[300px] right-4 font-sans text-[12px] text-faint">
        جزئیات فنی
      </span>
      <AnimatePresence>
        {step >= 2 && (
          <motion.span
            dir="rtl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute top-[168px] right-4 font-sans text-[12px] text-violet-soft/80"
          >
            abstraction (قرارداد)
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  )
}

/** The SMS notifier travelling from Program into OrderService's constructor. */
function InjectedToken() {
  return (
    <motion.div
      className="pointer-events-none absolute top-0 left-0"
      style={{ zIndex: 30 }}
      initial={{ x: 70, y: 96, opacity: 0, scale: 0.9 }}
      animate={{ x: [70, 70, 360, 360], y: [96, 96, 96, 96], opacity: [0, 1, 1, 0], scale: [0.9, 1, 1, 0.85] }}
      transition={{ duration: 2.2, delay: 0.8, times: [0, 0.15, 0.75, 1], ease: [0.45, 0, 0.1, 1] }}
    >
      <span
        dir="ltr"
        className="inline-flex items-center gap-1.5 rounded-lg border border-green/50 bg-ink-750 px-2.5 py-1 font-mono text-[12px] text-green-soft shadow-lg shadow-black/40"
      >
        <Smartphone className="size-3.5" aria-hidden />
        SmsNotification
      </span>
    </motion.div>
  )
}

export function DependencyDiagram() {
  const { step } = useSection()
  return (
    <DiagramStage captions={captions}>
      <Scene
        scene={{
          ...scene(step),
          extras: (
            <>
              <Levels step={step} />
              <AnimatePresence>
                {step === 2 && (
                  <FloatTag id="inverted" x={724} y={196} delay={1.4}>
                    <span
                      dir="rtl"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-violet/40 bg-ink-800 px-2.5 py-1.5 font-sans text-[12.5px] text-violet-soft"
                    >
                      ↑ وابستگی وارونه شد
                    </span>
                  </FloatTag>
                )}
              </AnimatePresence>
              {step === 3 && <InjectedToken key="token" />}
            </>
          ),
        }}
        width={W}
        height={H}
        label="نمودار وابستگی OrderService به سرویس های اطلاع رسانی"
      />
    </DiagramStage>
  )
}
