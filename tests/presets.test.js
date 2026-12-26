import test from 'node:test'
import assert from 'node:assert/strict'
import { presets, presetText, withPreset } from '../data/presets.js'
import { compose, exportRounds, findItem, newRound } from '../library.js'

test('八种独立预设，显式关闭和无效标识不插入内容', () => {
  const instructions = Object.keys(presets).map(id => presetText(id))
  assert.equal(new Set(instructions).size, 8)
  for (const text of instructions) assert.match(text, /本轮明确要求和授权范围/)
  for (const id of [true, 'toString', 'none', ['lean'], '__proto__']) {
    assert.equal(withPreset('只做评审', id, 'lean'), '只做评审')
  }
})

test('继承、覆盖、关闭默认预设，复制和导出每轮只出现一次', () => {
  for (const id of ['mvp', 'single-mvp']) {
    const round = newRound(id)
    const original = compose(round)
    for (const whole of [true, false]) {
      const text = compose(round, whole, 'lean')
      assert.ok(text.endsWith(presetText('lean')))
      assert.equal(text.split('协作偏好').length, 2)
    }
    round.preset = 'review'
    const output = exportRounds(findItem(id), [round], 'lean')
    assert.ok(output.endsWith(presetText('review')))
    assert.ok(!output.includes(presetText('lean')))
    round.preset = 'none'
    assert.equal(compose(round, false, 'lean'), original)
    assert.equal(compose(newRound(id)), original)
  }
})
