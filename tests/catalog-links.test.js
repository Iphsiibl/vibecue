import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { flows } from '../data/flows.js'
import { singles } from '../data/singles.js'
import { flows as enFlows } from '../data/flows.en.js'
import { singles as enSingles } from '../data/singles.en.js'
import { compose, exportRounds, finishStep, newRound } from '../library.js'

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8')
const root = 'https://iphsiibl.github.io/vibecue/'
const workflows = ['prompt-lab', 'roadmap', 'bilingual', 'showcase']
const standalone = [
  'name', 'github-start', 'pain-points', 'roadmap', 'diagram', 'navigation', 'checkpoints', 'extract', 'readme-minimal', 'ui-minimal',
  'design-tour', 'business-demo', 'ops-shift', 'support-recovery', 'keyboard', 'data-check',
]
  .map(name => 'single-' + name)

test('both READMEs link to every project lesson in the right language', () => {
  for (const [suffix, query, items] of [
    ['', '', [...flows, ...singles]],
    ['.en', '?lang=en', [...enFlows, ...enSingles]],
  ]) {
    const readme = read('README' + suffix + '.md')
    const catalog = read('docs/prompts' + suffix + '.md')
    for (const id of [...workflows, ...standalone]) {
      const entry = items.find(item => item.id === id)
      assert.ok(entry, id)
      const link = root + query + '#' + id
      assert.ok(readme.includes('(' + link + ')'), link)
      assert.ok(catalog.includes('[' + entry.title + ' ↗](' + link + ')'), id)
    }
  }
})

test('published totals match the actual library, including all steps', () => {
  const steps = flows.reduce((sum, item) => sum + item.steps.length, 0)
  assert.ok(read('README.md').includes(`${flows.length} 套工作流、${steps} 个步骤和 ${singles.length} 条独立提示词`))
  assert.ok(read('README.en.md').includes(`${flows.length} workflows, ${steps} steps, and ${singles.length} standalone prompts`))
  assert.ok(read('index.html').includes(`${flows.length} 套工作流和 ${singles.length} 条独立提示词`))
})

test('each project workflow can be sent one step at a time or exported as a whole', () => {
  for (const id of workflows) {
    const item = flows.find(flow => flow.id === id)
    const round = newRound(id, item.example, 'Only change example files.')
    const whole = compose(round, true)
    assert.equal(whole.split(item.example).length, 2, id)
    let last = -1
    for (const [index, step] of item.steps.entries()) {
      const note = 'Decision ' + index
      round.handoffs[index] = note
      const text = compose(round)
      assert.ok(text.includes(note) && text.endsWith(step.prompt), id)
      if (index) assert.ok(!text.includes('Decision ' + (index - 1)), id)
      assert.ok(!whole.includes(step.tip), id)
      const position = whole.indexOf(step.prompt)
      assert.ok(position > last, id)
      last = position
      finishStep(round)
    }
    const output = exportRounds(item, [round])
    assert.equal(output.match(/^- \[x\]/gm)?.length, item.steps.length)
    assert.ok(output.endsWith(compose(round, true)))
  }
})
