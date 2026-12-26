import assert from 'node:assert/strict'
import test from 'node:test'

// Node isolates test files. Select the English catalog before importing the generator.
globalThis.location = { search: '?lang=en' }
const { designBrief, modes, pages, directions, focusAreas } = await import('../design-brief.js')

test('英文版的所有模式、页面、风格、重点与自动文案没有中文残留', () => {
  const noHan = value => assert.doesNotMatch(value, /\p{Script=Han}|\bundefined\b|\[object Object\]/u)
  noHan(JSON.stringify({ modes, pages, directions, focusAreas }))
  for (const mode of Object.keys(modes)) {
    noHan(designBrief({ mode }).text)
    for (const page of Object.keys(pages)) {
      for (const style of Object.keys(directions)) {
        noHan(designBrief({ mode, page, style, focus: Object.keys(focusAreas) }).text)
      }
    }
  }
})

test('英文评审保持只读，切换语言不翻译手写任务和约束', () => {
  const task = '请审查我的首页'
  const constraints = '保留品牌字标'
  const { text, context, notes } = designBrief({
    mode: 'review', page: 'landing', style: 'playful', task, constraints, focus: ['imagery'],
  })
  assert.equal(context, task)
  assert.ok(notes.includes(constraints))
  assert.match(text, /without changing files|do not (?:change|edit|modify) (?:any )?files/i)
  assert.match(text, /evidence/i)
  assert.match(text, /screenshot/i)
  assert.doesNotMatch(text, /1440px|implement the changes/i)
  assert.doesNotMatch(text.replace(task, '').replace(constraints, ''), /\p{Script=Han}/u)
})
