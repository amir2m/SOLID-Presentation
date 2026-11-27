import { ArrowLeft, ArrowRight, Clock, Presentation, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { chapters, findChapter, firstSlideOfChapter, slideIndexOfSection } from '../../data/chapters'
import { principles } from '../../data/principles'
import { setPrefs, usePrefs } from '../../hooks/usePrefs'
import { markSeen } from '../../hooks/useProgress'
import { navigate } from '../../hooks/useRoute'
import { fa, faPad } from '../../lib/fa'
import type { ChapterDef, SectionDef } from '../../types'
import { PresenterNotes } from '../presentation/PresenterNotes'
import { SectionContent } from '../section/SectionContent'
import { SectionContext, type SectionState } from '../section/SectionContext'
import { ChapterNavigation } from './ChapterNavigation'
import { Header } from './Header'

export function ExploreMode({ chapterId, sectionId }: { chapterId: string; sectionId?: string }) {
  const chapter = findChapter(chapterId)
  const prefs = usePrefs()
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<string | null>(chapter.sections[0].id)
  const [trackedChapter, setTrackedChapter] = useState(chapter.id)
  if (trackedChapter !== chapter.id) {
    setTrackedChapter(chapter.id)
    setActiveSection(chapter.sections[0].id)
  }

  // Jump to the requested section, or to the top of a newly opened chapter.
  useEffect(() => {
    if (sectionId) {
      const el = document.getElementById(sectionId)
      if (el) {
        el.scrollIntoView({ block: 'start' })
        return
      }
    }
    window.scrollTo({ top: 0 })
    // only when the chapter changes or a section is explicitly requested
  }, [chapter.id, sectionId])

  useEffect(() => {
    document.title = `${chapter.title} · SOLID`
  }, [chapter.title])

  const presentFrom = useCallback((slideIndex: number) => navigate({ mode: 'present', slide: slideIndex }), [])
  const goToChapter = useCallback((id: string) => navigate({ mode: 'explore', chapterId: id }), [])

  const notesSection = chapter.sections.find((s) => s.id === activeSection) ?? chapter.sections[0]
  const toggleNotes = () => setPrefs((p) => ({ notesOpen: !p.notesOpen }))

  return (
    <div className="min-h-dvh">
      <a
        href="#main"
        className="sr-only z-50 rounded-lg bg-cyan px-4 py-2 font-bold text-ink-950 focus:not-sr-only focus:fixed focus:top-3 focus:start-3"
      >
        رفتن به محتوا
      </a>
      <Header
        onMenu={() => setMenuOpen(true)}
        onPresent={() => presentFrom(slideIndexOfSection(activeSection ?? chapter.sections[0].id))}
        notesOpen={prefs.notesOpen}
        onToggleNotes={toggleNotes}
      />

      <div className="mx-auto flex max-w-[1560px]">
        <aside className="scroll-thin sticky top-[66px] hidden h-[calc(100dvh-66px)] w-[300px] shrink-0 overflow-y-auto border-e border-ink-600/70 px-3 py-6 lg:block">
          <ChapterNavigation currentChapter={chapter.id} activeSection={activeSection} />
        </aside>

        <main id="main" className="min-w-0 flex-1 px-4 pt-8 pb-24 sm:px-6 lg:px-10" tabIndex={-1}>
          <ChapterView
            chapter={chapter}
            onActive={setActiveSection}
            goToChapter={goToChapter}
            presentFrom={presentFrom}
          />
        </main>

        <AnimatePresence initial={false}>
          {prefs.notesOpen && (
            <motion.aside
              key="notes"
              aria-label="یادداشت های ارائه دهنده"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="scroll-thin fixed inset-y-0 end-0 z-50 w-[min(380px,92vw)] overflow-y-auto border-s border-ink-600 bg-ink-850 px-5 py-5 shadow-2xl shadow-black/50 xl:sticky xl:top-[66px] xl:z-10 xl:h-[calc(100dvh-66px)] xl:shadow-none"
            >
              <div className="mb-4 flex items-start justify-between gap-2">
                <div>
                  <p className="m-0 text-[12px] text-muted">یادداشت ارائه دهنده برای بخش</p>
                  <h2 className="m-0 text-[16px] font-bold text-fg">{notesSection.title}</h2>
                </div>
                <button
                  type="button"
                  onClick={toggleNotes}
                  aria-label="بستن یادداشت ها"
                  className="flex size-8 shrink-0 items-center justify-center rounded-lg text-muted hover:bg-ink-700 hover:text-fg"
                >
                  <X className="size-4" />
                </button>
              </div>
              <p className="m-0 mb-4 rounded-lg bg-ink-800 px-3 py-2 text-[12.5px] leading-6 text-muted">
                یادداشت ها با اسکرول، همراه بخشی که روی صفحه است عوض میشوند.
              </p>
              <PresenterNotes section={notesSection} />
            </motion.aside>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-50 bg-ink-950/70 backdrop-blur-sm lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMenuOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="فهرست فصل ها"
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 40, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              onKeyDown={(e) => e.key === 'Escape' && setMenuOpen(false)}
              className="scroll-thin absolute inset-y-0 start-0 w-[min(320px,88vw)] overflow-y-auto border-e border-ink-600 bg-ink-900 px-3 py-4"
            >
              <div className="mb-3 flex items-center justify-between px-2">
                <span className="text-[14px] font-bold">فصل ها</span>
                <button
                  type="button"
                  autoFocus
                  onClick={() => setMenuOpen(false)}
                  aria-label="بستن فهرست"
                  className="flex size-8 items-center justify-center rounded-lg text-muted hover:bg-ink-800"
                >
                  <X className="size-4" />
                </button>
              </div>
              <ChapterNavigation currentChapter={chapter.id} activeSection={activeSection} onNavigate={() => setMenuOpen(false)} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function ChapterView({
  chapter,
  onActive,
  goToChapter,
  presentFrom,
}: {
  chapter: ChapterDef
  onActive: (id: string) => void
  goToChapter: (id: string) => void
  presentFrom: (slide: number) => void
}) {
  const index = chapters.indexOf(chapter)
  const prev = chapters[index - 1]
  const next = chapters[index + 1]
  const principle = chapter.principle ? principles[chapter.principle] : null
  const minutes = chapter.sections.reduce((sum, s) => sum + s.notes.minutes, 0)
  const isIntro = chapter.id === 'intro'

  return (
    <article key={chapter.id} className="mx-auto max-w-[1180px]">
      {!isIntro && (
        <motion.header
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.8, 0.25, 1] }}
          className="mb-12 flex flex-col gap-6 border-b border-ink-600/70 pb-10 sm:flex-row sm:items-end"
        >
          {principle && (
            <span dir="ltr" className="text-[96px] leading-[0.8] font-black text-cyan sm:text-[128px]" aria-hidden>
              {principle.letter}
            </span>
          )}
          <div className="min-w-0 flex-1">
            <p className="m-0 text-[13px] text-cyan-soft">
              فصل {faPad(chapter.number)}
              {principle && (
                <>
                  {' · '}
                  <bdi dir="ltr" className="en">
                    {principle.en}
                  </bdi>
                </>
              )}
            </p>
            <h1 className="m-0 mt-2 text-[clamp(28px,4vw,40px)] leading-[1.4] font-black text-fg">{chapter.title}</h1>
            <p className="m-0 mt-3 max-w-3xl text-[17px] leading-[2] text-fg-soft">{chapter.lead}</p>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-[13px] text-muted">
              <span className="flex items-center gap-1.5">
                <Clock className="size-4" aria-hidden />
                حدود {fa(Math.max(1, Math.round(minutes)))} دقیقه در ارائه
              </span>
              <button
                type="button"
                onClick={() => presentFrom(firstSlideOfChapter(chapter.id))}
                className="flex items-center gap-1.5 rounded-lg border border-ink-500 px-2.5 py-1 text-fg-soft transition-colors hover:bg-ink-800 hover:text-fg"
              >
                <Presentation className="size-4" aria-hidden />
                ارائه این فصل
              </button>
            </div>
          </div>
        </motion.header>
      )}

      <div className="flex flex-col gap-20">
        {chapter.sections.map((section, i) => (
          <SectionBlock
            key={section.id}
            chapter={chapter}
            section={section}
            index={i}
            onActive={onActive}
            goToChapter={goToChapter}
            presentFrom={presentFrom}
          />
        ))}
      </div>

      <nav aria-label="فصل قبلی و بعدی" className="mt-24 grid gap-3 border-t border-ink-600/70 pt-8 sm:grid-cols-2">
        {prev ? (
          <ChapterLink chapter={prev} direction="prev" onClick={() => goToChapter(prev.id)} />
        ) : (
          <span />
        )}
        {next && <ChapterLink chapter={next} direction="next" onClick={() => goToChapter(next.id)} />}
      </nav>
    </article>
  )
}

function ChapterLink({ chapter, direction, onClick }: { chapter: ChapterDef; direction: 'prev' | 'next'; onClick: () => void }) {
  return (
    <a
      href={`#/explore/${chapter.id}`}
      onClick={(e) => {
        e.preventDefault()
        onClick()
      }}
      className={`group flex items-center gap-3 rounded-[var(--radius-card)] border border-ink-600 bg-ink-800/50 p-4 transition-colors hover:border-cyan/40 hover:bg-ink-800 ${
        direction === 'next' ? 'sm:col-start-2 sm:flex-row-reverse sm:text-end' : ''
      }`}
    >
      {direction === 'prev' ? (
        <ArrowRight className="size-5 shrink-0 text-muted group-hover:text-cyan" aria-hidden />
      ) : (
        <ArrowLeft className="size-5 shrink-0 text-muted group-hover:text-cyan" aria-hidden />
      )}
      <span className="min-w-0">
        <span className="block text-[12.5px] text-muted">{direction === 'prev' ? 'فصل قبلی' : 'فصل بعدی'}</span>
        <span className="block truncate text-[16px] font-bold text-fg">{chapter.title}</span>
      </span>
    </a>
  )
}

function SectionBlock({
  chapter,
  section,
  index,
  onActive,
  goToChapter,
  presentFrom,
}: {
  chapter: ChapterDef
  section: SectionDef
  index: number
  onActive: (id: string) => void
  goToChapter: (id: string) => void
  presentFrom: (slide: number) => void
}) {
  const ref = useRef<HTMLElement>(null)
  const [step, setStep] = useState(section.exploreStep ?? 0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const activeObserver = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && onActive(section.id)),
      { rootMargin: '-30% 0px -60% 0px' },
    )
    const seenObserver = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && markSeen(section.id)),
      { threshold: 0.35 },
    )
    activeObserver.observe(el)
    seenObserver.observe(el)
    return () => {
      activeObserver.disconnect()
      seenObserver.disconnect()
    }
  }, [section.id, onActive])

  const ctx: SectionState = useMemo(
    () => ({ mode: 'explore', step, steps: section.steps, setStep, goToChapter }),
    [step, section.steps, goToChapter],
  )

  const isHero = section.kind === 'hero'

  return (
    <section ref={ref} id={section.id} aria-labelledby={`${section.id}-title`} className="scroll-mt-24">
      {!isHero && (
        <div className="mb-6 flex items-center gap-3">
          <span className="rounded-lg bg-ink-750 px-2 py-0.5 text-[13px] font-bold text-cyan tabular-nums">
            {fa(chapter.number)}.{fa(index + (chapter.id === 'intro' ? 0 : 1))}
          </span>
          <h2 id={`${section.id}-title`} className="m-0 text-[clamp(21px,2.4vw,26px)] leading-snug font-black text-fg">
            {section.title}
          </h2>
          <button
            type="button"
            onClick={() => presentFrom(slideIndexOfSection(section.id))}
            className="ms-auto hidden items-center gap-1.5 rounded-lg px-2 py-1 text-[12.5px] text-muted transition-colors hover:bg-ink-800 hover:text-fg sm:flex"
            title="شروع ارائه از این بخش"
          >
            <Presentation className="size-4" aria-hidden />
            ارائه از این جا
          </button>
        </div>
      )}
      {isHero && (
        <h2 id={`${section.id}-title`} className="sr-only">
          {section.title}
        </h2>
      )}
      <SectionContext.Provider value={ctx}>
        <div className="@container">
        <SectionContent
          chapter={chapter}
          section={section}
          onStart={
            isHero
              ? () => document.getElementById(chapter.sections[1]?.id ?? '')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              : undefined
          }
          onPresent={isHero ? () => presentFrom(0) : undefined}
        />
        </div>
      </SectionContext.Provider>
    </section>
  )
}
