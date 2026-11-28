import { useEffect, useState } from 'react'
import type { HighlighterCore, ThemeRegistrationRaw, ThemedToken } from 'shiki/core'
import type { Lang } from '../../types'

/*
 * Fine-grained Shiki setup: three grammars, one custom theme and the
 * JavaScript regex engine (no WebAssembly). Loaded once, lazily.
 */

const theme: ThemeRegistrationRaw = {
  name: 'solid-night',
  type: 'dark',
  settings: [
    { settings: { foreground: '#d6dcea', background: '#0b1122' } },
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: '#6c7896', fontStyle: 'italic' } },
    { scope: ['keyword', 'storage', 'storage.type', 'storage.modifier', 'keyword.operator.new', 'keyword.control'], settings: { foreground: '#c4b5ff' } },
    { scope: ['entity.name.type', 'entity.name.class', 'support.class', 'support.type', 'entity.other.inherited-class', 'entity.name.type.class', 'entity.name.type.interface', 'storage.type.cs'], settings: { foreground: '#7fd6ff' } },
    { scope: ['entity.name.function', 'support.function', 'meta.function-call entity.name.function', 'entity.name.function.member'], settings: { foreground: '#ffd48a' } },
    { scope: ['string', 'string.quoted', 'string.template', 'punctuation.definition.string'], settings: { foreground: '#8ee0b4' } },
    { scope: ['constant.numeric', 'constant.language', 'constant.language.boolean'], settings: { foreground: '#ffab85' } },
    { scope: ['variable.parameter', 'entity.name.variable.parameter'], settings: { foreground: '#f2c8ff' } },
    { scope: ['variable.language.this', 'variable.language', 'variable.language.special.self', 'variable.parameter.function.language.special.self'], settings: { foreground: '#ff9fb3' } },
    { scope: ['punctuation', 'meta.brace', 'keyword.operator'], settings: { foreground: '#9aa6c2' } },
    { scope: ['variable.other.property', 'variable.other.object.property', 'entity.name.variable.property'], settings: { foreground: '#d6dcea' } },
    { scope: ['punctuation.definition.template-expression', 'punctuation.section.embedded', 'punctuation.definition.interpolation'], settings: { foreground: '#c4b5ff' } },
  ],
}

const SHIKI_LANG: Record<Lang, string> = { js: 'javascript', cs: 'csharp', py: 'python' }

let highlighterPromise: Promise<HighlighterCore> | null = null

function loadHighlighter() {
  highlighterPromise ??= (async () => {
    const [{ createHighlighterCore }, { createJavaScriptRegexEngine }, javascript, csharp, python] = await Promise.all([
      import('shiki/core'),
      import('shiki/engine/javascript'),
      import('shiki/langs/javascript.mjs'),
      import('shiki/langs/csharp.mjs'),
      import('shiki/langs/python.mjs'),
    ])
    return createHighlighterCore({
      themes: [theme],
      langs: [javascript.default, csharp.default, python.default],
      engine: createJavaScriptRegexEngine(),
    })
  })()
  return highlighterPromise
}

export type TokenLine = Pick<ThemedToken, 'content' | 'color' | 'fontStyle'>[]

const cache = new Map<string, TokenLine[]>()

function tokenize(highlighter: HighlighterCore, code: string, lang: Lang): TokenLine[] {
  const key = `${lang}\u0000${code}`
  const hit = cache.get(key)
  if (hit) return hit
  const { tokens } = highlighter.codeToTokens(code, { lang: SHIKI_LANG[lang], theme: 'solid-night' })
  const lines = tokens.map((line) => line.map(({ content, color, fontStyle }) => ({ content, color, fontStyle })))
  cache.set(key, lines)
  return lines
}

export type HighlightState =
  | { status: 'loading' }
  | { status: 'ready'; lines: TokenLine[] }
  | { status: 'error' }

/** Highlights code; returns `loading` first, then tokens per line. */
export function useHighlighted(code: string, lang: Lang): HighlightState {
  const [state, setState] = useState<{ key: string; value: HighlightState }>({
    key: '',
    value: { status: 'loading' },
  })
  const key = `${lang}\u0000${code}`

  useEffect(() => {
    let alive = true
    loadHighlighter()
      .then((h) => {
        if (alive) setState({ key, value: { status: 'ready', lines: tokenize(h, code, lang) } })
      })
      .catch(() => {
        if (alive) setState({ key, value: { status: 'error' } })
      })
    return () => {
      alive = false
    }
  }, [code, lang, key])

  if (state.key !== key) {
    const cached = cache.get(key)
    return cached ? { status: 'ready', lines: cached } : { status: 'loading' }
  }
  return state.value
}

/** Start loading early so the first code panel doesn't wait. */
export function preloadHighlighter() {
  void loadHighlighter()
}
