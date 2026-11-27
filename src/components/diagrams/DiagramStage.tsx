import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { fa } from '../../lib/fa'
import { tones } from '../../lib/tone'
import type { Tone } from '../../types'
import { useSection } from '../section/SectionContext'
import { RichText } from '../ui/RichText'

export interface StepCaption {
  title: string
  text: string
  tone: Tone
}

const AUTOPLAY_MS = 3800

/**
 * Wraps an animated diagram with its numbered step list and controls.
 * The current step comes from the section, so the presentation keyboard
 * and these buttons drive the same state.
 */
export function DiagramStage({ captions, children }: { captions: StepCaption[]; children: ReactNode }) {
  const { step, setStep, mode } = useSection()
  const [playing, setPlaying] = useState(false)
  const last = captions.length - 1
  const slide = mode !== 'explore'
  const stepRef = useRef(step)

  useEffect(() => {
    stepRef.current = step
  }, [step])

  useEffect(() => {
    if (!playing) return
    const id = window.setInterval(() => {
      const next = stepRef.current + 1
      if (next > last) {
        setPlaying(false)
        return
      }
      setStep(next)
    }, AUTOPLAY_MS)
    return () => window.clearInterval(id)
  }, [playing, last, setStep])

  function togglePlay() {
    if (playing) {
      setPlaying(false)
      return
    }
    if (step >= last) setStep(0)
    setPlaying(true)
  }

  return (
    <div className={`@container grid gap-5 ${slide ? 'h-full grid-cols-[330px_minmax(0,1fr)] content-center items-center' : '@4xl:grid-cols-[300px_minmax(0,1fr)] @4xl:items-start'}`}>
      <div className={`flex min-w-0 flex-col gap-3 ${slide ? '' : 'order-2 @4xl:order-none'}`}>
        <ol className="flex flex-col gap-1.5" aria-label="مرحله های نمودار">
          {captions.map((caption, i) => {
            const active = i === step
            const done = i < step
            const tone = tones[caption.tone]
            return (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => {
                    setPlaying(false)
                    setStep(i)
                  }}
                  aria-current={active ? 'step' : undefined}
                  className={`w-full rounded-xl border px-3 py-2 text-start transition-colors ${
                    active ? `${tone.border} bg-ink-750` : 'border-transparent hover:bg-ink-800'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className={`flex size-6 shrink-0 items-center justify-center rounded-full text-[12px] font-bold transition-colors ${
                        active ? `${tone.bar} text-ink-950` : done ? 'bg-ink-600 text-fg-soft' : 'bg-ink-700 text-faint'
                      }`}
                    >
                      {fa(i + 1)}
                    </span>
                    <span className={`text-[14.5px] font-semibold ${active ? 'text-fg' : done ? 'text-fg-soft' : 'text-muted'}`}>
                      {caption.title}
                    </span>
                  </span>
                  <AnimatePresence initial={false}>
                    {active && (
                      <motion.span
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.45, 0, 0.1, 1] }}
                        className="block overflow-hidden"
                      >
                        <span className={`block pt-1.5 ps-[34px] text-fg-soft ${slide ? 'text-[14px] leading-[1.9]' : 'text-[14.5px] leading-[1.95]'}`}>
                          <RichText text={caption.text} />
                        </span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </li>
            )
          })}
        </ol>

        <div className="flex flex-wrap items-center gap-1.5 ps-1" aria-label="کنترل نمودار">
          <IconButton
            label="مرحله قبل"
            disabled={step === 0}
            onClick={() => {
              setPlaying(false)
              setStep(Math.max(0, step - 1))
            }}
          >
            <ChevronRight className="size-4" />
          </IconButton>
          <button
            type="button"
            onClick={togglePlay}
            className="flex h-9 items-center gap-2 rounded-lg border border-ink-500/80 bg-ink-800 px-3 text-[13.5px] whitespace-nowrap text-fg-soft transition-colors hover:bg-ink-700"
          >
            {playing ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
            {playing ? 'توقف' : step >= last ? 'از اول' : 'پخش'}
          </button>
          <IconButton
            label="مرحله بعد"
            disabled={step === last}
            onClick={() => {
              setPlaying(false)
              setStep(Math.min(last, step + 1))
            }}
          >
            <ChevronLeft className="size-4" />
          </IconButton>
          <IconButton
            label="شروع دوباره"
            disabled={step === 0}
            onClick={() => {
              setPlaying(false)
              setStep(0)
            }}
          >
            <RotateCcw className="size-4" />
          </IconButton>
          <span className="ms-auto text-[12.5px] whitespace-nowrap text-faint tabular-nums">
            مرحله {fa(step + 1)} از {fa(captions.length)}
          </span>
        </div>
      </div>

      <div className={`min-w-0 ${slide ? '' : 'order-1 @4xl:order-none'}`}>{children}</div>
    </div>
  )
}

function IconButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string
  disabled?: boolean
  onClick: () => void
  children: ReactNode
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
      className="flex size-9 items-center justify-center rounded-lg border border-ink-500/80 bg-ink-800 text-fg-soft transition-colors hover:bg-ink-700 disabled:opacity-35 disabled:hover:bg-ink-800"
    >
      {children}
    </button>
  )
}
