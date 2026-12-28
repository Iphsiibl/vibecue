import { t } from './i18n.js'
import { copy, escapeText as esc } from './common.js'
import { icon } from './icons.js'
import { localReview } from './data/bug-rules.js'
import { readReview } from './bug-state.js'
import { reviewInput, modelAvailable, requestReview } from './bug-model.js'

function section(title, lines) {
  return lines.length ? `<h5>${title}</h5><ul>${lines.map(item=>`<li>${esc(item)}</li>`).join('')}</ul>` : ''
}

export function mountReview(root, round, state, onReview, apply, clues, save) {
  const find = s => root.querySelector(s)
  const sample = t('问题已经修好，所有测试都通过了。','The bug is fixed. All tests passed.')
  root.innerHTML = `
    <div class="bug-line">
      <label for="bug-reply">${t('编程助手怎么回复的？','What did the assistant say?')}</label>
      <button class="bug-link" data-try-reply>${t('试用示例','Try example')}</button>
    </div>
    <textarea id="bug-reply" rows="3" maxlength="6000" placeholder="${t('粘贴已脱敏的回复、测试输出或报错片段','Paste a sanitized reply, test output or error excerpt')}"></textarea>
    <div class="bug-actions">
      <button class="primary" data-local-review>${icon('search',15)}${t('本地分析','Analyze locally')}</button>
      <button class="bug-link" data-clear-reply>${t('清空原文','Clear text')}</button>
    </div>
    <p class="bug-muted">${t('原文仅在此步骤临时显示。分析结果和引用片段会保存在本机。','The pasted text is temporary. Review notes and excerpts are saved in this browser.')}</p>
    <p class="bug-error" id="bug-local-error" role="alert"></p>
    <details class="bug-model" hidden>
      <summary>${icon('down',15)} ${t('用 DeepSeek 复核脱敏摘要','Review a sanitized summary with DeepSeek')}</summary>
      <label for="bug-public">${t('单独填写可公开的摘要','Write a separate, shareable summary')}</label>
      <textarea id="bug-public" maxlength="1500" rows="3" placeholder="${t('描述故障、尝试过的办法和助手的结论。需要哪些检查？','Summarize the issue, attempted fixes and the assistant’s claim. What still needs checking?')}"></textarea>
      <p class="bug-muted">${t('只发送上方摘要、语言和步骤编号给 DeepSeek，可能产生费用。不要填写个人资料、链接、密钥或私有代码。','Only this summary, language and step number go to DeepSeek. Charges may apply. Omit personal data, links, secrets and private code.')}</p>
      <div class="bug-actions">
        <button class="outline" data-deepseek>${t('同意并发送摘要','Agree and send summary')}</button>
        <button class="bug-link" data-stop hidden>${t('取消请求','Cancel request')}</button>
        <span class="bug-muted" id="bug-network" role="status"></span>
      </div>
      <div id="bug-model-error" class="bug-error" role="alert"></div>
    </details>
    <p id="bug-mode" class="bug-muted"></p>
    <div class="bug-review" aria-live="polite" hidden></div>`
  const reply = find('#bug-reply')
  const summary = find('#bug-public')
  const output = find('.bug-review')
  let request
  let disposed = false
  const localError = find('#bug-local-error')
  const remoteError = find('#bug-model-error')
  const network = find('#bug-network')
  modelAvailable().then(available=>{
    if (disposed) return
    find('.bug-model').hidden = !available
    if (!available) find('#bug-mode').textContent = t('当前使用本地规则。启动已配置的本机服务后，可选 DeepSeek 复核。','Running local rules. Start the configured local server to enable DeepSeek review.')
  })
  function render() {
    const review = state.review
    output.hidden = !review
    if (!review) { output.replaceChildren(); return }
    const label = review.source === 'model' ? t('DeepSeek 摘要复核','DeepSeek summary review') : t('本地规则分析','Local review')
    output.innerHTML = `<div class="bug-line">
        <span class="bug-muted">${label} · ${t('第 ' + (review.step + 1) + ' 步','Step ' + (review.step+1))}</span>
        <button class="bug-link" data-remove-review>${t('清除分析','Clear review')}</button></div>
      <h4>${esc(review.summary)}</h4>
      ${section(t('可核对的原文片段','Excerpts to verify'),review.evidence)}
      ${section(t('尚缺的依据','Missing evidence'),review.gaps)}
      ${section(t('还需确认','Open questions'),review.questions)}
      <h5>${t('下一句可以这样问','Suggested follow-up')}</h5>
      <div class="bug-next">${esc(review.next)}</div>
      <div class="bug-actions">
        <button class="outline" data-copy-review>${icon('copy',15)}${t('复制追问','Copy follow-up')}</button>
        <button class="bug-link" data-use-hint>${state.hint ? t('移出提示词','Remove from prompt') : t('加入本轮提示词','Add to round prompts')}</button>
        ${review.questions.length ? `<button class="bug-link" data-to-clues>${t('回答追问','Answer questions')}</button>` : ''}
      </div>
      ${review.checks.length === 3 ? `<details><summary>${icon('down',14)} ${t('查看建议的 3 项验收','Preview three suggested checks')}</summary>
        <ol>${review.checks.map(c=>`<li>${esc(c.action)} · ${esc(c.expected)}</li>`).join('')}</ol></details>
        <button class="bug-link" data-adopt-plan>${t('采用建议并去验收','Use checks and verify')}${icon('arrow',14)}</button>` : ''}`
  }
  function complete(review) {
    state.review = review
    state.hint = ''
    render()
    onReview()
    if (review) output.scrollIntoView({block:'start'})
  }
  function busy(value) {
    find('[data-deepseek]').disabled = value
    find('[data-stop]').hidden = !value
    network.textContent = value ? t('正在复核…','Reviewing…') : ''
  }
  function cancel() {
    request?.abort()
    request = null
    busy(false)
  }
  function clearInput() {
    reply.value = summary.value = ''
    find('[data-try-reply]').hidden = false
    localError.textContent = remoteError.textContent = ''
    cancel()
  }
  find('[data-stop]').onclick = cancel
  find('[data-clear-reply]').onclick = () => { reply.value = ''; reply.oninput(); reply.focus() }
  reply.oninput = () => {
    find('[data-try-reply]').hidden = !!reply.value
    localError.textContent = ''
  }
  summary.oninput = () => { cancel(); remoteError.textContent = '' }
  find('[data-try-reply]').onclick = () => { reply.value = sample; reply.oninput(); reply.focus() }
  find('[data-local-review]').onclick = () => {
    if (!reply.value.trim()) {
      localError.textContent = t('请先粘贴回复，或试用示例。','Paste a reply or try the example.')
      reply.focus()
      return
    }
    cancel()
    const { input, clipped } = reviewInput(round,reply.value)
    localError.textContent = clipped ? t('已截取过长的上下文，请核对建议。','Long context was truncated. Check suggestions.') : ''
    complete(readReview({...localReview(input),step:round.index,source:'local'}))
  }
  find('[data-deepseek]').onclick = async () => {
    if (!summary.value.trim()) {
      remoteError.textContent = t('请先单独写一段可公开摘要。','Write a shareable summary first.')
      summary.focus()
      return
    }
    const current = request = new AbortController()
    const timeout = setTimeout(()=>current.abort(),45000)
    busy(true)
    remoteError.textContent = ''
    try {
      const review = await requestReview(round.index,summary.value.trim(),current.signal)
      if (current !== request || disposed || !root.isConnected) return
      complete(review)
    } catch (e) {
      if (current !== request || disposed) return
      remoteError.textContent = ['sensitive','400','413'].includes(e.message)
        ? t('请移除敏感信息、链接和私有路径，精简摘要后重试。','Remove sensitive data, links or private paths and shorten the summary.')
        : e.message === '429' ? t('请求较多，请稍后再试。','Too many requests. Try later.')
          : t('复核未完成，已保留原记录。可以重试，或在上方本地分析。','Review did not finish. Previous notes are unchanged. Retry or analyze locally above.')
    } finally {
      clearTimeout(timeout)
      if (current === request) { request = null; busy(false) }
    }
  }
  output.onclick = event => {
    const btn = event.target.closest('button')
    const review = state.review
    if (!btn || !review) return
    if (btn.hasAttribute('data-copy-review')) return copy(review.next,t('已复制追问','Copied follow-up'))
    if (btn.hasAttribute('data-adopt-plan')) return apply(review.checks)
    if (btn.hasAttribute('data-to-clues')) return clues()
    if (btn.hasAttribute('data-remove-review')) {
      cancel()
      complete(null)
    }
    if (btn.hasAttribute('data-use-hint')) {
      state.hint = state.hint ? '' : [review.summary,...review.gaps,review.next].join('\n').slice(0,2400)
      save()
      render()
    }
  }
  render()
  return {render, cancel, clearInput, dispose(){disposed = true; clearInput()} }
}
