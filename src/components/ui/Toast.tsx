import { Info } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'

export function Toast({ message }: { message: string | null }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 top-5 z-[100] flex justify-center px-4" role="status" aria-live="polite">
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="flex max-w-md items-start gap-2 rounded-xl border border-ink-500 bg-ink-750 px-4 py-3 text-[14px] leading-7 text-fg shadow-2xl shadow-black/50"
          >
            <Info className="mt-1 size-4 shrink-0 text-cyan" aria-hidden />
            {message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
