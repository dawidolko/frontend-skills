/*
 * Stack detection, project helpers, profile building, lessons and the marked blocks, on the fixture projects.
 */
import assert from 'node:assert/strict'
import { mkdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { test } from 'node:test'
import { ADAPTERS } from '../adapters/index.mjs'
import { readBlock, removeBlock, upsertBlock } from '../cli/lib/blocks.mjs'
import { loadSkills } from '../cli/lib/catalog.mjs'
import { detectHelpers, fillHelpers, helperLines, mergeHelpers } from '../cli/lib/conventions.mjs'
import { cleanVersion, detectAgents, detectStack } from '../cli/lib/detect.mjs'
import { addLesson, lessonProblem, matchSkills, readLessons } from '../cli/lib/profile.mjs'
import { majorOf } from '../engine/helpers.mjs'
import { copyFixture, tempDir } from './helpers.mjs'

test('cleanVersion', () => {
  assert.equal(cleanVersion('^19.3.1'), '19.3.1')
  assert.equal(cleanVersion('~7.0'), '7.0.0')
  assert.equal(cleanVersion('workspace:*'), null)
  assert.equal(cleanVersion('github:a/b'), null)
})

test('a folder with email templates brings the email skill, a folder with other files does not', () => {
  for (const [file, expected] of [
    ['emails/order.html', true],
    ['src/email-templates/reset.tsx', true],
    ['emails/index.js', false],
    ['mail/order.html', false]
  ]) {
    const root = tempDir()
    mkdirSync(path.dirname(path.join(root, file)), { recursive: true })
    writeFileSync(path.join(root, 'package.json'), '{ "name": "x" }')
    writeFileSync(path.join(root, file), '')
    assert.equal(detectStack(root).stack.includes('email'), expected, file)
  }
})

test('React + Vite project', () => {
  const root = copyFixture('react-vite')
  const d = detectStack(root)
  assert.equal(d.packageManager, 'pnpm')
  assert.equal(d.projects[0].frameworks.react, '19.3.1')
  for (const k of ['web', 'react', 'typescript', 'tailwind', 'vite', 'vitest', 'testing-library', 'tanstack-query']) assert.ok(d.stack.includes(k), k)
  assert.deepEqual(detectAgents(root, ADAPTERS).sort(), ['claude', 'cursor'])
  assert.deepEqual(
    matchSkills(loadSkills(), d.stack).map((s) => s.name),
    [
      'fe-a11y-aria',
      'fe-a11y-carousel-toast',
      'fe-a11y-combobox',
      'fe-a11y-core',
      'fe-a11y-dialog',
      'fe-a11y-forms',
      'fe-a11y-keyboard',
      'fe-a11y-media',
      'fe-a11y-menus',
      'fe-a11y-tables',
      'fe-a11y-tabs-accordion',
      'fe-a11y-testing',
      'fe-a11y-visual',
      'fe-audit',
      'fe-charts',
      'fe-color-system',
      'fe-component',
      'fe-core-web-vitals',
      'fe-css-architecture',
      'fe-css-layout',
      'fe-css-modern',
      'fe-dashboards',
      'fe-data-fetching',
      'fe-data-tables',
      'fe-design-review',
      'fe-design-tokens',
      'fe-fix',
      'fe-fonts',
      'fe-form-ux',
      'fe-forms',
      'fe-html',
      'fe-i18n',
      'fe-icons',
      'fe-images',
      'fe-javascript',
      'fe-learn',
      'fe-lighthouse',
      'fe-microcopy',
      'fe-mobile',
      'fe-motion',
      'fe-navigation',
      'fe-onboarding',
      'fe-page-transitions',
      'fe-perf-budgets',
      'fe-perf-delivery',
      'fe-popovers',
      'fe-react',
      'fe-responsive',
      'fe-review',
      'fe-search-ux',
      'fe-security',
      'fe-seo-metadata',
      'fe-state',
      'fe-structured-data',
      'fe-tailwind',
      'fe-testing',
      'fe-tooling',
      'fe-typescript',
      'fe-typography',
      'fe-ui-craft',
      'fe-ui-states'
    ]
  )
})

test('plain HTML site with no package.json, in a folder named with spaces', () => {
  const root = copyFixture('plain html site')
  const d = detectStack(root)
  assert.equal(d.projects[0].plainHtml, true)
  assert.deepEqual(d.stack, ['web', 'html'])
  assert.equal(d.packageManager, null)
  assert.deepEqual(
    matchSkills(loadSkills(), d.stack).map((s) => s.name),
    [
      'fe-a11y-aria',
      'fe-a11y-carousel-toast',
      'fe-a11y-combobox',
      'fe-a11y-core',
      'fe-a11y-dialog',
      'fe-a11y-forms',
      'fe-a11y-keyboard',
      'fe-a11y-media',
      'fe-a11y-menus',
      'fe-a11y-tables',
      'fe-a11y-tabs-accordion',
      'fe-a11y-testing',
      'fe-a11y-visual',
      'fe-audit',
      'fe-charts',
      'fe-color-system',
      'fe-component',
      'fe-core-web-vitals',
      'fe-css-architecture',
      'fe-css-layout',
      'fe-css-modern',
      'fe-dashboards',
      'fe-data-tables',
      'fe-design-review',
      'fe-design-tokens',
      'fe-fix',
      'fe-fonts',
      'fe-form-ux',
      'fe-forms',
      'fe-html',
      'fe-i18n',
      'fe-icons',
      'fe-images',
      'fe-javascript',
      'fe-learn',
      'fe-lighthouse',
      'fe-microcopy',
      'fe-mobile',
      'fe-motion',
      'fe-navigation',
      'fe-onboarding',
      'fe-page-transitions',
      'fe-perf-budgets',
      'fe-perf-delivery',
      'fe-popovers',
      'fe-responsive',
      'fe-review',
      'fe-search-ux',
      'fe-security',
      'fe-seo-metadata',
      'fe-structured-data',
      'fe-typography',
      'fe-ui-craft',
      'fe-ui-states'
    ]
  )
})

test('pnpm monorepo with Next.js, Astro and Lit packages', () => {
  const root = copyFixture('monorepo')
  const d = detectStack(root)
  assert.deepEqual(d.monorepo, { tool: 'pnpm', packages: ['apps/docs', 'apps/web', 'packages/ui'] })
  assert.deepEqual(
    d.projects.map((p) => p.path),
    ['apps/docs', 'apps/web', 'packages/ui']
  )
  assert.equal(d.projects[1].frameworks.next, '16.4.6')
  for (const k of ['next', 'react', 'astro', 'lit', 'playwright', 'i18n']) assert.ok(d.stack.includes(k), k)
  assert.deepEqual(detectAgents(root, ADAPTERS).sort(), ['gemini', 'kiro'])
})

test('project helpers: rem-calc, icon font, tokens, custom properties', () => {
  const root = copyFixture('scss-helpers')
  const h = detectHelpers(root)
  assert.equal(h['rem-function'].name, 'rem-calc')
  assert.equal(h['rem-function'].file, 'src/styles/_functions.scss')
  assert.equal(h['rem-function'].line, 3)
  assert.deepEqual([h['icon-classes'].tool, h['icon-classes'].prefix, h['icon-classes'].sourceDir], ['fantasticon', 'ico-', 'src/icons'])
  assert.equal(h['design-tokens'].tool, 'style-dictionary')
  assert.deepEqual(h['design-tokens'].files, ['tokens/color.tokens.json'])
  assert.equal(h['custom-properties'].count, 5)
  assert.equal(detectHelpers(copyFixture('react-vite'))['rem-function'], undefined)
  const lines = helperLines(h).join('\n')
  assert.match(lines, /rem-calc\(\)/)
  assert.match(lines, /ico-<name>/)
})

test('helpers a person added survive detection; placeholders fill with fallbacks', () => {
  const merged = mergeHelpers(
    { 'custom-properties': { count: 9 } },
    { 'rem-function': { name: 'to-rem', source: 'person' }, 'icon-sprite': { tool: 'x', source: 'detected' } }
  )
  assert.equal(merged['rem-function'].name, 'to-rem')
  assert.equal(merged['icon-sprite'], undefined)
  assert.equal(fillHelpers('Use {{rem-function.name|your helper}}.', merged), 'Use to-rem.')
  assert.equal(fillHelpers('Use {{rem-function.name|your helper}}.', {}), 'Use your helper.')
})

test('lessons: one line, no secrets, no duplicates', () => {
  const root = copyFixture('react-vite')
  assert.match(lessonProblem('a\nb', 'convention'), /one line/)
  assert.match(lessonProblem('token = ghp_abcdefghijklmnopqrstuvwxyz0123', 'pitfall'), /secret/)
  assert.match(lessonProblem('x', 'opinion'), /kind/)
  assert.deepEqual(addLesson(root, { text: 'Forms use components/Field.tsx.', kind: 'convention', today: '2026-11-11' }), { added: true })
  assert.deepEqual(addLesson(root, { text: 'forms use components/field.tsx.', kind: 'convention', today: '2026-11-11' }), { added: false })
  assert.deepEqual(readLessons(root), [{ date: '2026-11-11', kind: 'convention', text: 'Forms use components/Field.tsx.' }])
})

test('marked blocks: insert, replace, remove leave the rest byte for byte', () => {
  for (const t of ['', 'A', 'A\n', 'A\n\n', '# T\r\n\r\nText\r\n']) {
    const once = upsertBlock(t, 'one')
    const twice = upsertBlock(once, 'two')
    assert.equal(readBlock(twice), 'two')
    assert.equal(twice.split('frontend-skills:start').length, 2)
    assert.equal(removeBlock(twice), t)
    if (t.includes('\r\n')) assert.ok(!/[^\r]\n/.test(twice), 'CRLF kept')
  }
})

test('component libraries, Solid, Qwik and installable apps become stack keys', () => {
  const stackOf = (pkg, files = {}) => {
    const root = tempDir()
    writeFileSync(path.join(root, 'package.json'), JSON.stringify(pkg))
    for (const [name, text] of Object.entries(files)) {
      mkdirSync(path.dirname(path.join(root, name)), { recursive: true })
      writeFileSync(path.join(root, name), text)
    }
    return detectStack(root)
  }
  const shadcn = stackOf(
    { dependencies: { react: '^19.3.1', '@radix-ui/react-dialog': '1', '@base-ui/react': '^1.10.0' } },
    { 'components.json': '{ "$schema": "https://ui.shadcn.com/schema.json" }', 'public/manifest.webmanifest': '{}' }
  )
  for (const key of ['react', 'radix', 'base-ui', 'shadcn', 'pwa']) assert.ok(shadcn.stack.includes(key), key)
  assert.deepEqual(shadcn.projects[0].components.sort(), ['base-ui', 'radix', 'shadcn'])
  assert.ok(stackOf({ dependencies: { vue: '3', 'reka-ui': '2' } }).stack.includes('reka-ui'))
  assert.ok(stackOf({ dependencies: { svelte: '5', 'bits-ui': '2' } }).stack.includes('bits-ui'))
  const solid = stackOf({ dependencies: { 'solid-js': '^2.0.6', '@kobalte/core': '2' }, devDependencies: { 'workbox-build': '7' } })
  assert.equal(solid.projects[0].frameworks.solid, '2.0.6')
  for (const key of ['solid', 'kobalte', 'pwa']) assert.ok(solid.stack.includes(key), key)
  assert.equal(stackOf({ dependencies: { '@builder.io/qwik': '^1.20.5' } }).projects[0].frameworks.qwik, '1.20.5')
  const plain = stackOf({ dependencies: { vue: '3' } }, { 'components.json': '{ "$schema": "https://shadcn-vue.com/schema.json" }' })
  assert.ok(!plain.stack.includes('shadcn'))
})

test('a check learns the framework version of the project that owns the file, with or without a profile', () => {
  const profile = {
    projects: [
      { path: '.', frameworks: { solid: '1.9.0' } },
      { path: 'apps/web', frameworks: { solid: '2.0.6' } }
    ]
  }
  assert.equal(majorOf({ file: 'src/a.tsx', profile }, 'solid'), 1)
  assert.equal(majorOf({ file: 'apps/web/a.tsx', profile }, 'solid'), 2)
  assert.equal(majorOf({ file: 'a.tsx', profile: null }, 'solid'), null)
})
