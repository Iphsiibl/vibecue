import assert from 'node:assert/strict'
import test from 'node:test'
import { createStore, resumeTarget } from '../storage.js'
import { findItem, finishStep, newRound } from '../library.js'

// Tabs share the backing store but keep independent in-memory drafts.
function browser() {
  const items = new Map()
  const storage = {
    getItem: key => items.get(key) ?? null,
    setItem: (key, value) => items.set(key, value),
  }
  const warnings = []
  const tab = () => createStore(() => storage, message => warnings.push(message))
  return { tab, warnings, storage, items }
}

test('浏览空模板、查看旧步骤或切换轮次，不会挤掉最近实际推进的轮次和步骤', () => {
  const { tab } = browser()
  const store = tab()
  const project = store.projectFor('debug')
  const [first] = project.rounds
  assert.equal(resumeTarget(store.data), undefined)
  first.task = '修复重复保存'
  store.markActivity('debug')
  project.active = project.rounds.push(newRound('feature', '增加收藏开关')) - 1
  const second = project.rounds[1]
  finishStep(second)
  store.markActivity('debug')
  const target = resumeTarget(store.data)
  assert.equal(target.id, 'debug')
  assert.equal(target.index, 1)
  assert.equal(target.step, 1)
  second.index = 0
  project.active = 0
  store.remember('debug')
  store.projectFor('mvp').rounds[0].index = 2
  store.remember('mvp')
  store.projectFor('single-mvp').rounds[0].task = '单条草稿'
  store.markActivity('single-mvp')
  store.remember('single-mvp')
  assert.deepEqual(tab().data.recent, ['single-mvp', 'mvp', 'debug'])
  assert.deepEqual(resumeTarget(tab().data), target)
})

test('已完成的任务和清空的草稿让位给上一个有效工作流，清除记录后无残留', () => {
  const { tab } = browser()
  const store = tab()
  const draft = store.projectFor('mvp').rounds[0]
  draft.editsEn = { 0:'Keep the local files' }
  store.markActivity('mvp')
  const current = store.projectFor('feature').rounds[0]
  finishStep(current)
  store.markActivity('feature')
  assert.equal(resumeTarget(store.data).id, 'feature')
  for (let i = 1; i < findItem('feature').steps.length; i++) finishStep(current)
  store.markActivity('feature')
  assert.equal(resumeTarget(store.data).id, 'mvp')
  draft.editsEn[0] = '  '
  store.markActivity('mvp')
  assert.equal(resumeTarget(store.data), undefined)
  draft.handoffs[0] = '修复排序'
  store.markActivity('mvp')
  store.save()
  assert.equal(resumeTarget(tab().data).id, 'mvp')
  store.clearData()
  assert.equal(resumeTarget(tab().data), undefined)
})

test('升级前的旧草稿按原有记录推断顺序，之后仅浏览不会改变顺序', () => {
  const { tab, storage } = browser()
  const recent = newRound('debug', '修复重复保存')
  finishStep(recent)
  storage.setItem('vibecue.local.v1', JSON.stringify({
    saved: [], recent: ['ui', 'debug', 'mvp'],
    work: {
      mvp: { active: 0, rounds: [newRound('mvp','做书架')] },
      debug: { active: 1, rounds: [recent,newRound('feature')] },
      ui: { active: 0, rounds: [newRound('ui')] },
    }
  }))
  const store = tab()
  assert.equal(resumeTarget(store.data).id, 'debug')
  assert.equal(resumeTarget(store.data).index, 0)
  store.remember('mvp')
  const reopened = tab()
  assert.deepEqual(resumeTarget(reopened.data), resumeTarget(store.data))
  reopened.data.work.mvp.rounds[0].notes = '只保存在本机'
  reopened.markActivity('mvp')
  reopened.save()
  assert.equal(resumeTarget(tab().data).id, 'mvp')
})

test('浏览器默认预设与每轮选择分别保存，在其他标签写入收藏后仍保留，清除时一起移除', () => {
  const {tab} = browser()
  const a = tab(), b = tab()
  a.data.preset = 'lean'
  a.projectFor('mvp').rounds[0].preset = 'none'
  assert.ok(a.save())
  b.data.saved.push('debug')
  assert.ok(b.save())
  const restored = tab()
  assert.equal(restored.data.preset, 'lean')
  assert.equal(restored.data.work.mvp.rounds[0].preset, 'none')
  assert.ok(restored.clearData())
  assert.equal(tab().data.preset, '')
})

test('不同页面编辑不同模板时保留两边的正文、使用顺序和收藏变动', () => {
  const { tab, warnings } = browser()
  const a = tab()
  a.data.saved = ['feature']
  assert.ok(a.save())
  const b = tab()
  const first = a.projectFor('mvp').rounds[0]
  const second = b.projectFor('debug').rounds[0]
  first.task = '做一个书架'
  a.data.saved.unshift('mvp')
  assert.ok(a.remember('mvp'))
  second.task = '修复排序'
  b.data.saved = ['debug']
  assert.ok(b.remember('debug'))
  first.notes = '只存本地'
  assert.ok(a.save())
  second.edits[0] = '先复现'
  assert.ok(b.save())
  const { data } = tab()
  assert.deepEqual(data.saved, ['debug', 'mvp'])
  assert.deepEqual(data.recent, ['debug', 'mvp'])
  assert.deepEqual(data.work.mvp.rounds[0], first)
  assert.deepEqual(data.work.debug.rounds[0], second)
  assert.deepEqual(warnings, [])
})

test('同一草稿冲突禁止覆盖，保留本页改动供导出，未编辑的页面打开时能读到新版', () => {
  const { tab, warnings } = browser()
  const a = tab(), b = tab(), c = tab()
  const first = a.projectFor('mvp').rounds[0]
  const second = b.projectFor('mvp').rounds[0]
  first.task = '已保存'
  assert.ok(a.save())
  second.task = '需先导出'
  assert.equal(b.save(), false)
  assert.match(warnings.at(-1), /同一草稿.*导出/)
  assert.equal(b.data.work.mvp.rounds[0].task, '需先导出')
  assert.equal(c.projectFor('mvp').rounds[0].task, '已保存')
})

test('清空后旧标签页无法恢复已删除的记录，即使期间已有新任务', () => {
  const { tab, warnings } = browser()
  const a = tab()
  a.projectFor('mvp').rounds[0].task = '旧任务'
  a.data.saved = ['mvp']
  a.remember('mvp')
  const b = tab()
  assert.ok(b.clearData())
  b.projectFor('debug').rounds[0].task = '新任务'
  assert.ok(b.remember('debug'))
  a.data.work.mvp.rounds[0].task += '仍在编辑'
  assert.equal(a.save(), false)
  assert.match(warnings.at(-1), /清除.*导出/)
  const { data } = tab()
  assert.deepEqual(Object.keys(data.work), ['debug'])
  assert.deepEqual(data.recent, ['debug'])
  assert.deepEqual(data.saved, [])
})

test('显式保存的项目快照在其他页面收藏时保留，冲突时拒绝覆盖，清除后无残留', () => {
  const { tab } = browser()
  const a = tab(), b = tab(), c = tab()
  a.data.records.push({ fields: { project: '书架' }, time: 1 })
  assert.ok(a.save())
  b.data.saved = ['mvp']
  assert.ok(b.save())
  c.data.records.push({ fields: { project: '别的项目' }, time: 2 })
  assert.equal(c.save(),false)
  assert.equal(tab().data.records[0].fields.project, '书架')
  assert.ok(tab().clearData())
  assert.deepEqual(tab().data.records, [])
})

test('浏览器直接清除站点数据后不回写旧快照', () => {
  const { tab, items } = browser()
  const a = tab()
  a.remember('mvp')
  items.clear()
  assert.equal(a.save(), false)
  assert.equal(items.size, 0)
})

test('写入失败保留可导出的草稿，不误报清空成功', () => {
  const { tab, storage, warnings } = browser()
  const a = tab()
  const draft = a.projectFor('mvp').rounds[0]
  draft.task = '已保存'
  assert.ok(a.save())
  storage.setItem = () => { throw new Error('写入受限') }
  draft.task = '未保存'
  assert.equal(a.save(), false)
  assert.equal(a.clearData(), false)
  assert.match(warnings.at(-1), /无法写入/)
  assert.equal(a.data.work.mvp.rounds[0].task, '未保存')
  assert.equal(tab().data.work.mvp.rounds[0].task, '已保存')
})
