import { ArrowLeft, Clock, Code, Eye, Megaphone, MessageCircle, Star } from 'lucide-react'
import type { ReactNode } from 'react'
import { fa } from '../../lib/fa'
import type { SectionDef } from '../../types'
import { RichText } from '../ui/RichText'

function minutesLabel(minutes: number) {
  if (minutes < 1) return `حدود ${fa(Math.round(minutes * 60))} ثانیه`
  const whole = Math.floor(minutes)
  const half = minutes - whole >= 0.5
  return `حدود ${fa(whole)}${half ? ' و نیم' : ''} دقیقه`
}

/** The speaker notes for one scene. */
export function PresenterNotes({ section, step, nextTitle }: { section: SectionDef; step?: number; nextTitle?: string }) {
  const n = section.notes
  return (
    <div className="flex flex-col gap-4 text-[14.5px] leading-[1.95] text-fg-soft">
      <div className="flex flex-wrap items-center gap-2 text-[12.5px]">
        <span className="flex items-center gap-1.5 rounded-full bg-ink-700 px-2.5 py-1 text-fg-soft">
          <Clock className="size-3.5 text-cyan" aria-hidden />
          {minutesLabel(n.minutes)}
        </span>
        {section.steps > 1 && step !== undefined && (
          <span className="rounded-full bg-ink-700 px-2.5 py-1 text-fg-soft">
            مرحله {fa(step + 1)} از {fa(section.steps)}
          </span>
        )}
      </div>

      <NoteBlock icon={<MessageCircle className="size-4 text-cyan" />} title="شروع صحبت">
        <RichText text={n.opening} />
      </NoteBlock>

      <NoteBlock icon={<Megaphone className="size-4 text-fg-soft" />} title="چه بگوییم">
        <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
          {n.points.map((p) => (
            <li key={p} className="flex items-start gap-2">
              <span className="mt-[0.85em] size-1.5 shrink-0 rounded-full bg-muted" aria-hidden />
              <span>
                <RichText text={p} />
              </span>
            </li>
          ))}
        </ul>
      </NoteBlock>

      {n.visual && (
        <NoteBlock icon={<Eye className="size-4 text-violet" />} title="این تصویر چه نشان میدهد">
          <RichText text={n.visual} />
        </NoteBlock>
      )}

      {n.code && (
        <NoteBlock icon={<Code className="size-4 text-violet" />} title="توضیح کد">
          <RichText text={n.code} />
        </NoteBlock>
      )}

      <NoteBlock icon={<Star className="size-4 text-amber" />} title="تاکید کنید">
        <span className="font-semibold text-fg">
          <RichText text={n.emphasize} />
        </span>
      </NoteBlock>

      <NoteBlock icon={<ArrowLeft className="size-4 text-green" />} title="جمله رفتن به بعدی">
        <RichText text={n.transition} />
        {nextTitle && <span className="mt-1 block text-[12.5px] text-faint">بعدی: {nextTitle}</span>}
      </NoteBlock>
    </div>
  )
}

function NoteBlock({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <section>
      <h4 className="m-0 mb-1 flex items-center gap-1.5 text-[12.5px] font-bold text-muted">
        <span aria-hidden>{icon}</span>
        {title}
      </h4>
      <div>{children}</div>
    </section>
  )
}
