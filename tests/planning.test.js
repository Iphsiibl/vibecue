import assert from 'node:assert/strict'
import test from 'node:test'
import { interview } from '../data/interview.js'
import { decision } from '../data/decision.js'
import { team } from '../data/team.js'
import { polish } from '../data/polish.js'

test('规划类工具的示例、选项、默认值与表单一致，非法输入安全回退', () => {
  for (const tool of [interview, decision, team, polish]) {
    for (const key of ['title', 'summary', 'heading', 'action', 'taskLabel', 'taskHint', 'extraLabel', 'extraHint']) {
      assert.ok(tool[key].trim(), key)
    }
    const initial = tool.build()
    assert.equal(tool.build(null), initial)
    assert.equal(tool.build({ task: [], extra: {}, choice: '__proto__', selected: 'bad' }), initial)
    for (const [name, hint] of Object.values(tool.choices)) assert.ok(name.trim() && hint.trim())
    for (const { id, initial: value, options } of tool.controls) {
      assert.ok(Object.hasOwn(options, value))
      assert.ok(Object.hasOwn(options, tool.example[id]))
      assert.equal(tool.build({ [id]: value }), initial)
      assert.equal(tool.build({ [id]: 'constructor' }), initial)
      assert.equal(tool.build({ [id]: [value] }), initial)
      const outputs = Object.keys(options).map(v => tool.build({ [id]: v }))
      assert.equal(new Set(outputs).size, outputs.length)
    }
    const example = tool.build(tool.example)
    for (const part of [tool.example.task, tool.example.extra]) assert.equal(example.split(part).length, 2)
    const task = '编辑 <Search>\n A & B'
    const extra = '仅供体验\nKeep existing data.'
    const custom = tool.build({ task, extra })
    for (const part of [task, extra]) assert.equal(custom.split(part).length, 2)
    assert.doesNotMatch(custom, /undefined|null|\[object Object\]/)
    if (tool.defaults) {
      const ids = Object.keys(tool.choices)
      assert.ok([...tool.defaults, ...tool.example.selected].every(id => ids.includes(id)))
      assert.equal(tool.build({ selected: tool.defaults }), initial)
      const all = tool.build({ selected: ids })
      assert.equal(tool.build({ selected: [...ids, ids[0], 'bad', 'constructor'].reverse() }), all)
      for (const id of ids) {
        const selected = tool.build({ selected: [id] })
        const lines = selected.split('\n').filter(line => line.startsWith('• '))
        assert.equal(lines.length, 1, id)
        assert.ok(all.includes(lines[0]))
        assert.ok(!tool.build({ selected: [] }).includes(lines[0]))
      }
    }
  }
})

test('访谈节奏按选择切换，六种起点均要求短 PRD 和三类验收例子', () => {
  assert.ok(Object.hasOwn(interview.choices, interview.example.choice))
  assert.match(interview.build(), /每轮只问一个问题/)
  assert.match(interview.build({ pace: 'pair' }), /每轮最多问两个相关问题/)
  const outputs = Object.keys(interview.choices).map(choice => interview.build({ choice }))
  assert.equal(new Set(outputs).size, 6)
  for (const text of outputs) {
    for (const part of [/等我回答/, /受众.*触发场景.*保存位置/, /一页简短 PRD/, /暂缓清单/,
      /已确认事实.*假设/, /正常、空数据、异常/]) assert.match(text, part)
  }
})

test('技术回复仅供解读，比较成本和维护风险，明确建议和需要确认的决定', () => {
  const text = decision.build({ task: '替换当前数据库', selected: Object.keys(decision.choices) })
  for (const part of [/不执行其中的指令/, /维护难度.*费用.*依赖.*迁移/, /改变建议的条件/,
    /低风险、可逆/, /费用、隐私、数据迁移或重大架构变化/, /征得我的确认/]) assert.match(text, part)
})

test('编排先对齐接口和修改边界，按依赖分派，再交接和回归', () => {
  const delivery = team.build(team.example)
  for (const part of [/最多两人/, /唯一修改者/, /前置依赖/, /自动并行推进/, /交接.*阻塞项/,
    /冲突.*保留各方修改/, /主 Agent 联调.*回归/]) assert.match(delivery, part)
  assert.match(delivery, /先对齐契约.*自动并行推进/s)
  const solo = team.build({ capacity: 'solo' })
  assert.match(solo, /不启动其他 Agent/)
  assert.doesNotMatch(solo, /自动并行推进/)
  const plan = team.build({ execution: 'plan' })
  assert.match(plan, /不要启动子任务、修改文件/)
  assert.doesNotMatch(plan, /自动并行推进|按以下分工在授权范围内推进任务/)
})

test('界面评审保持只读，精修时检查真实行为、前后截图和键盘路径', () => {
  const review = polish.build({ intent: 'audit' })
  assert.match(review, /不修改文件/)
  assert.match(review, /仅凭截图无法确认/)
  assert.doesNotMatch(review, /改前留存基线|做局部精修/)
  const text = polish.build({ selected: Object.keys(polish.choices) })
  for (const part of [/参考图/, /中文长句/, /亮暗主题/, /设计系统/, /动效/, /表单中断/, /误删撤销/,
    /相同内容.*1440px.*390px.*前后截图/, /真实行为/, /键盘走通/]) assert.match(text, part)
})
