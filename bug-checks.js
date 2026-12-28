import { t } from './i18n.js'
import { copy, escapeText as esc, utility } from './common.js'
import { icon } from './icons.js'
import { archiveCheck, checkText, checkTitles, failurePrompt, planFrom, recordCheck, retest, statusText, verdict } from './bug-state.js'

const copyLabel = t('复制失败追问','Copy follow-up')

export function bugFinished(round) {
  return `<div class="bug-final">
    <h3>${t('已通过 3 项人工验收','All three manual checks passed')}</h3>
    <p>${esc(round.task)}</p>
    ${round.bug.checks.map((check,i)=>`<section><b>${icon('check',15)} ${checkTitles[i]}</b>
       <p>${esc(checkText(check))}</p></section>`).join('')}
    <button class="outline" data-step="3">${t('查看或重新验收','Review or retest')}</button>
  </div>`
}

export function confirmAction(title, message, label, action) {
  const dialog = utility(title, `<p>${esc(message)}</p>
    <div class="buttons"><button class="outline" data-abort>${t('取消','Cancel')}</button>
      <button class="primary" data-confirm>${label}</button></div>`)
  dialog.querySelector('[data-abort]').onclick = () => dialog.close()
  dialog.querySelector('[data-confirm]').onclick = () => { dialog.close(); action() }
}

export function mountChecks(root, round, state, suggested, commit, back) {
  const find = s => root.querySelector(s)
  const plan = () => state.checks.length ? state.checks : planFrom(suggested())
  function rowMarkup(check, i) {
    const label = (key, title, limit, rows) => `<label for="bug-${key}-${i}">${title}</label>
      <textarea id="bug-${key}-${i}" data-field="${key}" rows="${rows}" maxlength="${limit}">${esc(check[key])}</textarea>`
    return `<section class="bug-check" data-check="${i}">
      <div class="bug-line"><h4>${i+1} · ${checkTitles[i]}</h4>
        <button type="button" class="bug-link" data-edit-check aria-expanded="false">${t('调整验收条件','Edit check')}</button>
      </div>
      <div class="bug-instruction"><p>${esc(check.action)}</p>
        <p><b>${t('预期','Expected')}</b> ${esc(check.expected)}</p></div>
      <div class="bug-check-edit" hidden>
        ${label('action',t('怎么操作','Action'),600,1)}
        ${label('expected',t('预期结果','Expected result'),600,1)}
      </div>
      <label class="bug-observed" for="bug-actual-${i}">${t('实测结果','What happened')}</label>
      <textarea id="bug-actual-${i}" data-field="actual" rows="1" maxlength="1200"
        placeholder="${t('亲自操作后，记下实际看到的现象','Try the steps and describe what you observed')}">${esc(check.actual)}</textarea>
      <div class="bug-verdict" role="group" aria-label="${checkTitles[i]}">
        ${['pending','pass','fail'].map(status=>`<button type="button" data-verdict="${status}" aria-pressed="${check.status === status}">${statusText[status]}</button>`).join('')}
      </div><p class="bug-error" role="alert"></p>
    </section>`
  }
  function render() {
    root.innerHTML = `<div class="bug-line"><h4 id="bug-progress"></h4>
        <div class="bug-line"><button class="bug-link" data-replan>${t('按线索重拟','Rebuild checks')}</button>
        <button class="bug-link" data-retest>${t('新版本重测','Retest a new build')}</button></div></div>
      <p class="bug-muted">${t('在自己的项目里操作，再按实测结果判断。可以修改不适用的条件。','Run these checks in your project. Edit any that do not apply, then record what you observed.')}</p>
      <div id="bug-check-banner" aria-live="polite"></div>
      ${plan().map(rowMarkup).join('')}
      <div class="bug-check-cta"></div>
      ${state.history.length ? `<details><summary>${icon('down',15)} ${t('此前实测','Previous observations')} · ${state.history.length}</summary>
        ${state.history.map(row=>`<p class="bug-history">${esc(checkText(row))}</p>`).join('')}</details>` : ''}`
    update()
  }
  function update() {
    const checks = plan()
    const status = verdict(checks)
    const passed = checks.filter(c=>c.status === 'pass').length
    find('#bug-progress').textContent = t(`已通过 ${passed} / 3 项`,`${passed} of 3 passed`)
    find('[data-retest]').hidden = !checks.some(c=>c.actual.trim())
    find('[data-replan]').hidden = !state.checks.length
    const banner = find('#bug-check-banner')
    banner.dataset.status = status
    const actions = find('.bug-check-cta')
    const retry = `<div class="bug-actions">
      <button class="outline" data-copy-failure>${icon('copy',15)}${copyLabel}</button>
      <button class="bug-link" data-return>${t('返回排查','Revisit cause')}${icon('arrow',14)}</button></div>`
    const message = status === 'fail'
      ? t('仍有失败项。把操作、预期和实测一起交回给 AI。','Some checks failed. Send the steps, expected results and observations back to your assistant.')
      : status === 'pass' ? t('三项人工验收已通过。可继续完成剩余步骤。','All manual checks passed. Finish any remaining steps.') : ''
    banner.innerHTML = message ? `<p>${message}</p>${status === 'fail' ? retry : ''}` : ''
    actions.innerHTML = status === 'fail' ? retry : ''
    for (const el of root.querySelectorAll('[data-check]')) {
      const check = checks[Number(el.dataset.check)]
      el.dataset.status = check.status
      for (const btn of el.querySelectorAll('[data-verdict]')) btn.setAttribute('aria-pressed',btn.dataset.verdict === check.status)
    }
  }
  function save() {
    if (verdict(state.checks) !== 'pass') round.done = round.done.filter(i => i !== 3)
    commit()
    update()
  }
  function edit(i) {
    if (!state.checks.length) state.checks = plan()
    return state.checks[i]
  }
  root.oninput = event => {
    event.stopPropagation()
    const field = event.target
    if (!field.dataset.field) return
    const el = field.closest('[data-check]')
    const row = edit(Number(el.dataset.check))
    if (row.status !== 'pending') archiveCheck(state,row)
    row[field.dataset.field] = field.value
    el.querySelector('.bug-error').textContent = ''
    save()
  }
  root.onclick = event => {
    const btn = event.target.closest('button')
    if (!btn) return
    if (btn.hasAttribute('data-copy-failure')) return copy(failurePrompt(round),t('已复制失败记录和追问','Copied failure and follow-up'))
    if (btn.hasAttribute('data-return')) return back()
    if (btn.hasAttribute('data-replan')) {
      confirmAction(t('按最新线索重新生成验收条件？','Rebuild checks from current details?'),
        t('将替换当前操作和预期，已判定的实测会移入历史，未判定的输入会清空。','This replaces the current checks. Rated observations move to history. Unrated inputs will be cleared.'),
        t('重新生成','Rebuild'),()=>{ retest(state); state.checks = []; save(); render() })
      return
    }
    if (btn.hasAttribute('data-retest')) {
      confirmAction(t('开始新一轮验收？','Retest a new build?'),
        t('保留三个验收条件。已判定的记录会移入「此前实测」，未判定的输入会清空。','Keep all three checks. Rated observations move to the history. Unrated inputs will be cleared.'),
        t('开始重测','Start retest'),()=>{retest(state); save(); render()})
      return
    }
    const el = btn.closest('[data-check]')
    if (!el) return
    const i = Number(el.dataset.check)
    if (btn.hasAttribute('data-edit-check')) {
      const editor = el.querySelector('.bug-check-edit')
      const summary = el.querySelector('.bug-instruction')
      const open = editor.hidden
      editor.hidden = !open
      summary.hidden = open
      btn.setAttribute('aria-expanded',open)
      btn.textContent = open ? t('收起','Done') : t('调整验收条件','Edit check')
      if (open) return editor.querySelector('textarea').focus()
      summary.querySelector('p').textContent = plan()[i].action
      summary.lastElementChild.lastChild.textContent = ' ' + plan()[i].expected
      return
    }
    const status = btn.dataset.verdict
    if (!status) return
    const row = edit(i)
    const error = el.querySelector('.bug-error')
    if (row.status === status) return
    if (row.status === 'fail' && status === 'pass') {
      error.textContent = t('请先重测并更新实测记录，再改判通过。','Retest and update the observation before passing this check.')
      el.querySelector('[data-field=actual]').focus()
      return
    }
    if (status !== 'pending' && !round.task.trim()) {
      error.textContent = t('请先在上方描述这次故障。','Describe the bug above first.')
      document.getElementById('task').focus()
      return
    }
    if (row.status !== 'pending') archiveCheck(state,row)
    if (!recordCheck(row,status)) {
      error.textContent = t('请补全操作、预期和实测结果，再判断是否通过。','Enter the action, expectation and observation first.')
      const field = [...el.querySelectorAll('textarea')].find(el => !el.value.trim())
      if (field.closest('[hidden]')) el.querySelector('[data-edit-check]').click()
      field.focus()
      return
    }
    error.textContent = ''
    save()
    if (status === 'fail') find('#bug-check-banner').scrollIntoView({block:'start'})
  }
  render()
  return { render, focusPending() {
    const row = find('[data-status=fail].bug-check') || find('[data-status=pending].bug-check')
    if (row) row.scrollIntoView({block:'start'})
  } }
}
