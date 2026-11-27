import { createContext, useContext } from 'react'

export interface SectionState {
  /** explore: scrolling page. present: slide canvas. preview: a small non-interactive copy (presenter view). */
  mode: 'explore' | 'present' | 'preview'
  step: number
  steps: number
  setStep: (step: number) => void
  /** Jump to a chapter (used by the SOLID overview tiles). */
  goToChapter: (chapterId: string) => void
}

export const SectionContext = createContext<SectionState>({
  mode: 'explore',
  step: 0,
  steps: 1,
  setStep: () => {},
  goToChapter: () => {},
})

export function useSection() {
  return useContext(SectionContext)
}
