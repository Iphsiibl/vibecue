import { t } from '../i18n.js'

const choices = {
  product: [t('产品', 'Product'), t('限定范围和验收例子', 'Set scope and acceptance examples')],
  frontend: [t('前端', 'Frontend'), t('处理页面、操作和反馈', 'Build interactions and feedback')],
  backend: [t('后端', 'Backend'), t('负责接口、权限和数据', 'Own APIs, access, and persistence')],
  testing: [t('测试', 'Testing'), t('覆盖主路径、边界和回归', 'Test key paths and regressions')],
  review: [t('审查', 'Review'), t('核对变更风险和遗漏', 'Check risk and omissions')],
  docs: [t('文档', 'Documentation'), t('整理使用、配置和交接说明', 'Document setup and handoff')],
}

const roles = {
  product: t('产品明确首版边界，提供一条可操作的验收路径和不做清单。', 'Product defines the release boundary, a reproducible acceptance path, and exclusions.'),
  frontend: t('前端负责页面组件与交互，覆盖等待、成功、失败和重试状态。', 'Frontend owns UI components and interactions, including waiting, success, failure, and retry states.'),
  backend: t('后端负责服务与存储，约定权限、重复请求和错误返回行为。', 'Backend owns services and storage. Define permissions, duplicate request handling, and error responses.'),
  testing: t('测试先根据契约准备独立用例，联调后用真实入口复查正常、异常和旧路径。', 'Testing prepares independent cases from the contract and rechecks normal, failure, and existing flows through the real entry point after integration.'),
  review: t('审查只读核对最终差异，按影响报告文件位置、可复现风险和证据缺口，交还原负责人处理。', 'Review inspects the final diff read-only. Rank findings by impact, cite locations and evidence gaps, and return fixes to the original owner.'),
  docs: t('文档根据验证结果记录用法、配置与已知限制，不把计划中的能力写成现状。', 'Documentation records verified usage, setup, and limitations. Keep planned features separate.'),
}

const defaults = ['product', 'frontend', 'backend', 'testing', 'review']
const controls = [
  {
    id: 'capacity', label: t('协作规模', 'Team size'), initial: 'auto',
    options: { auto: t('按任务决定', 'Automatic'), solo: t('单人分阶段', 'Solo'), pair: t('最多两人', 'Up to two'), squad: t('最多四人', 'Up to four') },
  },
  {
    id: 'execution', label: t('本轮目标', 'This round'), initial: 'deliver',
    options: { deliver: t('分工并执行', 'Plan and deliver'), plan: t('只写分工方案', 'Plan only') },
  },
]

const sizeRules = {
  auto: t('按可独立验收的任务数决定人数。小任务单人完成，不为每种职责单独启动 Agent。', 'Size the team by independent deliverables. Keep small tasks solo and combine responsibilities when practical.'),
  solo: t('本轮由主 Agent 一人按依赖顺序分阶段承担全部职责，不启动其他 Agent。', 'Work solo. The lead covers every responsibility in dependency order without starting other agents.'),
  pair: t('最多两人，含主 Agent。将共享文件或有先后依赖的任务交给同一人。', 'Use at most two agents including the lead. Keep tasks that share files or depend on one another with the same owner.'),
  squad: t('最多四人，含主 Agent。只为相互独立、边界清楚的工作分派额外人手。', 'Use at most four agents including the lead. Delegate only independent work with clear boundaries.'),
}

function build(input) {
  const task = typeof input?.task === 'string' ? input.task.trim() : ''
  const extra = typeof input?.extra === 'string' ? input.extra.trim() : ''
  const capacity = typeof input?.capacity === 'string' && Object.hasOwn(sizeRules, input.capacity) ? input.capacity : 'auto'
  const selected = Array.isArray(input?.selected) ? input.selected : defaults
  const duties = Object.keys(choices).filter(id => selected.includes(id)).map(id => '• ' + roles[id])
  const plan = input?.execution === 'plan'
  return [
    plan ? t('你是主 Agent。本轮只输出分工计划和可分别复制的任务指令。不要启动子任务、修改文件或声称已经执行。', 'You are the lead. Return a plan and separate copyable assignments only. Do not launch workers, edit files, or claim execution.')
      : t('你是主 Agent。按以下分工在授权范围内推进任务，负责整合与最终验收。若我明确只要方案，以下执行步骤仅写入计划，不启动子任务或修改项目。', 'Act as the lead. Coordinate the authorized work and own integration and acceptance. If I explicitly request a plan only, describe the execution steps without starting workers or changing the project.'),
    task ? t('共同目标', 'Shared goal') + '\n' + task : t('先问我本次要交付什么、怎样算成功。收到答案后再分工。', 'Ask what to deliver and what would count as success. Wait for my answer before assigning work.'),
    extra && t('已有分工与限制', 'Existing ownership and constraints') + '\n' + extra,
    sizeRules[capacity] + (capacity === 'solo' ? '' : t('缺少并行能力时由主 Agent 逐项完成，注明实际分工。', ' If parallel work is unavailable, use a solo sequence and be explicit about who did what.')),
    duties.join('\n'),
    t('先列任务、负责人、可改路径、只读路径、前置依赖和完成证据。明确共享文件的唯一修改者。需要接口时，先对齐契约，写一组输入、返回字段、错误与重试的例子，再拆开实现。', 'Map each task to its owner, writable and read-only paths, dependencies, and completion evidence. Assign a single writer to each shared file. Agree on any interface contract first, including sample inputs, response fields, errors, and retry behavior.'),
    plan ? t('标出可并行的任务与必须等待的条件。每条任务指令只带该角色需要的上下文。', 'Mark independent work and blocking dependencies. Give each assignment only the context its owner needs.')
      : capacity === 'solo' ? t('遇到阻塞先完成其他独立工作，记录未满足的依赖，再回到阻塞点。', 'If blocked, finish independent work first. Record missing dependencies and revisit the blocker.')
        : t('依赖满足且文件互不重叠时，自动并行推进。等待期间处理其他独立任务，避免重复派工。', 'Automatically run ready tasks in parallel when file ownership is disjoint. Advance other independent work while waiting. Avoid duplicate assignments.'),
    t('交接只写变更路径、契约差异、实测结果、阻塞项和下一位负责人。遇到冲突先暂停重叠写入，保留各方修改，由主 Agent 核对差异后协调唯一负责人整合。', 'Hand off changed paths, contract differences, actual test results, blockers, and the next owner. On conflict, pause overlapping writes, preserve all edits, and have the lead reconcile differences with the designated writer.'),
    plan ? t('最后写明主 Agent 如何联调、回归和判定通过。', 'End with the lead’s plan for integration, regression checks, and acceptance criteria.')
      : t('最后由主 Agent 联调，走通真实用户路径并回归一项旧行为。列出验收证据、失败和未测项，区分模拟与真实结果。', 'The lead integrates changes, exercises the real user path, and rechecks one existing behavior. Report evidence, failures, and untested cases. Distinguish simulated from real outcomes.'),
  ].filter(Boolean).join('\n\n')
}

export const team = {
  title: t('多 Agent 编排', 'Agent teams'),
  summary: t('明确谁改哪些文件、哪些任务可并行，以及最后由谁联调验收。', 'Set file ownership, sequence parallel work, and assign final integration.'),
  heading: t('需要哪些职责？', 'Which roles are needed?'),
  action: t('安排分工', 'Plan teamwork'),
  choices, defaults, controls, build,
  taskLabel: t('共同交付目标', 'Shared deliverable'),
  taskHint: t('例如，用户在手机上收藏文章，换到电脑登录后也能找到。', 'For example, someone saves an article on their phone and can find it after signing in on a computer.'),
  extraLabel: t('已有分工与限制', 'Ownership and constraints'),
  extraHint: t('例如，同事正在改登录页面，请保留他正在做的内容。', 'For example, a teammate is editing sign-in. Leave their changes intact.'),
  example: {
    selected: [...defaults], capacity: 'pair', execution: 'deliver',
    task: t('让登录用户收藏和取消收藏文章。刷新后仍显示真实状态，请求失败时恢复按钮并允许重试。', 'Let signed-in users save and unsave articles. Persist state across reloads. Restore the button and offer retry on failure.'),
    extra: t('前端负责文章页，后端负责收藏接口。共享类型由主 Agent 维护。复查匿名浏览和重复点击。', 'Frontend owns the article page and backend owns the saved-items API. The lead owns shared types. Recheck anonymous browsing and repeated clicks.'),
  },
}
