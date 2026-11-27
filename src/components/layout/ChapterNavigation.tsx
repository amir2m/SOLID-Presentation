import { Check } from 'lucide-react'
import type { ReactNode } from 'react'
import { chapters } from '../../data/chapters'
import { principles } from '../../data/principles'
import { useProgress } from '../../hooks/useProgress'
import { navigate } from '../../hooks/useRoute'
import { fa, faPad } from '../../lib/fa'

export function ChapterNavigation({
  currentChapter,
  activeSection,
  onNavigate,
}: {
  currentChapter: string
  activeSection: string | null
  onNavigate?: () => void
}) {
  const { chapterProgress, seen } = useProgress()

  return (
    <nav aria-label="فصل ها">
      <ol className="m-0 flex list-none flex-col gap-1 p-0">
        {chapters.map((chapter) => {
          const active = chapter.id === currentChapter
          const progress = chapterProgress(chapter.id)
          const letter = chapter.principle ? principles[chapter.principle].letter : null
          return (
            <li key={chapter.id}>
              <a
                href={`#/explore/${chapter.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  navigate({ mode: 'explore', chapterId: chapter.id })
                  onNavigate?.()
                }}
                aria-current={active ? 'page' : undefined}
                className={`group flex items-center gap-3 rounded-xl px-2.5 py-2 transition-colors ${
                  active ? 'bg-ink-750 text-fg' : 'text-fg-soft hover:bg-ink-800 hover:text-fg'
                }`}
              >
                <ProgressRing value={progress} active={active}>
                  {letter ? (
                    <bdi dir="ltr" className="font-black">
                      {letter}
                    </bdi>
                  ) : (
                    <span className="text-[11px]">{faPad(chapter.number)}</span>
                  )}
                </ProgressRing>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[14.5px] leading-6 font-semibold">{chapter.title}</span>
                  <span className="block text-[12px] leading-5 text-faint">
                    فصل {faPad(chapter.number)} · {fa(chapter.sections.length)} بخش
                  </span>
                </span>
                {progress === 1 && <Check className="size-4 shrink-0 text-green" aria-label="دیده شده" />}
              </a>
              {active && (
                <ol className="m-0 mt-1 mb-2 flex list-none flex-col gap-0.5 border-s border-ink-600 p-0 ps-3 ms-[26px]">
                  {chapter.sections.map((section) => {
                    const on = section.id === activeSection
                    return (
                      <li key={section.id}>
                        <a
                          href={`#/explore/${chapter.id}/${section.id}`}
                          onClick={(e) => {
                            e.preventDefault()
                            navigate({ mode: 'explore', chapterId: chapter.id, sectionId: section.id }, { replace: true })
                            document.getElementById(section.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                            onNavigate?.()
                          }}
                          aria-current={on ? 'location' : undefined}
                          className={`flex items-center gap-2 rounded-lg px-2 py-1 text-[13px] transition-colors ${
                            on ? 'text-cyan-soft' : 'text-muted hover:text-fg-soft'
                          }`}
                        >
                          <span
                            className={`size-1.5 shrink-0 rounded-full ${on ? 'bg-cyan' : seen.includes(section.id) ? 'bg-green/70' : 'bg-ink-500'}`}
                            aria-hidden
                          />
                          {section.title}
                        </a>
                      </li>
                    )
                  })}
                </ol>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

function ProgressRing({ value, active, children }: { value: number; active: boolean; children: ReactNode }) {
  const r = 15
  const c = 2 * Math.PI * r
  return (
    <span className={`relative flex size-9 shrink-0 items-center justify-center text-[14px] ${active ? 'text-cyan' : 'text-fg-soft'}`}>
      <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90" aria-hidden>
        <circle cx="18" cy="18" r={r} fill="none" stroke="#222c45" strokeWidth="2.5" />
        <circle
          cx="18"
          cy="18"
          r={r}
          fill="none"
          stroke={value === 1 ? '#4fd69c' : '#5cc8ff'}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - value)}
          style={{ transition: 'stroke-dashoffset 0.6s ease' }}
        />
      </svg>
      {children}
    </span>
  )
}
