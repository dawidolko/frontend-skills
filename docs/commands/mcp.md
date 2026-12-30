# mcp

The same knowledge as tools for an agent: it searches the rules and the design library, explains them, audits the project or a piece of code, measures contrast and makes a design system. The server runs on your machine, reads only, writes nothing and uses no network. It has no dependencies.

## Add it

**Claude Code**

```sh
claude mcp add frontend-skills -- npx -y github:dawidolko/frontend-skills mcp
```

The [plugin](../plugins.md) brings the server along, so you need only one of the two.

**Codex**

```sh
codex mcp add frontend-skills -- npx -y github:dawidolko/frontend-skills mcp
```

**VS Code**

```sh
code --add-mcp '{"name":"frontend-skills","type":"stdio","command":"npx","args":["-y","github:dawidolko/frontend-skills","mcp"]}'
```

**Cursor**, in `.cursor/mcp.json` of the project

```json
{ "mcpServers": { "frontend-skills": { "command": "npx", "args": ["-y", "github:dawidolko/frontend-skills", "mcp"] } } }
```

Any other client that starts a server on standard input and output takes the same command.

## The tools

| Tool | Ask your agent | It gets |
| --- | --- | --- |
| `search` | "which rules are there for dialogs?" | ids and titles of rules, skills, palettes, type pairings, patterns |
| `explain` | "why is that a problem?" | why, fix, examples, WCAG criteria and sources of a rule; the values of a palette |
| `audit` | "check what you changed" | rule ids with the fix and `file:line`, for the project, a folder, changed files, or code that is not saved yet |
| `contrast` | "is this grey readable?" | the ratio and the nearest colour that passes |
| `design` | "make a calm look for a clinic" | a direction with reasons, and the text of `DESIGN.md`, the tokens, the components and the preview |

Every tool is marked as read-only, so a client can run it without asking each time. The agent writes the files; to write a whole design system at once, use [`design`](design.md).

## Which project it reads

The folder the agent starts the server in. Claude Code names the project itself. If your client starts servers somewhere else, add `--cwd <project folder>`. A path outside the project is refused, and in a home folder `audit` answers only for code that is passed to it.

## The protocol

Messages follow the revision 2026-07-28 of the [Model Context Protocol](https://modelcontextprotocol.io/specification/2026-07-28), where each request carries its version. Clients that open with `initialize` (2025-11-25 and older) work too.

<!-- run: mcp --help -->
```text
$ npx github:dawidolko/frontend-skills mcp --help
Usage: frontend-skills mcp [--cwd <project folder>]

An MCP server with five tools that only read: search, explain, audit, contrast, design. Your agent starts it.

  Claude Code   claude mcp add frontend-skills -- npx -y github:dawidolko/frontend-skills mcp
  Codex         codex mcp add frontend-skills -- npx -y github:dawidolko/frontend-skills mcp
  VS Code       code --add-mcp '{"name":"frontend-skills","type":"stdio","command":"npx","args":["-y","github:dawidolko/frontend-skills","mcp"]}'
  Cursor        in .cursor/mcp.json: {"mcpServers":{"frontend-skills":{"command":"npx","args":["-y","github:dawidolko/frontend-skills","mcp"]}}}

The project is the folder the agent starts the server in; --cwd names another one.
```
