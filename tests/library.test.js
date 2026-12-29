import assert from 'node:assert/strict'
import test from 'node:test'
import {
  activateRound, compose, exportRounds, findItem, finishStep, library, newRound, selectItems,
} from '../library.js'

const mvp = findItem('mvp')
const feature = findItem('feature')
const single = findItem('single-handoff')

test('再次带入原话，沿用最近编辑的未完轮次、备注、预设和步骤', () => {
  const project = { active:0, rounds:[newRound(mvp.id)] }
  const request = newRound(mvp.id, '给书架加筛选')
  activateRound(project, request)
  assert.equal(project.rounds.length, 1)
  request.notes = '保留排序'
  request.preset = 'beginner'
  finishStep(request)
  request.activity = { time:25, step:1 }
  request.index = 0
  activateRound(project, newRound(mvp.id, request.task, '另一份要求'))
  assert.equal(project.active, 1)
  activateRound(project, newRound(mvp.id, request.task))
  assert.equal(project.active, 0)
  assert.equal(request.index, 1)
  assert.equal(request.notes, '保留排序')
  assert.equal(request.preset, 'beginner')
  while (request.index < mvp.steps.length) finishStep(request)
  activateRound(project, newRound(mvp.id, request.task, request.notes))
  assert.equal(project.active, 2)
  assert.deepEqual(project.rounds[2].done, [])
})

test('单条复制省略空白输入、使用说明和示例，允许覆盖正文', () => {
  const round = newRound(single.id, '   ', '\n')
  round.edits[0] = ' '
  assert.equal(compose(round), single.prompt)
  round.edits[0] = '  只列出待确认项。\n'
  assert.equal(compose(round, true), '只列出待确认项。')
})

test('分步复制只携带当前步骤的编辑和交接，轮次之间互不影响', () => {
  const round = newRound(mvp.id, '  新增书架  ', '本地存储\n')
  round.handoffs[0] = '第一步的备注'
  finishStep(round)
  round.handoffs[1] = ' 书籍按 ID 区分 '
  round.edits[1] = '列出方案。\n暂不写代码。'
  assert.equal(compose(round),
    '本轮任务：新增书架\n\n约束与验收：本地存储\n\n交接摘要：书籍按 ID 区分\n\n列出方案。\n暂不写代码。')
  const fresh = newRound(mvp.id)
  assert.deepEqual(fresh.done, [])
  assert.equal(compose(fresh), mvp.steps[0].prompt)
  finishStep(fresh)
  assert.equal(compose(fresh), mvp.steps[1].prompt)
})

test('整套复制按顺序包含全部步骤、局部修改和交接，任务信息仅出现一次', () => {
  const round = newRound(mvp.id, '整理书架', '保留旧排序')
  finishStep(round)
  round.edits[0] = '限定首版范围'
  round.handoffs[1] = '已有两本同名书'
  const text = compose(round, true)
  for (const value of [round.task, round.notes, round.edits[0], round.handoffs[1]]) {
    assert.equal(text.split(value).length, 2, value)
  }
  assert.ok(!text.includes(mvp.steps[0].prompt))
  let previous = -1
  for (const [i, step] of mvp.steps.entries()) {
    const header = text.indexOf((i + 1) + '. ' + step.title)
    assert.ok(header > previous, step.title)
    previous = text.indexOf(round.edits[i] ?? step.prompt, header)
    assert.ok(previous > header)
  }
})

test('跳步后优先向后推进，跳过完成项，最后回到最早遗漏步骤', () => {
  const round = newRound(mvp.id)
  round.index = 1
  finishStep(round)
  assert.equal(round.index, 2)
  round.index = 1
  finishStep(round)
  assert.deepEqual(round.done, [1])
  round.index = 0
  finishStep(round)
  assert.equal(round.index, 2)
  round.index = mvp.steps.length - 1
  finishStep(round)
  assert.equal(round.index, 2)
  for (let i = 2; i < mvp.steps.length - 1; i++) finishStep(round)
  assert.equal(round.index, mvp.steps.length)
  assert.equal(round.done.length, mvp.steps.length)
})

test('重复完成整套工作流或误操作独立提示词时不写入越界进度', () => {
  const completed = newRound(feature.id)
  for (const _ of feature.steps) finishStep(completed)
  for (const round of [completed, newRound(single.id)]) {
    const before = structuredClone(round)
    finishStep(round)
    assert.deepEqual(round, before)
  }
})

const history = { saved: [single.id, mvp.id, feature.id], recent: [feature.id, single.id] }
function ids(filters = {}) {
  const view = { page: 'library', query: '', category: '全部', ...filters }
  return selectItems(view, history).map(item => item.id)
}

test('检索支持全角、大小写、多个关键词取交集，并结合分类与收藏', () => {
  const query = '  ＭvＰ \t' + mvp.steps[1].title
  assert.deepEqual(ids({ page: 'saved', query, category: mvp.category }), [mvp.id])
  assert.deepEqual(ids({ page: 'recent', query }), [])
  assert.deepEqual(ids({ page: 'saved', query, category: feature.category }), [])
  assert.deepEqual(ids({ query: 'ＭＶＰ 一个不存在的关键词' }), [])
  assert.ok(ids({ query: mvp.steps[0].tip }).includes(mvp.id))
  for (const query of [single.tags[0], single.example, single.prompt]) {
    assert.ok(ids({ query }).includes(single.id))
  }
})

test('按角色代入或 Computer Use 找到整组独立提示词，也能叠加角色名', () => {
  const roles = [
    'single-design-tour', 'single-business-demo', 'single-ops-shift',
    'single-support-recovery', 'single-keyboard', 'single-data-check',
  ]
  for (const query of ['角色代入', '代入角色', 'Role play', 'role-play', 'Computer Use', 'computer-use']) {
    assert.deepEqual(ids({ query }), roles, query)
  }
  assert.deepEqual(ids({ query: 'Computer Use 业务负责人' }), ['single-business-demo'])
  for (const id of roles) {
    const text = compose(newRound(id))
    assert.match(text, /computer-use/)
    assert.match(text, /只记录问题，不改项目/)
    assert.ok(!text.includes(findItem(id).example))
  }
})

test('收藏顺序、最近使用和按名称排序互不污染，未使用条目保留原顺序', () => {
  const original = library.map(item => item.id)
  assert.deepEqual(ids({ page: 'saved' }), history.saved)
  assert.deepEqual(ids({ page: 'recent' }), history.recent)
  assert.deepEqual(ids({ page: 'saved', sort: 'recent' }), [...history.recent, mvp.id])
  assert.deepEqual(ids({ sort: 'recent' }), [
    ...history.recent, ...original.filter(id => !history.recent.includes(id)),
  ])
  const titles = ids({ sort: 'title' }).map(id => findItem(id).title)
  assert.deepEqual(titles, [...titles].sort((a, b) => a.localeCompare(b, 'zh-CN')))
  assert.deepEqual(ids({ query: '\t  ' }), original)
})

test('多轮 Markdown 导出保留原任务、各轮模板、勾选状态和编辑后的内容', () => {
  const first = newRound(mvp.id, '建立书架')
  const second = newRound(feature.id, '新增收藏')
  finishStep(first)
  second.edits[0] = '复用书架的存储逻辑'
  const text = exportRounds(mvp, [first, second])
  const [title, v1, v2] = text.split('\n\n## ')
  assert.equal(title, '# ' + mvp.title)
  assert.ok(v1.startsWith('第 1 轮 · ' + mvp.title))
  assert.ok(v1.includes('- [x] ' + mvp.steps[0].title))
  assert.ok(v1.includes('- [ ] ' + mvp.steps[1].title))
  assert.ok(v1.endsWith(compose(first, true)))
  assert.ok(v2.startsWith('第 2 轮 · ' + feature.title))
  assert.ok(!v2.includes('- [x]'))
  assert.ok(v2.endsWith(compose(second, true)))
  assert.ok(!exportRounds(single, [newRound(single.id)]).includes('- [ ]'))
})
