/* Geometry helpers for the diagram scenes. */

export interface Rect {
  x: number
  y: number
  w: number
  h: number
}

export type Pt = [number, number]

export const top = (r: Rect, t = 0.5): Pt => [r.x + r.w * t, r.y]
export const bottom = (r: Rect, t = 0.5): Pt => [r.x + r.w * t, r.y + r.h]
export const left = (r: Rect, t = 0.5): Pt => [r.x, r.y + r.h * t]
export const right = (r: Rect, t = 0.5): Pt => [r.x + r.w, r.y + r.h * t]

/** An orthogonal route from a to b with one vertical-horizontal-vertical bend. */
export function elbowV(a: Pt, b: Pt, at = 0.5): Pt[] {
  if (Math.abs(a[0] - b[0]) < 1) return [a, b]
  const midY = a[1] + (b[1] - a[1]) * at
  return [a, [a[0], midY], [b[0], midY], b]
}

/** An orthogonal route with one horizontal-vertical-horizontal bend. */
export function elbowH(a: Pt, b: Pt, at = 0.5): Pt[] {
  if (Math.abs(a[1] - b[1]) < 1) return [a, b]
  const midX = a[0] + (b[0] - a[0]) * at
  return [a, [midX, a[1]], [midX, b[1]], b]
}

