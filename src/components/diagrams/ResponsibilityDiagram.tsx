import { Calculator, CircleCheck, Database, FileText, Mail, Pencil, Users } from 'lucide-react'
import { useSection } from '../section/SectionContext'
import { DiagramStage, type StepCaption } from './DiagramStage'
import { Scene, type EdgeSpec, type NodeSpec } from './primitives'
import { left, right, type Pt, type Rect } from './geometry'

const W = 880
const H = 440

const captions: StepCaption[] = [
  {
    title: 'سه دلیل برای تغییر',
    text: 'سه گروه مختلف ممکن است بخواهند `Invoice` را تغییر دهند: تیم مالی، کسی که پایگاه داده را مدیریت میکند و کسی که ایمیل ها را میفرستد.',
    tone: 'info',
  },
  {
    title: 'سرویس ایمیل عوض میشود',
    text: 'فقط ارسال ایمیل باید تغییر کند، اما کل کلاس باز میشود. محاسبه مبلغ هم که هیچ ربطی به ایمیل ندارد باید دوباره تست شود.',
    tone: 'problem',
  },
  {
    title: 'یک کلاس، یک دلیل',
    text: 'کلاس به سه بخش تقسیم میشود: `Invoice`، `InvoiceRepository` و `EmailService`. حالا هر دلیل تغییر فقط به یک کلاس میرسد.',
    tone: 'good',
  },
  {
    title: 'همان تغییر، دوباره',
    text: 'این بار تغییر سرویس ایمیل فقط `EmailService` را درگیر میکند. محاسبه فاکتور دست نمیخورد.',
    tone: 'good',
  },
]

const actors = [
  { id: 'finance', label: 'تیم مالی', sub: 'قوانین محاسبه', icon: Users },
  { id: 'dba', label: 'تیم پایگاه داده', sub: 'نحوه ذخیره', icon: Database },
  { id: 'comms', label: 'تیم ارتباطات', sub: 'سرویس ایمیل', icon: Mail },
]

const parts = [
  { id: 'calc', label: 'محاسبه مبلغ', method: 'calculateTotal()', cls: 'Invoice', icon: Calculator },
  { id: 'save', label: 'ذخیره در پایگاه داده', method: 'saveToDatabase()', cls: 'InvoiceRepository', icon: Database },
  { id: 'mail', label: 'ارسال ایمیل', method: 'sendEmail()', cls: 'EmailService', icon: Mail },
]

const BOX: Rect = { x: 400, y: 26, w: 440, h: 364 }
const rowIn = (i: number): Rect => ({ x: 416, y: 96 + i * 96, w: 408, h: 76 })
const part = (i: number): Rect => ({ x: 400, y: 36 + i * 132, w: 300, h: 100 })
const actorAt = (i: number, split: boolean): Rect => {
  const target = split ? part(i) : rowIn(i)
  return { x: 24, y: target.y + target.h / 2 - 32, w: 200, h: 64 }
}

function scene(step: number): { nodes: NodeSpec[]; edges: EdgeSpec[] } {
  const split = step >= 2
  const nodes: NodeSpec[] = []

  if (!split) {
    nodes.push({
      id: 'box',
      ...BOX,
      title: 'Invoice',
      label: 'یک کلاس، سه کار',
      icon: FileText,
      tone: step === 1 ? 'problem' : 'neutral',
      shake: step === 1 ? 'edit' : false,
      badge: step === 1 ? { text: 'کل کلاس باید دوباره تست شود', tone: 'problem' } : null,
      z: 1,
    })
  }

  actors.forEach((actor, i) => {
    const changing = actor.id === 'comms' && (step === 1 || step === 3)
    nodes.push({
      id: actor.id,
      ...actorAt(i, split),
      variant: 'row',
      label: actor.label,
      sub: actor.sub,
      icon: actor.icon,
      tone: changing ? 'problem' : 'neutral',
      pulse: changing ? `actor-${step}` : false,
      z: 2,
    })
  })

  parts.forEach((p, i) => {
    const isMail = p.id === 'mail'
    if (!split) {
      nodes.push({
        id: p.id,
        ...rowIn(i),
        variant: 'row',
        label: p.label,
        title: p.method,
        icon: p.icon,
        tone: step === 1 ? 'problem' : 'neutral',
        pulse: step === 1 && isMail ? 'row' : false,
        z: 3,
      })
      return
    }
    nodes.push({
      id: p.id,
      ...part(i),
      variant: 'center',
      title: p.cls,
      label: p.label,
      icon: p.icon,
      tone: step === 3 ? (isMail ? 'problem' : 'good') : 'info',
      pulse: step === 3 && isMail ? 'part' : false,
      badge:
        step === 3
          ? isMail
            ? { text: 'فقط این جا تغییر کرد', tone: 'problem', icon: Pencil }
            : { text: 'بدون تغییر', tone: 'good', icon: CircleCheck }
          : null,
      z: 3,
    })
  })

  const edges: EdgeSpec[] = actors.map((actor, i) => {
    const from = right(actorAt(i, split))
    const to = left(split ? part(i) : rowIn(i))
    const changing = actor.id === 'comms' && (step === 1 || step === 3)
    return {
      id: `reason-${actor.id}`,
      points: [from, to] as Pt[],
      tone: changing ? 'problem' : 'neutral',
      label: `دلیل تغییر ${['۱', '۲', '۳'][i]}`,
      labelAt: [(from[0] + to[0]) / 2, from[1] - 14] as Pt,
      delay: 0.5 + i * 0.08,
    }
  })

  if (split) {
    const inv = part(0)
    const repo = part(1)
    const mail = part(2)
    edges.push(
      {
        id: 'repo-uses',
        points: [right(repo, 0.4), [760, repo.y + repo.h * 0.4], [760, inv.y + inv.h * 0.62], right(inv, 0.62)],
        tone: 'neutral',
        dashed: true,
        delay: 0.9,
      },
      {
        id: 'mail-uses',
        points: [right(mail, 0.4), [800, mail.y + mail.h * 0.4], [800, inv.y + inv.h * 0.38], right(inv, 0.38)],
        tone: 'neutral',
        dashed: true,
        label: 'از Invoice استفاده میکند',
        labelAt: [800, (mail.y + inv.y + inv.h) / 2 + 40],
        delay: 1,
      },
    )
  }

  return { nodes, edges }
}

export function ResponsibilityDiagram() {
  const { step } = useSection()
  return (
    <DiagramStage captions={captions}>
      <Scene scene={scene(step)} width={W} height={H} label="نمودار تقسیم کلاس Invoice به سه کلاس" />
    </DiagramStage>
  )
}
