import assert from 'node:assert/strict'
import test from 'node:test'
import { enhance } from '../data/enhance.js'
import { scope } from '../data/scope.js'

test('增强需求保留只读意图。没有任务时先澄清，再行动', () => {
  const text = enhance.build({ selected: Object.keys(enhance.choices) })
  for (const phrase of [/等我回答/, /只读/, /观察到成功/, /已有实现/, /桌面与手机/, /每步核验/,
    /复用已有结论/, /边界场景/, /日常语言/, /省去需求复述/]) assert.match(text, phrase)
  const minimal = enhance.build({ task: '请分析现状', selected: [] })
  assert.match(minimal, /只读/)
  assert.doesNotMatch(minimal, /等我回答|补充条件|•/)
})

test('精准修改保护已有改动，目标不清或边界冲突时等待确认', () => {
  const text = scope.build({ selected: Object.keys(scope.choices) })
  for (const phrase of [/确认目标前不要改文件/, /未提交/, /冲突.*等我确认/, /调用方/, /其他页面/,
    /原有业务规则/, /数据迁移/, /锁文件/, /无关重构/, /旧路径/, /按文件列出/]) assert.match(text, phrase)
  const minimal = scope.build({ task: '修改标题', selected: [] })
  assert.match(minimal, /保护未提交/)
  assert.doesNotMatch(minimal, /确认目标前|允许范围与保留项|•/)
})

for (const [name, tool] of Object.entries({ enhance, scope })) {
  const ids = Object.keys(tool.choices)
  test(`${name} 仅输出所选规则，顺序稳定，忽略非法选项、原型属性与重复项`, () => {
    assert.equal(ids.length, 8)
    for (const selected of [tool.defaults, tool.example.selected]) {
      assert.ok(selected.length && selected.every(id => ids.includes(id)))
      assert.equal(new Set(selected).size, selected.length)
    }
    const all = tool.build({ selected: ids })
    const lines = all.split('\n').filter(line => line.startsWith('• '))
    assert.equal(new Set(lines).size, ids.length)
    assert.equal(tool.build({ selected: [...ids].reverse() }), all)
    assert.doesNotMatch(all, /undefined|null|\[object Object\]/)
    ids.forEach((id, index) => {
      assert.ok(tool.choices[id].every(label => label.trim()))
      const selected = Object.freeze([id, id, '__proto__', 'constructor', null, ['missing']])
      const single = tool.build({ selected })
      assert.equal(single, tool.build({ selected: [id] }))
      assert.deepEqual(single.split('\n').filter(line => line.startsWith('• ')), [lines[index]])
    })
    const initial = tool.build({ selected: tool.defaults })
    for (const input of [undefined, null, {}, { task: 42, extra: [], selected: 'bad' }]) {
      assert.equal(tool.build(input), initial)
    }
  })

  test(`${name} 只带入一次原始输入，保留换行和特殊字符，空字段不占上下文`, () => {
    const custom = { task: 'Change <Button>\n原样保留 & “Save”', extra: 'Only src/app.js\n验收移动端' }
    for (const input of [custom, tool.example]) {
      const text = tool.build(input)
      for (const part of [input.task, input.extra]) assert.equal(text.split(part).length, 2)
    }
    assert.equal(tool.build({ task: '   ', extra: '\n' }), tool.build())
    assert.ok(tool.build({ extra: custom.extra }).includes(custom.extra))
    assert.ok(!tool.build().includes(tool.example.task))
  })
}
