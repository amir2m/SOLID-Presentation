import { Check, CircleCheck, Plug, Printer, ScanLine, Send, TriangleExclamationPoint, X } from 'lucide-react'
import { useSection } from '../section/SectionContext'
import { DiagramStage, type StepCaption } from './DiagramStage'
import { Scene, type EdgeSpec, type NodeSpec } from './primitives'
import { bottom, top, type Pt, type Rect } from './geometry'

const W = 880
const H = 440

const captions: StepCaption[] = [
  {
    title: 'یک interface بزرگ',
    text: 'interface `IMachine` از هر دستگاهی سه کار میخواهد: چاپ، اسکن و فکس. چاپگر ساده و دستگاه چندکاره هر دو باید آن را پیاده کنند.',
    tone: 'info',
  },
  {
    title: 'متدهای اجباری',
    text: 'چاپگر ساده نه اسکن بلد است و نه فکس، اما مجبور است این دو متد را بنویسد و در آن ها `NotSupportedException` پرتاب کند. هر کس از آن استفاده کند، در زمان اجرا غافلگیر میشود.',
    tone: 'problem',
  },
  {
    title: 'تقسیم interface',
    text: 'interface بزرگ به سه interface کوچک تقسیم میشود: `IPrinter`، `IScanner` و `IFax`. هر کدام فقط یک قابلیت را توصیف میکند.',
    tone: 'contract',
  },
  {
    title: 'هر دستگاه، فقط قابلیت های واقعی اش',
    text: 'چاپگر ساده فقط به `IPrinter` وصل است و دستگاه چندکاره به هر سه. دیگر هیچ متد خالی یا خطای «پشتیبانی نمیشود» وجود ندارد.',
    tone: 'good',
  },
]

const methods = [
  { id: 'print', name: 'Print()', iface: 'IPrinter', label: 'چاپ', icon: Printer },
  { id: 'scan', name: 'Scan()', iface: 'IScanner', label: 'اسکن', icon: ScanLine },
  { id: 'fax', name: 'Fax()', iface: 'IFax', label: 'فکس', icon: Send },
]

const MACHINE: Rect = { x: 310, y: 18, w: 260, h: 206 }
const methodRow = (i: number): Rect => ({ x: 326, y: 74 + i * 48, w: 228, h: 42 })
const iface = (i: number): Rect => ({ x: 60 + i * 265, y: 30, w: 230, h: 96 })
const BASIC = (rows: number): Rect => ({ x: 60, y: 262, w: 290, h: 62 + rows * 32 })
const MFP: Rect = { x: 530, y: 262, w: 290, h: 158 }
const devRow = (dev: Rect, i: number): Rect => ({ x: dev.x + 14, y: dev.y + 54 + i * 32, w: dev.w - 28, h: 28 })

function Mark({ ok }: { ok: boolean }) {
  return ok ? (
    <Check className="size-4 shrink-0 text-green" aria-label="پشتیبانی میشود" />
  ) : (
    <X className="size-4 shrink-0 text-red" aria-label="پشتیبانی نمیشود" />
  )
}

function scene(step: number): { nodes: NodeSpec[]; edges: EdgeSpec[] } {
  const split = step >= 2
  const nodes: NodeSpec[] = []
  const edges: EdgeSpec[] = []

  if (!split) {
    nodes.push({ id: 'machine', ...MACHINE, title: 'IMachine', label: 'interface بزرگ', icon: Plug, tone: 'contract', z: 1 })
  }
  methods.forEach((m, i) => {
    nodes.push(
      split
        ? { id: `m-${m.id}`, ...iface(i), variant: 'center', title: m.iface, label: m.label, code: m.name, icon: m.icon, tone: 'contract', z: 2 }
        : { id: `m-${m.id}`, ...methodRow(i), variant: 'row', title: m.name, label: m.label, tone: 'contract', z: 2 },
    )
  })

  const basicRows = step === 3 ? 1 : 3
  const basic = BASIC(basicRows)
  nodes.push(
    {
      id: 'basic',
      ...basic,
      title: 'BasicPrinter',
      label: 'چاپگر ساده',
      icon: Printer,
      tone: step === 1 ? 'problem' : step === 3 ? 'good' : 'neutral',
      badge:
        step === 1
          ? { text: 'دو متد اجباری و بی مصرف', tone: 'problem', icon: TriangleExclamationPoint }
          : step === 3
            ? { text: 'فقط چیزی که بلد است', tone: 'good', icon: CircleCheck }
            : null,
      z: 1,
    },
    { id: 'mfp', ...MFP, title: 'MultiFunctionPrinter', label: 'چندکاره', icon: Printer, tone: step === 3 ? 'good' : 'neutral', z: 1 },
  )

  methods.forEach((m, i) => {
    const forced = m.id !== 'print'
    if (!(step === 3 && forced)) nodes.push({
      id: `b-${m.id}`,
      ...devRow(basic, i),
      variant: 'row',
      title: forced ? `${m.name} → throw` : m.name,
      tone: forced ? 'problem' : 'neutral',
      pulse: step === 1 && forced ? `forced-${m.id}` : false,
      children: <Mark ok={!forced} />,
      z: 3,
    })
    nodes.push({
      id: `f-${m.id}`,
      ...devRow(MFP, i),
      variant: 'row',
      title: m.name,
      tone: 'neutral',
      children: <Mark ok />,
      z: 3,
    })
  })

  if (!split) {
    edges.push(
      { id: 'basic-machine', points: [top(basic), bottom(MACHINE, 0.3)], tone: 'contract', dashed: true, hollow: true },
      { id: 'mfp-machine', points: [top(MFP), bottom(MACHINE, 0.7)], tone: 'contract', dashed: true, hollow: true },
    )
  }
  if (step === 3) {
    edges.push({
      id: 'basic-printer',
      points: [top(basic, 0.5), bottom(iface(0), 0.5)] as Pt[],
      tone: 'good',
      dashed: true,
      hollow: true,
      delay: 0.7,
    })
    methods.forEach((m, i) => {
      edges.push({
        id: `mfp-${m.id}`,
        points: [top(MFP, 0.25 + i * 0.25), bottom(iface(i), i === 0 ? 0.75 : 0.5)] as Pt[],
        tone: 'good',
        dashed: true,
        hollow: true,
        delay: 0.8 + i * 0.1,
      })
    })
  }

  return { nodes, edges }
}

export function InterfaceDiagram() {
  const { step } = useSection()
  return (
    <DiagramStage captions={captions}>
      <Scene scene={scene(step)} width={W} height={H} label="نمودار تقسیم interface IMachine به سه interface کوچک" />
    </DiagramStage>
  )
}
