import { $, data } from './common.js'
import { icon } from './icons.js'
import { t } from './i18n.js'
import { findItem } from './library.js'

const situations = [
  ['interview', t('有个新想法，不知道从哪开始', 'I have an idea but need a plan')],
  ['polish', t('网页看起来像套了模板', 'My page looks generic')],
  ['single-first-visit', t('想让 AI 像新手一样试用并改进网站', 'I want AI to try my site as a newcomer and fix issues')],
  ['rescue', t('同一个 Bug 总是修不好', 'My agent keeps missing the same bug')],
  ['restore', t('AI 改坏了功能，想恢复', 'I need to recover a broken feature')],
  ['tokens', t('Token 消耗太快', 'I am using too many tokens')],
  ['memory', t('换了会话，AI 忘了以前的决定', 'My agent forgot earlier decisions')],
  ['feature', t('想给现有项目加功能', 'I want to add a feature')],
  ['audit', t('想检查项目质量', 'I need a project health check')],
  ['deploy', t('准备把产品部署上线', 'I am ready to deploy')],
  ['decision', t('看不懂 AI 的技术回复', 'I need a technical reply explained')],
  ['checkpoint', t('想保存当前进度', 'I want to save my progress')],
  ['acceptance', t('不知道功能是否真的做完了', 'I need to verify the result')],
]

export function setupJump() {
  const label = t('按问题找', 'Find by issue')
  $('#jump').innerHTML = `
    <a id="open-start" href="#start">${icon('rocket',16)}${t('新手起步','Quick start')}</a>
    <label>${icon('bulb', 16)}${label}${icon('down', 14)}
      <select id="jump-situation" aria-label="${label}">
        <option value="" disabled selected>${t('选择遇到的问题', 'Choose a situation')}</option>
        ${situations.map(([id, text]) => `<option value="${id}">${text}</option>`).join('')}
      </select>
    </label>
    <a href="#projects">${icon('layers', 15)}${t('项目空间', 'Projects')}</a>
    <button type="button" id="jump-resume" hidden>${icon('history', 15)}${t('继续任务', 'Resume')}</button>`
  $('#jump-situation').onchange = event => {
    const target = event.target.value
    event.target.value = ''
    if (target === 'restore' || target === 'checkpoint') {
      // Both shortcuts open the same form. Select the intended action after the router renders it.
      const action = target === 'restore' ? 'revert' : 'commit'
      window.addEventListener('hashchange', () => {
        if (location.hash !== '#checkpoint') return
        const mode = $('#toolkit [data-control="mode"]')
        if (mode) {
          mode.value = 'plan'
          mode.dispatchEvent(new Event('change',{bubbles:true}))
        }
        $(`#toolkit [data-option="${action}"]`)?.click()
      }, { once: true })
      location.hash = 'checkpoint'
    } else location.hash = target
  }
  refreshJump()
}

export function refreshJump() {
  const button = $('#jump-resume')
  const id = data.recent.find(key => {
    const project = data.work[key]
    const round = project?.rounds[project.active]
    return round && round.done.length < findItem(round.template)?.steps?.length
  })
  button.hidden = !id
  if (!id) return
  const project = data.work[id]
  const round = project.rounds[project.active]
  const step = findItem(round.template).steps[round.index]
  button.title = [findItem(id).title, step?.title].filter(Boolean).join(' · ')
  button.setAttribute('aria-label', t('继续任务', 'Resume') + ' · ' + button.title)
  button.onclick = () => { location.hash = id }
}
