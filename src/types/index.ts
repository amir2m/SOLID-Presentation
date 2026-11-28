export type Lang = 'js' | 'cs' | 'py'
export type Mode = 'explore' | 'present' | 'presenter'
export type Tone = 'problem' | 'good' | 'info' | 'contract'
export type PrincipleId = 'srp' | 'ocp' | 'lsp' | 'isp' | 'dip'
export type CodeStateKey = 'before' | 'after'

export interface CodeNote {
  /** Matches the «n» markers placed at the end of code lines. */
  id: number
  tone: Tone
  text: string
}

export interface CodeState {
  /** Persian explanation of what this version does. */
  summary: string
  notes: CodeNote[]
  code: Record<Lang, string>
  output: Record<Lang, string>
}

export interface CodeExample {
  id: string
  fileName: Record<Lang, string>
  before?: CodeState
  after: CodeState
}

export interface PresenterNote {
  /** Approximate minutes for this scene. */
  minutes: number
  opening: string
  points: string[]
  emphasize: string
  visual?: string
  code?: string
  transition: string
}

export interface Principle {
  id: PrincipleId
  letter: 'S' | 'O' | 'L' | 'I' | 'D'
  abbr: string
  en: string
  fa: string
  tagline: string
  definition: string
  plain: string
  why: string
  analogy: { title: string; text: string }
  practical: { title: string; text: string }
  smells: string[]
  distinction: { title: string; text: string }
  takeaway: string
  reviewExample: string
}

export type SectionKind =
  | 'hero'
  | 'why'
  | 'introDiagram'
  | 'overview'
  | 'principleIntro'
  | 'diagram'
  | 'code'
  | 'practice'
  | 'combinedDiagram'
  | 'combinedCode'
  | 'summary'
  | 'balance'
  | 'quiz'
  | 'closing'

export interface SectionDef {
  id: string
  kind: SectionKind
  title: string
  /** How many presentation steps this scene has (1 = no steps). */
  steps: number
  /** Which step explore mode starts on. Defaults to 0. */
  exploreStep?: number
  notes: PresenterNote
}

export interface ChapterDef {
  id: string
  /** 0-based chapter number shown as ۰۰ … ۰۷ */
  number: number
  title: string
  short: string
  lead: string
  principle?: PrincipleId
  sections: SectionDef[]
}

export interface Slide {
  index: number
  chapter: ChapterDef
  chapterIndex: number
  section: SectionDef
  sectionIndex: number
}
