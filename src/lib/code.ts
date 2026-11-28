/**
 * Code lines may end with a marker comment such as `// «2»`, `// «1,3»`, or `# «2»`.
 * The marker links the line to the Persian notes beside the code, and keeps
 * the example files runnable as they are. Markers are stripped before the
 * code is shown, highlighted or copied.
 */
const MARKER = /\s*(?:\/\/|#)\s*«([\d,]+)»\s*$/

export interface ParsedLine {
  text: string
  notes: number[]
}

export function parseCode(source: string): ParsedLine[] {
  const raw = source.replace(/^\n/, '').replace(/\s+$/, '')
  return raw.split('\n').map((line) => {
    const match = line.match(MARKER)
    if (!match) return { text: line, notes: [] }
    return {
      text: line.replace(MARKER, ''),
      notes: match[1].split(',').map(Number),
    }
  })
}

export function cleanCode(source: string): string {
  return parseCode(source)
    .map((line) => line.text)
    .join('\n')
}

/**
 * Line-level diff (longest common subsequence). Lines of the "after" version
 * that also exist in "before" keep the same key, so they glide into place
 * while removed lines collapse and added lines open.
 */
export function diffKeys(before: string[], after: string[]): { beforeKeys: string[]; afterKeys: string[] } {
  const n = before.length
  const m = after.length
  const table: number[][] = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0))

  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      table[i][j] =
        before[i] === after[j] ? table[i + 1][j + 1] + 1 : Math.max(table[i + 1][j], table[i][j + 1])
    }
  }

  const beforeKeys = before.map((_, i) => `b${i}`)
  const afterKeys = after.map((_, j) => `a${j}`)
  let i = 0
  let j = 0
  while (i < n && j < m) {
    if (before[i] === after[j]) {
      afterKeys[j] = beforeKeys[i]
      i++
      j++
    } else if (table[i + 1][j] >= table[i][j + 1]) {
      i++
    } else {
      j++
    }
  }
  return { beforeKeys, afterKeys }
}
