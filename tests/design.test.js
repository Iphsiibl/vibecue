import assert from 'node:assert/strict'
import test from 'node:test'
import {
  designBrief, designDefaults, directions, focusAreas, modes, pages, readDesign,
} from '../design-brief.js'

test('新草稿相互独立。缺失、无效或继承来的选项安全回退', () => {
  const first = designDefaults()
  first.focus.push('spacing')
  const initial = designDefaults()
  assert.deepEqual(initial.focus, [])
  assert.equal(initial.style, 'auto')
  const badInputs = [
    undefined, null, true, 42, '[object Object]', [],
    { mode: 'constructor', style: '__proto__', page: 'toString', focus: 'spacing' },
    { mode: ['review'], style: 1, page: {}, focus: [null, {}, 'invalid'], task: [], constraints: true },
  ]
  for (const value of badInputs) {
    assert.deepEqual(readDesign(value), initial)
    assert.deepEqual(designBrief(value), designBrief(initial))
  }
})

test('建站、美化、精修各有执行目标，都要求核验双端操作与保留原有功能', () => {
  const goals = {
    create: /设计并实现.*网页/,
    improve: /优化现有前端/,
    refine: /上一版.*局部精修/,
  }
  for (const [mode, goal] of Object.entries(goals)) {
    const { text } = designBrief({ mode })
    assert.match(text, goal)
    for (const part of [/保留.*功能/, /1440px/, /390px/, /键盘焦点/, /未测/]) {
      assert.match(text, part, mode)
    }
  }
  assert.match(designBrief({ mode: 'create', task: '  ' }).context, /受众.*主要行动/)
  assert.match(designBrief().context, /截图或入口/)
  assert.match(designBrief({ mode: 'refine' }).text, /保留.*认可/)
})

test('评审以可见证据和可复查建议为交付，不让 Agent 直接改项目', () => {
  const { text } = designBrief({
    mode: 'review', task: '看一下作品集首屏', page: 'portfolio', style: 'editorial', focus: ['hierarchy'],
  })
  assert.match(text, /不修改.*文件/)
  assert.match(text, /可见证据/)
  assert.match(text, /验收/)
  assert.match(text, /截图.*无法确认/)
  assert.doesNotMatch(text, /实现改版|请设计并实现|只实现.*改动|1440px/)
})

test('任务、约束、页面与风格各出现一次，焦点去重，保留用户内容与原输入', () => {
  const task = '书架 · 调整详情页\n标题保留 “The <Book>”'
  const rules = '书籍 ID 不变\nKeep the search shortcut.'
  const input = {
    mode: 'improve', task: '  ' + task + ' ', constraints: '\n' + rules + '  ',
    page: 'reading', style: 'minimal', focus: ['mobile', 'unknown', 'spacing', 'mobile'],
  }
  const before = structuredClone(input)
  const { text, context, notes } = designBrief(input)
  assert.deepEqual(input, before)
  assert.equal(context, task)
  assert.ok(notes.includes(rules))
  for (const part of [task, rules, pages.reading[1], directions.minimal[1],
    focusAreas.spacing[1], focusAreas.mobile[1]]) {
    assert.equal(text.split(part).length, 2, part)
  }
  assert.ok(text.includes(notes))
  assert.ok(!notes.includes(focusAreas.feedback[1]))
  assert.ok(!notes.includes(directions.dark[1]))
  assert.ok(!notes.includes(pages.shop[1]))
})

test('自动方向随建站或改版而变，未选择的预设与空约束不占用上下文', () => {
  const { notes } = designBrief({ mode: 'improve', constraints: '\n  ' })
  const fresh = designBrief({ mode: 'create' }).notes
  assert.notEqual(notes, fresh)
  assert.match(notes, /品牌/)
  assert.match(fresh, /受众/)
  for (const content of [notes, fresh]) {
    assert.doesNotMatch(content, /必须保留：|undefined|\[object Object\]/)
    for (const [, instruction] of Object.values({ ...directions, ...focusAreas })) {
      assert.ok(!content.includes(instruction))
    }
  }
})

test('所有页面与风格都能组成可直接复制的提示词，设计重点有对应的行动建议', () => {
  for (const mode of Object.keys(modes)) {
    for (const [page, [, layout]] of Object.entries(pages)) {
      for (const [style, [, visual]] of Object.entries(directions)) {
        const { text } = designBrief({ mode, page, style, focus: Object.keys(focusAreas) })
        for (const part of [layout, visual, ...Object.values(focusAreas).map(item => item[1])]) {
          assert.ok(part.trim() && text.includes(part), [mode, page, style, part].join(' / '))
        }
        assert.doesNotMatch(text, /\bundefined\b|\[object Object\]|\{\{|\$\{|待填写/)
      }
    }
  }
})
