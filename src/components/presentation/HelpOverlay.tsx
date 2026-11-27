import { X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { setPrefs, usePrefs } from '../../hooks/usePrefs'

export function HelpOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const prefs = usePrefs()
  const closeRef = useRef<HTMLButtonElement>(null)
  const forward = prefs.arrowNext === 'left' ? '←' : '→'
  const back = prefs.arrowNext === 'left' ? '→' : '←'

  useEffect(() => {
    if (open) closeRef.current?.focus()
  }, [open])

  const rows: [string[], string][] = [
    [[forward, 'Space', 'PageDown'], 'مرحله یا اسلاید بعدی'],
    [[back, 'Shift+Space', 'PageUp'], 'مرحله یا اسلاید قبلی'],
    [['Home', 'End'], 'اولین و آخرین اسلاید'],
    [['N'], 'باز و بسته کردن یادداشت های ارائه دهنده'],
    [['F'], 'تمام صفحه'],
    [['Esc'], 'بستن پنجره ها، خروج از تمام صفحه و بعد خروج از ارائه'],
    [['?'], 'همین راهنما'],
  ]

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-ink-950/70 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="help-title"
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 12, opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl border border-ink-500 bg-ink-800 p-6 shadow-2xl shadow-black/60"
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 id="help-title" className="m-0 text-[18px] font-bold text-fg">
                کلیدهای میان بر ارائه
              </h2>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="بستن راهنما"
                className="flex size-8 items-center justify-center rounded-lg text-muted hover:bg-ink-700 hover:text-fg"
              >
                <X className="size-4" />
              </button>
            </div>
            <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
              {rows.map(([keys, text]) => (
                <li key={text} className="flex items-center justify-between gap-4 text-[14px] text-fg-soft">
                  <span>{text}</span>
                  <span className="flex shrink-0 gap-1">
                    {keys.map((k) => (
                      <span key={k} className="kbd">
                        {k}
                      </span>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-5 border-t border-ink-600 pt-4">
              <p className="m-0 mb-2 text-[13px] font-semibold text-fg">کلید «بعدی» روی صفحه کلید</p>
              <div className="flex gap-2" role="radiogroup" aria-label="جهت کلید بعدی">
                {(
                  [
                    ['left', 'پیکان چپ (راست به چپ)'],
                    ['right', 'پیکان راست'],
                  ] as const
                ).map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    role="radio"
                    aria-checked={prefs.arrowNext === value}
                    onClick={() => setPrefs({ arrowNext: value })}
                    className={`rounded-lg border px-3 py-1.5 text-[13px] transition-colors ${
                      prefs.arrowNext === value ? 'border-cyan/50 bg-cyan/10 text-cyan-soft' : 'border-ink-500 text-muted hover:text-fg'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <p className="m-0 mt-2 text-[12.5px] leading-6 text-faint">
                ریموت های ارائه معمولا PageDown و PageUp میفرستند و با هر دو حالت کار میکنند.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
