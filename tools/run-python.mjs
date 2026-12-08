import { spawnSync } from 'node:child_process'

// Resolve a Python 3 interpreter across Linux CI (python3) and Windows
// installations that only expose the py launcher (py -3).
const args = process.argv.slice(2)
for (const [command, prefix] of [['python3', []], ['python', []], ['py', ['-3']]]) {
  const result = spawnSync(command, [...prefix, ...args], { stdio: 'inherit' })
  if (!result.error) process.exit(result.status ?? 1)
  if (result.error.code !== 'ENOENT') {
    console.error(result.error.message)
    process.exit(1)
  }
}
console.error('Python 3 is required: install python3/python or the Windows py launcher.')
process.exit(1)
