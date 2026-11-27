import {
  ChevronLeft,
  ChevronRight,
  CircleQuestionMark,
  LogOut,
  Maximize,
  Minimize,
  MonitorSmartphone,
  NotebookPen,
  X,
} from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { firstSlideOfChapter, slides } from '../../data/chapters'
import { useKeyboardNavigation } from '../../hooks/useKeyboardNavigation'
import { setPrefs, usePrefs } from '../../hooks/usePrefs'
import { usePresentation } from '../../hooks/usePresentation'
import { navigate } from '../../hooks/useRoute'
import { fa } from '../../lib/fa'
import { enterFullscreen, exitFullscreen, fullscreenElement, fullscreenSupported, onFullscreenChange } from '../../lib/fullscreen'
import type { SectionState } from '../section/SectionContext'
import { useToast } from '../../hooks/useToast'
import { Toast } from '../ui/Toast'
import { HelpOverlay } from './HelpOverlay'
import { PresenterNotes } from './PresenterNotes'
import { ScaledCanvas, SlideWithState } from './SlideCanvas'

export function PresentationMode({ routeSlide }: { routeSlide: number }) {
  const p = usePresentation(routeSlide, 'present')
  const prefs = usePrefs()
  const notesOpen = prefs.notesOpen
  const [helpOpen, setHelpOpen] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(() => Boolean(fullscreenElement()))
  const [controlsVisible, setControlsVisible] = useState(true)
  const hideTimer = useRef<number | undefined>(undefined)
  const toast = useToast()

  const slide = slides[p.slide]

  useEffect(() => onFullscreenChange(() => setIsFullscreen(Boolean(fullscreenElement()))), [])

  useEffect(() => {
    document.title = `ارائه · ${slide.section.title} · SOLID`
  }, [slide.section.title])

  // Auto-hide the control bar while presenting; any pointer move brings it back.
  const poke = useCallback(() => {
    setControlsVisible(true)
    window.clearTimeout(hideTimer.current)
    hideTimer.current = window.setTimeout(() => setControlsVisible(false), 2600)
  }, [])
  useEffect(() => {
    hideTimer.current = window.setTimeout(() => setControlsVisible(false), 2600)
    return () => window.clearTimeout(hideTimer.current)
  }, [])

  const toggleNotes = useCallback(() => setPrefs((prev) => ({ notesOpen: !prev.notesOpen })), [])

  const toggleFullscreen = useCallback(async () => {
    if (!fullscreenSupported()) {
      toast.show('این مرورگر حالت تمام صفحه را پشتیبانی نمیکند. ارائه بدون تمام صفحه هم کامل کار میکند.')
      return
    }
    const refused = () => toast.show('مرورگر اجازه تمام صفحه را نداد. دوباره روی دکمه بزنید یا کلید F11 را امتحان کنید.')
    try {
      if (fullscreenElement()) {
        await exitFullscreen()
        return
      }
      // Some embedded browsers neither grant nor reject the request; give it a moment, then explain.
      await Promise.race([enterFullscreen(), new Promise((resolve) => window.setTimeout(resolve, 1500))])
      if (!fullscreenElement()) refused()
    } catch {
      refused()
    }
  }, [toast])

  const exitPresentation = useCallback(() => {
    if (fullscreenElement()) void exitFullscreen().catch(() => {})
    const s = slides[p.slide]
    navigate({ mode: 'explore', chapterId: s.chapter.id, sectionId: s.section.id })
  }, [p.slide])

  useKeyboardNavigation({
    next: p.next,
    prev: p.prev,
    first: () => p.goTo(0),
    last: () => p.goTo(slides.length - 1),
    toggleNotes,
    toggleFullscreen: () => void toggleFullscreen(),
    toggleHelp: () => setHelpOpen((v) => !v),
    escape: () => {
      if (helpOpen) {
        setHelpOpen(false)
        return true
      }
      if (notesOpen) {
        setPrefs({ notesOpen: false })
        return true
      }
      // In fullscreen the browser handles Escape itself (and usually never
      // sends it to the page). Outside fullscreen, Escape leaves the talk.
      if (!fullscreenElement()) exitPresentation()
      return true
    },
  })

  const ctx: SectionState = useMemo(
    () => ({
      mode: 'present',
      step: p.step,
      steps: slide.section.steps,
      setStep: p.setStep,
      goToChapter: (chapterId: string) => p.goTo(firstSlideOfChapter(chapterId)),
    }),
    [p, slide.section.steps],
  )

  function openPresenterWindow() {
    const url = `${window.location.pathname}${window.location.search}#/presenter/${p.slide + 1}`
    const win = window.open(url, 'solid-presenter', 'popup,width=1280,height=800')
    if (!win) toast.show('مرورگر پنجره تازه را مسدود کرد. باز شدن پنجره های بازشو را برای این سایت مجاز کنید.')
  }

  const progress = (p.slide + (slide.section.steps > 1 ? p.step / slide.section.steps : 0)) / (slides.length - 1 || 1)
  const nextSlide = slides[p.slide + 1]

  return (
    <div className="fixed inset-0 flex bg-ink-950 text-fg" onPointerMove={poke} onPointerDown={poke}>
      <main className="relative min-w-0 flex-1" aria-label="ارائه">
        <div className="absolute inset-0 p-[2.2vmin] pb-[calc(2.2vmin+6px)]">
          <ScaledCanvas>
            <AnimatePresence mode="popLayout" initial={false} custom={p.direction}>
              <motion.div
                key={p.slide}
                custom={p.direction}
                variants={{
                  enter: (d: number) => ({ opacity: 0, x: d * -48 }),
                  center: { opacity: 1, x: 0 },
                  exit: (d: number) => ({ opacity: 0, x: d * 48 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: [0.45, 0, 0.1, 1] }}
                className="absolute inset-0"
              >
                <SlideWithState slide={slide} ctx={ctx} />
              </motion.div>
            </AnimatePresence>
          </ScaledCanvas>
        </div>

        {/* thin progress line, always visible */}
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-ink-800" aria-hidden>
          <motion.div
            className="h-full origin-right bg-cyan"
            animate={{ scaleX: Math.max(0.002, progress) }}
            transition={{ duration: 0.5, ease: [0.45, 0, 0.1, 1] }}
          />
        </div>

        {/* control bar */}
        <motion.nav
          aria-label="کنترل ارائه"
          className="absolute inset-x-0 bottom-3 flex justify-center px-3"
          animate={{ opacity: controlsVisible || notesOpen ? 1 : 0, y: controlsVisible || notesOpen ? 0 : 8 }}
          transition={{ duration: 0.3 }}
          onFocusCapture={poke}
        >
          <div className="flex items-center gap-1 rounded-2xl border border-ink-600 bg-ink-850/95 p-1.5 shadow-2xl shadow-black/50 backdrop-blur">
            <BarButton label="خروج از ارائه" onClick={exitPresentation}>
              <LogOut className="size-4" />
            </BarButton>
            <span className="mx-1 h-6 w-px bg-ink-600" aria-hidden />
            <BarButton label="قبلی" onClick={p.prev} disabled={p.slide === 0 && p.step === 0}>
              <ChevronRight className="size-5" />
            </BarButton>
            <div className="min-w-[150px] px-2 text-center leading-tight">
              <div className="text-[13px] font-semibold text-fg tabular-nums">
                {fa(p.slide + 1)} از {fa(slides.length)}
              </div>
              <div className="max-w-[220px] truncate text-[11.5px] text-muted">{slide.chapter.short} · {slide.section.title}</div>
            </div>
            <BarButton label="بعدی" onClick={p.next} disabled={p.slide === slides.length - 1 && p.step >= slide.section.steps - 1}>
              <ChevronLeft className="size-5" />
            </BarButton>
            <span className="mx-1 h-6 w-px bg-ink-600" aria-hidden />
            <BarButton label="یادداشت های ارائه دهنده (N)" onClick={toggleNotes} active={notesOpen}>
              <NotebookPen className="size-4" />
            </BarButton>
            <BarButton label="پنجره ارائه دهنده برای نمایشگر دوم" onClick={openPresenterWindow}>
              <MonitorSmartphone className="size-4" />
            </BarButton>
            <BarButton
              label={isFullscreen ? 'خروج از تمام صفحه (F)' : 'تمام صفحه (F)'}
              onClick={() => void toggleFullscreen()}
              active={isFullscreen}
            >
              {isFullscreen ? <Minimize className="size-4" /> : <Maximize className="size-4" />}
            </BarButton>
            <BarButton label="راهنمای کلیدها (?)" onClick={() => setHelpOpen(true)}>
              <CircleQuestionMark className="size-4" />
            </BarButton>
          </div>
        </motion.nav>
      </main>

      <AnimatePresence initial={false}>
        {notesOpen && (
          <motion.aside
            key="notes"
            aria-label="یادداشت های ارائه دهنده"
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 400, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.45, 0, 0.1, 1] }}
            className="relative shrink-0 overflow-hidden border-s border-ink-600 bg-ink-850"
          >
            <div className="flex h-full w-[400px] flex-col">
              <div className="flex items-center justify-between border-b border-ink-600 px-5 py-3.5">
                <div>
                  <p className="m-0 text-[12px] text-muted">یادداشت ارائه دهنده</p>
                  <h2 className="m-0 text-[16px] font-bold text-fg">{slide.section.title}</h2>
                </div>
                <button
                  type="button"
                  onClick={toggleNotes}
                  aria-label="بستن یادداشت ها"
                  className="flex size-8 items-center justify-center rounded-lg text-muted hover:bg-ink-700 hover:text-fg"
                >
                  <X className="size-4" />
                </button>
              </div>
              <div className="scroll-thin min-h-0 flex-1 overflow-y-auto px-5 py-4">
                <PresenterNotes section={slide.section} step={p.step} nextTitle={nextSlide?.section.title} />
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      <HelpOverlay open={helpOpen} onClose={() => setHelpOpen(false)} />
      <Toast message={toast.message} />
    </div>
  )
}

function BarButton({
  label,
  onClick,
  disabled,
  active,
  children,
}: {
  label: string
  onClick: () => void
  disabled?: boolean
  active?: boolean
  children: ReactNode
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-pressed={active}
      disabled={disabled}
      onClick={onClick}
      className={`flex size-10 items-center justify-center rounded-xl transition-colors disabled:opacity-30 ${
        active ? 'bg-cyan/15 text-cyan-soft' : 'text-fg-soft hover:bg-ink-700 hover:text-fg'
      }`}
    >
      {children}
    </button>
  )
}
