import { t } from '../i18n.js'

const choices = {
  structure: [t('项目结构', 'Structure'), t('理清模块职责和依赖', 'Trace ownership and dependencies')],
  duplication: [t('重复代码', 'Duplication'), t('找出多处维护的同一规则', 'Find rules maintained in several places')],
  maintenance: [t('可维护性', 'Maintainability'), t('评估改一处会影响哪里', 'Trace the impact of a small change')],
  debt: [t('技术债', 'Technical debt'), t('检查临时补丁和过期约定', 'Assess workarounds and stale assumptions')],
  performance: [t('性能', 'Performance'), t('对照实际等待和测量记录', 'Look for measured delays')],
  privacy: [t('数据安全', 'Data handling'), t('核对敏感信息的存放和使用', 'Review how sensitive data is handled')],
  tests: [t('测试覆盖', 'Tests'), t('确认关键行为受到保护', 'Check which behaviors tests protect')],
  docs: [t('文档', 'Documentation'), t('检查新人能否顺利接手', 'Check the handoff for a new contributor')],
}

const rules = {
  structure: t('从一个用户入口追到数据落点，标出职责不清或相互依赖的模块。', 'Trace one user action from entry point to storage. Flag unclear ownership and circular dependencies.'),
  duplication: t('对照实现同一业务规则的几处代码，指出已出现的差异。区分必要变体和重复维护。', 'Compare implementations of the same business rule. Distinguish intentional variations from copies that have drifted.'),
  maintenance: t('以一次常见的小改动为例，列出必须同步修改的位置、隐含前提和易漏的副作用。', 'Trace a typical small edit. Identify all the places that must change together, hidden assumptions, and likely side effects.'),
  debt: t('从仍在执行的临时补丁中选一处，核对原先限制是否还在，说明继续保留的代价。', 'Inspect an active workaround. Check whether the original constraint still applies and explain the ongoing cost.'),
  performance: t('从已有测量记录定位用户等待最长的环节。没有数据时只给测量步骤和比较基准，不估算提速。', 'Use existing measurements to locate the longest user wait. If evidence is missing, give a measurement plan and baseline comparison. Avoid speculative speedups.'),
  privacy: t('沿一项敏感数据的使用路径核对访问边界、存储与日志脱敏。只看代码和配置项名称，不读取或展示真实记录与密钥。', 'Trace access boundaries, storage, and log redaction for one sensitive field. Inspect code and setting names only. Never read or display private records or secret values.'),
  tests: t('把正常操作和一次失败恢复对照到具体断言，指出哪种用户可见的错误仍可能让测试通过。', 'Map a normal action and a recovery path to actual assertions. Identify a visible failure that could still leave tests green.'),
  docs: t('将文档里的启动与验证步骤对照现有脚本和目录，标出失效命令、缺少的前置条件和正确入口。', 'Compare documented setup and checks with actual scripts and paths. Flag stale commands, missing prerequisites, and the correct entry point.'),
}

const defaults = ['structure', 'maintenance', 'tests']

function build(input) {
  const task = typeof input?.task === 'string' ? input.task.trim() : ''
  const extra = typeof input?.extra === 'string' ? input.extra.trim() : ''
  const selected = Array.isArray(input?.selected) ? input.selected : defaults
  const checks = Object.keys(choices).filter(id => selected.includes(id))
  return [
    t('请只读体检当前项目。先找与目标直接相关的入口，沿必要引用检查。不要修改文件、安装依赖或自动重构。', 'Review the current project in read-only mode. Start at the relevant entry point and follow only necessary references. Do not edit files, install dependencies, or refactor.'),
    task ? t('体检范围\n', 'Scope\n') + task
      : t('先选当前项目中一个主要功能做抽查，告诉我选了什么。找不到项目时，先问我想检查哪个功能、从哪里打开。', 'Start with one core feature and name it. If you cannot access the project, first ask which feature to inspect and where to open it.'),
    extra && t('背景与限制\n', 'Context and limits\n') + extra,
    checks.length ? checks.map(id => '• ' + rules[id]).join('\n')
      : t('先用一条核心用户路径做抽查，说明抽查边界。', 'Spot-check one core user journey and state what the sample covers.'),
    t('按「优先处理、建议近期处理、后续优化、当前良好」分组。先报有证据且影响最大的问题，最多五条。每条附具体文件位置或可复查行为、证据、影响、最小建议和验证方法。良好项也要有依据，未检查和证据不足的范围单列。', 'Group results under Urgent, Address soon, Improve later, and Working well. Prioritize up to five findings by demonstrated impact. Give a file location or reproducible behavior, evidence, impact, the smallest remedy, and a way to verify it. Support positive findings too. List unexamined areas and unknowns separately.'),
    t('先用一句话告诉我最影响用户的是什么、会在哪一步遇到。到报告为止，等我选定一条发现并授权后再修改。', 'Open with one sentence about the biggest user impact and when it occurs. Stop after the report. Wait for me to choose a finding and authorize edits.'),
  ].filter(Boolean).join('\n\n')
}

export const audit = {
  title: t('项目体检中心', 'Project health check'),
  summary: t('只读检查项目，按影响排出最值得先解决的问题。', 'Review project health and prioritize findings before editing.'),
  heading: t('想检查哪些方面？', 'What needs a health check?'),
  action: t('开始体检', 'Plan a review'),
  choices, defaults, build,
  taskLabel: t('体检范围', 'Review scope'),
  taskHint: t('例如，订单模块越来越难改，想知道牵涉哪些文件。', 'For example, why does changing an order touch so many files?'),
  extraLabel: t('背景与限制', 'Context and limits'),
  extraHint: t('最近出过什么问题？哪些目录需要跳过？', 'Any recurring issues or directories to skip?'),
  example: {
    selected: ['duplication', 'maintenance', 'tests'],
    task: t('检查购物车和结算页的优惠计算。上次改满减时两处金额不同。', 'Review discount calculations in the cart and checkout. The last promotion produced different totals.'),
    extra: t('只看价格计算、调用入口和相关测试，跳过第三方支付代码。', 'Limit the review to pricing logic, callers, and related tests. Skip third-party payment code.'),
  },
}
