import { Bell, CreditCard, Gift, Lock, Plug, Plus, Receipt, ShoppingCart, Smartphone, Wallet } from 'lucide-react'
import { useSection } from '../section/SectionContext'
import { DiagramStage, type StepCaption } from './DiagramStage'
import { Scene, type EdgeSpec, type NodeSpec, type NodeTone } from './primitives'
import { bottom, elbowV, left, right, top, type Rect } from './geometry'

const W = 880
const H = 440

const captions: StepCaption[] = [
  {
    title: 'کل معماری',
    text: '`CheckoutService` سفارش را میگیرد، پرداخت را انجام میدهد و پیام میفرستد. پرداخت و اطلاع رسانی هر کدام یک قرارداد دارند و چند پیاده سازی.',
    tone: 'info',
  },
  {
    title: 'S · هر کلاس یک کار',
    text: '`Order` فقط مبلغ ها و جمع را میشناسد. `CheckoutService` فقط کارها را هماهنگ میکند و جزئیات پرداخت یا ارسال پیام را نمیداند.',
    tone: 'good',
  },
  {
    title: 'O · روش پرداخت تازه',
    text: 'کارت هدیه به عنوان یک کلاس تازه اضافه میشود. `CheckoutService` و روش های قبلی دست نمیخورند.',
    tone: 'good',
  },
  {
    title: 'L · قول یکسان',
    text: 'همه روش های پرداخت یک قول را نگه میدارند: مبلغ را میگیرند و رسید برمیگردانند. هر کدام را میشود به جای دیگری گذاشت.',
    tone: 'good',
  },
  {
    title: 'I · قراردادهای کوچک',
    text: 'هر قرارداد فقط یک متد دارد: پرداخت `pay` و اطلاع رسان `send`. هیچ کلاسی مجبور نیست متدی را پیاده کند که لازم ندارد.',
    tone: 'contract',
  },
  {
    title: 'D · وابستگی از بیرون',
    text: '`CheckoutService` فقط قراردادها را میشناسد و نمیداند پرداخت با کارت است یا پیام با پیامک میرود. پیاده سازی ها از راه constructor به آن داده میشوند.',
    tone: 'good',
  },
]

const CHECKOUT: Rect = { x: 300, y: 22, w: 280, h: 96 }
const ORDER: Rect = { x: 30, y: 22, w: 220, h: 96 }
const PAY: Rect = { x: 120, y: 176, w: 250, h: 88 }
const NOTIFY: Rect = { x: 520, y: 176, w: 250, h: 88 }
const CARD: Rect = { x: 24, y: 330, w: 140, h: 86 }
const WALLET: Rect = { x: 176, y: 330, w: 140, h: 86 }
const GIFT: Rect = { x: 328, y: 330, w: 140, h: 86 }
const SMS: Rect = { x: 560, y: 330, w: 150, h: 86 }
const MORE: Rect = { x: 722, y: 330, w: 140, h: 86 }

/** Which nodes each step is about; the rest dim. */
const focus: Record<number, string[]> = {
  1: ['order', 'checkout'],
  2: ['gift', 'checkout', 'pay'],
  3: ['card', 'wallet', 'gift', 'pay'],
  4: ['pay', 'notify'],
  5: ['checkout', 'pay', 'notify'],
}

function scene(step: number): { nodes: NodeSpec[]; edges: EdgeSpec[] } {
  const inFocus = (id: string) => step === 0 || focus[step]?.includes(id)
  const tone = (id: string, base: NodeTone, lit: NodeTone = 'good'): NodeTone => (step > 0 && focus[step]?.includes(id) ? lit : base)
  const giftReady = step >= 2

  const nodes: NodeSpec[] = [
    {
      id: 'order',
      ...ORDER,
      title: 'Order',
      label: 'مبلغ و جمع',
      code: 'getTotal()',
      icon: Receipt,
      tone: tone('order', 'neutral'),
      dim: !inFocus('order'),
      pulse: step === 1 ? 's' : false,
      badge: step === 1 ? { text: 'S · فقط داده سفارش', tone: 'good' } : null,
    },
    {
      id: 'checkout',
      ...CHECKOUT,
      title: 'CheckoutService',
      label: 'هماهنگ کننده',
      code: 'checkout(order)',
      icon: ShoppingCart,
      tone: tone('checkout', 'info'),
      dim: !inFocus('checkout'),
      pulse: step === 5 ? 'd' : false,
      badge:
        step === 1
          ? { text: 'فقط هماهنگ میکند', tone: 'good' }
          : step === 2
            ? { text: 'بدون تغییر', tone: 'good', icon: Lock }
            : step === 5
              ? { text: 'D · وابستگی از constructor', tone: 'good' }
              : null,
    },
    {
      id: 'pay',
      ...PAY,
      variant: 'center',
      title: 'IPaymentMethod',
      label: 'قرارداد پرداخت',
      code: 'pay(amount) → receipt',
      icon: Plug,
      tone: 'contract',
      dim: !inFocus('pay'),
      pulse: step === 4 ? 'i' : step === 3 ? 'l' : false,
      badge: step === 3 ? { text: 'L · یک قول برای همه', tone: 'good' } : step === 4 ? { text: 'I · فقط یک متد', tone: 'contract' } : null,
    },
    {
      id: 'notify',
      ...NOTIFY,
      variant: 'center',
      title: 'INotifier',
      label: 'قرارداد اطلاع رسانی',
      code: 'send(message)',
      icon: Bell,
      tone: 'contract',
      dim: !inFocus('notify'),
      pulse: step === 4 ? 'i' : false,
      badge: step === 4 ? { text: 'I · فقط یک متد', tone: 'contract' } : null,
    },
    { id: 'card', ...CARD, variant: 'center', title: 'CardPayment', label: 'کارت', icon: CreditCard, tone: tone('card', 'neutral'), dim: !inFocus('card'), pulse: step === 3 ? 'l' : false },
    { id: 'wallet', ...WALLET, variant: 'center', title: 'WalletPayment', label: 'کیف پول', icon: Wallet, tone: tone('wallet', 'neutral'), dim: !inFocus('wallet'), pulse: step === 3 ? 'l' : false },
    giftReady
      ? {
          id: 'gift',
          ...GIFT,
          variant: 'center',
          title: 'GiftCardPayment',
          label: 'کارت هدیه',
          icon: Gift,
          tone: tone('gift', 'neutral'),
          dim: !inFocus('gift'),
          pulse: step === 3 ? 'l' : false,
          badge: step === 2 ? { text: 'O · کلاس تازه', tone: 'good', icon: Plus } : null,
        }
      : { id: 'gift', ...GIFT, variant: 'center', label: 'روش تازه…', icon: Plus, tone: 'ghost', dim: step > 0 },
    { id: 'sms', ...SMS, variant: 'center', title: 'SmsNotifier', label: 'پیامک', icon: Smartphone, tone: 'neutral', dim: step > 0 },
    { id: 'more', ...MORE, variant: 'center', label: 'هر اطلاع رسان دیگر…', icon: Plus, tone: 'ghost', dim: step > 0 },
  ]

  const lit = (on: boolean): NodeTone => (on ? 'good' : 'neutral')
  const edges: EdgeSpec[] = [
    { id: 'co-order', points: [left(CHECKOUT), right(ORDER)], tone: lit(step === 1), label: 'getTotal', labelMono: true },
    { id: 'co-pay', points: elbowV(bottom(CHECKOUT, 0.25), top(PAY, 0.7), 0.5), tone: lit(step === 5) },
    { id: 'co-notify', points: elbowV(bottom(CHECKOUT, 0.75), top(NOTIFY, 0.3), 0.5), tone: lit(step === 5) },
    { id: 'card-pay', points: elbowV(top(CARD), bottom(PAY, 0.2), 0.5), tone: step === 3 ? 'good' : 'contract', dashed: true, hollow: true },
    { id: 'wallet-pay', points: elbowV(top(WALLET), bottom(PAY, 0.5), 0.5), tone: step === 3 ? 'good' : 'contract', dashed: true, hollow: true },
    {
      id: 'gift-pay',
      points: elbowV(top(GIFT), bottom(PAY, 0.8), 0.5),
      tone: giftReady ? (step === 2 || step === 3 ? 'good' : 'contract') : 'ghost',
      dashed: true,
      hollow: true,
    },
    { id: 'sms-notify', points: elbowV(top(SMS), bottom(NOTIFY, 0.35), 0.5), tone: 'contract', dashed: true, hollow: true },
    { id: 'more-notify', points: elbowV(top(MORE), bottom(NOTIFY, 0.75), 0.5), tone: 'ghost', dashed: true, hollow: true },
  ]

  return { nodes, edges }
}

export function CombinedDiagram() {
  const { step } = useSection()
  return (
    <DiagramStage captions={captions}>
      <Scene scene={scene(step)} width={W} height={H} label="معماری فرایند خرید و جای هر اصل SOLID در آن" />
    </DiagramStage>
  )
}
