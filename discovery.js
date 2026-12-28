import { $, escapeText, markActivity, projectFor, save, utility } from './common.js'
import { t } from './i18n.js'
import { icon } from './icons.js'
import { activateRound, compose, findItem, newRound } from './library.js'
import { scope } from './data/scope.js'
import { acceptance } from './data/acceptance.js'
import { clearToolExample, hints } from './toolkit.js'

const purposes = {
  design: t('选择参考风格，写清页面目标与视觉要求。', 'Pick a style and specify the page goals.'),
  start: t('从新建、加功能或修 Bug 开始，逐步操作。', 'Choose a goal and start with step one.'),
  projects: t('找回已保存的项目记录和任务。', 'Find saved project records and past tasks.'),
}

// Only offer tools whose default output works without a setup step.
const directTools = new Map([['scope', scope], ['acceptance', acceptance]])

export function copySuggestion(id, task) {
  const tool = directTools.get(id)
  if (tool) return tool.build({ task })
  // A fresh round keeps drafts, previous edits and private notes out of the clipboard.
  return compose(newRound(id, task))
}

export function copyButton(id, title, carry) {
  const label = carry ? t('带上需求复制','Copy with request') : t('复制原文','Copy original')
  const hint = carry ? t('只复制当前需求和模板原文，不含旧草稿。','Copy this request and the original template without saved drafts.')
    : t('复制原始提示词。如需复制修改版，请打开详情。','Copy the original prompt. Open the prompt to copy your edits.')
  return `<button type="button" data-copy="${id}" ${carry ? 'data-include-task' : ''}
    aria-label="${label} · ${escapeText(title)}" title="${hint}">${icon('copy',15)}${label}</button>`
}

export function showPicks(root, hits, carry, picking) {
  root.hidden = !picking && !hits.length
  const direct = id => !!findItem(id)?.prompt || directTools.has(id)
  const detailed = carry || direct(hits[0]?.id)
  root.classList.toggle('task-picks', detailed)
  if (!detailed) {
    root.innerHTML = hits.length ? `<span>${t('试试看','Try this')}</span>` +
      hits.map(({id,title}) => `<a href="#${id}">${title}${icon('arrow',15)}</a>`).join('') : ''
    return
  }
  const heading = picking ? t('选择下方条目，自动填入原话','Pick an entry below to use your request')
    : hits[0]?.score === 0 ? t('没找到对应模板，可以先理清需求','No close match. Try clarifying your idea')
      : carry ? t('用这句话开始','Start with your request') : t('推荐提示词','Suggested prompts')
  root.innerHTML = `<div class="pick-head">
      <h2>${heading}</h2>
      ${carry ? `<button type="button" data-pick aria-pressed="${picking}">${picking ? t('返回搜索结果','Back to results') : t('自己选模板','Choose a template')}</button>` : ''}
    </div>` + (picking ? '' : `<div class="pick-options">
      ${hits.map(({id,title}) => {
        const item = findItem(id)
        const hint = item?.desc || hints[id] || purposes[id]
        return `<div class="pick-option">
          <a href="#${id}">
            <span class="pick-name">${title}${icon('arrow',16)}</span>
            <span class="pick-why">${hint}</span>
          </a>
          ${item?.steps ? caseButton(item) : direct(id) ? copyButton(id, title, carry) : ''}
        </div>`
      }).join('')}
    </div>`)
}

export function caseButton(item) {
  return `<button data-case="${item.id}" aria-label="${t('查看案例 · ', 'View example · ')}${item.title}">${t('查看案例','Example')}</button>`
}

export function startFlow(id, task, notes = '') {
  const project = projectFor(id)
  activateRound(project, newRound(id, task, notes))
  markActivity(id)
  save()
  location.hash = id
}

// Editors own their drafts and previews. Use their input handlers so the
// generated prompt, undo state and language handling follow a regular edit.
function fillEditor(id, task) {
  const fields = {
    design: '#design-task', start: '#first-task', memory: '[data-context=goal]',
    tokens: '#ctx-source', cost: '#cost-task',
  }
  const field = $(fields[id] || (findItem(id) ? '#task' : '#kit-task'))
  if (!field) return
  const fill = () => {
    if (field.id === 'kit-task') clearToolExample(id)
    if (id === 'memory' && field.parentElement.hidden) {
      const doc = $('#ctx-doc')
      doc.value = 'handoff'
      doc.dispatchEvent(new Event('input', {bubbles:true}))
    }
    if (id === 'deploy') {
      const blank = /白屏|blank (?:screen|page)|(?:site|page) (?:is|goes) blank/i.test(task)
      const failure = blank || /失败|报错|异常|无法|缺失|未生效|不显示|看不到|不见了|打不开|跨域|404|error|fail|broken|missing|not (?:showing|loading|working)|does(?:n't| not) (?:load|show)|cors/i.test(task)
      const issue = blank ? 'blank' : /图片|配图|images?/i.test(task) ? 'image' :
        /刷新|refresh|reload/i.test(task) ? 'refresh' : /跨域|cors/i.test(task) ? 'cors' : 'none'
      const symptom = $('#toolkit [data-control=symptom]')
      $('#toolkit [data-option=' + (failure ? 'diagnose' : 'preflight') + ']').click()
      symptom.value = failure ? issue : 'none'
      symptom.dispatchEvent(new Event('change', {bubbles:true}))
    }
    if (id === 'design' && /从零|新建|做一?个|做一?款|build|create|from scratch/i.test(task)) {
      $('#designer [data-mode=create]').click()
    }
    field.value = task
    field.dispatchEvent(new Event('input', {bubbles:true}))
  }
  if (!field.value.trim() || field.value.trim() === task) return fill()
  const dialog = utility(t('保留已有草稿？','Keep your current draft?'), `
    <p>${t('这里已有内容。带入新需求会替换这一栏。','This field already has text. Using the new request will replace it.')}</p>
    <div class="buttons">
      <button class="outline" data-keep>${t('保留原文','Keep draft')}</button>
      <button class="primary" data-replace>${t('带入新需求','Use new request')}</button>
    </div>`)
  dialog.querySelector('[data-keep]').onclick = () => dialog.close()
  dialog.querySelector('[data-replace]').onclick = () => { dialog.close(); fill() }
}

export function startRequest(id, task) {
  if (findItem(id)?.steps) return startFlow(id, task)
  if (id !== 'projects' && id !== 'presets') {
    // The router runs first. Never put the user's request in a URL.
    window.addEventListener('hashchange', () => {
      if (location.hash === '#' + id) fillEditor(id, task)
    }, {once:true})
  }
  location.hash = id
}
