// Compiles and runs every C# example with the .NET SDK and compares the
// output with expected.json. Usage: npm run verify:csharp
import { execFileSync, spawnSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const codeDir = join(root, 'src', 'content', 'code')
const work = join(root, 'scripts', '.csharp', 'run')

try {
  execFileSync('dotnet', ['--version'], { stdio: 'pipe' })
} catch {
  console.error('The .NET SDK was not found. Install it from https://dotnet.microsoft.com to run this check.')
  process.exit(1)
}

if (!existsSync(join(work, 'run.csproj'))) {
  mkdirSync(work, { recursive: true })
  execFileSync('dotnet', ['new', 'console', '--force', '-o', work, '-n', 'run'], { stdio: 'inherit' })
}

const strip = (line) => line.replace(/\s*\/\/\s*«[\d,]+»\s*$/, '')
let failures = 0

for (const topic of readdirSync(codeDir)) {
  const expectedPath = join(codeDir, topic, 'expected.json')
  if (!existsSync(expectedPath)) continue
  const expected = JSON.parse(readFileSync(expectedPath, 'utf8'))
  for (const state of Object.keys(expected)) {
    const file = join(codeDir, topic, `${state}.cs`)
    const source = readFileSync(file, 'utf8').split('\n').map(strip).join('\n')
    writeFileSync(join(work, 'Program.cs'), source)
    const result = spawnSync('dotnet', ['run', '--project', work], { encoding: 'utf8' })
    const stdout = result.stdout.replace(/\r/g, '').trim()
    const stderr = result.stderr.replace(/\r/g, '')
    const lines = expected[state].cs.split('\n')
    const outLines = lines.filter((l) => !l.startsWith('Unhandled exception.'))
    const errLine = lines.find((l) => l.startsWith('Unhandled exception.'))
    const okOut = stdout === outLines.join('\n')
    const okErr = errLine ? stderr.includes(errLine) : result.status === 0
    const ok = okOut && okErr
    if (!ok) failures++
    console.log(`${ok ? 'PASS' : 'FAIL'}  ${topic}/${state}.cs`)
    if (!ok) {
      console.log('  stdout:', JSON.stringify(stdout))
      console.log('  stderr:', stderr.split('\n').slice(0, 6).join('\n  '))
    }
  }
}

process.exit(failures ? 1 : 0)
