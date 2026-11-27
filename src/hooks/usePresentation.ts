import { useCallback, useEffect, useRef, useState } from 'react'
import { slides } from '../data/chapters'
import { markSeen } from './useProgress'
import { navigate } from './useRoute'

export interface PresentationState {
  slide: number
  step: number
  /** +1 forward, -1 back: used for the direction of the slide transition. */
  direction: 1 | -1
}

type SyncMessage = { type: 'state'; slide: number; step: number; source: string } | { type: 'hello'; source: string }

const CHANNEL = 'solid-fa-presentation'
const sourceId = Math.random().toString(36).slice(2)

/**
 * Slide and step state for presentation mode and the presenter window.
 * Both windows share it through a BroadcastChannel, so moving in one moves
 * the other. The slide number is mirrored in the URL hash.
 */
export function usePresentation(routeSlide: number, mode: 'present' | 'presenter') {
  const [state, setState] = useState<PresentationState>({ slide: routeSlide, step: 0, direction: 1 })
  const channel = useRef<BroadcastChannel | null>(null)
  const lastRemote = useRef<string | null>(null)
  // The presenter window listens first and asks for the current position, so
  // it never pushes its own starting point onto a running presentation.
  const silentStart = useRef(mode === 'presenter')

  // Follow the URL when it changes from outside (back button, typed hash).
  const [seenRoute, setSeenRoute] = useState(routeSlide)
  if (routeSlide !== seenRoute) {
    setSeenRoute(routeSlide)
    if (routeSlide !== state.slide) {
      setState({ slide: routeSlide, step: 0, direction: routeSlide > state.slide ? 1 : -1 })
    }
  }

  useEffect(() => {
    navigate({ mode, slide: state.slide }, { replace: true })
    markSeen(slides[state.slide].section.id)
  }, [state.slide, mode])

  const stateRef = useRef(state)
  useEffect(() => {
    stateRef.current = state
  })

  useEffect(() => {
    if (typeof BroadcastChannel === 'undefined') return
    const ch = new BroadcastChannel(CHANNEL)
    channel.current = ch
    ch.onmessage = (event: MessageEvent<SyncMessage>) => {
      const msg = event.data
      if (!msg || msg.source === sourceId) return
      const cur = stateRef.current
      if (msg.type === 'hello') {
        ch.postMessage({ type: 'state', slide: cur.slide, step: cur.step, source: sourceId } satisfies SyncMessage)
        return
      }
      if (msg.type !== 'state' || (cur.slide === msg.slide && cur.step === msg.step)) return
      lastRemote.current = `${msg.slide}:${msg.step}`
      setState({ slide: msg.slide, step: msg.step, direction: msg.slide >= cur.slide ? 1 : -1 })
    }
    return () => {
      ch.close()
      channel.current = null
    }
  }, [])

  useEffect(() => {
    if (silentStart.current) {
      silentStart.current = false
      return
    }
    const key = `${state.slide}:${state.step}`
    if (lastRemote.current === key) {
      lastRemote.current = null
      return
    }
    channel.current?.postMessage({ type: 'state', slide: state.slide, step: state.step, source: sourceId } satisfies SyncMessage)
  }, [state.slide, state.step])

  const next = useCallback(() => {
    setState((prev) => {
      const steps = slides[prev.slide].section.steps
      if (prev.step < steps - 1) return { ...prev, step: prev.step + 1, direction: 1 }
      if (prev.slide < slides.length - 1) return { slide: prev.slide + 1, step: 0, direction: 1 }
      return prev
    })
  }, [])

  const prev = useCallback(() => {
    setState((prev) => {
      if (prev.step > 0) return { ...prev, step: prev.step - 1, direction: -1 }
      if (prev.slide > 0) {
        const target = prev.slide - 1
        return { slide: target, step: slides[target].section.steps - 1, direction: -1 }
      }
      return prev
    })
  }, [])

  const goTo = useCallback((slide: number, step = 0) => {
    setState((prev) => {
      const target = Math.min(slides.length - 1, Math.max(0, slide))
      return { slide: target, step, direction: target >= prev.slide ? 1 : -1 }
    })
  }, [])

  const setStep = useCallback((step: number) => {
    setState((prev) => ({ ...prev, step, direction: step >= prev.step ? 1 : -1 }))
  }, [])

  return { ...state, next, prev, goTo, setStep }
}

/** Ask an open presentation window to announce its position (used by the presenter window on load). */
export function requestPresentationState() {
  if (typeof BroadcastChannel === 'undefined') return
  const ch = new BroadcastChannel(CHANNEL)
  ch.postMessage({ type: 'hello', source: sourceId })
  ch.close()
}
