import { useSyncExternalStore } from 'react'

/**
 * A tiny persisted store backed by localStorage. Used only for local
 * preferences and progress; nothing leaves the browser.
 */
export function createPersistedStore<T extends object>(key: string, initial: T) {
  let state: T = initial
  try {
    const raw = localStorage.getItem(key)
    if (raw) state = { ...initial, ...(JSON.parse(raw) as Partial<T>) }
  } catch {
    // storage blocked or corrupt: fall back to defaults
  }

  const listeners = new Set<() => void>()

  function set(patch: Partial<T> | ((prev: T) => Partial<T>)) {
    const next = typeof patch === 'function' ? patch(state) : patch
    state = { ...state, ...next }
    try {
      localStorage.setItem(key, JSON.stringify(state))
    } catch {
      // ignore quota or privacy-mode errors
    }
    listeners.forEach((l) => l())
  }

  function subscribe(listener: () => void) {
    listeners.add(listener)
    return () => listeners.delete(listener)
  }

  function get() {
    return state
  }

  function useStore(): T {
    return useSyncExternalStore(subscribe, get, get)
  }

  return { get, set, subscribe, useStore }
}
