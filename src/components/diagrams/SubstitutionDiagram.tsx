import { Bird as BirdIcon, CircleCheck, CircleX, Plug, Play } from 'lucide-react'
import { useSection } from '../section/SectionContext'
import { Penguin, Sparrow } from './Birds'
import { DiagramStage, type StepCaption } from './DiagramStage'
import { Scene, type EdgeSpec, type NodeSpec } from './primitives'
import { bottom, elbowV, left, right, top, type Rect } from './geometry'

const W = 880
const H = 440

const captions: StepCaption[] = [
  {
    title: 'فرض اشتباه در کلاس والد',
    text: 'کلاس `Bird` متد `fly()` دارد؛ یعنی قول میدهد که «هر پرنده ای پرواز میکند». `Sparrow` و `Penguin` هر دو از آن ارث میبرند.',
    tone: 'info',
  },
  {
    title: 'پنگوئن به جای پرنده',
    text: 'تابع `letBirdsFly` به قول `Bird` اعتماد میکند و برای همه `fly()` را صدا میزند. گنجشک پرواز میکند، اما پنگوئن خطا میدهد و برنامه میشکند.',
    tone: 'problem',
  },
  {
    title: 'پرواز یک قابلیت جداست',
    text: '`Bird` فقط رفتار مشترک واقعی را نگه میدارد. پرواز به قرارداد جدای `IFlyable` منتقل میشود که فقط پرنده های پروازکننده آن را دارند.',
    tone: 'contract',
  },
  {
    title: 'هر کس سر قول خودش',
    text: 'حالا `letBirdsFly` فقط پروازکننده ها را میگیرد. گنجشک پرواز میکند و پنگوئن شنا میکند؛ هیچ کس قولی نداده که نتواند نگهش دارد.',
    tone: 'good',
  },
]

const BIRD_0: Rect = { x: 330, y: 26, w: 220, h: 164 }
const BIRD_2: Rect = { x: 550, y: 26, w: 220, h: 118 }
const EAT = (r: Rect): Rect => ({ x: r.x + 12, y: r.y + 64, w: r.w - 24, h: 38 })
const FLY_ROW: Rect = { x: 342, y: 136, w: 196, h: 38 }
const FLYABLE: Rect = { x: 110, y: 26, w: 220, h: 118 }
const SPARROW: Rect = { x: 110, y: 270, w: 220, h: 146 }
const PENGUIN: Rect = { x: 550, y: 270, w: 220, h: 146 }
const CALL_1: Rect = { x: 375, y: 304, w: 130, h: 76 }
const CALL_3: Rect = { x: 370, y: 48, w: 140, h: 76 }

function scene(step: number): { nodes: NodeSpec[]; edges: EdgeSpec[] } {
  const fixed = step >= 2
  const birdBox = fixed ? BIRD_2 : BIRD_0
  const nodes: NodeSpec[] = [
    {
      id: 'bird',
      ...birdBox,
      title: 'Bird',
      label: 'کلاس والد',
      icon: BirdIcon,
      tone: step === 1 ? 'problem' : 'neutral',
      badge: step === 0 ? { text: 'فرض: همه پرواز میکنند', tone: 'problem' } : null,
      z: 1,
    },
    { id: 'eat', ...EAT(birdBox), variant: 'row', title: 'eat()', label: 'غذا خوردن', tone: 'neutral', z: 2 },
    fixed
      ? {
          id: 'fly',
          ...FLYABLE,
          variant: 'center',
          title: 'IFlyable',
          label: 'قابلیت پرواز',
          code: 'fly()',
          icon: Plug,
          tone: 'contract',
          z: 2,
        }
      : {
          id: 'fly',
          ...FLY_ROW,
          variant: 'row',
          title: 'fly()',
          label: 'پرواز',
          tone: step === 1 ? 'problem' : 'neutral',
          z: 2,
        },
    {
      id: 'sparrow',
      ...SPARROW,
      variant: 'center',
      title: 'Sparrow',
      label: 'گنجشک',
      tone: step === 1 || step === 3 ? 'good' : 'neutral',
      badge: step === 1 || step === 3 ? { text: 'پرواز کرد', tone: 'good', icon: CircleCheck } : null,
      children: <Sparrow flying={step === 1 || step === 3} />,
      z: 3,
    },
    {
      id: 'penguin',
      ...PENGUIN,
      variant: 'center',
      title: 'Penguin',
      label: fixed ? 'پنگوئن · swim()' : 'پنگوئن',
      tone: step === 1 ? 'problem' : step === 3 ? 'good' : 'neutral',
      shake: step === 1 ? 'error' : false,
      pulse: step === 1 ? 'error' : false,
      badge:
        step === 1
          ? { text: 'خطا: پنگوئن نمیتواند پرواز کند', tone: 'problem', icon: CircleX }
          : step === 3
            ? { text: 'شنا میکند', tone: 'good', icon: CircleCheck }
            : null,
      children: <Penguin mood={step === 1 ? 'error' : step === 3 ? 'swim' : undefined} />,
      z: 3,
    },
  ]

  if (step === 1) {
    nodes.push({
      id: 'call',
      ...CALL_1,
      title: 'letBirdsFly',
      label: 'همه را پرواز بده',
      icon: Play,
      tone: 'info',
      variant: 'center',
      z: 4,
    })
  }
  if (step === 3) {
    nodes.push({
      id: 'call',
      ...CALL_3,
      variant: 'center',
      title: 'letBirdsFly',
      label: 'فقط پروازکننده ها',
      icon: Play,
      tone: 'info',
      z: 4,
    })
  }

  const edges: EdgeSpec[] = [
    {
      id: 'sparrow-bird',
      points: fixed ? elbowV(top(SPARROW, 0.8), bottom(BIRD_2, 0.2), 0.45) : elbowV(top(SPARROW), bottom(BIRD_0, 0.25), 0.5),
      tone: 'neutral',
      hollow: true,
      label: 'extends',
      labelMono: true,
    },
    {
      id: 'penguin-bird',
      points: fixed ? [top(PENGUIN, 0.46), bottom(BIRD_2, 0.46)] : elbowV(top(PENGUIN), bottom(BIRD_0, 0.75), 0.5),
      tone: 'neutral',
      hollow: true,
      label: 'extends',
      labelMono: true,
    },
  ]

  if (fixed) {
    edges.push({
      id: 'sparrow-flyable',
      points: [top(SPARROW, 0.3), bottom(FLYABLE, 0.3)],
      tone: 'contract',
      dashed: true,
      hollow: true,
      label: 'implements',
      labelMono: true,
      delay: 0.85,
    })
  }
  if (step === 1) {
    edges.push(
      {
        id: 'call-sparrow',
        points: [left(CALL_1), right(SPARROW, (CALL_1.y + CALL_1.h / 2 - SPARROW.y) / SPARROW.h)],
        tone: 'info',
        dashed: true,
        label: 'fly()',
        labelMono: true,
        delay: 0.4,
      },
      {
        id: 'call-penguin',
        points: [right(CALL_1), left(PENGUIN, (CALL_1.y + CALL_1.h / 2 - PENGUIN.y) / PENGUIN.h)],
        tone: 'problem',
        dashed: true,
        label: 'fly()',
        labelMono: true,
        delay: 0.5,
      },
    )
  }
  if (step === 3) {
    edges.push({
      id: 'call-flyable',
      points: [left(CALL_3), right(FLYABLE, (CALL_3.y + CALL_3.h / 2 - FLYABLE.y) / FLYABLE.h)],
      tone: 'info',
      label: 'fly()',
      labelMono: true,
      delay: 0.6,
    })
  }

  return { nodes, edges }
}

export function SubstitutionDiagram() {
  const { step } = useSection()
  return (
    <DiagramStage captions={captions}>
      <Scene scene={scene(step)} width={W} height={H} label="نمودار ارث بری پرنده، گنجشک و پنگوئن" />
    </DiagramStage>
  )
}
