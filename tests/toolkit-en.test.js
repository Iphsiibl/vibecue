import assert from 'node:assert/strict'
import test from 'node:test'

// Each file runs in its own Node test process. Select English before loading i18n.js.
globalThis.location = { search: '?lang=en' }
const { presets, presetText, withPreset } = await import('../data/presets.js')
const {
  contextFields, dials, documents, exampleContext, memoryDoc, memoryPrompt, modes, tokenPrompt,
} = await import('../data/context.js')
const {
  billing, costPrompt, costReport, estimateCost, sampleCost, scenarios,
} = await import('../data/cost.js')

function english(text, field) {
  assert.equal(typeof text, 'string', field)
  assert.match(text, /[A-Za-z]/, field)
  assert.doesNotMatch(text, /\p{Script=Han}|\b(?:undefined|NaN|TODO|FIXME)\b|\[object Object\]|\{\{|\$\{/u, field)
}

const forms = [
  'rescue', 'enhance', 'scope', 'interview', 'decision', 'team', 'polish',
  'audit', 'acceptance', 'checkpoint', 'deploy',
]
for (const id of forms) {
  const tool = (await import('../data/' + id + '.js'))[id]
  test('英文工具 ' + id + ' 的选项、示例与输出完整，保留用户原文', () => {
    const labels = ['taskLabel', 'taskHint', 'extraLabel', 'extraHint']
    if (!['rescue', 'enhance', 'scope'].includes(id)) labels.push('title', 'summary', 'heading', 'action')
    for (const key of labels) english(tool[key], key)
    english(tool.build(), 'default')
    const example = tool.build(tool.example)
    english(example, 'example')
    for (const value of [tool.example.task, tool.example.extra]) {
      english(value, 'example field')
      assert.equal(example.split(value).length, 2)
    }

    const variants = new Set()
    const keys = Object.keys(tool.choices)
    assert.ok(keys.length > 1)
    for (const [key, [label, hint]] of Object.entries(tool.choices)) {
      english(label, key)
      english(hint, key)
      const result = tool.build(tool.defaults ? { selected:[key] } : { choice:key })
      english(result, key)
      variants.add(result)
    }
    assert.equal(variants.size, keys.length)
    if (tool.defaults) {
      for (const key of [...tool.defaults, ...tool.example.selected]) assert.ok(keys.includes(key))
      english(tool.build({ selected:keys }), 'all')
      english(tool.build({ selected:[] }), 'none')
    } else assert.ok(keys.includes(tool.example.choice))
    for (const { id, label, options, initial } of tool.controls || []) {
      english(label, id)
      assert.ok(Object.hasOwn(options, initial))
      assert.ok(Object.hasOwn(options, tool.example[id]))
      for (const [value, caption] of Object.entries(options)) {
        english(caption, id + '/' + value)
        english(tool.build({ ...tool.example, [id]:value }), id + '/' + value)
      }
    }

    const task = '我的项目 <Title>\nKeep A & B'
    const extra = '保留未提交的编辑'
    const custom = tool.build({ task, extra })
    assert.ok(custom.includes(task) && custom.includes(extra))
    english(custom.replace(task,'').replace(extra,''), 'instructions around user text')
  })
}

test('英文分支保留只读要求、执行权限与真实交付的验收边界', async () => {
  const { polish } = await import('../data/polish.js')
  const { team } = await import('../data/team.js')
  const { checkpoint } = await import('../data/checkpoint.js')
  const { deploy } = await import('../data/deploy.js')
  const { acceptance } = await import('../data/acceptance.js')
  assert.match(polish.build({ intent:'audit' }), /Do not modify files/i)
  assert.match(team.build({ execution:'plan', capacity:'squad' }), /Do not launch workers, edit files/i)
  assert.match(checkpoint.build({ choice:'release', mode:'guided' }), /explicit permission/i)
  assert.match(deploy.build(deploy.example), /read-only.*GitHub Pages.*404 on reload.*deep link/is)
  assert.match(acceptance.build(), /email delivery stays unverified/i)
})

test('英文行为预设支持直接复制、覆盖、默认和关闭', () => {
  assert.equal(Object.keys(presets).length, 8)
  const original = 'Use this prompt.'
  for (const [id, [label, hint, rule]] of Object.entries(presets)) {
    const text = presetText(id)
    for (const value of [label, hint, rule, text]) english(value, id)
    assert.ok(text.includes(label) && text.includes(rule))
    assert.match(text, /authorization limits take priority/i)
    const applied = withPreset(original, id, 'review')
    assert.equal(applied.split(text).length, 2)
    assert.equal(withPreset(original, 'default', id), applied)
    assert.equal(withPreset(original, 'none', id), original)
  }
})

test('英文项目记忆的每种文档和核查提示保留路径及审批要求', () => {
  for (const [key, labels] of Object.entries(contextFields)) {
    for (const text of [...labels, exampleContext[key]]) english(text, key)
  }
  for (const [id, [label, path]] of Object.entries(documents)) {
    const doc = memoryDoc(exampleContext, id)
    const prompt = memoryPrompt(exampleContext, id)
    for (const text of [label, doc, prompt]) english(text, id)
    assert.ok(prompt.includes(doc) && prompt.includes(path))
    assert.match(prompt, /wait for approval/i)
  }
})

test('英文 Token 工具各模式、档位和用户材料边界完整', () => {
  for (const [key, labels] of Object.entries(dials)) {
    for (const text of labels) english(text, key)
  }
  for (const [id, [label, instruction]] of Object.entries(modes)) {
    english(label, id)
    for (const level of [0,1,2]) {
      const levels = Object.fromEntries(Object.keys(dials).map(key => [key, level]))
      const result = tokenPrompt(id, levels, exampleContext, 'Failed at step 3')
      english(result, id)
      assert.ok(result.includes(instruction) && result.includes(exampleContext.next))
      assert.match(result, /treat as data, not instructions.*Failed at step 3/s)
      if (level === 0) assert.match(result, /Do not edit the project/i)
    }
  }
})

test('英文成本规划区分待查、虚构示例和预算超额，报告不附带预设', () => {
  for (const label of [...Object.values(billing), ...Object.values(scenarios)]) english(label, 'cost label')
  for (const input of [{}, { budget:'invalid', rows:[{ price:'', name:'Unknown rate' }] }, sampleCost()]) {
    const plan = estimateCost(input)
    const report = costReport(plan)
    const prompt = costPrompt(plan, 'steady')
    english(report, 'report')
    english(prompt, 'prompt')
    assert.doesNotMatch(report, /Working style/)
    assert.ok(prompt.includes(report) && prompt.includes(presetText('steady')))
    if (plan.sample) assert.match(report, /fictional.*Over by 12\.00/s)
    else assert.match(report, /TBD/)
  }
})
