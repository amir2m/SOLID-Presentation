import { useEffect, useRef } from 'react'
import { usePrefs } from './usePrefs'

export interface KeyHandlers {
  next: () => void
  prev: () => void
  first?: () => void
  last?: () => void
  toggleNotes?: () => void
  toggleFullscreen?: () => void
  toggleHelp?: () => void
  /** Return true when Escape closed something. */
  escape?: () => boolean | void
}

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false
  if (target.isContentEditable) return true
  const tag = target.tagName
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT'
}

/**
 * Presentation keyboard. Forward: the arrow chosen in settings (left by
 * default, matching RTL reading), PageDown, Space, ArrowDown.
 * Back: the other arrow, PageUp, Shift+Space, ArrowUp.
 * Clickers usually send PageDown/PageUp, so they work either way.
 */
export function useKeyboardNavigation(handlers: KeyHandlers, enabled = true) {
  const { arrowNext } = usePrefs()
  const ref = useRef(handlers)

  useEffect(() => {
    ref.current = handlers
  })

  useEffect(() => {
    if (!enabled) return
    function onKey(e: KeyboardEvent) {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return
      if (isTypingTarget(e.target)) return
      const h = ref.current
      const inRadioGroup = e.target instanceof HTMLElement && e.target.closest('[role="radiogroup"]')
      const inScroller = e.target instanceof HTMLElement && e.target.closest('[role="region"]')
      const onButton = e.target instanceof HTMLElement && e.target.closest('button, a, [role="button"]')
      const forwardArrow = arrowNext === 'left' ? 'ArrowLeft' : 'ArrowRight'
      const backArrow = arrowNext === 'left' ? 'ArrowRight' : 'ArrowLeft'

      // Letter shortcuts use the physical key, so they also work on a Persian keyboard layout.
      if (e.code === 'KeyN') {
        h.toggleNotes?.()
        return
      }
      if (e.code === 'KeyF') {
        h.toggleFullscreen?.()
        return
      }

      switch (e.key) {
        case 'ArrowDown':
        case 'ArrowUp':
          if (inScroller || inRadioGroup) return
          e.preventDefault()
          if (e.key === 'ArrowDown') h.next()
          else h.prev()
          return
        case forwardArrow:
        case 'PageDown':
          if (inRadioGroup) return
          e.preventDefault()
          h.next()
          return
        case backArrow:
        case 'PageUp':
          if (inRadioGroup) return
          e.preventDefault()
          h.prev()
          return
        case ' ':
          if (onButton) return
          e.preventDefault()
          if (e.shiftKey) h.prev()
          else h.next()
          return
        case 'Home':
          if (h.first) {
            e.preventDefault()
            h.first()
          }
          return
        case 'End':
          if (h.last) {
            e.preventDefault()
            h.last()
          }
          return
        case '?':
        case '؟':
          h.toggleHelp?.()
          return
        case 'Escape':
          h.escape?.()
          return
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [arrowNext, enabled])
}
