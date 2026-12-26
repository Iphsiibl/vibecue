import test from 'node:test'
import assert from 'node:assert/strict'
import { amount, costPrompt, costReport, estimateCost, readCost, sampleCost } from '../data/cost.js'

test('成本示例区分三档月费和一次性支出，注明虚构价格和真正的超额金额', () => {
  const plan = estimateCost(sampleCost())
  assert.equal(plan.once.total, 4000n)
  assert.deepEqual(plan.months.map(m => m.total), [1200n, 2200n, 4200n])
  assert.deepEqual(plan.months.map(m => m.over), [false, false, true])
  assert.deepEqual(plan.months.map(m => m.main.name), ['VPS', 'VPS', 'API'])
  const report = costReport(plan)
  for (const part of ['虚构', '超预算 12.00', 'USD', '2026-01-01', 'demo.invalid', '1K tokens', '免费额度 100']) {
    assert.ok(report.includes(part))
  }
})

test('费用逐项舍入到分，支持极小单价、分数用量和零预算', () => {
  const plan = estimateCost({ budget:'0', rows:[
    { price:'0.000000000001', free:'1', small:'1', typical:'5000000001', growth:'10000000001' },
    { price:'.02', small:'0', typical:'0.25', growth:'2.5' },
  ] })
  assert.deepEqual(plan.months.map(m => m.total), [0n, 2n, 6n])
  assert.equal(plan.months[0].alert, '达到预算')
  assert.equal(amount(100500n), '1,005.00')
  assert.equal(estimateCost({ rows:[{ price:'1.005', kind:'once' }] }).once.total, 101n)
})

test('未知、负数和无效输入不变成免费项目，也不掩盖已知的超支', () => {
  const plan = estimateCost({ budget:'4', rows:[
    { name:'Mail', price:'', kind:'once' },
    { name:'API', price:'-1', small:'2', typical:'3', growth:'4' },
    { name:'CDN', price:'3', small:'1', typical:'', growth:'2' },
  ] })
  assert.deepEqual(plan.rows[1].invalid, ['price'])
  assert.equal(plan.once.missing, 1)
  assert.deepEqual(plan.months.map(m => m.missing), [1, 2, 1])
  assert.equal(plan.months[0].alert, '待补全')
  assert.equal(plan.months[2].alert, '超预算 2.00')
  assert.match(costReport(plan), /Mail · 一次性 · 待查/)
  const bad = estimateCost({ budget:'NaN', rows:[{ price:'Infinity', free:'-0.1', typical:'0x65' }] })
  assert.equal(bad.invalidBudget, true)
  assert.deepEqual(bad.rows[0].invalid, ['price','free','typical'])
  assert.doesNotMatch(costReport(bad), /Infinity|NaN|0x65/)
})

test('自填数据可恢复，损坏的草稿安全回退。预设只随提示词输出一次', () => {
  const draft = readCost({ rows:[null, { kind:'constructor' }], preset:'__proto__', currency:'<tag>' })
  assert.equal(draft.currency, 'CNY')
  assert.equal(draft.preset, 'default')
  assert.equal(draft.rows[1].kind, 'usage')
  assert.equal(readCost({ rows:[] }).rows.length, 1)
  const original = { ...sampleCost(), preset:'review' }
  assert.deepEqual(readCost(JSON.parse(JSON.stringify(original))), original)
  const plan = estimateCost(original)
  assert.doesNotMatch(costReport(plan), /协作偏好/)
  assert.equal(costPrompt(plan, 'lean').split('严格审查').length, 2)
  assert.match(costPrompt(estimateCost({}), 'lean'), /Token 节约/)
  assert.doesNotMatch(costPrompt(estimateCost({preset:'none'}), 'lean'), /协作偏好/)
})
