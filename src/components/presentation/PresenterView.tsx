import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw, Timer } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { firstSlideOfChapter, slides } from '../../data/chapters'
import { useKeyboardNavigation } from '../../hooks/useKeyboardNavigation'
import { requestPresentationState, usePresentation } from '../../hooks/usePresentation'
import { fa } from '../../lib/fa'
import type { SectionState } from '../section/SectionContext'
import { PresenterNotes } from './PresenterNotes'
import { ScaledCanvas, SlideWithState } from './SlideCanvas'

function formatTime(totalSeconds: number) {
  const m = Math.floor(totalSeconds / 60)
  const s = totalSeconds % 60
  return `${fa(String(m).padStart(2, '0'))}:${fa(String(s).padStart(2, '0'))}`
}

/**
 * The presenter's own window, for a laptop screen while the slides run on the
 * projector: current and next slide, notes, a timer. Kept in sync with the
 * presentation window through a BroadcastChannel.
 */
export function PresenterView({ routeSlide }: { routeSlide: number }) {
  const p = usePresentation(routeSlide, 'presenter')
  const [running, setRunning] = useState(true)
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    requestPresentationState()
    window.scrollTo({ top: 0 })
    document.title = 'پنجره ارائه دهنده · SOLID'
  }, [])

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => window.clearInterval(id)
  }, [running])

  useKeyboardNavigation({ next: p.next, prev: p.prev, first: () => p.goTo(0), last: () => p.goTo(slides.length - 1) })

  const slide = slides[p.slide]
  const next = slides[p.slide + 1]
  const planned = slides.slice(0, p.slide).reduce((sum, s) => sum + s.section.notes.minutes * 60, 0)
  const drift = Math.round((seconds - planned) / 60)

  const ctx: SectionState = useMemo(
    () => ({
      mode: 'preview',
      step: p.step,
      steps: slide.section.steps,
      setStep: p.setStep,
      goToChapter: (id: string) => p.goTo(firstSlideOfChapter(id)),
    }),
    [p, slide.section.steps],
  )
  const nextCtx: SectionState = { ...ctx, step: 0, steps: next?.section.steps ?? 1, setStep: () => {} }

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-ink-950 text-fg">
      <header className="flex flex-wrap items-center gap-3 border-b border-ink-600 bg-ink-900 px-5 py-3">
        <h1 className="m-0 text-[15px] font-bold">پنجره ارائه دهنده</h1>
        <span className="text-[13px] text-muted">
          اسلاید {fa(p.slide + 1)} از {fa(slides.length)} · {slide.chapter.short}
        </span>
        <div className="ms-auto flex items-center gap-2">
          <span className="flex items-center gap-1.5 rounded-lg bg-ink-800 px-3 py-1.5 font-mono text-[18px] text-fg tabular-nums" aria-label="زمان سپری شده">
            <Timer className="size-4 text-cyan" aria-hidden />
            {formatTime(seconds)}
          </span>
          <span className={`text-[12.5px] ${drift > 1 ? 'text-amber-soft' : drift < -1 ? 'text-cyan-soft' : 'text-green-soft'}`}>
            {drift > 1 ? `${fa(drift)} دقیقه عقب تر از برنامه` : drift < -1 ? `${fa(-drift)} دقیقه جلوتر از برنامه` : 'طبق برنامه'}
          </span>
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            aria-label={running ? 'توقف زمان سنج' : 'ادامه زمان سنج'}
            className="flex size-9 items-center justify-center rounded-lg border border-ink-600 text-fg-soft hover:bg-ink-800"
          >
            {running ? <Pause className="size-4" /> : <Play className="size-4" />}
          </button>
          <button
            type="button"
            onClick={() => setSeconds(0)}
            aria-label="صفر کردن زمان سنج"
            className="flex size-9 items-center justify-center rounded-lg border border-ink-600 text-fg-soft hover:bg-ink-800"
          >
            <RotateCcw className="size-4" />
          </button>
        </div>
      </header>

      <div className="scroll-thin grid min-h-0 flex-1 gap-4 overflow-y-auto p-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(340px,1fr)] lg:overflow-hidden">
        <div className="flex min-h-0 flex-col gap-3">
          <div className="aspect-video w-full" inert>
            <ScaledCanvas>
              <SlideWithState slide={slide} ctx={ctx} />
            </ScaledCanvas>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={p.prev}
              className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-ink-500 bg-ink-800 text-[15px] text-fg hover:bg-ink-700"
            >
              <ChevronRight className="size-5" aria-hidden />
              قبلی
            </button>
            <span className="px-3 text-[13px] text-muted">
              {slide.section.steps > 1 ? `مرحله ${fa(p.step + 1)} از ${fa(slide.section.steps)}` : 'بدون مرحله'}
            </span>
            <button
              type="button"
              onClick={p.next}
              className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-cyan text-[15px] font-bold text-ink-950 hover:brightness-110"
            >
              بعدی
              <ChevronLeft className="size-5" aria-hidden />
            </button>
          </div>
        </div>

        <div className="flex min-h-0 flex-col gap-4">
          <section aria-label="اسلاید بعدی">
            <p className="m-0 mb-1.5 text-[12.5px] text-muted">بعدی: {next ? next.section.title : 'پایان ارائه'}</p>
            {next && (
              <div className="aspect-video w-full opacity-80" inert>
                <ScaledCanvas>
                  <SlideWithState slide={next} ctx={nextCtx} />
                </ScaledCanvas>
              </div>
            )}
          </section>
          <section className="scroll-thin min-h-0 flex-1 overflow-y-auto rounded-xl border border-ink-600 bg-ink-850 p-4" aria-label="یادداشت ها">
            <PresenterNotes section={slide.section} step={p.step} nextTitle={next?.section.title} />
          </section>
        </div>
      </div>
    </div>
  )
}
