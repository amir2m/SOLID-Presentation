import { CircleCheck, Info, Plug, TriangleExclamationPoint, type LucideIcon } from 'lucide-react'
import type { Tone } from '../types'

export interface ToneStyle {
  label: string
  icon: LucideIcon
  text: string
  soft: string
  bg: string
  border: string
  bar: string
  /** rgba for inline animated backgrounds */
  rgb: string
}

export const tones: Record<Tone, ToneStyle> = {
  problem: {
    label: 'مشکل',
    icon: TriangleExclamationPoint,
    text: 'text-amber',
    soft: 'text-amber-soft',
    bg: 'bg-amber/10',
    border: 'border-amber/35',
    bar: 'bg-amber',
    rgb: '244, 178, 80',
  },
  good: {
    label: 'درست',
    icon: CircleCheck,
    text: 'text-green',
    soft: 'text-green-soft',
    bg: 'bg-green/10',
    border: 'border-green/35',
    bar: 'bg-green',
    rgb: '79, 214, 156',
  },
  info: {
    label: 'توضیح',
    icon: Info,
    text: 'text-cyan',
    soft: 'text-cyan-soft',
    bg: 'bg-cyan/10',
    border: 'border-cyan/30',
    bar: 'bg-cyan',
    rgb: '92, 200, 255',
  },
  contract: {
    label: 'قرارداد',
    icon: Plug,
    text: 'text-violet',
    soft: 'text-violet-soft',
    bg: 'bg-violet/10',
    border: 'border-violet/35',
    bar: 'bg-violet',
    rgb: '169, 155, 255',
  },
}
