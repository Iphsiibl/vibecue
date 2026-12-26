import { t } from '../i18n.js'

const paths = {
  idea: [
    t('一句话想法', 'Rough idea'), t('从一次真实使用开始', 'Start with a real use case'),
    t('让我回忆最近一次遇到这个问题的情景。用「谁在什么情况下要完成什么」概括需求，找出旧办法最费力的一步。', 'Ask about the last time this problem occurred. Identify who needed to do what, under which circumstances, and the hardest part of their current workaround.'),
  ],
  discovery: [
    t('产品经理访谈', 'Product interview'), t('从用户目标追问到具体行为', 'Trace a goal to a concrete action'),
    t('像产品经理一样追问触发事件、当前做法、阻碍和期望结果。当我提出某项功能时，先弄清它要解决的问题。', 'Interview me about the trigger, current approach, obstacle, and desired outcome. When I suggest a feature, establish what problem it solves.'),
  ],
  reference: [
    t('拆解参考产品', 'Study a reference'), t('找出值得借鉴的使用路径', 'Identify the useful interaction'),
    t('请我指出参考产品中想借鉴的一次操作。按入口、动作、反馈和结果拆解，判断哪些环节适合我的用户。看不到参考内容时请我描述，避免猜测。', 'Ask which interaction in the reference product matters. Trace its entry point, action, feedback, and result. Decide what fits my audience. Ask for a description if the reference is unavailable.'),
  ],
  trim: [
    t('收窄需求', 'Trim scope'), t('保留第一个可用版本', 'Keep the first version usable'),
    t('逐项判断去掉它后用户还能否完成核心任务。合并重复功能，找出可先人工处理的环节。说明删减带来的取舍。', 'For each feature, ask whether the core task still works without it. Merge duplicates and identify manual workarounds. Explain the trade-offs of each cut.'),
  ],
  prioritize: [
    t('MVP 排序', 'Prioritize an MVP'), t('按价值与依赖安排顺序', 'Order work by value and dependencies'),
    t('比较每项需求对核心结果的贡献、依赖和实现难度。先排出可演示的最短路径，再区分下一轮与暂不做的事项，注明判断依据。', 'Compare contribution to the main outcome, dependencies, and effort. Order the shortest demonstrable path first. Separate next-iteration work from deferred items and explain why.'),
  ],
  gaps: [
    t('检查遗漏', 'Find gaps'), t('检查权限、异常和恢复路径', 'Check access, errors, and recovery'),
    t('沿一次完整操作检查首次使用、权限不足、重复提交、失败重试、离开再返回和数据删除。优先核实会让用户卡住或丢失数据的缺口。', 'Walk through first use, missing permissions, duplicate submissions, retries, leaving and returning, and deletion. Prioritize gaps that could block users or lose their work.'),
  ],
}

const controls = [{
  id: 'pace', label: t('访谈节奏', 'Interview pace'), initial: 'one',
  options: { one: t('每轮一问', 'One at a time'), pair: t('每轮最多两问', 'Up to two per round') },
}]

function build(input) {
  const choice = typeof input?.choice === 'string' && Object.hasOwn(paths, input.choice) ? input.choice : 'idea'
  const task = typeof input?.task === 'string' ? input.task.trim() : ''
  const extra = typeof input?.extra === 'string' ? input.extra.trim() : ''
  return [
    t('请访谈我，先把产品需求说清楚。只在对话中规划，不改文件或编写代码。', 'Interview me to clarify the product requirements. Plan in this conversation only. Leave files and code untouched.'),
    task ? t('当前想法', 'Starting point') + '\n' + task : t('先请我用一句话说说想解决的问题。', 'First ask me to describe the problem in one sentence.'),
    extra && t('已知条件', 'Known constraints') + '\n' + extra,
    paths[choice][2],
    (input?.pace === 'pair'
      ? t('每轮最多问两个相关问题', 'Ask up to two related questions per round')
      : t('每轮只问一个问题', 'Ask one question at a time')) +
      t('，只追问会改变首版范围或验收的问题。等我回答后再继续，沿用已确认的信息。我不确定时，给两个日常场景让我选。确认受众、触发场景、核心操作、要保存的数据、保存位置与保留时间。', '. Ask only about gaps that could change scope or acceptance. Wait for each reply and reuse confirmed answers. If I am unsure, offer two everyday examples to choose from. Establish the audience, trigger, main action, and what data must persist, where, and for how long.'),
    t('信息足够后，输出一页简短 PRD。写清目标、首版必需功能、一条从入口到结果的最短路径和暂缓清单。分开记录已确认事实、假设与待定项。用正常、空数据、异常三个例子验收，每例写出起点、动作和可观察结果。', 'Once the essentials are clear, produce a one-page product brief (PRD). Include the goal, essentials, one path from entry to outcome, and a deferred list. Separate confirmed facts, assumptions, and open decisions. Give three acceptance examples covering normal use, empty data, and failure, each with a starting state, action, and observable result.'),
  ].filter(Boolean).join('\n\n')
}

export const interview = {
  title: t('需求访谈助手', 'Product interview'),
  summary: t('让 Agent 追问关键细节，把一句想法整理成能验收的首版需求。', 'Turn an idea into a first release with a short interview and concrete acceptance checks.'),
  heading: t('从哪里开始梳理？', 'Where should we start?'),
  action: t('准备访谈', 'Plan an interview'),
  choices: Object.fromEntries(Object.entries(paths).map(([key, [name, hint]]) => [key, [name, hint]])),
  taskLabel: t('想法或已有需求', 'Idea or requirements'),
  taskHint: t('例如，我想帮学生把一周的复习计划排进日历。', 'For example, help students fit revision sessions into their week.'),
  extraLabel: t('已经确定的条件', 'Known constraints'),
  extraHint: t('谁会用、有什么限制、哪些事先不做？', 'Who will use it? What limits or exclusions apply?'),
  example: {
    choice: 'discovery', pace: 'one',
    task: t('我想做一个学习计划应用，让大学生打开手机就知道今天先复习哪一科。', 'I want a study planner that shows students which subject to review first when they open their phone.'),
    extra: t('期末前两周使用。每天大约有一小时，第一版先不做社交打卡。', 'Students have about an hour a day in the two weeks before finals. Skip social check-ins for now.'),
  },
  controls, build,
}
