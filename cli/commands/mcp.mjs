/*
 * `mcp [--cwd <dir>]`: a Model Context Protocol server on standard input and output, one JSON message per line. An agent
 * starts it; a person only sees the help, which has the line for each agent. Nothing but messages goes to standard
 * output. Messages are answered in order, and the server ends when its input does.
 * The project is --cwd, else the folder Claude Code names in CLAUDE_PROJECT_DIR, else the working folder.
 */
import path from 'node:path'
import { createInterface } from 'node:readline'
import { parseArgs, version } from '../lib/io.mjs'
import { server } from '../lib/mcp.mjs'
import { toolsFor } from '../lib/mcp-tools.mjs'
import { complain, json } from '../lib/text.mjs'

const RUN = 'npx -y github:dawidolko/frontend-skills mcp'
const HELP = `Usage: frontend-skills mcp [--cwd <project folder>]

An MCP server with five tools that only read: search, explain, audit, contrast, design. Your agent starts it.

  Claude Code   claude mcp add frontend-skills -- ${RUN}
  Codex         codex mcp add frontend-skills -- ${RUN}
  VS Code       code --add-mcp '{"name":"frontend-skills","type":"stdio","command":"npx","args":["-y","github:dawidolko/frontend-skills","mcp"]}'
  Cursor        in .cursor/mcp.json: {"mcpServers":{"frontend-skills":{"command":"npx","args":["-y","github:dawidolko/frontend-skills","mcp"]}}}

The project is the folder the agent starts the server in; --cwd names another one.
`
const INSTRUCTIONS =
  'Front-end rules, a design library and an audit. Before you build a page or a component, search for its rules or call design for a new look; after a change, call audit with changed or path and fix what it lists. Measure colours with contrast, never guess. Everything here only reads.'

export default async function mcp(argv) {
  const args = parseArgs(argv, ['help'])
  if (args.help) {
    process.stdout.write(HELP)
    return 0
  }
  if (process.stdin.isTTY) complain('Waiting for an agent on standard input; "mcp --help" shows how to add this server. Ctrl+C ends it.')
  const root = path.resolve(typeof args.cwd === 'string' ? args.cwd : process.env.CLAUDE_PROJECT_DIR || '.')
  const handle = server({ name: 'frontend-skills', version: version(), instructions: INSTRUCTIONS, tools: toolsFor(root) })
  for await (const line of createInterface({ input: process.stdin, crlfDelay: Number.POSITIVE_INFINITY })) {
    if (!line.trim()) continue
    let reply
    try {
      reply = await handle(JSON.parse(line))
    } catch {
      reply = { jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }
    }
    if (reply) process.stdout.write(`${json(reply)}\n`)
  }
  return 0
}
