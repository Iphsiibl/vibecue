import { flows } from './data/flows.js'
import { singles } from './data/singles.js'
import { flows as enFlows } from './data/flows.en.js'
import { singles as enSingles } from './data/singles.en.js'
import { t, categoryLabel, locale } from './i18n.js'
import { withPreset } from './data/presets.js'
import { bugContext, bugReport, canAccept, planFrom } from './bug-state.js'
import { reviewInput } from './bug-model.js'
import { localReview } from './data/bug-rules.js'

export const library = t([...flows, ...singles], [...enFlows, ...enSingles])
export const findItem = id => library.find(item => item.id === id)
export const categories = ['全部', '新建项目', '功能迭代', '界面设计', '调试修复', '代码质量', '部署交付']

const normalize = text => text.toLowerCase().normalize('NFKC').replace(/\s+/g, '')
const keywords = new Map()
for (const item of [...flows, ...singles, ...enFlows, ...enSingles]) {
  const text = normalize([
  item.title, item.category, ...item.tags, item.desc, item.example,
  ...(item.steps || [item]).flatMap(step => [step.title, step.tip, step.prompt]),
  ].join(' '))
  keywords.set(item.id, (keywords.get(item.id) || '') + text + normalize(categoryLabel(item.category)))
}

export function selectItems({ page, query, category, sort }, { saved, recent }) {
  const words = query.trim().split(/\s+/).map(normalize)
  const result = library.filter(item =>
    (page === 'library' || (page === 'saved' ? saved : recent).includes(item.id)) &&
    (category === '全部' || item.category === category) &&
    words.every(word => keywords.get(item.id).includes(word))
  )
  if (sort === 'title') return result.sort((a,b) => a.title.localeCompare(b.title, locale))
  const order = sort === 'recent' || page === 'recent' ? recent : page === 'saved' ? saved : null
  const position = id => order.includes(id) ? order.indexOf(id) : Infinity
  return order ? result.sort((a,b) => position(a.id) - position(b.id)) : result
}

export function newRound(template, task = '', notes = '') {
  return { template, task, notes, handoffs: {}, edits: {}, index: 0, done: [] }
}

// Reopening the same request should keep its edits, step and handoffs.
export function activateRound(project, next) {
  const total = findItem(next.template).steps.length
  let existing = -1
  project.rounds.forEach((r, index) => {
    if (r.template !== next.template || r.task !== next.task || r.done.length >= total) return
    if (next.notes && next.notes !== r.notes) return
    if (next.preset && next.preset !== r.preset) return
    if (existing < 0 || (r.activity?.time ?? 0) >= (project.rounds[existing].activity?.time ?? 0)) existing = index
  })
  if (existing !== -1) {
    project.active = existing
    const round = project.rounds[existing]
    const step = round.activity?.step
    if (Number.isInteger(step) && step >= 0 && step < total) round.index = step
    return
  }
  const current = project.rounds[project.active]
  if (JSON.stringify(current) === JSON.stringify(newRound(next.template))) {
    project.rounds[project.active] = next
  } else {
    project.active = project.rounds.push(next) - 1
  }
}

export function finishStep(round) {
  const steps = findItem(round.template)?.steps
  if (!steps?.[round.index]) return
  if (round.template === 'debug' && round.index === steps.length - 1 && !canAccept(round)) return
  if (!round.done.includes(round.index)) round.done.push(round.index)
  const next = steps.findIndex((_, i) => i > round.index && !round.done.includes(i))
  round.index = next >= 0 ? next : steps.findIndex((_, i) => !round.done.includes(i))
  if (round.index < 0) round.index = steps.length
}

// Progress and user context belong to the task. Custom prompt wording belongs to a language.
export const editKey = t('edits', 'editsEn')

export function compose(round, whole = false, defaultPreset = '') {
  const item = findItem(round.template)
  const draftPlan = round.template === 'debug' && round.task.trim() && round.bug && !round.bug.checks.length
    ? planFrom(localReview(reviewInput(round,'').input).checks) : []
  const parts = [
    round.task.trim() && t('本轮任务：', 'Task: ') + round.task.trim(),
    round.notes.trim() && t('约束与验收：', 'Constraints and acceptance criteria: ') + round.notes.trim(),
    bugContext(round, draftPlan),
  ]
  const stepText = (step, i) => [
    round.handoffs[i]?.trim() && t('交接摘要：', 'Handoff: ') + round.handoffs[i].trim(),
    round[editKey]?.[i]?.trim() || step.prompt,
  ].filter(Boolean).join('\n\n')
  if (item.steps && (whole || round.index === item.steps.length)) {
    parts.push(t(
      '请依次执行「' + item.title + '」的以下步骤。每一步沿用已确认的结论，不重复收集上下文。遇到会改变范围的决策、不可逆操作或验证失败时先停下，说明原因并等我确认。只报告实际执行的检查与未验证项。',
      'Follow the steps in “' + item.title + '” in order. Reuse confirmed decisions and avoid gathering the same context twice. Before changing scope or taking an irreversible action, pause and ask me. If verification fails, explain why and wait for confirmation. Report which checks actually ran and what remains unverified.'
    ))
    item.steps.forEach((step, i) => parts.push(`${i + 1}. ${step.title}\n${stepText(step, i)}`))
  } else {
    parts.push(stepText(item.steps?.[round.index] || item, round.index))
  }
  return withPreset(parts.filter(Boolean).join('\n\n'), round.preset, defaultPreset)
}

export function exportRounds(item, rounds, defaultPreset = '') {
  return ['# ' + item.title, ...rounds.map((round, i) => {
    const template = findItem(round.template)
    const progress = template.steps?.map((s, j) => `- [${round.done.includes(j) ? 'x' : ' '}] ${s.title}`).join('\n')
    return [`## ${t('第 ' + (i+1) + ' 轮', 'Round ' + (i+1))} · ${template.title}`, progress, bugReport(round), compose(round, true, defaultPreset)]
      .filter(Boolean).join('\n\n')
  })].join('\n\n')
}
