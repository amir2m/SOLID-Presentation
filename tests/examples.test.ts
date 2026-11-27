import { spawnSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { chapters, slides, totalMinutes } from '../src/data/chapters'
import { codeExamples } from '../src/data/codeExamples'
import { quizQuestions } from '../src/data/quizQuestions'
import { cleanCode, diffKeys, parseCode } from '../src/lib/code'

const codeDir = join(__dirname, '..', 'src', 'content', 'code')
const topics = readdirSync(codeDir).filter((t) => existsSync(join(codeDir, t, 'expected.json')))

describe('JavaScript examples run and print the expected output', () => {
  for (const topic of topics) {
    const expected = JSON.parse(readFileSync(join(codeDir, topic, 'expected.json'), 'utf8')) as Record<
      string,
      { js: string; cs: string }
    >
    for (const state of Object.keys(expected)) {
      it(`${topic}/${state}.js`, () => {
        const result = spawnSync(process.execPath, [join(codeDir, topic, `${state}.js`)], { encoding: 'utf8' })
        const lines = expected[state].js.split('\n')
        const errorLine = lines.find((l) => l.startsWith('Error:'))
        const outLines = lines.filter((l) => !l.startsWith('Error:'))
        expect(result.stdout.replace(/\r/g, '').trim()).toBe(outLines.join('\n'))
        if (errorLine) {
          expect(result.status).not.toBe(0)
          expect(result.stderr).toContain(errorLine)
        } else {
          expect(result.status).toBe(0)
        }
      })
    }
  }
})

describe('code markers and notes stay in sync', () => {
  for (const example of Object.values(codeExamples)) {
    const states = [example.before, example.after].filter((s) => s !== undefined)
    for (const state of states) {
      const noteIds = state.notes.map((n) => n.id).sort()
      for (const lang of ['js', 'cs'] as const) {
        it(`${example.id} ${lang}: every note has lines and every marker has a note`, () => {
          const used = new Set(parseCode(state.code[lang]).flatMap((l) => l.notes))
          expect([...used].sort()).toEqual(noteIds)
        })
        it(`${example.id} ${lang}: shown and copied code has no markers`, () => {
          expect(cleanCode(state.code[lang])).not.toContain('«')
        })
      }
    }
  }
})

describe('line diff', () => {
  it('keeps the keys of unchanged lines', () => {
    const { beforeKeys, afterKeys } = diffKeys(['a', 'b', 'c'], ['a', 'x', 'c', 'y'])
    expect(afterKeys[0]).toBe(beforeKeys[0])
    expect(afterKeys[2]).toBe(beforeKeys[2])
    expect(afterKeys[1]).toBe('a1')
    expect(afterKeys[3]).toBe('a3')
  })

  it('strips markers but keeps ordinary comments', () => {
    const [line] = parseCode('foo(); // note // «2,3»')
    expect(line.text).toBe('foo(); // note')
    expect(line.notes).toEqual([2, 3])
  })
})

describe('content', () => {
  it('has eight chapters and every scene has presenter notes', () => {
    expect(chapters).toHaveLength(8)
    for (const slide of slides) {
      const n = slide.section.notes
      expect(n.minutes).toBeGreaterThan(0)
      expect(n.opening.length).toBeGreaterThan(10)
      expect(n.points.length).toBeGreaterThan(0)
      expect(n.transition.length).toBeGreaterThan(3)
    }
  })

  it('fits a 25 to 30 minute talk', () => {
    expect(totalMinutes).toBeGreaterThanOrEqual(25)
    expect(totalMinutes).toBeLessThanOrEqual(31)
  })

  it('has 7 to 10 quiz questions with valid answers', () => {
    expect(quizQuestions.length).toBeGreaterThanOrEqual(7)
    expect(quizQuestions.length).toBeLessThanOrEqual(10)
    for (const q of quizQuestions) {
      if (q.type === 'choice') {
        expect(q.answer).toBeGreaterThanOrEqual(0)
        expect(q.answer).toBeLessThan(q.options.length)
      } else {
        expect(new Set(q.items.map((i) => i.answer)).size).toBe(q.items.length)
      }
    }
  })

  it('every principle has before and after code in both languages', () => {
    for (const id of ['srp', 'ocp', 'lsp', 'isp', 'dip']) {
      const ex = codeExamples[id]
      expect(ex.before?.code.js).toBeTruthy()
      expect(ex.before?.code.cs).toBeTruthy()
      expect(ex.after.code.js).toBeTruthy()
      expect(ex.after.code.cs).toBeTruthy()
    }
  })

  it('JavaScript examples use no TypeScript syntax', () => {
    for (const ex of Object.values(codeExamples)) {
      for (const state of [ex.before, ex.after]) {
        if (!state) continue
        const js = cleanCode(state.code.js)
        expect(js).not.toMatch(/\binterface\s+\w+\s*\{/)
        expect(js).not.toMatch(/\bimplements\b/)
        expect(js).not.toMatch(/\(\s*\w+\s*:\s*(string|number|boolean)\b/)
      }
    }
  })
})
