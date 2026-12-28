import { t } from '../i18n.js'

const choices = {
  target: [t('仅改指定功能', 'Target only'), t('把改动限制在必要位置', 'Touch only relevant code paths')],
  style: [t('保留视觉风格', 'Keep the look'), t('沿用现有组件、字体与配色', 'Reuse components, type, and colors')],
  behavior: [t('保留业务逻辑', 'Keep behavior'), t('保护原有流程与数据含义', 'Preserve workflows and data semantics')],
  schema: [t('不改数据结构', 'Freeze schema'), t('保留现有表结构与存储格式', 'Keep tables and storage formats intact')],
  dependencies: [t('不引入新依赖', 'No new packages'), t('沿用已安装的库与版本', 'Stick to installed libraries and versions')],
  refactor: [t('不顺手重构', 'No refactoring'), t('跳过无关重命名和格式化', 'Skip unrelated renaming and formatting')],
  regression: [t('回归测试', 'Regression checks'), t('复查目标操作和相邻功能', 'Recheck the change and nearby behavior')],
  files: [t('列出改动文件', 'List changed files'), t('逐个说明改动原因', 'Explain why each file changed')],
}

const rules = {
  target: t('从目标操作追踪到直接相关的代码，优先做局部修改。共用模块会影响其他入口时，先核对调用方。', 'Trace the requested action to the code responsible. Prefer a local change. Check other callers before touching shared code.'),
  style: t('沿用已有组件、颜色、字体和间距。将明确要求的视觉变化限定在目标区域，保持其他页面外观。', 'Reuse existing components, colors, type, and spacing. Confine any requested visual change to the target area and keep other pages intact.'),
  behavior: t('除了明确要求改变的行为，保留原有业务规则、权限、接口约定和错误处理。', 'Preserve business rules, permissions, API contracts, and error handling except for behavior I explicitly ask to change.'),
  schema: t('保持表、字段、索引和持久化格式不变。不要新增或执行数据迁移，也不要清空旧数据。', 'Keep tables, columns, indexes, and storage formats unchanged. Do not add or run migrations or clear existing data.'),
  dependencies: t('使用现有依赖与平台能力。不要安装、升级、移除依赖，也不要改动依赖清单或锁文件。', 'Use installed libraries and platform features. Do not add, upgrade, or remove packages or edit dependency manifests or lockfiles.'),
  refactor: t('跳过无关重构、文件移动、重命名、批量格式化和顺手清理。其他发现单独记录。', 'Skip unrelated refactors, file moves, renames, bulk formatting, and cleanup. Record unrelated findings separately.'),
  regression: t('用同一组输入复查目标操作和最可能受影响的一条旧路径。逐项写清我该怎么操作、预期看到什么、实际结果和未测项。', 'Use the same inputs to check the requested change and the existing flow most at risk. For each, give steps I can repeat, expected and observed outcomes, and any gaps.'),
  files: t('最后核对本轮差异，按文件列出路径、改动和必要性。把已有修改排除在清单之外。', 'Review the final diff. List each file path, what you changed, and why. Exclude edits that predate this task.'),
}

const defaults = ['target', 'behavior', 'refactor', 'regression', 'files']

function build(input) {
  const task = typeof input?.task === 'string' ? input.task.trim() : ''
  const extra = typeof input?.extra === 'string' ? input.extra.trim() : ''
  const selected = Array.isArray(input?.selected) ? input.selected : defaults
  const steps = Object.keys(choices).filter(id => selected.includes(id)).map(id => '• ' + rules[id])
  return [
    task ? t('本轮修改', 'Requested change') + '\n' + task
      : t('从当前对话中找到我刚才指定的那一处改动。若仍无法确定，只问我需要改哪里、改成什么样。确认目标前不要改文件。', 'Use our conversation to identify the one change I requested. If unclear, ask which area to change and what it should do. Wait for a clear target before editing.'),
    extra && t('允许范围与保留项', 'Allowed scope and what to preserve') + '\n' + extra,
    t('先检查相关文件，保护未提交的工作。只要求建议时不要动代码。目标明确就直接实现，只在不同选择会改变用户看到的结果时追问。目标与限制冲突或必须扩大范围时，说明原因和最小调整，等我确认。', 'Inspect relevant files and protect any uncommitted work. Leave code untouched for advice-only requests. If the target is clear, implement it. Ask only when different choices change the user-visible result. For conflicting constraints or a necessary scope increase, explain the smallest adjustment and wait for approval.'),
    steps.length && steps.join('\n'),
  ].filter(Boolean).join('\n\n')
}

export const scope = {
  choices, defaults, build,
  taskLabel: t('这次只改什么？', 'What should change?'),
  taskHint: t('例如，订单页的长地址挡住了复制按钮。请让地址换行，保留按钮。', 'For example, a long address hides Copy on the order page. Wrap the address and keep Copy visible.'),
  extraLabel: t('允许范围与保留项', 'Scope and exclusions'),
  extraHint: t('例如，仅改订单详情页，保留列表和现有接口。', 'For example, only edit order details. Keep the list and API intact.'),
  example: {
    selected: ['target', 'style', 'behavior', 'dependencies', 'refactor', 'regression', 'files'],
    task: t('手机上的订单详情页，地址太长会把复制按钮挤出屏幕。让地址自然换行，按钮始终可见。', 'On the mobile order details page, long addresses push the Copy button off-screen. Let the address wrap and keep the button visible.'),
    extra: t('只改订单详情页的地址区域。桌面布局保持不变。复制结果要保留原文，不能插入额外换行。', 'Only edit the address area in order details. Keep the desktop layout intact. Copy the original text without inserting line breaks.'),
  },
}
