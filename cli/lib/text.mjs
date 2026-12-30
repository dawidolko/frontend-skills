/*
 * Text on its way to a terminal. A project is untrusted input: a file name, a class, a package version or a recorded
 * path may hold escape sequences that move the cursor, change the title of the window or hide a line.
 * printable: One line of text from the project: white space collapsed, every control character replaced by "?". Call it
 * before a text is cut to a length.
 * say: Prints a line of ours; the last guard, which leaves only line breaks and tabs of the control characters.
 * complain: The same on standard error.
 * json: JSON for agents with the control characters JSON.stringify leaves alone (U+007F to U+009F) escaped, not lost.
 */
const CONTROL = /\p{Cc}/gu
const NOT_LAYOUT = /[^\P{Cc}\n\t]/gu

export const printable = (text) =>
  String(text ?? '')
    .replace(/\s+/g, ' ')
    .replace(CONTROL, '?')

const line = (text) => `${String(text).replace(NOT_LAYOUT, '?')}\n`

export const say = (text) => process.stdout.write(line(text))
export const complain = (text) => process.stderr.write(line(text))
export const json = (value) => JSON.stringify(value).replace(CONTROL, (c) => `\\u${c.charCodeAt(0).toString(16).padStart(4, '0')}`)
