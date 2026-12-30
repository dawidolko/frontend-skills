#!/usr/bin/env node
/*
 * The frontend-skills command: `npx github:dawidolko/frontend-skills <command>`. Dispatches to cli/commands/<name>.mjs,
 * prints help, and maps errors to exit codes (0 fine, 1 findings or problems at the threshold, 2 usage error,
 * 3 a requested tool is not available). Runs on Node 20 or newer with no dependencies and no build step.
 * A reader that stops early (| head) closes the pipe; that is not an error of this command.
 */
import { UsageError, version } from './lib/io.mjs'
import { complain, printable } from './lib/text.mjs'

const COMMANDS = {
  init: 'Detect the stack and the agents, install the matching skills, write the profile, run the first audit.',
  audit: 'Check the source against the rules (with --url, a running page too) and write the report.',
  review: 'Take stock of the look: sizes, distances, colours, stock habits, design rules.',
  design: 'From a short brief to a design system: colours, type, tokens, DESIGN.md for the agent and a preview page.',
  learn: 'Refresh the profile after the stack changed, or record a confirmed lesson.',
  list: 'List the skills that fit this project (--all for every skill, --rules for the dictionary).',
  search: 'Find rules, skills and parts of the design library by words.',
  explain: 'Explain a rule (why, fix, examples, sources), a skill or a part of the design library.',
  contrast: 'The contrast ratio of two colours and the nearest pair that passes.',
  mcp: 'Run the MCP server: search, explain, audit, contrast and design as tools for an agent.',
  doctor: 'Check that every agent has its files and that they are current.',
  update: 'Re-install the recorded selection from this version.',
  uninstall: 'Remove everything this tool wrote.',
  tokens: 'Show the estimated token cost of what is installed.',
  new: 'For contributors: scaffold a rule or a skill in a clone of the repository.'
}

const HELP = `frontend-skills ${version()}

Usage: npx github:dawidolko/frontend-skills <command> [options]

${Object.entries(COMMANDS)
  .map(([c, d]) => `  ${c.padEnd(10)} ${d}`)
  .join('\n')}

Common options: --cwd <dir>  --json  --help
Run "frontend-skills <command> --help" for the options of one command.
Docs: https://github.com/dawidolko/frontend-skills/blob/main/docs/architecture.md
`

process.stdout.on('error', (err) => {
  if (err.code === 'EPIPE') process.exit(0)
  throw err
})

async function main(argv) {
  const [name, ...rest] = argv
  if (!name || name === '--help' || name === '-h' || name === 'help') {
    process.stdout.write(HELP)
    return 0
  }
  if (name === '--version' || name === '-v') {
    process.stdout.write(`${version()}\n`)
    return 0
  }
  if (!Object.hasOwn(COMMANDS, name)) throw new UsageError(`unknown command "${printable(name)}". Run with --help.`)
  const mod = await import(`./commands/${name}.mjs`)
  return mod.default(rest)
}

main(process.argv.slice(2)).then(
  (code) => {
    process.exitCode = code ?? 0
  },
  (err) => {
    if (err instanceof UsageError || err.code === 'EUNSAFE') {
      complain(`frontend-skills: ${err.message}`)
      process.exitCode = err.code === 'EUNSAFE' ? 1 : 2
    } else {
      complain(`frontend-skills: ${err.stack || err.message}`)
      process.exitCode = err.exitCode || 1
    }
  }
)
