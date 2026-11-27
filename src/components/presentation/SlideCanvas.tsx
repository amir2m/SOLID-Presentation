import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { isFullBleed, slides } from '../../data/chapters'
import { principles } from '../../data/principles'
import { fa, faPad } from '../../lib/fa'
import type { Slide } from '../../types'
import { SectionContent } from '../section/SectionContent'
import { SectionContext, type SectionState } from '../section/SectionContext'

export const SLIDE_W = 1280
export const SLIDE_H = 720

/** Scales a fixed 16:9 design canvas to fit its parent, centred. */
export function ScaledCanvas({ children, className = '' }: { children: ReactNode; className?: string }) {
  const box = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)

  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    const update = () => {
      const s = Math.min(el.clientWidth / SLIDE_W, el.clientHeight / SLIDE_H)
      setScale(Number.isFinite(s) && s > 0 ? s : 1)
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <div ref={box} className={`relative h-full w-full overflow-hidden ${className}`}>
      <div
        className="absolute top-1/2 left-1/2"
        style={{ width: SLIDE_W, height: SLIDE_H, transform: `translate(-50%, -50%) scale(${scale})` }}
      >
        {children}
      </div>
    </div>
  )
}

/** One slide at design size: header strip plus the section content. */
export function SlideFrame({ slide }: { slide: Slide }) {
  const { chapter, section } = slide
  const principle = chapter.principle ? principles[chapter.principle] : null
  const bleed = isFullBleed(section)

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[18px] border border-ink-600/70 bg-ink-900 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{ background: 'radial-gradient(900px 420px at 85% -10%, rgba(92,200,255,0.07), transparent 60%)' }}
      />
      {!bleed && (
        <header className="relative flex items-center gap-4 px-12 pt-9 pb-5">
          <span className="flex items-center gap-2 rounded-full border border-ink-600 bg-ink-800/80 py-1 ps-1 pe-3 text-[13px] text-fg-soft">
            <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-ink-700 px-1.5 text-[12px] font-bold text-cyan">
              {principle ? <bdi dir="ltr">{principle.letter}</bdi> : faPad(chapter.number)}
            </span>
            {chapter.short}
          </span>
          <h2 className="m-0 text-[28px] leading-tight font-black text-fg">{section.title}</h2>
          <span className="ms-auto text-[13px] text-faint tabular-nums">
            {fa(slide.index + 1)} / {fa(slides.length)}
          </span>
        </header>
      )}
      <div className={`@container relative min-h-0 flex-1 ${bleed ? '' : 'px-12 pb-9'}`}>
        <SectionContent chapter={chapter} section={section} />
      </div>
    </div>
  )
}

/** A slide wired to a step value. Used by presentation mode and the presenter window. */
export function SlideWithState({ slide, ctx }: { slide: Slide; ctx: SectionState }) {
  return (
    <SectionContext.Provider value={ctx}>
      <SlideFrame slide={slide} />
    </SectionContext.Provider>
  )
}
