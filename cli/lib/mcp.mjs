/*
 * The Model Context Protocol without a dependency: JSON-RPC 2.0 messages in, replies out. It speaks the current revision
 * (2026-07-28, where every request carries its version in _meta and server/discover describes the server) and the
 * older ones that open with initialize. Only tools are offered; there is no state between calls. Knows nothing about
 * stdin, so the tests can call it.
 * server: Returns handle(message) => reply, or null for a notification. tools: [{ name, title, description, inputSchema,
 * run(args) => text }]. A ToolError or UsageError from run becomes a result the agent can read and correct.
 * problemWith: The first way in which arguments break the schema of a tool, in words, or null. It knows the few keywords
 * the tools use: required, type, enum, minimum, maximum, maxLength and items.
 */
import { UsageError } from './io.mjs'
import { printable, tame } from './text.mjs'

export class ToolError extends Error {}

const MODERN = ['2026-07-28']
const LEGACY = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05']
const META = 'io.modelcontextprotocol'
const FRESH = { ttlMs: 3600000, cacheScope: 'public' }
const [INVALID_REQUEST, NO_METHOD, BAD_PARAMS, INTERNAL, BAD_VERSION] = [-32600, -32601, -32602, -32603, -32022]

const typeOf = (v) => (Array.isArray(v) ? 'array' : Number.isInteger(v) ? 'integer' : v === null ? 'null' : typeof v)
const isObject = (v) => typeOf(v) === 'object'

export function problemWith(schema, value, name = 'arguments') {
  const type = typeOf(value)
  if (type !== schema.type && !(schema.type === 'number' && type === 'integer')) return `${name} must be of type ${schema.type}`
  if (schema.enum && !schema.enum.includes(value)) return `${name} must be one of ${schema.enum.join(', ')}`
  if (schema.minimum !== undefined && value < schema.minimum) return `${name} must be at least ${schema.minimum}`
  if (schema.maximum !== undefined && value > schema.maximum) return `${name} must be at most ${schema.maximum}`
  if (schema.maxLength !== undefined && value.length > schema.maxLength) return `${name} is longer than ${schema.maxLength} characters`
  if (type === 'array') return value.map((v, i) => problemWith(schema.items, v, `${name}[${i}]`)).find(Boolean) ?? null
  if (type !== 'object') return null
  const missing = (schema.required ?? []).find((key) => !Object.hasOwn(value, key))
  if (missing) return `${missing} is missing`
  for (const [key, v] of Object.entries(value)) {
    if (!Object.hasOwn(schema.properties, key)) return `there is no argument "${printable(key)}"; known: ${Object.keys(schema.properties).join(', ')}`
    const problem = problemWith(schema.properties[key], v, key)
    if (problem) return problem
  }
  return null
}

export function server({ name, version, instructions, tools }) {
  const info = { name, version }
  const capabilities = { tools: {} }
  const listed = tools.map(({ run, ...tool }) => tool)

  async function call(params) {
    const tool = tools.find((t) => t.name === params.name)
    if (!tool) throw Object.assign(new Error(`Unknown tool: ${printable(params.name)}`), { code: BAD_PARAMS })
    const args = params.arguments ?? {}
    const problem = problemWith(tool.inputSchema, args)
    const answer = (text, isError) => ({ content: [{ type: 'text', text: tame(text) }], isError })
    if (problem) return answer(`${problem}.`, true)
    try {
      return answer(await tool.run(args), false)
    } catch (err) {
      if (err instanceof ToolError || err instanceof UsageError || err.code === 'EUNSAFE') return answer(err.message, true)
      throw err
    }
  }

  async function answerTo(method, params, modern) {
    if (method === 'tools/list') return { tools: listed, ...(modern ? FRESH : {}) }
    if (method === 'tools/call') return call(params)
    if (modern && method === 'server/discover') return { supportedVersions: MODERN, capabilities, instructions, ...FRESH }
    if (!modern && method === 'ping') return {}
    if (!modern && method === 'initialize')
      return { protocolVersion: LEGACY.includes(params.protocolVersion) ? params.protocolVersion : LEGACY[0], capabilities, serverInfo: info, instructions }
    throw Object.assign(new Error(`Method not found: ${printable(method)}`), { code: NO_METHOD })
  }

  async function handle(message) {
    if (Array.isArray(message)) {
      const replies = []
      for (const m of message) replies.push(await handle(m))
      const real = replies.filter(Boolean)
      return real.length ? real : null
    }
    const id = isObject(message) && ['string', 'number'].includes(typeof message.id) ? message.id : null
    const fail = (code, text, data) => ({ jsonrpc: '2.0', id, error: { code, message: text, ...(data ? { data } : {}) } })
    if (!isObject(message) || message.jsonrpc !== '2.0') return fail(INVALID_REQUEST, 'Not a JSON-RPC 2.0 message')
    if (typeof message.method !== 'string') return 'result' in message || 'error' in message ? null : fail(INVALID_REQUEST, 'The message has no method')
    if (!('id' in message)) return null
    const params = message.params ?? {}
    if (!isObject(params)) return fail(BAD_PARAMS, 'params must be an object')
    const asked = isObject(params._meta) ? params._meta[`${META}/protocolVersion`] : undefined
    if (asked !== undefined && !MODERN.includes(asked)) return fail(BAD_VERSION, 'Unsupported protocol version', { supported: MODERN, requested: asked })
    const modern = asked !== undefined
    try {
      const result = await answerTo(message.method, params, modern)
      return { jsonrpc: '2.0', id, result: modern ? { resultType: 'complete', ...result, _meta: { [`${META}/serverInfo`]: info } } : result }
    } catch (err) {
      return err.code === NO_METHOD || err.code === BAD_PARAMS ? fail(err.code, err.message) : fail(INTERNAL, `Internal error: ${printable(err.message)}`)
    }
  }
  return handle
}
