import { flows } from './data/flows.js'
import { singles } from './data/singles.js'

export const library = [...flows, ...singles]
export const findItem = id => library.find(item => item.id === id)
export const categories = ['全部', '新建项目', '功能迭代', '界面设计', '调试修复', '代码质量', '部署交付']

const normalize = text => text.toLowerCase().normalize('NFKC').replace(/\s+/g, '')
const keywords = new Map(library.map(item => [item.id, normalize([
  item.title, item.category, ...item.tags, item.desc, item.example,
  ...(item.steps || [item]).flatMap(step => [step.title, step.tip, step.prompt]),
].join(' '))]))

export function selectItems({ page, query, category, sort }, { saved, recent }) {
  const words = query.trim().split(/\s+/).map(normalize)
  const result = library.filter(item =>
    (page === 'library' || (page === 'saved' ? saved : recent).includes(item.id)) &&
    (category === '全部' || item.category === category) &&
    words.every(word => keywords.get(item.id).includes(word))
  )
  if (sort === 'title') return result.sort((a,b) => a.title.localeCompare(b.title, 'zh-CN'))
  const order = sort === 'recent' || page === 'recent' ? recent : page === 'saved' ? saved : null
  const position = id => order.includes(id) ? order.indexOf(id) : Infinity
  return order ? result.sort((a,b) => position(a.id) - position(b.id)) : result
}

export function newRound(template, task = '', notes = '') {
  return { template, task, notes, handoffs: {}, edits: {}, index: 0, done: [] }
}

export function finishStep(round) {
  const steps = findItem(round.template)?.steps
  if (!steps?.[round.index]) return
  if (!round.done.includes(round.index)) round.done.push(round.index)
  const next = steps.findIndex((_, i) => i > round.index && !round.done.includes(i))
  round.index = next >= 0 ? next : steps.findIndex((_, i) => !round.done.includes(i))
  if (round.index < 0) round.index = steps.length
}

export function compose(round, whole = false) {
  const item = findItem(round.template)
  const parts = [
    round.task.trim() && '本轮任务：' + round.task.trim(),
    round.notes.trim() && '约束与验收：' + round.notes.trim(),
  ]
  const stepText = (step, i) => [
    round.handoffs[i]?.trim() && '交接摘要：' + round.handoffs[i].trim(),
    round.edits[i]?.trim() || step.prompt,
  ].filter(Boolean).join('\n\n')
  if (item.steps && (whole || round.index === item.steps.length)) {
    parts.push('请依次执行「' + item.title + '」的以下步骤。每一步沿用已确认的结论，不重复收集上下文。遇到会改变范围的决策、不可逆操作或验证失败时先停下，说明原因并等我确认。只报告实际执行的检查与未验证项。')
    item.steps.forEach((step, i) => parts.push(`${i + 1}. ${step.title}\n${stepText(step, i)}`))
  } else {
    parts.push(stepText(item.steps?.[round.index] || item, round.index))
  }
  return parts.filter(Boolean).join('\n\n')
}

export function exportRounds(item, rounds) {
  return ['# ' + item.title, ...rounds.map((round, i) => {
    const template = findItem(round.template)
    const progress = template.steps?.map((s, j) => `- [${round.done.includes(j) ? 'x' : ' '}] ${s.title}`).join('\n')
    return [`## 第 ${i + 1} 轮 · ${template.title}`, progress, compose(round, true)]
      .filter(Boolean).join('\n\n')
  })].join('\n\n')
}
