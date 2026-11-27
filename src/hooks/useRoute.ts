import { useSyncExternalStore } from 'react'
import { chapters, slides } from '../data/chapters'

export type Route =
  | { mode: 'explore'; chapterId: string; sectionId?: string }
  | { mode: 'present'; slide: number }
  | { mode: 'presenter'; slide: number }

function clampSlide(n: number) {
  if (!Number.isFinite(n)) return 0
  return Math.min(slides.length - 1, Math.max(0, Math.round(n)))
}

export function parseHash(hash: string): Route {
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean)
  const [mode, a, b] = parts
  if (mode === 'present' || mode === 'presenter') {
    return { mode, slide: clampSlide(Number(a ?? 1) - 1) }
  }
  const chapter = chapters.find((c) => c.id === (mode === 'explore' ? a : undefined)) ?? chapters[0]
  const sectionId = chapter.sections.some((s) => s.id === b) ? b : undefined
  return { mode: 'explore', chapterId: chapter.id, sectionId }
}

export function routeToHash(route: Route): string {
  if (route.mode === 'explore') {
    return `#/explore/${route.chapterId}${route.sectionId ? `/${route.sectionId}` : ''}`
  }
  return `#/${route.mode}/${route.slide + 1}`
}

let current = parseHash(window.location.hash)
const listeners = new Set<() => void>()

function emit() {
  current = parseHash(window.location.hash)
  listeners.forEach((l) => l())
}

window.addEventListener('hashchange', emit)

export function navigate(route: Route, options: { replace?: boolean } = {}) {
  const hash = routeToHash(route)
  if (hash === window.location.hash) return
  if (options.replace) {
    window.history.replaceState(null, '', hash)
  } else {
    window.history.pushState(null, '', hash)
  }
  emit()
}

export function useRoute(): Route {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l)
      return () => listeners.delete(l)
    },
    () => current,
    () => current,
  )
}
