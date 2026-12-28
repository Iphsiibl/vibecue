import { t, siteLink } from './i18n.js'
import { $, bookmark, clearData, copy, data, escapeText as esc, markActivity, notify, projectFor, remember, save, utility } from './common.js'
import { compose, editKey, exportRounds, findItem, finishStep, newRound } from './library.js'
import { icon } from './icons.js'
import { clearDesign } from './design.js'
import { presetPicker } from './preset-picker.js'
import { presetText } from './data/presets.js'
import { clearTools } from './toolkit.js'
import { openStart, clearStart } from './start.js'
import { guideBody } from './guide.js'
import { mountBug } from './bug-ui.js'
import { bugFinished } from './bug-checks.js'
import { canAccept, readBug } from './bug-state.js'

const panel = $('#panel')
let bugDesk
function clearBugDesk() {
  bugDesk?.dispose()
  bugDesk = null
}
panel.addEventListener('close', () => { if (!panel.open) clearBugDesk() })
const closeButton = `<button class="quiet locale" data-language aria-label="${t('Switch to English','切换到简体中文')}">${t('EN','中')}</button><button class="quiet" data-action="close" aria-label="${t('关闭','Close')}">${icon('close', 22)}</button>`

function show(type, content) {
  clearBugDesk()
  panel.className = type
  panel.innerHTML = content
  // Start at the title so the first toolbar action doesn't look selected.
  const title = panel.querySelector('#panel-title')
  title.tabIndex = -1
  title.autofocus = true
  if (!panel.open) panel.showModal()
  panel.scrollTop = 0
  panel.querySelector('[data-action=close]').onclick = () => panel.close()
}

export function openFirst() {
  openStart(show, closeButton)
}

export function openGuide() {
  show('guide', `<header class="panel-top">
      <h2 id="panel-title">${t('使用指南','Guide')}</h2>${closeButton}
    </header>
    ${guideBody()}`)
  panel.onclick = null
  panel.oninput = null
  panel.onchange = null
  $('#clear-data').onclick = () => {
    const dialog = utility(t('清除所有本地记录？', 'Clear all local data?'), `<p>${t('将清除本浏览器中的收藏、历史、工作流、预设、项目快照及当前标签页的草稿。此操作无法撤销。','This clears bookmarks, history, workflows, presets, and project snapshots in this browser, plus drafts in this tab. You cannot undo this.')}</p>
      <div class="buttons"><button class="outline" id="cancel">${t('取消','Cancel')}</button><button class="primary" id="confirm">${t('确认清除','Clear data')}</button></div>`)
    $('#cancel').onclick = () => dialog.close()
    $('#confirm').onclick = () => {
      if (!clearData()) return
      clearStart()
      clearDesign()
      clearTools()
      $('#clear').click()
      dialog.close()
      panel.close()
      notify(t('已清除本地记录', 'Local data cleared'))
    }
  }
}

function roundName(round, i) {
  const task = Array.from(round.task.trim().replace(/\s+/g,' '))
  const label = task.length ? task.slice(0,40).join('') + (task.length > 40 ? '…' : '') : findItem(round.template).title
  return t(`第 ${i+1} 轮`, `Round ${i+1}`) + ' · ' + label
}

const stepNumber = index => String(index + 1).padStart(2, '0')

function stepMenu(project, round, template) {
  const rounds = project.rounds.map((r,i) =>
    `<option value="${i}" ${i === project.active ? 'selected' : ''}>${esc(roundName(r,i))}</option>`).join('')
  const list = template.steps.map((s,i) => {
    const done = round.done.includes(i)
    const name = t(`第 ${i+1} 步，`, `Step ${i+1}, `) + s.title + (done ? t('，已完成', ', completed') : '')
    return `<button data-step="${i}" aria-label="${esc(name)}" ${i === round.index ? 'aria-current="step"' : ''}>
      <span class="${done ? 'checked' : ''}">${done ? icon('check',16) : stepNumber(i)}</span>${s.title}</button>`
  }).join('')
  return `<aside>
    <select id="rounds" aria-label="${t('切换任务轮次','Switch rounds')}">${rounds}</select>
    <div class="step-caption">${t('工作流步骤','Steps')} <span>${round.done.length} / ${template.steps.length}</span></div>
    <div class="step-menu">${list}</div>
    <div class="side-actions">
      <button data-action="iteration">${icon('plus',17)}${t('追加需求','Follow-up')}</button>
      <button data-action="fresh">${icon('flow',17)}${t('新建任务','New task')}</button>
    </div>
  </aside>`
}

function lengthLabel(round) {
  const length = compose(round, false, data.preset).length
  return t(`复制时包含已填信息 · ${length} 字符`, `Includes your inputs · ${length} characters`)
}

function paragraphs(text) {
  return text.trim().split(/\n+/).map(line => `<p>${esc(line)}</p>`).join('')
}

function roundPicker(round) {
  return presetPicker('round-preset', round.preset) +
    `<p id="round-instruction">${esc(presetText(round.preset, data.preset))}</p>`
}

function editor(round, step, flow) {
  const index = round.index
  const debugging = round.template === 'debug'
  const changed = round[editKey]?.[index] != null
  const prompt = round[editKey]?.[index] ?? step.prompt
  const extra = !!(round.notes || round.handoffs[index])
  return `<section class="editor${debugging ? ' bug-editor' : ''}">
      ${flow ? `<h3><span class="step-number">${stepNumber(index)}</span> ${step.title}</h3>` : ''}
      <div class="tip">${icon('bulb',17)}<p>${step.tip}</p></div>
      <div class="field-head"><label for="task">${debugging ? t('遇到了什么问题？','What went wrong?') : t('想让 AI 做什么？','What should the AI do?') + ' <small>' + t('选填','Optional') + '</small>'}</label>
        <button data-action="example" ${round.task ? 'hidden' : ''}>${t('填入示例','Try example')}</button>
      </div>
      <textarea id="task" rows="1" placeholder="${debugging ? t('例如，刷新后刚收藏的书不见了','For example, favorites disappear on refresh') : t('描述你想做的事，以及怎样算完成…','Describe your goal and how to verify it…')}">${esc(round.task)}</textarea>
      <details ${extra && !debugging ? 'open' : ''}>
        <summary>${icon('down',15)} ${debugging ? t('约束与本步补充','Constraints and step notes') + (extra ? t(' · 已填写',' · Added') : '') : flow ? t('哪些不能改？上一步确认了什么？','What must stay the same? What’s settled?') : t('哪些不能改？怎么检查结果？','What should stay the same? How can I check?')}</summary>
        <label for="notes">${t('要保留的功能和检查方法','What to keep and how to check it')}</label>
        <textarea id="notes" rows="2" placeholder="${t('哪些行为必须保留？用什么例子验收？','What must keep working? Give one way to verify it.')}">${esc(round.notes)}</textarea>
        ${flow ? `<label for="handoff">${t('只在这一步补充的信息','Extra context for this step only')}</label>
        <textarea id="handoff" rows="2" placeholder="${t('换对话时，只贴关键决定、文件路径、实测结果和未完成项。','When switching chats, include key decisions, paths, test results, and unfinished work.')}">${esc(round.handoffs[index] || '')}</textarea>` : ''}
      </details>
      ${debugging ? `<div class="bug-desk"></div>
        <details class="bug-prompt"><summary>${icon('down',15)}${t('查看和编辑本步提示词','View and edit the step prompt')}</summary>` : ''}
      <div class="field-head prompt-head"><h3 id="prompt-title">${t('提示词正文','Prompt')}</h3>
        <button data-action="restore" ${changed ? '' : 'hidden'}>${t('恢复原文','Restore original')}</button>
        <button data-action="preview">${t('预览全文','Preview')}</button>
        <button data-action="edit" aria-expanded="false" aria-controls="body-text">${icon('edit',15)}${t('编辑','Edit')}</button>
      </div>
      <div id="reading" aria-labelledby="prompt-title">${paragraphs(prompt.trim() || step.prompt)}</div>
      <textarea hidden aria-labelledby="prompt-title" id="body-text" class="body-text" rows="7" spellcheck="false" placeholder="${t('留空将使用原文','Leave blank to use the original prompt')}">${esc(prompt)}</textarea>
      ${roundPicker(round)}
      ${debugging ? '</details>' : ''}
      <div class="meta">${t('仅保存在此浏览器','Saved in this browser')}<span id="length">${lengthLabel(round)}</span></div>
    </section>`
}

function completed(round, template) {
  if (template.id === 'debug') return `<section class="finished">${bugFinished(round)}</section>`
  return `<section class="finished">
      ${icon('check',28)}
      <h3>${t(`本轮 ${template.steps.length} 个步骤已完成`, `All ${template.steps.length} steps complete`)}</h3>
      <p>${esc(round.task || template.title)}</p>
      <p>${t('保留这轮进度，接着描述想新增的行为和验收方式。','Keep your progress and describe the next feature and how to verify it.')}</p>
      <button class="primary" data-action="iteration">${icon('plus')}${t('追加需求','Follow-up')}</button>
      ${roundPicker(round)}
    </section>`
}

function startRound(item, project, round, iteration, refresh) {
  const dialog = utility(iteration ? t('追加新需求', 'Add a feature request') : t('新建任务', 'New task'), `
    <p>${iteration ? t('保留当前记录，使用「现有项目新增功能」工作流开启下一轮。', 'Keep this round and start the next one with the feature workflow.') : t('使用原工作流重新开始，旧任务仍可在轮次菜单中查看。', 'Start fresh with the original workflow. Your previous rounds will stay available.')}</p>
    <form>
      <label for="new-task">${iteration ? t('新增需求与验收例子', 'New behavior and acceptance example') : t('本轮任务', 'Task')}</label>
      <textarea id="new-task" rows="4" required placeholder="${iteration ? t('例如：给书架增加「只看收藏」开关，保留已有排序。打开开关后，搜索结果只包含已收藏的书。', 'Add a Favorites only filter. Preserve the sort order and limit search results to favorites when enabled.') : esc(item.example)}"></textarea>
      ${iteration ? `<label for="baseline">${t('沿用的上下文','Carry over')} <small>${t('可修改','Editable')}</small></label>
      <textarea id="baseline" rows="2" placeholder="${t('需要保留的行为与验收条件','Behaviors and criteria to preserve')}">${esc(round.notes)}</textarea>
      <label for="previous">${t('首步交接','Handoff')} <small>${t('核对上一轮的实际结果','Check what was verified')}</small></label>
      <textarea id="previous" rows="2" placeholder="${t('关键决定、已验证结果或遗留问题','Key decisions, verified results, or open issues')}">${esc(round.task && t('上轮目标：', 'Previous goal: ') + round.task)}</textarea>` : ''}
      <div class="buttons"><button class="primary" type="submit">${t(`开始第 ${project.rounds.length + 1} 轮`, `Start round ${project.rounds.length + 1}`)} ${icon('arrow',17)}</button></div>
    </form>`)
  const field = $('#new-task')
  field.focus()
  dialog.querySelector('form').onsubmit = event => {
    event.preventDefault()
    if (!field.value.trim()) { field.focus(); return }
    const next = newRound(iteration ? 'feature' : item.id, field.value.trim(), $('#baseline')?.value.trim())
    if (iteration && round.preset) next.preset = round.preset
    if (iteration) next.handoffs[0] = $('#previous').value.trim()
    project.active = project.rounds.push(next) - 1
    markActivity(item.id)
    dialog.close()
    refresh()
  }
}

function download(item, project) {
  const link = document.createElement('a')
  link.download = 'VibeCue-' + item.id + '.md'
  link.href = URL.createObjectURL(new Blob([exportRounds(item,project.rounds,data.preset)], { type: 'text/markdown;charset=utf-8' }))
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 10000)
}

export function openWorkspace(item) {
  const project = projectFor(item.id)
  const flow = !!item.steps
  let undoStep
  function refresh() {
    const round = project.rounds[project.active]
    if (round !== undoStep?.round) undoStep = null
    const template = findItem(round.template)
    const step = flow ? template.steps[round.index] : template
    const debug = template.id === 'debug'
    if (debug && round.task.trim()) round.bug ??= readBug()
    const needsVerification = () => debug && round.index === 3 && !canAccept(round)
    const remaining = flow && template.steps.length - round.done.length
    remember(item.id)
    show(flow ? 'workflow' : 'single', `<header class="panel-top">
        <div class="panel-name"><h2 id="panel-title">${item.title}</h2>
          ${item === template ? '' : `<p>${t('当前工作流 · ', 'Workflow · ') + template.title}</p>`}</div>
        ${bookmark(item)}
        <button class="quiet" aria-label="${t('分享模板链接','Share template')}" title="${t('分享模板链接，不含填写内容','Copy template link without your inputs')}" data-action="link">${icon('share',19)}</button>
        <button class="quiet" aria-label="${t('导出 Markdown','Export Markdown')}" title="${t('导出全部轮次 Markdown','Export all rounds as Markdown')}" data-action="download">${icon('save',19)}</button>
        ${closeButton}
      </header>
      <div class="work-area">
        ${flow ? stepMenu(project, round, template) : ''}
        ${step ? editor(round, step, flow) : completed(round, template)}
      </div>
      <div id="after-copy" role="status" hidden></div>
      <footer class="panel-foot">
        ${flow ? `<button class="text-btn" data-action="all">${icon('copy',16)}${t('复制整套','Copy all')}</button>` : `<button class="text-btn" data-action="reset">${t('重置内容','Reset')}</button>`}
        ${flow && step ? `<button class="outline" data-action="next">${remaining === 0 ? t('查看总结', 'Summary') : remaining === 1 && !round.done.includes(round.index) ? t('完成本轮', 'Finish round') : t('完成并继续', 'Mark done')} ${icon('arrow',16)}</button>` : ''}
        ${step ? `<button class="primary" data-action="copy">${icon('copy',17)}${flow ? t('复制当前步骤', 'Copy step') : t('复制提示词', 'Copy prompt')}</button>` :
          `<button class="outline" data-action="download">${icon('save',17)}${t('导出记录','Export')}</button>`}
      </footer>`)
    if (undoStep) {
      const heading = panel.querySelector('.editor h3, .finished h3')
      heading.insertAdjacentHTML('afterend',`<button class="undo-step" data-action="undo-step">${t('撤销完成','Undo')}</button>`)
    }
    panel.querySelector('[aria-current=step]')?.scrollIntoView({block:'nearest',inline:'nearest'})

    const status = $('#after-copy')
    if (debug && step) {
      const next = $('[data-action=next]')
      let count = round.done.length
      function updateAction() {
        next.textContent = needsVerification() ? t('检查验收','Check results')
          : count === 4 ? t('查看总结','Summary')
          : count === 3 && !round.done.includes(round.index) ? t('完成本轮','Finish round')
          : t('下一步','Next')
      }
      updateAction()
      function updateProgress() {
        if (count !== round.done.length) {
          undoStep = null
          panel.querySelector('.undo-step')?.remove()
          panel.querySelector('aside').outerHTML = stepMenu(project,round,template)
          count = round.done.length
        }
        updateAction()
      }
      bugDesk = mountBug($('.bug-desk'),round,()=>{
        status.hidden = true
        updateProgress()
        $('#length').textContent = lengthLabel(round)
        markActivity(item.id)
        save()
      },()=>{undoStep = null; refresh()},updateProgress)
    }
    function copyPrompt(whole) {
      copy(compose(round,whole,data.preset), '', () => {
        const copied = t('已复制。请粘贴到你的 AI 编程助手中并发送。','Copied. Paste the prompt into your AI coding assistant and send it.')
        const next = !whole && panel.querySelector('[data-action=next]')?.textContent.trim()
        status.textContent = debug && !whole ? copied + t('收到回复后可点「分析回复」。', ' Use Review reply when your assistant responds.') : next
          ? copied + t(`确认结果后，点击「${next}」。`, ` Check the result, then select ${next}.`)
          : copied
        status.hidden = false
        return false
      })
    }

    panel.onchange = event => {
      if (event.target.id === 'rounds') {
        project.active = Number(event.target.value)
        refresh()
      }
    }
    panel.oninput = event => {
      const {id, value} = event.target
      if (id === 'rounds') return
      status.hidden = true
      if (id === 'round-preset') {
        round.preset = value
        $('#round-instruction').textContent = presetText(value, data.preset)
      }
      if (id === 'task') {
        round.task = value
        if (flow) $('#rounds').selectedOptions[0].textContent = roundName(round,project.active)
        $('[data-action=example]').hidden = !!value
      }
      if (id === 'notes') round.notes = value
      if (id === 'task' || id === 'notes') bugDesk?.onContextChange()
      if (id === 'handoff') round.handoffs[round.index] = value
      if (id === 'body-text') {
        round[editKey] ??= {}
        round[editKey][round.index] = value
        $('[data-action=restore]').hidden = false
      }
      if ($('#length')) $('#length').textContent = lengthLabel(round)
      markActivity(item.id)
      save()
    }
    panel.onclick = event => {
      const button = event.target.closest('button')
      if (!button) return
      const { step: index, action } = button.dataset
      if (index !== undefined) {
        undoStep = null
        round.index = Number(index)
        refresh()
        return
      }
      switch (action) {
        case 'copy': copyPrompt(false); break
        case 'all': copyPrompt(true); break
        case 'preview': {
          const dialog = utility(t('即将复制的完整内容','Full prompt to copy'),
            `<div class="full-preview" tabindex="0">${esc(compose(round,false,data.preset))}</div>
            <div class="buttons"><button id="back-to-edit" class="text-btn">${t('返回编辑','Back to edit')}</button>
            <button id="copy-preview" class="primary">${icon('copy',16)}${t('复制全文','Copy prompt')}</button></div>`)
          $('#back-to-edit').onclick = () => dialog.close()
          $('#copy-preview').onclick = () => { dialog.close(); copyPrompt(false) }
          break
        }
        case 'download': download(item,project); break
        case 'link': copy(siteLink('#' + template.id), t('模板链接已复制，不含个人内容', 'Template link copied without your inputs')); break
        case 'example':
          $('#task').value = template.example
          $('#task').dispatchEvent(new Event('input', {bubbles:true}))
          $('#task').focus()
          break
        case 'edit': {
          const body = $('#body-text')
          const reading = $('#reading')
          const editing = body.hidden
          body.hidden = !editing
          reading.hidden = editing
          button.setAttribute('aria-expanded', editing)
          button.innerHTML = editing ? icon('check',16) + t('完成编辑','Done') : icon('edit',15) + t('编辑','Edit')
          if (editing) body.focus({ preventScroll:true })
          else reading.innerHTML = paragraphs(body.value.trim() || step.prompt)
          $('.prompt-head').scrollIntoView({ block: 'nearest' })
          break
        }
        case 'restore':
          delete round[editKey]?.[round.index]
          markActivity(item.id)
          refresh()
          break
        case 'next':
          if (debug && !round.task.trim()) {
            status.textContent = t('先写下故障现象，例如「刷新后收藏消失」。','Describe the issue first, e.g. “Favorites disappear after refresh.”')
            status.hidden = false
            $('#task').focus()
            break
          }
          if (needsVerification()) {
            status.textContent = bugDesk.requireChecks()
            status.hidden = false
            break
          }
          undoStep = {round, done: [...round.done], index: round.index}
          finishStep(round)
          markActivity(item.id)
          refresh()
          break
        case 'undo-step':
          round.done = undoStep.done
          round.index = undoStep.index
          undoStep = null
          markActivity(item.id)
          refresh()
          break
        case 'iteration': case 'fresh':
          startRound(item,project,round,action === 'iteration',refresh)
          break
        case 'reset': {
          const dialog = utility(t('重置这条提示词？', 'Reset this prompt?'), `<p>${t('将移除本条的任务、约束和中英文自定义正文。','The task, constraints, and prompt edits in both languages will be removed.')}</p><div class="buttons"><button class="primary" id="reset-one">${t('确认重置','Reset prompt')}</button></div>`)
          $('#reset-one').onclick = () => {
            project.rounds[0] = newRound(item.id)
            dialog.close()
            refresh()
          }
        }
      }
    }
  }
  refresh()
}
