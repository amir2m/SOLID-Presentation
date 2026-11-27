import { useCallback } from 'react'
import { allSectionIds, chapters } from '../data/chapters'
import { createPersistedStore } from '../lib/store'

interface Progress {
  seen: string[]
  quizBest: number | null
}

const progressStore = createPersistedStore<Progress>('solid-fa:progress', { seen: [], quizBest: null })

export function markSeen(sectionId: string) {
  const { seen } = progressStore.get()
  if (seen.includes(sectionId)) return
  progressStore.set({ seen: [...seen, sectionId] })
}

export function recordQuizScore(score: number) {
  const { quizBest } = progressStore.get()
  if (quizBest === null || score > quizBest) progressStore.set({ quizBest: score })
}

export function resetProgress() {
  progressStore.set({ seen: [], quizBest: null })
}

export function useProgress() {
  const state = progressStore.useStore()
  const seen = state.seen.filter((id) => allSectionIds.includes(id))

  const chapterProgress = useCallback(
    (chapterId: string) => {
      const chapter = chapters.find((c) => c.id === chapterId)
      if (!chapter) return 0
      const done = chapter.sections.filter((s) => seen.includes(s.id)).length
      return done / chapter.sections.length
    },
    [seen],
  )

  return {
    seen,
    quizBest: state.quizBest,
    overall: seen.length / allSectionIds.length,
    chapterProgress,
  }
}
