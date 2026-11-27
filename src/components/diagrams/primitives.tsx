import type { LucideIcon } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { tones } from '../../lib/tone'
import type { Pt, Rect } from './geometry'
import type { Tone } from '../../types'

function roundedPath(points: Pt[], radius = 12): string {
  if (points.length < 2) return ''
  let d = `M ${points[0][0]} ${points[0][1]}`
  for (let i = 1; i < points.length - 1; i++) {
    const [px, py] = points[i - 1]
    const [cx, cy] = points[i]
    const [nx, ny] = points[i + 1]
    const inLen = Math.hypot(cx - px, cy - py)
    const outLen = Math.hypot(nx - cx, ny - cy)
    const r = Math.min(radius, inLen / 2, outLen / 2)
    const ax = cx - ((cx - px) / inLen) * r
    const ay = cy - ((cy - py) / inLen) * r
    const bx = cx + ((nx - cx) / outLen) * r
    const by = cy + ((ny - cy) / outLen) * r
    d += ` L ${ax} ${ay} Q ${cx} ${cy} ${bx} ${by}`
  }
  const last = points[points.length - 1]
  d += ` L ${last[0]} ${last[1]}`
  return d
}

/* ------------------------------------------------------------------
   Canvas: a fixed design size scaled to its container
   ------------------------------------------------------------------ */

export function DiagramCanvas({
  width,
  height,
  label,
  children,
}: {
  width: number
  height: number
  label: string
  children: ReactNode
}) {
  const outer = useRef<HTMLDivElement>(null)
  const [available, setAvailable] = useState(width)

  useLayoutEffect(() => {
    const el = outer.current
    if (!el) return
    const update = () => setAvailable(el.clientWidth)
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const scale = Math.max(0.58, Math.min(1.2, available / width))
  const overflows = width * scale > available + 1
  return (
    <div>
    {/* dir=ltr so a narrow screen starts at the diagram's left edge, where it begins */}
    <div ref={outer} dir="ltr" className="scroll-thin w-full overflow-x-auto overflow-y-hidden">
      <div className="relative mx-auto" style={{ width: width * scale, height: height * scale }}>
        <div
          dir="ltr"
          role="group"
          aria-label={label}
          className="dot-grid absolute top-0 left-0 overflow-hidden rounded-2xl border border-ink-600/70 bg-ink-850/60"
          style={{ width, height, transform: `scale(${scale})`, transformOrigin: 'top left' }}
        >
          {children}
        </div>
      </div>
    </div>
    {overflows && (
      <p className="m-0 mt-2 text-center text-[12.5px] text-faint">برای دیدن همه نمودار، آن را به چپ و راست بکشید.</p>
    )}
    </div>
  )
}

/* ------------------------------------------------------------------
   Nodes
   ------------------------------------------------------------------ */

export type NodeTone = Tone | 'neutral' | 'ghost'

export interface NodeBadge {
  text: string
  tone: Tone
  icon?: LucideIcon
}

export interface NodeSpec extends Rect {
  id: string
  tone?: NodeTone
  /** English identifier, shown LTR in monospace. */
  title?: string
  /** Persian description. */
  label?: string
  /** Smaller Persian line (row variant). */
  sub?: string
  /** A short monospace code line. */
  code?: string
  icon?: LucideIcon
  badge?: NodeBadge | null
  /** A change of value restarts the pulse. */
  pulse?: string | number | false
  shake?: string | number | false
  enterFrom?: Partial<Rect>
  /** Layout of the text inside: a header box, a single row, or centred content. */
  variant?: 'box' | 'row' | 'center'
  z?: number
  children?: ReactNode
  dim?: boolean
}

const NODE_STYLE: Record<NodeTone, { border: string; bg: string; title: string; icon: string }> = {
  neutral: { border: 'rgba(148,163,190,0.28)', bg: 'rgba(21,29,49,0.96)', title: '#e7ecf6', icon: '#94a0b8' },
  info: { border: 'rgba(92,200,255,0.5)', bg: 'rgba(16,33,52,0.96)', title: '#a9e2ff', icon: '#5cc8ff' },
  good: { border: 'rgba(79,214,156,0.55)', bg: 'rgba(14,38,38,0.96)', title: '#a6f0cd', icon: '#4fd69c' },
  problem: { border: 'rgba(244,178,80,0.62)', bg: 'rgba(44,32,22,0.96)', title: '#ffd79a', icon: '#f4b250' },
  contract: { border: 'rgba(169,155,255,0.6)', bg: 'rgba(30,27,58,0.96)', title: '#d2caff', icon: '#a99bff' },
  ghost: { border: 'rgba(148,163,190,0.35)', bg: 'rgba(13,19,36,0.5)', title: '#94a0b8', icon: '#66718b' },
}

const travel = { duration: 0.75, ease: [0.45, 0, 0.1, 1] as const }

export function DNode({ spec }: { spec: NodeSpec }) {
  const { x, y, w, h, tone = 'neutral', title, label, sub, code, icon: Icon, badge, pulse, shake, variant = 'box', z, children, dim } = spec
  const style = NODE_STYLE[tone]
  const from = spec.enterFrom ?? {}

  return (
    <motion.div
      className="absolute top-0 left-0"
      style={{ zIndex: z ?? 1 }}
      initial={{ x: from.x ?? x, y: from.y ?? y, width: from.w ?? w, height: from.h ?? h, opacity: 0, scale: spec.enterFrom ? 1 : 0.94 }}
      animate={{ x, y, width: w, height: h, opacity: dim ? 0.38 : 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.3 } }}
      transition={{ ...travel, opacity: { duration: 0.4 } }}
    >
      <motion.div
        key={shake ? `shake-${shake}` : 'still'}
        className="relative h-full w-full"
        animate={shake ? { x: [0, -5, 5, -4, 4, -2, 0] } : { x: 0 }}
        transition={{ duration: 0.55, delay: 0.25 }}
      >
        <div
          className="relative h-full w-full rounded-xl border transition-[border-color,background-color] duration-500"
          style={{
            borderColor: style.border,
            background: style.bg,
            borderStyle: tone === 'ghost' ? 'dashed' : 'solid',
            boxShadow: tone === 'ghost' ? 'none' : '0 14px 30px -18px rgba(0,0,0,0.75)',
          }}
        >
          {pulse ? <Pulse key={`p-${pulse}`} tone={tone} /> : null}
          <NodeContent variant={variant} title={title} label={label} sub={sub} code={code} Icon={Icon} style={style}>
            {children}
          </NodeContent>
        </div>
        <AnimatePresence>
          {badge && (
            <motion.div
              key={badge.text}
              initial={{ opacity: 0, y: 6, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
              transition={{ delay: 0.45, duration: 0.4, ease: [0.25, 0.8, 0.25, 1] }}
              className="absolute -top-3 right-3 z-10"
            >
              <Badge {...badge} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  )
}

function NodeContent({
  variant,
  title,
  label,
  sub,
  code,
  Icon,
  style,
  children,
}: {
  variant: 'box' | 'row' | 'center'
  title?: string
  label?: string
  sub?: string
  code?: string
  Icon?: LucideIcon
  style: { title: string; icon: string }
  children?: ReactNode
}) {
  if (variant === 'row') {
    return (
      <div className="flex h-full items-center gap-2.5 overflow-hidden px-3">
        {Icon && <Icon className="size-[18px] shrink-0" style={{ color: style.icon }} aria-hidden />}
        <div className="flex min-w-0 flex-1 flex-col leading-tight">
          {label && (
            <span dir="rtl" className="truncate text-right font-sans text-[14px] text-fg">
              {label}
            </span>
          )}
          {sub && (
            <span dir="rtl" className="truncate text-right font-sans text-[12px] text-muted">
              {sub}
            </span>
          )}
          {title && (
            <span className="truncate font-mono text-[12px]" style={{ color: style.title }}>
              {title}
            </span>
          )}
        </div>
        {children}
      </div>
    )
  }
  if (variant === 'center') {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-1 overflow-hidden px-3 text-center">
        {Icon && <Icon className="size-5" style={{ color: style.icon }} aria-hidden />}
        {title && (
          <span className="font-mono text-[14px] font-medium" style={{ color: style.title }}>
            {title}
          </span>
        )}
        {label && (
          <span dir="rtl" className="font-sans text-[13px] leading-snug text-muted">
            {label}
          </span>
        )}
        {code && <span className="font-mono text-[12px] text-fg-soft/80">{code}</span>}
        {children}
      </div>
    )
  }
  return (
    <div className="flex h-full flex-col overflow-hidden">
      <div className="flex items-center gap-2 border-b border-white/[0.06] px-3.5 py-2.5">
        {Icon && <Icon className="size-[18px] shrink-0" style={{ color: style.icon }} aria-hidden />}
        {title && (
          <span className="truncate font-mono text-[14.5px] font-medium" style={{ color: style.title }}>
            {title}
          </span>
        )}
        {label && (
          <span dir="rtl" className="ms-auto truncate font-sans text-[12.5px] text-muted">
            {label}
          </span>
        )}
      </div>
      <div className="relative min-h-0 flex-1">
        {code && <div className="px-3.5 pt-2 font-mono text-[12.5px] text-fg-soft/85">{code}</div>}
        {children}
      </div>
    </div>
  )
}

function Pulse({ tone }: { tone: NodeTone }) {
  const color = tone === 'neutral' || tone === 'ghost' ? '148,163,190' : tones[tone].rgb
  return (
    <motion.span
      aria-hidden
      className="pointer-events-none absolute -inset-[3px] rounded-[14px]"
      style={{ boxShadow: `0 0 0 2px rgba(${color},0.9), 0 0 28px 2px rgba(${color},0.35)` }}
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 0.25, 1, 0] }}
      transition={{ duration: 2.2, delay: 0.3, ease: 'easeInOut' }}
    />
  )
}

export function Badge({ text, tone, icon: Icon }: NodeBadge) {
  const t = tones[tone]
  const I = Icon ?? t.icon
  return (
    <span
      dir="rtl"
      className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-2 py-0.5 font-sans text-[11.5px] font-medium ${t.border} ${t.soft}`}
      style={{ background: `rgba(${t.rgb}, 0.16)`, backdropFilter: 'blur(6px)' }}
    >
      <I className="size-3" aria-hidden />
      {text}
    </span>
  )
}

/* ------------------------------------------------------------------
   Edges
   ------------------------------------------------------------------ */

export interface EdgeSpec {
  id: string
  points: Pt[]
  tone?: NodeTone
  dashed?: boolean
  arrow?: boolean
  /** Hollow triangle head, used for "inherits / implements". */
  hollow?: boolean
  label?: string
  labelAt?: Pt
  labelMono?: boolean
  delay?: number
}

const EDGE_COLOR: Record<NodeTone, string> = {
  neutral: '#6c7896',
  info: '#5cc8ff',
  good: '#4fd69c',
  problem: '#f4b250',
  contract: '#a99bff',
  ghost: '#4a5570',
}

function Arrowhead({ points, color, hollow }: { points: Pt[]; color: string; hollow?: boolean }) {
  const [x2, y2] = points[points.length - 1]
  const [x1, y1] = points[points.length - 2]
  const angle = Math.atan2(y2 - y1, x2 - x1)
  const size = hollow ? 11 : 9
  const p = (a: number, r: number): string => `${x2 - r * Math.cos(angle + a)},${y2 - r * Math.sin(angle + a)}`
  return (
    <polygon
      points={`${x2},${y2} ${p(0.45, size)} ${p(-0.45, size)}`}
      fill={hollow ? '#0d1324' : color}
      stroke={color}
      strokeWidth={1.6}
      strokeLinejoin="round"
    />
  )
}

export function Edges({ edges, width, height }: { edges: EdgeSpec[]; width: number; height: number }) {
  const uid = useId().replace(/:/g, '')
  return (
    <svg className="pointer-events-none absolute top-0 left-0" width={width} height={height} aria-hidden style={{ zIndex: 0 }}>
      <AnimatePresence>
        {edges.map((edge) => {
          const color = EDGE_COLOR[edge.tone ?? 'neutral']
          const d = roundedPath(edge.points)
          const delay = edge.delay ?? 0.55
          const key = edgeKey(edge)
          const maskId = `${uid}-${key.replace(/[^a-zA-Z0-9]/g, '_')}`
          return (
            <motion.g
              key={key}
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.25 } }}
            >
              {edge.dashed ? (
                <>
                  <defs>
                    <mask id={maskId} maskUnits="userSpaceOnUse" x={0} y={0} width={width} height={height}>
                      <motion.path
                        d={d}
                        fill="none"
                        stroke="#fff"
                        strokeWidth={6}
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ delay, duration: 0.7, ease: [0.45, 0, 0.1, 1] }}
                      />
                    </mask>
                  </defs>
                  <path d={d} fill="none" stroke={color} strokeWidth={1.8} strokeDasharray="6 5" mask={`url(#${maskId})`} />
                </>
              ) : (
                <motion.path
                  d={d}
                  fill="none"
                  stroke={color}
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay, duration: 0.7, ease: [0.45, 0, 0.1, 1] }}
                />
              )}
              {edge.arrow !== false && (
                <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: delay + 0.6, duration: 0.2 }}>
                  <Arrowhead points={edge.points} color={color} hollow={edge.hollow} />
                </motion.g>
              )}
            </motion.g>
          )
        })}
      </AnimatePresence>
    </svg>
  )
}

export function EdgeLabels({ edges }: { edges: EdgeSpec[] }) {
  return (
    <AnimatePresence>
      {edges
        .filter((e) => e.label)
        .map((edge) => {
          const at = edge.labelAt ?? midpoint(edge.points)
          const tone = edge.tone ?? 'neutral'
          return (
            <motion.div
              key={`${edgeKey(edge)}-label`}
              className="pointer-events-none absolute top-0 left-0"
              style={{ x: at[0], y: at[1], zIndex: 20 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              transition={{ delay: (edge.delay ?? 0.55) + 0.5, duration: 0.3 }}
            >
              <span
                dir={edge.labelMono ? 'ltr' : 'rtl'}
                className={`inline-block -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-md border px-1.5 py-0.5 ${
                  edge.labelMono ? 'font-mono text-[11.5px]' : 'font-sans text-[12px]'
                }`}
                style={{
                  color: tone === 'neutral' ? '#c3cbdc' : EDGE_COLOR[tone],
                  borderColor: `${EDGE_COLOR[tone]}55`,
                  background: '#0d1324',
                }}
              >
                {edge.label}
              </span>
            </motion.div>
          )
        })}
    </AnimatePresence>
  )
}

/** Geometry is part of the key: a moved edge draws itself again instead of jumping. */
function edgeKey(edge: EdgeSpec): string {
  return `${edge.id}:${edge.points.map((p) => p.map(Math.round).join('.')).join('_')}`
}

function midpoint(points: Pt[]): Pt {
  // midpoint along the polyline length
  const lengths = points.slice(1).map((p, i) => Math.hypot(p[0] - points[i][0], p[1] - points[i][1]))
  let half = lengths.reduce((a, b) => a + b, 0) / 2
  for (let i = 0; i < lengths.length; i++) {
    if (half <= lengths[i]) {
      const t = half / lengths[i]
      return [points[i][0] + (points[i + 1][0] - points[i][0]) * t, points[i][1] + (points[i + 1][1] - points[i][1]) * t]
    }
    half -= lengths[i]
  }
  return points[points.length - 1]
}

/* ------------------------------------------------------------------
   Scene: renders a list of nodes and edges for the current step
   ------------------------------------------------------------------ */

export interface SceneSpec {
  nodes: NodeSpec[]
  edges: EdgeSpec[]
  /** free-floating extras such as labels, a flying token or band lines */
  extras?: ReactNode
}

export function Scene({ scene, width, height, label }: { scene: SceneSpec; width: number; height: number; label: string }) {
  return (
    <DiagramCanvas width={width} height={height} label={label}>
      <Edges edges={scene.edges} width={width} height={height} />
      <AnimatePresence>
        {scene.nodes.map((node) => (
          <DNode key={node.id} spec={node} />
        ))}
      </AnimatePresence>
      {scene.extras}
      <EdgeLabels edges={scene.edges} />
    </DiagramCanvas>
  )
}

/** A text tag floating at a point in the diagram. */
export function FloatTag({
  x,
  y,
  children,
  delay = 0.5,
  id,
}: {
  x: number
  y: number
  children: ReactNode
  delay?: number
  id: string
}) {
  return (
    <motion.div
      key={id}
      className="pointer-events-none absolute top-0 left-0"
      style={{ zIndex: 25 }}
      initial={{ opacity: 0, x, y: y + 6 }}
      animate={{ opacity: 1, x, y }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      transition={{ delay, duration: 0.4, ease: [0.25, 0.8, 0.25, 1] }}
    >
      {children}
    </motion.div>
  )
}
