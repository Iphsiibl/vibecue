import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { flows } from '../data/flows.js'
import { singles } from '../data/singles.js'
import { categories, library } from '../library.js'

function checkText(value, path) {
  assert.equal(typeof value, 'string', `${path} 必须是文本`)
  assert.match(value, /[\p{L}\p{N}]/u, `${path} 缺少有效内容`)
  assert.doesNotMatch(value, /\b(?:TODO|FIXME|TBD)\b|待填写|待补充|\{\{|\$\{|[【\[<]\s*(?:请填写|在此输入|替换为|你的项目)/i,
    `${path} 含未完成标记或模板占位符`)
}

test('所有条目使用可直接放入链接的唯一标识', () => {
  const seen = new Set()
  for (const { id, title } of library) {
    assert.match(id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, `${title} 的 id 无效`)
    assert.ok(!seen.has(id), `重复 id：${id}`)
    seen.add(id)
  }
})

test('每套工作流都有对应的 SVG 插画', () => {
  for (const { id } of flows) {
    const art = readFileSync(new URL(`../assets/flows/${id}.svg`, import.meta.url), 'utf8')
    assert.match(art, /<svg\b[^>]*viewBox="0 0 144 108"/, id)
  }
})

test('工作流和独立提示词都覆盖全部分类', () => {
  const expected = new Set(categories.slice(1))
  for (const items of [flows, singles]) {
    assert.deepEqual(new Set(items.map(item => item.category)), expected)
  }
})

test('每个条目都有标题、描述、任务示例和不重复的标签', () => {
  for (const item of library) {
    for (const field of ['title', 'desc', 'example']) checkText(item[field], `${item.id}.${field}`)
    assert.ok(Array.isArray(item.tags) && item.tags.length > 0, `${item.id} 缺少标签`)
    for (const tag of item.tags) checkText(tag, `${item.id}.tags`)
    assert.equal(new Set(item.tags).size, item.tags.length, `${item.id} 标签重复`)
  }
})

function checkPrompt(item, path) {
  checkText(item.tip, `${path}.tip`)
  checkText(item.prompt, `${path}.prompt`)
  assert.notEqual(item.tip.trim(), item.prompt.trim(), `${path} 使用说明与复制正文相同`)
}

test('每套工作流包含多个可区分、可直接复制的步骤', () => {
  for (const { id, steps } of flows) {
    assert.ok(Array.isArray(steps) && steps.length > 1, `${id} 需要多个步骤`)
    for (const [i, step] of steps.entries()) {
      const path = `${id}.steps[${i}]`
      checkText(step.title, `${path}.title`)
      checkPrompt(step, path)
    }
    for (const field of ['title', 'prompt']) {
      const unique = new Set(steps.map(step => step[field].trim()))
      assert.equal(unique.size, steps.length, `${id} 步骤的 ${field} 重复`)
    }
  }
})

test('独立提示词有使用说明和可直接复制的正文', () => {
  for (const item of singles) checkPrompt(item, item.id)
})
