/*
 * Fullscreen API with the WebKit prefix fallback (older Safari, iPad).
 * iPhone Safari has no element fullscreen; `fullscreenSupported()` is false there.
 */

interface WebkitDocument extends Document {
  webkitFullscreenEnabled?: boolean
  webkitFullscreenElement?: Element | null
  webkitExitFullscreen?: () => Promise<void> | void
}

interface WebkitElement extends HTMLElement {
  webkitRequestFullscreen?: () => Promise<void> | void
}

const doc = () => document as WebkitDocument

export function fullscreenSupported(): boolean {
  return Boolean(doc().fullscreenEnabled ?? doc().webkitFullscreenEnabled)
}

export function fullscreenElement(): Element | null {
  return doc().fullscreenElement ?? doc().webkitFullscreenElement ?? null
}

export async function enterFullscreen(el: HTMLElement = document.documentElement): Promise<void> {
  const target = el as WebkitElement
  if (target.requestFullscreen) {
    await target.requestFullscreen({ navigationUI: 'hide' })
    return
  }
  if (target.webkitRequestFullscreen) {
    await target.webkitRequestFullscreen()
    return
  }
  throw new Error('Fullscreen API is not available')
}

export async function exitFullscreen(): Promise<void> {
  if (!fullscreenElement()) return
  if (document.exitFullscreen) {
    await document.exitFullscreen()
    return
  }
  await doc().webkitExitFullscreen?.()
}

export function onFullscreenChange(listener: () => void): () => void {
  document.addEventListener('fullscreenchange', listener)
  document.addEventListener('webkitfullscreenchange', listener)
  return () => {
    document.removeEventListener('fullscreenchange', listener)
    document.removeEventListener('webkitfullscreenchange', listener)
  }
}
