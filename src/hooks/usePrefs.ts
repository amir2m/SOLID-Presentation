import { createPersistedStore } from '../lib/store'
import type { Lang } from '../types'

export type MotionPref = 'system' | 'reduce' | 'full'
export type ArrowNext = 'left' | 'right'

export interface Prefs {
  /** Language a new code panel opens in (the last one picked). */
  lang: Lang
  /** Which arrow key moves forward in presentation mode. RTL default: left. */
  arrowNext: ArrowNext
  motion: MotionPref
  notesOpen: boolean
}

export const prefsStore = createPersistedStore<Prefs>('solid-fa:prefs', {
  lang: 'js',
  arrowNext: 'left',
  motion: 'system',
  notesOpen: false,
})

export const usePrefs = prefsStore.useStore
export const setPrefs = prefsStore.set
