import assert from 'node:assert/strict'
import test from 'node:test'
import { rescue } from '../data/rescue.js'

test('八种卡住的情形各有可直接执行的急救步骤，保留只读和止损边界', () => {
  const checks = {
    stuck: [/复现/, /确认根因后/, /回归检查/],
    regression: [/新增故障/, /两条检查/, /保留原修复/],
    verify: [/不修改文件/, /实际运行的版本/, /手动复查/],
    rethink: [/暂停修改/, /推翻原假设/, /没有新证据时停下/],
    startup: [/阻塞启动/, /不要清库/, /访问一个真实入口/],
    trace: [/不修改文件或切换当前分支/, /隔离环境/, /待验证/],
    simplify: [/本轮由你添加/, /归属不明/, /重跑原场景/],
    handoff: [/不修改文件/, /交接摘要/, /已证实的事实与待验证假设/],
  }
  assert.deepEqual(Object.keys(rescue.choices), Object.keys(checks))
  for (const [choice, patterns] of Object.entries(checks)) {
    const [title, hint] = rescue.choices[choice]
    assert.ok(title.trim() && hint.trim())
    const prompt = rescue.build({ choice })
    for (const pattern of patterns) assert.match(prompt, pattern, choice)
    assert.doesNotMatch(prompt, /undefined|null|\[object Object\]|待填写/)
    assert.ok(!prompt.includes(rescue.example.task))
  }
})

test('问题和证据可单独填写，保留原文换行，填入示例不会重复', () => {
  const task = '保存 <note> 后刷新\n新笔记消失了。'
  const extra = '已清空页面缓存。\nGET /notes → 200 []'
  for (const choice of Object.keys(rescue.choices)) {
    const base = rescue.build({ choice })
    const input = Object.freeze({ choice, task: ' ' + task, extra: extra + '\n' })
    const text = rescue.build(input)
    assert.ok(text.endsWith(base))
    for (const part of [task, extra]) assert.equal(text.split(part).length, 2)
    assert.ok(rescue.build({ choice, task }).includes(task))
    assert.ok(rescue.build({ choice, extra }).includes(extra))
    assert.equal(rescue.build({ choice, task: ' ', extra: '\n' }), base)
  }
  assert.ok(Object.hasOwn(rescue.choices, rescue.example.choice))
  const example = rescue.build(rescue.example)
  for (const part of [rescue.example.task, rescue.example.extra]) {
    assert.equal(example.split(part).length, 2)
  }
})

test('无效选项、原型属性及非文本字段回退到首个急救方案', () => {
  const initial = rescue.build({ choice: Object.keys(rescue.choices)[0] })
  for (const value of [undefined, null, true, 42, {}, 'bad', { choice: '__proto__' },
    { choice: 'unknown', task: [], extra: {} }, { choice: 'constructor' },
    { choice: ['verify'], task: false, extra: 123 }]) {
    assert.equal(rescue.build(value), initial)
  }
})
