import { t } from '../i18n.js'

const choices = {
  specific: [t('明确目标', 'Clear goal'), t('写清谁要做什么、怎样算成功', 'Define the user, action, and outcome')],
  professional: [t('贴合项目', 'Project fit'), t('沿用已有架构与团队约定', 'Follow existing patterns and conventions')],
  visual: [t('改善观感', 'Visual polish'), t('理顺页面层级、排版与留白', 'Refine hierarchy, type, and spacing')],
  phases: [t('分步推进', 'Work in stages'), t('拆解复杂任务，逐步验证', 'Break down complex work into testable steps')],
  budget: [t('节省 Token', 'Save tokens'), t('按需读取，减少重复上下文', 'Read only what the task needs')],
  verify: [t('严格验收', 'Check results'), t('给出实际证据与未测项', 'Request evidence and flag untested cases')],
  plain: [t('新手友好', 'Plain language'), t('用熟悉的例子解释关键选择', 'Explain decisions with familiar examples')],
  concise: [t('精简回复', 'Brief replies'), t('先说结果，省去重复说明', 'Lead with the outcome and skip repetition')],
}

const rules = {
  specific: t('明确谁在什么场景下执行哪个动作，以及怎样观察到成功。缺少关键信息时，只问会改变结果的问题。', 'Identify who takes which action, when, and what success looks like. Only ask for missing details that would change the outcome.'),
  professional: t('从项目中找一个最接近的已有实现，沿用它的命名、数据流和错误处理方式。确需偏离时说明原因。', 'Find the closest existing implementation and follow its naming, data flow, and error handling. Explain any necessary departure.'),
  visual: t('涉及界面时，让核心内容和主操作最先被看到。用字号、对齐和组间留白拉开层级，用真实长文检查桌面与手机布局。', 'For UI work, draw attention to the content and primary action first. Use type scale, alignment, and spacing between groups. Test real, long copy on desktop and mobile.'),
  phases: t('按依赖顺序拆成能独立验证的小步，先打通最短使用路径。每步核验后再继续，失败时先定位原因。', 'Work in small, testable steps in dependency order. Start with the shortest usable path. Verify each step and investigate failures before continuing.'),
  budget: t('先搜索直接相关的入口和引用，证据不足时再扩大阅读范围。复用已有结论，只摘录能说明问题的日志。', 'Locate relevant entry points and references first. Read further only when evidence is missing. Reuse established findings and quote only decisive log lines.'),
  verify: t('按任务给出一个正常场景和一个边界场景。对照预期说明实际结果，附可复查的步骤或测试命令，明确标出未测项。', 'Check a typical case and an edge case. Compare actual and expected results, include reproducible steps or test commands, and flag anything untested.'),
  plain: t('用日常语言解释影响使用的关键选择，必要时举一个例子。告诉我从哪里开始、做什么、会看到什么。', 'Explain important user-facing decisions in everyday language, with one example if needed. Tell me where to start, what to do, and what I should see.'),
  concise: t('先给结论，再列必要依据和待决定事项。省去需求复述、过程流水账和未改动的代码。', 'Lead with the result. Include only essential evidence and open decisions. Skip recaps, activity logs, and unchanged code.'),
}

const defaults = ['specific', 'professional', 'verify']

function build(input) {
  const task = typeof input?.task === 'string' ? input.task.trim() : ''
  const extra = typeof input?.extra === 'string' ? input.extra.trim() : ''
  const selected = Array.isArray(input?.selected) ? input.selected : defaults
  const steps = Object.keys(choices).filter(id => selected.includes(id)).map(id => '• ' + rules[id])
  return [
    task ? t('我的需求', 'My request') + '\n' + task
      : t('请先问我希望解决什么问题、谁会使用、什么结果算成功。等我回答后再开始。', 'First ask what problem I want to solve, who will use it, and how to recognize success. Wait for my answer before starting.'),
    extra && t('补充条件', 'Additional requirements') + '\n' + extra,
    t('按原需求交付，明确区分事实与假设。只要求分析或方案时，请保持只读。', 'Deliver what I requested and distinguish facts from assumptions. If I ask only for analysis or a plan, leave files untouched.'),
    steps.length && steps.join('\n'),
  ].filter(Boolean).join('\n\n')
}

export const enhance = {
  choices, defaults, build,
  taskLabel: t('原始需求', 'Original request'),
  taskHint: t('把你本来想发给 Agent 的话写在这里。', 'Write what you planned to ask your agent.'),
  extraLabel: t('约束与验收', 'Constraints and success criteria'),
  extraHint: t('例如，保留已有快捷键，手机上也能完成操作。', 'For example, keep existing shortcuts and support the same task on mobile.'),
  example: {
    selected: ['specific', 'visual', 'verify', 'concise'],
    task: t('让阅读清单更好用。我想快速找到上周收藏、还没读完的文章。', 'Make my reading list easier to use. I want to find unread articles I saved last week.'),
    extra: t('保留现有标签和收藏记录。筛选后能一键清空条件，手机上长标题也要能看全。', 'Keep all existing tags and bookmarks. Let me clear filters in one tap and read long titles in full on mobile.'),
  },
}
