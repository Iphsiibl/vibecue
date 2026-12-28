import { t } from './i18n.js'
import { escapeText as esc } from './common.js'
import { icon } from './icons.js'
import { localReview } from './data/bug-rules.js'
import { archiveCheck, planFrom, readBug, reopenBug, verdict } from './bug-state.js'
import { reviewInput } from './bug-model.js'
import { mountReview } from './bug-review.js'
import { mountChecks, confirmAction } from './bug-checks.js'
import { mountBugDemo } from './bug-demo.js'

const tabs = [
  ['clues','bulb',t('补充线索','Details')],
  ['review','terminal',t('分析回复','Review reply')],
  ['verify','check',t('实际验收','Verify')],
]

export function mountBug(root,round,save,refresh,updateProgress) {
  const find = selector => root.querySelector(selector)
  const state = round.bug ?? readBug()
  root.innerHTML = `<div class="bug-tabs" role="group" aria-label="${t('排查工具','Debugging tools')}">
      ${tabs.map(([id,glyph,name])=>`<button type="button" data-bug-tab="${id}" aria-controls="bug-${id}">${icon(glyph,16)}${name}${id==='verify'?'<span></span>':''}</button>`).join('')}
    </div>
    <div id="bug-clues" hidden></div>
    <div id="bug-review" hidden></div>
    <div id="bug-verify" hidden>
      <details id="bug-demo"><summary>${icon('down',15)} ${t('用同名书练习验收 · 不影响本轮记录','Practice with two books · separate from your results')}</summary><div></div></details>
      <div id="bug-checks"></div>
    </div>`
  const badge = find('[data-bug-tab=verify] span')
  const demo = find('#bug-demo')
  demo.ontoggle = () => {
    const content = demo.querySelector('div')
    if (demo.open && !content.childElementCount) mountBugDemo(content)
  }
  const local = () => localReview(reviewInput(round,'').input)
  const updateBadge = () => { badge.textContent = state.checks.filter(c=>c.status==='pass').length + '/3' }
  const commit = () => {
    const selected = find('[data-bug-tab][aria-pressed=true]')
    if (selected) state.lastPanel = round.index + '-' + selected.dataset.bugTab
    round.bug = state
    updateBadge()
    save()
  }
  function select(tab, scroll = true) {
    for (const [id] of tabs) {
      find('#bug-' + id).hidden = tab !== id
      find('[data-bug-tab=' + id + ']').setAttribute('aria-pressed',tab === id)
    }
    if (scroll && find('#bug-' + tab).getBoundingClientRect().top < find('.bug-tabs').getBoundingClientRect().bottom) {
      find('#bug-' + tab).scrollIntoView({block:'start'})
    }
  }
  root.oninput = event => event.stopPropagation()
  root.querySelectorAll('[data-bug-tab]').forEach(btn => {
    btn.onclick = () => select(btn.dataset.bugTab)
  })
  const checkView = mountChecks(find('#bug-checks'),round,state,()=>local().checks,commit,()=>{
    reopenBug(round)
    commit()
    refresh()
  })
  function resetPlan() {
    for (const row of state.checks) archiveCheck(state,row)
    state.checks = []
    round.done = round.done.filter(i => i !== 3)
  }
  function adopt(plan) {
    function apply() {
      resetPlan()
      state.checks = planFrom(plan)
      select('verify')
      commit()
      checkView.render()
    }
    if (!state.checks.length) return apply()
    confirmAction(t('替换本轮验收条件？','Replace current checks?'),
      t('已判定的实测会移入历史，其余输入将清空。','Rated observations move to history. Unrated entries will be cleared.'),
      t('替换条件','Replace checks'),apply)
  }
  const review = mountReview(find('#bug-review'),round,state,()=>{
    commit()
    renderClue()
  },adopt,()=>select('clues'),commit)

  const clues = find('#bug-clues')
  let current
  function renderClue() {
    const previous = state.answers.map(row=>row.question)
    const prompts = [...new Set([...(state.review?.questions || []),...local().questions])]
    current = state.draft.question || prompts.find(q=>!previous.includes(q) && !state.skipped.includes(q))
    const limit = previous.length >= 24
    clues.innerHTML = `
      <div class="bug-clue">
        ${current && !limit ? `<div class="bug-label">${t('先确认一个问题','One question to narrow it down')}</div>
          <label for="bug-answer">${esc(current)}</label>
          <textarea id="bug-answer" rows="2" maxlength="1200" placeholder="${t('按实际情况回答。不确定可以跳过。','Describe what you observed. Skip if unsure.')}">${esc(state.draft.answer)}</textarea>
          <div class="bug-actions">
            <button class="primary" data-save-answer>${t('记下并继续','Save answer')}${icon('arrow',15)}</button>
            <button class="bug-link" data-skip>${t('暂时跳过','Skip')}</button>
          </div>
          <div class="bug-error" role="alert"></div>` : `
          <h4>${t('可以把当前步骤发给编程助手了','Ready to send this step to your coding assistant')}</h4>
          <p class="bug-muted">${limit ? t('已记录 24 条线索，可整理后再补充。','24 details saved. Remove one to add another.') : t('拿到回复后，回来检查它给出的依据。','Bring the reply back here to check its evidence.')}</p>
          <button class="bug-link" data-review-now>${t('我有回复了','Review a reply')}${icon('arrow',15)}</button>`}
      </div>
      ${state.skipped.length ? `<button class="bug-link" data-resume-questions>${t('重新查看跳过的问题','Revisit skipped questions')}</button>` : ''}
      ${previous.length ? `<details class="bug-answers">
          <summary>${icon('down',14)} ${t('已加入提示词的线索','Details included in the prompt')} · ${previous.length}</summary>
          ${state.answers.map((row,i)=>`<div class="bug-answer"><p>${esc(row.question)}</p>${esc(row.answer)}
            <div class="bug-actions"><button class="bug-link" data-revise="${i}">${t('重新回答','Revise answer')}</button>
              <button class="bug-link" data-remove="${i}">${t('移除','Remove')}</button></div>
          </div>`).join('')}
        </details>` : ''}`
    const field = find('#bug-answer')
    if (field) field.oninput = () => {
      state.draft = { question:field.value ? current : '', answer:field.value }
      commit()
    }
  }
  function changedAnswers() {
    // Recorded checks stay attached to their original instructions. A changed
    // input cannot silently turn those observations into evidence for a new plan.
    review.cancel()
    if (state.checks.length) {
      for (const row of state.checks) archiveCheck(state,row)
      round.done = round.done.filter(i=>i!==3)
    }
    commit()
    renderClue()
    checkView.render()
  }
  clues.onclick = event => {
    const btn = event.target.closest('button')
    if (!btn) return
    if (btn.hasAttribute('data-review-now')) return select('review')
    if (btn.hasAttribute('data-resume-questions')) {
      state.skipped = []
      commit()
      renderClue()
      return
    }
    const error = find('#bug-clues .bug-error')
    if (btn.hasAttribute('data-save-answer')) {
      const answer = find('#bug-answer').value.trim()
      if (!answer) {
        error.textContent = t('写下观察结果，或选择暂时跳过。','Enter an observation or skip this question.')
        return find('#bug-answer').focus()
      }
      if (!round.task.trim()) {
        state.draft = {question:'',answer:''}
        const task = document.getElementById('task')
        task.value = answer
        task.dispatchEvent(new Event('input',{bubbles:true}))
        return
      }
      state.answers.push({question:current,answer})
    } else if (btn.hasAttribute('data-skip')) {
      if (state.draft.answer.trim()) {
        error.textContent = t('已输入内容，请先记下或清空。','Save or clear your answer before skipping.')
        return
      }
      state.skipped = [...state.skipped,current].slice(-24)
      commit()
      renderClue()
      return
    } else if (btn.dataset.revise != null) {
      if (state.draft.answer.trim()) {
        error.textContent = t('请先记下或清空正在输入的内容。','Save or clear your current answer first.')
        return find('#bug-answer').focus()
      }
      state.draft = state.answers.splice(Number(btn.dataset.revise),1)[0]
      changedAnswers()
      find('#bug-answer').focus()
      return
    } else if (btn.dataset.remove != null) {
      state.answers.splice(Number(btn.dataset.remove),1)
      return changedAnswers()
    } else return
    state.draft = {question:'',answer:''}
    changedAnswers()
  }
  updateBadge()
  renderClue()
  const previous = state.lastPanel.startsWith(round.index + '-') ? state.lastPanel.slice(2) : ''
  select(previous || (round.index === 3 ? 'verify' : round.index === 0 && !state.review ? 'clues' : 'review'),false)
  return {
    dispose:review.dispose,
    onContextChange() {
      review.cancel()
      if (round.task.trim()) round.bug = state
      if (state.review || state.checks.length || state.hint) {
        state.review = null
        state.hint = ''
        for (const row of state.checks) archiveCheck(state,row)
        round.done = round.done.filter(i=>i!==3)
        review.render()
      }
      updateBadge()
      updateProgress()
      renderClue()
      checkView.render()
    },
    requireChecks() {
      select('verify')
      checkView.focusPending()
      return verdict(state.checks) === 'fail'
        ? t('仍有失败项。可复制追问，再回到排查步骤。','A check failed. Copy a follow-up and revisit the cause.')
        : t('未验证的项目会保留为待办。记录实测结果后再完成本轮。','Untested checks stay open. Record your observations before finishing.')
    },
  }
}
