import { Menu, NotebookPen, Presentation } from 'lucide-react'
import { useProgress } from '../../hooks/useProgress'
import { faPercent } from '../../lib/fa'
import { SettingsMenu } from './SettingsMenu'

export function Header({
  onMenu,
  onPresent,
  notesOpen,
  onToggleNotes,
}: {
  onMenu: () => void
  onPresent: () => void
  notesOpen: boolean
  onToggleNotes: () => void
}) {
  const { overall } = useProgress()
  return (
    <header className="sticky top-0 z-40 border-b border-ink-600/80 bg-ink-900/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1560px] items-center gap-3 px-4 lg:px-6">
        <button
          type="button"
          onClick={onMenu}
          aria-label="فهرست فصل ها"
          className="flex size-9 items-center justify-center rounded-lg text-fg-soft hover:bg-ink-800 lg:hidden"
        >
          <Menu className="size-5" />
        </button>
        <a href="#/explore/intro" className="flex min-w-0 items-center gap-3" aria-label="صفحه اول">
          <span dir="ltr" className="flex items-end gap-[3px]" aria-hidden>
            {[14, 20, 26, 20, 14].map((h, i) => (
              <span key={i} className="w-[5px] rounded-full bg-cyan" style={{ height: h, opacity: 0.45 + i * 0.12 }} />
            ))}
          </span>
          <span className="min-w-0 leading-tight">
            <span dir="ltr" className="block text-[15px] font-black tracking-wide text-fg">
              SOLID
            </span>
            <span className="hidden truncate text-[12px] text-muted sm:block">اصول طراحی نرم افزار برای کدی که رشد میکند</span>
          </span>
        </a>

        <div className="ms-auto flex items-center gap-1.5">
          <span className="me-2 hidden text-[12.5px] text-muted md:inline">پیشرفت شما: {faPercent(overall * 100)}</span>
          <button
            type="button"
            onClick={onToggleNotes}
            aria-pressed={notesOpen}
            aria-label="یادداشت های ارائه دهنده"
            title="یادداشت های ارائه دهنده"
            className={`flex size-9 items-center justify-center rounded-lg transition-colors ${
              notesOpen ? 'bg-cyan/15 text-cyan-soft' : 'text-fg-soft hover:bg-ink-800 hover:text-fg'
            }`}
          >
            <NotebookPen className="size-[18px]" />
          </button>
          <SettingsMenu />
          <button
            type="button"
            onClick={onPresent}
            className="ms-1 flex h-9 items-center gap-2 rounded-lg bg-cyan px-3.5 text-[13.5px] font-bold text-ink-950 transition hover:brightness-110"
          >
            <Presentation className="size-4" aria-hidden />
            <span className="hidden sm:inline">حالت ارائه</span>
          </button>
        </div>
      </div>
      <div className="h-[2px] bg-ink-800" aria-hidden>
        <div className="h-full origin-right bg-cyan transition-transform duration-700" style={{ transform: `scaleX(${overall})` }} />
      </div>
    </header>
  )
}
