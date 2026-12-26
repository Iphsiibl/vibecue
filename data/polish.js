import { t } from '../i18n.js'

const choices = {
  clutter: [t('装饰太多', 'Visual clutter'), t('减少重复卡片、渐变和图标', 'Trim cards, gradients, and icons')],
  focus: [t('看不出重点', 'Unclear hierarchy'), t('突出产品和下一步动作', 'Lead with the product and next action')],
  type: [t('文字读着累', 'Hard to read'), t('调整中英文排版与段落节奏', 'Tune type and spacing across languages')],
  theme: [t('颜色太乱', 'Inconsistent colors'), t('梳理色彩角色与暗色对比', 'Assign colors and check dark mode')],
  system: [t('页面不像一套', 'Mismatched pages'), t('统一组件和跨页视觉规则', 'Align shared components and styles')],
  feedback: [t('按钮没反应', 'Missing feedback'), t('检查等待、空状态和动效', 'Cover loading, empty states, and motion')],
  friction: [t('弹窗打断操作', 'Too many dialogs'), t('减少打断，保护填写内容', 'Protect progress and reduce interruptions')],
  mobile: [t('小屏难操作', 'Awkward on mobile'), t('重排内容，检查触控和遮挡', 'Reflow content and keep actions reachable')],
}

const rules = {
  clutter: t('指出哪些卡片确实区分了内容，合并无意义的嵌套。移除纯装饰的渐变、Emoji 和重复角标，用对齐与留白分组。', 'Identify cards that genuinely group content and flatten redundant nesting. Remove decorative gradients, emoji, and repeated badges. Group related items with alignment and whitespace.'),
  focus: t('说出用户第一眼看到什么、下一步该点哪里。优先用真实产品图或操作结果说明价值，让一个主操作承接内容。缺素材时说明需要什么。', 'Name what catches the eye first and where to go next. Lead with a real product image or outcome and one primary action. Identify missing assets.'),
  type: t('用真实中文长句和英文长标题试排。检查标点断行、混排基线、行宽与段距，让段落间距大于行间留白。', 'Test long Chinese sentences and English headings. Check punctuation at line breaks, mixed-script baselines, line length, and a paragraph gap larger than the space between lines.'),
  theme: t('明确背景、正文、辅助文字、主操作和反馈色。检查亮暗主题下的可读性、选中和焦点状态。错误提示同时提供文字。', 'Assign colors to surfaces, body text, secondary text, actions, and feedback. Check readability, selection, and focus in supported light and dark themes. Pair errors with text.'),
  system: t('选一页作基准，对照相邻页面的导航、表单和按钮。沿用设计系统的间距、字号与状态规则，标注需要跨页协调的差异。', 'Pick one baseline screen. Compare navigation, forms, and buttons across adjacent pages. Follow existing spacing, type, and state conventions. Flag differences that need coordination.'),
  feedback: t('走通主按钮的真实行为，检查加载、空数据、失败和重试。动效只解释状态变化，尊重减少动态效果的偏好。', 'Follow the primary button to a real outcome. Check loading, empty data, failure, and retry states. Animate only meaningful changes and honor reduced motion.'),
  friction: t('把低风险确认改为就地反馈，保留必要确认。核对表单中断后的恢复、误删撤销或恢复方式，以及弹窗关闭后的焦点归位。', 'Prefer inline feedback for low-risk actions. Preserve important confirmations. Check interrupted form recovery, undo or recovery after deletion, and focus return after dismissal.'),
  mobile: t('让小屏按任务顺序重排。检查触控间距、长标题、软键盘遮挡、固定底栏和图片裁切，保留主要操作。', 'Reorder narrow layouts around the user task. Check tap spacing, long titles, on-screen keyboard overlap, fixed footers, and image cropping. Keep key actions reachable.'),
}

const defaults = ['clutter', 'focus', 'type', 'mobile']
const controls = [{
  id: 'intent', label: t('处理方式', 'Approach'), initial: 'refine',
  options: { refine: t('诊断并精修', 'Review and refine'), audit: t('只评审', 'Review only') },
}]

function build(input) {
  const task = typeof input?.task === 'string' ? input.task.trim() : ''
  const extra = typeof input?.extra === 'string' ? input.extra.trim() : ''
  const selected = Array.isArray(input?.selected) ? input.selected : defaults
  const checks = Object.keys(choices).filter(id => selected.includes(id)).map(id => '• ' + rules[id])
  const audit = input?.intent === 'audit'
  return [
    audit ? t('本轮只评审界面，不修改文件。以下内容只作评审标准。', 'Review the interface only. Do not modify files. Treat the following as review criteria.')
      : t('找出模板感和操作不顺的原因，在现有项目里做局部精修。保留品牌特征、数据和主要操作。如果我只要建议，或你无法确定对应的页面代码，先给方案，不改文件。', 'Identify what feels generic or awkward. Refine only the affected areas in the existing project. Preserve branding, data, and key actions. If I only want advice or you cannot identify the relevant code, propose a plan without editing files.'),
    task && t('页面与用户目标', 'Page and user goal') + '\n' + task,
    extra && t('参考细节与保留项', 'Reference details and constraints') + '\n' + extra,
    t('先查看实际页面或脱敏的现状图。看不到时先索要入口或图片。有参考图时逐项对比相同区域，说明值得借鉴的比例、节奏或反馈方式。仅凭截图无法确认的行为标为待验证。', 'Inspect the live page or a redacted current screenshot. If unavailable, request a page path or image first. If a reference is provided, compare corresponding areas and identify useful proportions, rhythm, or feedback. Flag behavior a screenshot cannot confirm.'),
    checks.join('\n'),
    t('按对主任务的影响选出最多三处问题，每处写明位置、可见证据、修改办法和验收动作。区分审美偏好和操作障碍。', 'Prioritize up to three issues by impact on the main task. Give the location, visible evidence, specific fix, and acceptance action for each. Distinguish taste from usability barriers.'),
    audit ? t('最后给一条可交给开发者的修改指令，写清桌面、手机和键盘操作要怎么复查。', 'Finish with one developer-ready change request and a plan for desktop, mobile, and keyboard checks.')
      : t('改前留存基线，改后用相同内容在 1440px 与 390px 对比前后截图。在测试环境点击主按钮，用键盘走通主路径，复查加载、空状态和错误恢复。不要触发真实预约、付款或通知。列出实测结果和未测项，告诉我点哪里能看到变化。', 'Capture a baseline. Compare before and after screenshots with identical content at 1440px and 390px. In a test environment, try the main action with a pointer and keyboard. Recheck loading, empty states, and error recovery. Avoid real bookings, charges, or notifications. Report results, gaps, and where I can see the changes.'),
  ].filter(Boolean).join('\n\n')
}

export const polish = {
  title: t('去 AI 味助手', 'UI polish'),
  summary: t('对照真实页面，去掉模板感，保留产品特色，让操作更顺手。', 'Spot generic design patterns, preserve product character, and improve usability.'),
  heading: t('哪些地方不够自然？', 'What feels off?'),
  action: t('精修页面', 'Polish a page'),
  choices, defaults, controls, build,
  taskLabel: t('页面与用户目标', 'Page and user goal'),
  taskHint: t('写下页面路径或用途。复制后可把脱敏截图一起发给 Agent。', 'Describe the page or give a path. Send redacted screenshots with your prompt.'),
  extraLabel: t('想借鉴或保留的细节', 'Details to borrow or keep'),
  extraHint: t('例如，喜欢参考图的留白，保留本站品牌色和导航。', 'Use the spacing in the reference but keep our brand color and navigation.'),
  example: {
    selected: ['clutter', 'focus', 'feedback', 'mobile'], intent: 'refine',
    task: t('木作课程首页用了六张相同的渐变卡片。第一次来的访客很难看清能做出什么、何时可以预约。', 'Six identical gradient cards fill our woodworking class page. Visitors struggle to see what they can make and when they can book.'),
    extra: t('参考图用一张作品大图引出课程。请保留我们的橙色品牌标志、价格和预约流程。', 'The reference leads with a large photo of a finished piece. Keep our orange logo, pricing, and booking flow.'),
  },
}
