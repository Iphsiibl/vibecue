import assert from 'node:assert/strict'
import test from 'node:test'
import { flows } from '../data/flows.js'
import { singles } from '../data/singles.js'
import { flows as enFlows } from '../data/flows.en.js'
import { singles as enSingles } from '../data/singles.en.js'

// node --test isolates this file. Choose English before loading any locale-dependent modules.
globalThis.location = { search: '?lang=en', origin: 'https://example.org', pathname: '/vibecue/' }
const { locale, siteLink, categoryLabel } = await import('../i18n.js')
const {
  library, categories, selectItems, compose, editKey, exportRounds, finishStep, newRound,
} = await import('../library.js')
const { createStore } = await import('../storage.js')

function checkEnglish(text, path) {
  assert.equal(typeof text, 'string', path)
  assert.match(text, /[a-z0-9]/i, path)
  assert.doesNotMatch(text, /\p{Script=Han}|\b(?:TODO|TBD|FIXME)\b|\{\{|\$\{/u, path)
}

// Check each field against its source, including nested steps and individual tags.
function checkTranslation(zh, en, path) {
  if (typeof zh === 'string') return checkEnglish(en, path)
  assert.ok(en && typeof en === 'object', path)
  assert.equal(Array.isArray(en), Array.isArray(zh), path)
  assert.deepEqual(Object.keys(en).sort(), Object.keys(zh).sort(), path)
  for (const [key, value] of Object.entries(zh)) {
    const field = path + '.' + key
    if (key === 'id' || key === 'category') assert.equal(en[key], value, field)
    else checkTranslation(value, en[key], field)
  }
}

test('中英文条目顺序、标识、分类、步骤数量和字段一一对应，英文内容无中文残留', () => {
  checkTranslation(flows, enFlows, 'flows')
  checkTranslation(singles, enSingles, 'singles')
  assert.deepEqual(library, [...enFlows, ...enSingles])
  for (const key of categories) checkEnglish(categoryLabel(key), key)
  for (const item of library) {
    assert.equal(new Set(item.tags).size, item.tags.length, item.id)
    const steps = item.steps || [item]
    for (const step of steps) assert.notEqual(step.tip.trim(), step.prompt.trim(), item.id)
    for (const field of ['title', 'prompt']) {
      assert.equal(new Set(steps.map(step => step[field].trim())).size, steps.length, item.id)
    }
  }
})

test('英文分享链接保留部署子路径与条目，切回中文时去掉语言参数', () => {
  assert.equal(locale, 'en')
  assert.equal(siteLink('#mvp'), 'https://example.org/vibecue/?lang=en#mvp')
  assert.equal(siteLink('#mvp', false), 'https://example.org/vibecue/#mvp')
})

test('英文界面可用中英文混合检索，收藏与分类仍按原标识过滤', () => {
  const item = enFlows[0]
  const query = [flows[0].title, item.steps[0].title, categoryLabel(item.category)].join(' ')
  const view = { page: 'saved', query, category: item.category }
  const history = { saved: [item.id], recent: [] }
  assert.deepEqual(selectItems(view, history), [item])
  const other = enFlows.find(flow => flow.category !== item.category)
  assert.deepEqual(selectItems({ ...view, category: other.category }, history), [])
})

test('英文单条和逐步复制省略使用说明，保留本步交接与用户输入的原始语言', () => {
  for (const item of enSingles) assert.equal(compose(newRound(item.id)), item.prompt)
  for (const item of enFlows) {
    const round = newRound(item.id, '  新建书架  ', '  Keep it local.  ')
    for (const [i, step] of item.steps.entries()) {
      round.handoffs[i] = ' Note ' + i
      assert.equal(compose(round), [
        'Task: 新建书架', 'Constraints and acceptance criteria: Keep it local.',
        'Handoff: Note ' + i, step.prompt,
      ].join('\n\n'))
      finishStep(round)
    }
    if (item.id === 'debug') {
      assert.equal(round.index, 3, 'a missing acceptance record keeps step four open')
      assert.match(compose(round,true),/Verify the fix/)
    } else assert.equal(compose(round), compose(round, true))
  }
})

test('旧版中文草稿在英文模式下使用英文原文，保存后两种编辑与共享进度都保留', () => {
  let raw = null
  const storage = { getItem: () => raw, setItem: (_, text) => { raw = text } }
  const open = () => createStore(() => storage, assert.fail)
  const store = open()
  const item = enFlows[0]
  const round = store.projectFor(item.id).rounds[0]
  finishStep(round)
  round.edits[1] = '中文修改'
  assert.equal(compose(round), item.steps[1].prompt)
  assert.equal(editKey, 'editsEn')
  round[editKey] = { 1: 'English edit' }
  assert.ok(store.save())
  const restored = open().projectFor(item.id).rounds[0]
  assert.deepEqual(restored.done, [0])
  assert.equal(restored.index, 1)
  assert.equal(restored.edits[1], '中文修改')
  assert.equal(compose(restored), 'English edit')
  restored[editKey][1] = ' '
  assert.equal(compose(restored), item.steps[1].prompt)
})

test('英文整套复制与多轮导出使用本地化标题、编号、勾选状态和对应语言的编辑', () => {
  const item = enFlows[0]
  const first = newRound(item.id, 'Build a shelf')
  const next = newRound('feature', 'Add favorites')
  finishStep(first)
  first.edits[0] = '中文修改'
  first.editsEn = { 0: 'Define the first release.' }
  next.handoffs[0] = 'The shelf is ready.'
  const full = compose(first, true)
  assert.ok(full.includes(item.title))
  assert.equal(full.split(first.task).length, 2)
  assert.ok(!full.includes(item.steps[0].prompt))
  const numbered = item.steps.map((step, i) =>
    (i + 1) + '. ' + step.title + '\n' + (first.editsEn[i] || step.prompt))
  assert.ok(full.endsWith(numbered.join('\n\n')))
  const markdown = exportRounds(item, [first, next])
  checkEnglish(markdown, 'Markdown')
  const [heading, v1, v2] = markdown.split('\n\n## ')
  assert.equal(heading, '# ' + item.title)
  assert.ok(v1.startsWith('Round 1 · ' + item.title))
  assert.ok(v1.includes('- [x] ' + item.steps[0].title))
  assert.ok(v1.includes('- [ ] ' + item.steps[1].title))
  assert.ok(v1.endsWith(full))
  assert.ok(v2.startsWith('Round 2 · ' + enFlows.find(flow => flow.id === next.template).title))
  assert.ok(v2.includes('Handoff: The shelf is ready.'))
  assert.ok(v2.endsWith(compose(next, true)))
})
