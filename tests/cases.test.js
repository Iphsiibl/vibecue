import test from 'node:test'
import assert from 'node:assert/strict'
import { cases } from '../data/cases.js'
import { flows } from '../data/flows.js'
import { flows as enFlows } from '../data/flows.en.js'

for (const [lang, templates] of [['zh', flows], ['en', enFlows]]) {
  test(`${lang} 案例覆盖所有工作流并逐步对应`, () => {
    assert.deepEqual(Object.keys(cases).sort(), templates.map(item => item.id).sort())
    for (const { id, steps } of templates) {
      const example = cases[id][lang]
      assert.ok(example, id)
      assert.equal(example.steps.length, steps.length, id)
      assert.equal(new Set(example.steps).size, steps.length, id)
      const fields = [example.title, example.task, example.keep, ...example.steps, example.check]
      for (const value of fields) {
        assert.equal(typeof value, 'string', id)
        assert.equal(value, value.trim(), id)
        assert.match(value, lang === 'zh' ? /\p{Script=Han}/u : /[a-z]/i, id)
        if (lang === 'en') assert.doesNotMatch(value, /\p{Script=Han}/u, id)
        assert.doesNotMatch(value, /<[^>]+>|\{\{|\b(?:TBD|TODO|FIXME)\b/, id)
      }
    }
  })
}
