/*
 * Tests of the colour maths: every notation of one colour reads as the same colour, known contrast ratios of WCAG
 * come out right, and the proposed colour really passes.
 */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { contrast, fromOklch, nearestPassing, over, parseColour, toHex, toOklch } from '../engine/colour.mjs'

const ratio = (a, b) => contrast(parseColour(a), parseColour(b))

test('one colour in every notation', () => {
  for (const c of [
    '#f00',
    '#ff0000',
    '#FF0000FF',
    'red',
    'rgb(255 0 0)',
    'rgb(255, 0, 0)',
    'rgba(100%, 0%, 0%, 1)',
    'hsl(0 100% 50%)',
    'hsl(360deg, 100%, 50%)',
    'hwb(0 0% 0%)',
    'oklch(0.628 0.2577 29.23)',
    'oklab(62.8% 0.2249 0.1258)'
  ])
    assert.equal(toHex(parseColour(c)), '#ff0000', c)
})

test('what is not one fixed colour is null', () => {
  for (const c of ['var(--x)', '#12345', 'currentcolor', 'color-mix(in oklch, red, blue)', 'rgb(from red r g b)', 'rgb(1 2 3 4 5 6)', 'inherit', ''])
    assert.equal(parseColour(c), null, c)
})

test('contrast ratios', () => {
  assert.equal(ratio('black', 'white'), 21)
  assert.equal(ratio('#fff', '#fff'), 1)
  assert.ok(ratio('#767676', '#fff') >= 4.5)
  assert.ok(ratio('#777', '#fff') < 4.5)
  assert.equal(toHex(over(parseColour('rgb(0 0 0 / 50%)'), parseColour('#fff'))), '#808080')
})

test('OKLCH round trip', () => {
  for (const c of ['#0b57d0', '#b3261e', '#808080', '#fafafa']) {
    const { l, c: chroma, h } = toOklch(parseColour(c))
    assert.equal(toHex(fromOklch(l, chroma, h)), c)
  }
})

test('the nearest passing colour passes and keeps a colour that already does', () => {
  for (const [fg, bg] of [
    ['#999', '#fff'],
    ['#93bd20', '#fff'],
    ['#666', '#111'],
    ['#fff', '#11d25d']
  ])
    assert.ok(contrast(parseColour(nearestPassing(parseColour(fg), parseColour(bg), 4.5)), parseColour(bg)) >= 4.5, `${fg} on ${bg}`)
  assert.equal(nearestPassing(parseColour('#111111'), parseColour('#fff'), 4.5), '#111111')
})
