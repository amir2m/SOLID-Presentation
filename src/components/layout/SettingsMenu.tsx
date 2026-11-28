import { Settings } from 'lucide-react'
import type { ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useId, useRef, useState } from 'react'
import { resetProgress } from '../../hooks/useProgress'
import { setPrefs, usePrefs, type MotionPref } from '../../hooks/usePrefs'

export function SettingsMenu() {
  const [open, setOpen] = useState(false)
  const prefs = usePrefs()
  const ref = useRef<HTMLDivElement>(null)
  const panelId = useId()

  useEffect(() => {
    if (!open) return
    function onDown(e: PointerEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const motionOptions: [MotionPref, string][] = [
    ['system', 'طبق سیستم'],
    ['reduce', 'کم'],
    ['full', 'کامل'],
  ]

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label="تنظیمات"
        title="تنظیمات"
        className={`flex size-9 items-center justify-center rounded-lg transition-colors ${open ? 'bg-ink-700 text-fg' : 'text-fg-soft hover:bg-ink-800 hover:text-fg'}`}
      >
        <Settings className="size-[18px]" />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id={panelId}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="absolute end-0 top-11 z-50 w-72 rounded-2xl border border-ink-500 bg-ink-800 p-4 shadow-2xl shadow-black/50"
          >
            <Group label="حرکت و پویانمایی">
              {motionOptions.map(([value, label]) => (
                <Choice key={value} active={prefs.motion === value} onClick={() => setPrefs({ motion: value })}>
                  {label}
                </Choice>
              ))}
            </Group>
            <Group label="کلید «بعدی» در حالت ارائه">
              <Choice active={prefs.arrowNext === 'left'} onClick={() => setPrefs({ arrowNext: 'left' })}>
                پیکان چپ
              </Choice>
              <Choice active={prefs.arrowNext === 'right'} onClick={() => setPrefs({ arrowNext: 'right' })}>
                پیکان راست
              </Choice>
            </Group>
            <Group label="زبان پیش فرض کد">
              <Choice active={prefs.lang === 'js'} onClick={() => setPrefs({ lang: 'js' })}>
                <bdi className="en">JavaScript</bdi>
              </Choice>
              <Choice active={prefs.lang === 'cs'} onClick={() => setPrefs({ lang: 'cs' })}>
                <bdi className="en">C#</bdi>
              </Choice>
              <Choice active={prefs.lang === 'py'} onClick={() => setPrefs({ lang: 'py' })}>
                <bdi className="en">Python</bdi>
              </Choice>
            </Group>
            <button
              type="button"
              onClick={() => {
                resetProgress()
                setOpen(false)
              }}
              className="mt-1 w-full rounded-lg border border-ink-500 px-3 py-2 text-[13px] text-muted transition-colors hover:text-fg"
            >
              پاک کردن پیشرفت و امتیاز آزمون
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function Group({ label, children }: { label: string; children: ReactNode }) {
  return (
    <fieldset className="m-0 mb-4 border-0 p-0">
      <legend className="mb-2 p-0 text-[12.5px] font-semibold text-muted">{label}</legend>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </fieldset>
  )
}

function Choice({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`rounded-lg border px-3 py-1.5 text-[13px] transition-colors ${
        active ? 'border-cyan/50 bg-cyan/10 text-cyan-soft' : 'border-ink-500 text-fg-soft hover:text-fg'
      }`}
    >
      {children}
    </button>
  )
}
