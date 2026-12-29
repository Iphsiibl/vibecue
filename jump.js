import { $, data, reload } from './common.js'
import { resumeTarget } from './storage.js'
import { icon } from './icons.js'
import { t } from './i18n.js'
import { findItem } from './library.js'

const situations = [
  [t('构思与迭代', 'Planning and iteration'), [
    ['interview', t('有个新想法，不知道从哪开始', 'I have an idea but need a plan')],
    ['feature', t('想给现有项目加功能', 'I want to add a feature')],
    ['roadmap', t('想把零散反馈整理成计划，分批做完', 'Turn feedback into a plan and deliver it in batches')],
    ['prompt-lab', t('想把开发经验变成可复用的提示词', 'Turn project history into reusable prompts')],
  ]],
  [t('界面与文档', 'Design and documentation'), [
    ['single-ui-minimal', t('网页太挤，想精简但保留所有功能', 'Simplify a busy page and keep every feature')],
    ['single-readme-minimal', t('README 字太多，想让示例更好读', 'Make a dense README easier to scan')],
    ['polish', t('网页看起来像套了模板', 'My page looks generic')],
    ['single-first-visit', t('想让 AI 像新手一样试用并改进网站', 'I want AI to try my site as a newcomer and fix issues')],
    ['bilingual', t('想让网站和文档支持中英文', 'Add Chinese and English to the site and docs')],
    ['showcase', t('想让访客一看 GitHub 就能上手', 'Make my GitHub project easy to try')],
  ]],
  [t('角色代入 · Computer Use', 'Role play · Computer Use'), [
    'single-design-tour', 'single-business-demo', 'single-ops-shift',
    'single-support-recovery', 'single-keyboard', 'single-data-check',
  ].map(id => [id, findItem(id).title])],
  [t('与 AI 协作', 'Working with AI'), [
    ['rescue', t('同一个 Bug 总是修不好', 'My agent keeps missing the same bug')],
    ['restore', t('AI 改坏了功能，想恢复', 'I need to recover a broken feature')],
    ['tokens', t('Token 消耗太快', 'I am using too many tokens')],
    ['memory', t('换了会话，AI 忘了以前的决定', 'My agent forgot earlier decisions')],
    ['decision', t('看不懂 AI 的技术回复', 'I need a technical reply explained')],
  ]],
  [t('检查与交付', 'Checks and delivery'), [
    ['audit', t('想检查项目质量', 'I need a project health check')],
    ['deploy', t('准备把产品部署上线', 'I am ready to deploy')],
    ['checkpoint', t('想保存当前进度', 'I want to save my progress')],
    ['acceptance', t('不知道功能是否真的做完了', 'I need to verify the result')],
  ]],
]

export function setupJump() {
  const label = t('按问题找', 'Find by issue')
  $('#jump').innerHTML = `
    <a id="open-start" href="#start">${t('新手起步','Quick start')}</a>
    <label>${label}${icon('down', 14)}
      <select id="jump-situation" aria-label="${label}">
        <option value="" disabled selected>${t('选择遇到的问题', 'Choose a situation')}</option>
        ${situations.map(([group, list]) => `<optgroup label="${group}">
          ${list.map(([id, text]) => `<option value="${id}">${text}</option>`).join('')}
        </optgroup>`).join('')}
      </select>
    </label>
    <a href="#projects">${t('项目空间', 'Projects')}</a>
    <button type="button" id="jump-resume" hidden>
      ${t('继续任务', 'Resume')}<span class="resume-task"></span><span class="resume-step"></span>${icon('arrow', 14)}
    </button>`
  $('#jump-resume').onclick = () => {
    reload()
    const target = resumeTarget(data)
    if (!target) return refreshJump()
    const project = data.work[target.id]
    project.active = target.index
    project.rounds[target.index].index = target.step
    location.hash = target.id
  }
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
  const target = resumeTarget(data)
  button.hidden = !target
  if (!target) {
    button.querySelector('.resume-task').textContent = ''
    button.querySelector('.resume-step').textContent = ''
    button.removeAttribute('title')
    button.removeAttribute('aria-label')
    return
  }
  const round = data.work[target.id].rounds[target.index]
  const template = findItem(round.template)
  const task = round.task.trim().replace(/\s+/g, ' ') || template.title
  const progress = `${target.step + 1}/${template.steps.length}`
  button.querySelector('.resume-task').textContent = task
  button.querySelector('.resume-step').textContent = t(`第 ${progress} 步`, `Step ${progress}`)
  button.title = [task, progress, template.steps[target.step].title].join(' · ')
  button.setAttribute('aria-label', t('继续任务', 'Resume') + ' · ' + button.title)
}
