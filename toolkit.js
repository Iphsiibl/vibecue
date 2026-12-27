import { english, t } from './i18n.js'
import { $, copy, data, notify, reload, save } from './common.js'
import { icon } from './icons.js'
import { presetPicker } from './preset-picker.js'
import { isPreset, presets, presetText, withPreset } from './data/presets.js'
import { rescue } from './data/rescue.js'
import { enhance } from './data/enhance.js'
import { scope } from './data/scope.js'
import { interview } from './data/interview.js'
import { decision } from './data/decision.js'
import { team } from './data/team.js'
import { polish } from './data/polish.js'
import { audit } from './data/audit.js'
import { acceptance } from './data/acceptance.js'
import { checkpoint } from './data/checkpoint.js'
import { deploy } from './data/deploy.js'
import { clearContext, projectSpace, showContext } from './context-ui.js'
import { clearCost, showCost } from './cost-ui.js'

const tools = {
  rescue: {
    title: t('AI 卡死急救箱', 'AI rescue kit'),
    summary: t('反复修不好？换一种排查思路，找到能验证的下一步。', 'Stuck in a loop? Give your agent a different way to diagnose the problem.'),
    heading: t('卡在哪一步？', 'Where are you stuck?'),
    action: t('开始排查', 'Get unstuck'),
    ...rescue,
  },
  enhance: {
    title: t('提示词增强器', 'Prompt enhancer'),
    summary: t('从一句原始需求出发，补充目标、执行方式和验收条件。', 'Turn a rough request into clear goals, steps, and acceptance checks.'),
    heading: t('想加强哪些方面？', 'What should be clearer?'),
    action: t('增强提示词', 'Improve a prompt'),
    ...enhance,
  },
  scope: {
    title: t('精准修改助手', 'Precision edits'),
    summary: t('写清这次改哪里、哪些地方不能动，以及如何复查。', 'Define what can change, what must stay intact, and how to verify both.'),
    heading: t('给本次修改划定边界', 'Set the limits for this change'),
    action: t('限定修改范围', 'Set edit limits'),
    ...scope,
  },
  presets: {
    title: t('Agent 行为预设', 'Agent presets'),
    summary: t('选好喜欢的协作方式，下一次就不用重复交代。', 'Choose how your agent should work and reuse that preference across tasks.'),
    heading: t('希望 Agent 怎么配合？', 'How should your agent work?'),
    action: t('选择预设', 'Choose a preset'),
    choices: presets,
  },
  interview, decision, team, polish, audit, acceptance, checkpoint, deploy,
  memory: {
    title: t('项目长期记忆','Project memory'),
    summary: t('整理决定、验证和下一步，生成交接记录与项目文档。','Save decisions, checks and next steps as a handoff or project file.'),
  },
  tokens: {
    title: t('Token 优化中心','Token optimizer'),
    summary: t('控制上下文与回复篇幅，合并重复日志。','Control context and reply length, and fold repeated logs.'),
  },
  cost: {
    title: t('开发成本规划','Cost planner'),
    summary: t('估算一次性开销和三种用量下的月费，检查预算。','Estimate upfront and monthly costs against your budget.'),
  },
}

const groups = [
  [t('常用工具','Essentials'), ['rescue','enhance','scope','presets']],
  [t('需求与设计','Planning & design'), ['interview','decision','polish','cost']],
  [t('协作与记忆','Collaboration'), ['memory','tokens','team','checkpoint']],
  [t('检查与交付','Quality & release'), ['audit','acceptance','deploy']],
]
const symbols = {
  interview:'bulb', decision:'steps', polish:'magic', cost:'gauge', memory:'book', tokens:'terminal',
  team:'flow', checkpoint:'save', audit:'search', acceptance:'check', deploy:'rocket',
}

const title = t('开发工具箱', 'Coding toolkit')
const key = 'vibecue.tools.v1.'
const drafts = new Map()
export const isToolPage = page => page === 'tools' || page === 'projects' || Object.hasOwn(tools, page)

function draftFor(id, reset = false) {
  const tool = tools[id]
  const ids = Object.keys(tool.choices)
  let saved = null
  if (!reset) {
    saved = drafts.get(id)
    if (!saved) {
      try { saved = JSON.parse(sessionStorage.getItem(key + id)) } catch { /* Use an empty form. */ }
    }
  }
  // Track the source of each field. Only untouched examples follow the UI language.
  const samples = ['task', 'extra'].filter(field =>
    tool.example && Array.isArray(saved?.samples) && saved.samples.includes(field))
  const text = field => samples.includes(field) ? tool.example[field]
    : typeof saved?.[field] === 'string' ? saved[field] : ''
  return {
    task: text('task'), extra: text('extra'), samples,
    choice: ids.includes(saved?.choice) ? saved.choice : id === 'presets' && isPreset(data.preset) ? data.preset : ids[0],
    selected: Array.isArray(saved?.selected) ? ids.filter(option => saved.selected.includes(option)) : [...(tool.defaults || [])],
    preset: isPreset(saved?.preset) || saved?.preset === 'none' ? saved.preset : 'default',
    ...Object.fromEntries((tool.controls || []).map(({id,options,initial}) =>
      [id, typeof saved?.[id] === 'string' && Object.hasOwn(options,saved[id]) ? saved[id] : initial])),
  }
}

export function clearTools() {
  clearContext()
  clearCost()
  drafts.clear()
  for (const id of Object.keys(tools)) {
    try { sessionStorage.removeItem(key + id) } catch { /* Storage unavailable. */ }
  }
  const root = $('#toolkit')
  if (!root.hidden) showTools(root.dataset.page)
  else root.replaceChildren()
}

function landing() {
  return `<header class="kit-intro"><div><h1>${title}</h1>
      <p>${t('从眼前的问题开始，生成一段可以直接交给编程助手的提示词。', 'Start with the problem at hand. Get a prompt you can give your coding agent.')}</p></div>
      <a href="https://github.com/Iphsiibl/vibecue/blob/main/docs/tools${english ? '.en' : ''}.md" target="_blank" rel="noopener noreferrer">${icon('book',17)}${t('看使用示例', 'View examples')}${icon('upRight',14)}</a></header>
    <div class="kit-filters" role="group" aria-label="${t('按任务筛选','Filter by task')}">
      <button data-group="all" aria-pressed="true">${t('全部工具','All tools')}<small>${Object.keys(tools).length}</small></button>
      ${groups.map(([name],i)=>`<button data-group="${i}" aria-pressed="false">${name}</button>`).join('')}
    </div>
    <div class="kit-grid" data-section="0">${groups[0][1].map(id => {
      const tool = tools[id]
      return `
      <a class="kit-link" href="#${id}">
        <div><h2>${tool.title}</h2><p>${tool.summary}</p>
          <span>${tool.action}${icon('arrow',17)}</span></div>
        <img src="assets/tools/${id}.svg" alt="" width="160" height="144">
      </a>`}).join('')}</div>
    ${groups.slice(1).map(([name,ids],i)=>`<section class="kit-section" data-section="${i + 1}">
      <h2>${name}</h2><div class="kit-grid">${ids.map(id=>`
        <a href="#${id}" class="kit-row"><span class="badge ${['purple','blue','green'][i]}">${icon(symbols[id],21)}</span>
          <div><h3>${tools[id].title}</h3><p>${tools[id].summary}</p></div>${icon('arrow',17)}
        </a>`).join('')}</div>
    </section>`).join('')}
    <p class="kit-info">${t('提示词在本地生成。任务只保留在当前标签页，请先移除日志中的敏感信息。', 'Prompts are built locally. Drafts stay in this tab. Remove sensitive details from logs before pasting.')}</p>`
}

function options(tool) {
  return `<div class="kit-head">
      <h2 id="kit-question">${tool.heading}</h2>
      <small>${tool.defaults ? t('可多选', 'Choose any') : t('单选', 'Choose one')}</small>
    </div>
    <div class="kit-options ${tool.defaults ? 'multiple' : ''}" role="group" aria-labelledby="kit-question">
      ${Object.entries(tool.choices).map(([key,[name,hint]]) => `
        <button data-option="${key}"><span class="kit-check">${icon('check',13)}</span>
          <span><b>${name}</b><small>${hint}</small></span>
        </button>`).join('')}
    </div>`
}

function fields(tool) {
  return `<div class="kit-head"><label for="kit-task">${tool.taskLabel}</label>
      <button id="kit-example">${t('填入示例','Try example')}</button></div>
    <textarea id="kit-task" rows="3" placeholder="${tool.taskHint}"></textarea>
    <div class="kit-head"><label for="kit-extra">${tool.extraLabel}</label>
      <small>${t('选填','Optional')}</small></div>
    <textarea id="kit-extra" rows="2" placeholder="${tool.extraHint}"></textarea>`
}

function fitField(field) {
  if (CSS.supports('field-sizing: content')) return
  field.style.height = 'auto'
  field.style.height = (field.scrollHeight + 2) + 'px'
}

function controls(tool) {
  if (!tool.controls) return ''
  return `<div class="kit-selects">${tool.controls.map(({id,label,options})=>`
    <label class="ctx-select">${label}<select data-control="${id}">
    ${Object.entries(options).map(([key,text])=>`<option value="${key}">${text}</option>`).join('')}
    </select></label>`).join('')}</div>`
}

export function showTools(id) {
  const root = $('#toolkit')
  root.dataset.page = id
  root.onclick = root.oninput = root.onchange = null
  if (id === 'tools') {
    root.innerHTML = landing()
    root.onclick = event => {
      const target = event.target.closest('[data-group]')
      if (!target) return
      const group = target.dataset.group
      for (const btn of root.querySelectorAll('[data-group]')) btn.setAttribute('aria-pressed',btn === target)
      for (const body of root.querySelectorAll('[data-section]')) body.hidden = group !== 'all' && body.dataset.section !== group
    }
    return
  }
  if (id === 'projects') return projectSpace(root)
  if (id === 'memory' || id === 'tokens') return showContext(root,id === 'memory')
  if (id === 'cost') return showCost(root)
  reload()
  const tool = tools[id]
  const styles = id === 'presets'
  let draft = draftFor(id)
  let undo
  let output
  const copyLabel = styles ? t('复制预设', 'Copy preset') : t('复制提示词', 'Copy prompt')
  const copyButton = icon('copy',17) + copyLabel
  root.innerHTML = `
    <a class="kit-back" href="#tools">${icon('back',16)}${title}</a>
    <header class="kit-heading"><h1>${tool.title}</h1><p>${tool.summary}</p></header>
    <div class="kit-columns">
      <div class="kit-form">
        ${styles ? '' : fields(tool)}
        ${options(tool)}
        ${controls(tool)}
        ${styles ? '' : presetPicker('kit-preset', draft.preset)}
        <div class="kit-quick">
          <button class="outline" id="kit-jump">${t('查看预览','Preview')}${icon('down',15)}</button>
          <button class="primary" id="kit-quick-copy">${copyButton}</button>
        </div>
      </div>
      <section class="kit-output" aria-labelledby="kit-result">
        <div class="kit-head">
          <h2 id="kit-result">${icon('terminal',19)}${styles ? t('预设预览', 'Preset preview') : t('提示词预览', 'Prompt preview')}</h2>
          ${styles ? '' : `<button hidden id="kit-undo">${t('撤销','Undo')}</button><button id="kit-reset">${t('重置','Reset')}</button>`}
        </div>
        <div id="kit-preview" tabindex="0" role="region" aria-labelledby="kit-result"></div>
        <footer>
          ${styles ? `<div class="kit-default-state"><span id="kit-status" role="status"></span>
            <button id="kit-disable">${t('取消默认', 'Remove default')}</button></div>` :
            `<p id="kit-length"></p>`}
          <button class="primary" id="kit-copy">${copyButton}</button>
          ${styles ? `<button class="outline" id="kit-default"></button>` : ''}
        </footer>
      </section>
    </div>
    <p class="kit-info">${styles ? t('默认预设适用于本浏览器里的工具、设计助手和提示词详情。可以单次关闭，「复制原文」始终不附带预设。', 'Your browser default applies to tools, web design, and prompt details. You can opt out per task. Copy original always gives you the unchanged template.') :
      t('草稿只保留在当前标签页。复制前请检查日志和个人信息。', 'Drafts stay in this tab. Check for sensitive data before copying.')}</p>`

  const task = $('#kit-task'), extra = $('#kit-extra'), preset = $('#kit-preset')
  const preview = $('#kit-preview')
  function update(sync = false, reveal = false) {
    const previous = output
    if (styles) {
      const current = data.preset
      $('#kit-status').textContent = t('浏览器默认 · ', 'Default · ') + (presets[current]?.[0] || t('无', 'Off'))
      $('#kit-disable').hidden = !current
      $('#kit-default').disabled = current === draft.choice
      $('#kit-default').textContent = current === draft.choice
        ? t('已设为默认', 'Current default') : t('设为浏览器默认', 'Set as browser default')
      output = presetText(draft.choice)
    } else {
      if (sync) {
        task.value = draft.task
        extra.value = draft.extra
        fitField(task)
        fitField(extra)
        preset.value = draft.preset
        for (const el of root.querySelectorAll('[data-control]')) el.value = draft[el.dataset.control]
      }
      const example = $('#kit-example')
      example.hidden = !draft.samples.length && !!(draft.task || draft.extra)
      example.textContent = draft.samples.length ? t('清除示例','Clear example') : t('填入示例','Try example')
      $('#kit-undo').hidden = !undo
      output = withPreset(tool.build(draft), draft.preset, data.preset)
      $('#kit-length').textContent = output.length + t(' 字符 · 复制后粘贴给 AI 编程助手',' characters · Paste into your AI coding assistant.')
    }
    for (const button of root.querySelectorAll('[data-option]')) {
      const key = button.dataset.option
      button.setAttribute('aria-pressed', tool.defaults ? draft.selected.includes(key) : key === draft.choice)
    }
    preview.textContent = output
    // Show the changed sentence in long prompts without moving the form.
    if (reveal && previous && output !== previous && preview.scrollHeight > preview.clientHeight) {
      const before = previous.split('\n')
      const after = output.split('\n')
      const line = after.findIndex((part,i) => part !== before[i])
      const index = line < 0 ? after.length - 1 : line
      const start = index ? after.slice(0,index).join('\n').length + 1 : 0
      const range = document.createRange()
      range.setStart(preview.firstChild,start)
      range.setEnd(preview.firstChild,start + after[index].length)
      preview.scrollTop += range.getBoundingClientRect().top - preview.getBoundingClientRect().top - 32
    }
    drafts.set(id, draft)
    try { sessionStorage.setItem(key + id, JSON.stringify(draft)) } catch { /* In-memory copy is still usable. */ }
  }
  update(true)
  root.oninput = event => {
    if (event.target !== task && event.target !== extra) return
    const field = event.target === task ? 'task' : 'extra'
    draft[field] = event.target.value
    draft.samples = draft.samples.filter(name => name !== field)
    fitField(event.target)
    undo = null
    update()
    preview.scrollTop = 0
  }
  root.onchange = event => {
    const {control} = event.target.dataset
    if (control) {
      draft[control] = event.target.value
      update(false,true)
      return
    }
    if (event.target !== preset) return
    draft.preset = preset.value
    update()
    preview.scrollTop = preview.scrollHeight
  }
  root.onclick = event => {
    const button = event.target.closest('button')
    if (!button) return
    const {option} = button.dataset
    if (option) {
      if (tool.defaults) {
        const current = draft.selected
        draft.selected = current.includes(option) ? current.filter(x => x !== option) : [...current, option]
      } else draft.choice = option
    } else if (button.id === 'kit-copy' || button.id === 'kit-quick-copy') {
      copy(output, t('已复制，请粘贴给 AI 编程助手','Copied. Paste into your AI coding assistant.'))
      return
    } else if (button.id === 'kit-jump') {
      $('.kit-output').scrollIntoView()
      preview.focus({ preventScroll:true })
      return
    } else if (button.id === 'kit-default' || button.id === 'kit-disable') {
      const old = data.preset
      data.preset = button.id === 'kit-disable' ? '' : draft.choice
      if (save()) notify(data.preset ? t('默认预设已更新','Default updated') : t('已取消默认预设','Default removed'))
      else data.preset = old
    } else if (button.id === 'kit-example') {
      undo = draft
      if (draft.samples.length) {
        draft = { ...draft, samples: [] }
        for (const field of undo.samples) draft[field] = ''
      } else draft = { ...draft, ...tool.example, samples: ['task', 'extra'] }
    } else if (button.id === 'kit-reset') {
      undo = draft
      draft = draftFor(id, true)
    } else if (button.id === 'kit-undo' && undo) {
      draft = undo
      undo = null
    } else return
    update(true,!!option)
    if (!option) preview.scrollTop = 0
  }
}
