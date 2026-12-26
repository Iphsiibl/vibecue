import { t } from '../i18n.js'

// Only a stable identifier is stored. The instruction follows the output language.
export const presets = {
  steady: [
    t('稳健开发', 'Steady development'),
    t('分小步修改，每步验证', 'Small changes with a check at each step'),
    t('先确认基线和最容易受影响的旧行为。把任务拆成可独立验证的小步，每一步先检查结果再继续。验证失败时保留现场，说明差异和下一步。', 'Establish a baseline and identify the existing behavior most at risk. Work in small, testable steps. Check each result before continuing. If a check fails, preserve the evidence and describe the discrepancy and next step.'),
  ],
  prototype: [
    t('极速原型', 'Rapid prototype'),
    t('先跑通一条核心路径', 'Get one useful path working first'),
    t('把精力集中在用户能亲自试用的最短路径。优先复用现有实现，推迟非必要的抽象。明确标出模拟数据、临时方案和未接通的部分，给出最短试用步骤。', 'Focus on the shortest path a user can try. Reuse what exists and defer optional abstractions. Label mock data, shortcuts, and missing integrations. Give the quickest way to try the result.'),
  ],
  design: [
    t('设计师模式', 'Design focus'),
    t('关注视觉层级与操作体验', 'Prioritize hierarchy and interaction'),
    t('从用户第一眼看到的内容和下一步动作出发，检查信息层级、留白、状态反馈和键盘焦点。涉及界面时用相同的真实内容对照宽屏和手机表现，指出未验证的状态。', 'Start with what draws attention and what users do next. Check hierarchy, spacing, feedback, and keyboard focus. For interface tasks, compare desktop and mobile with the same real content and note any states you could not check.'),
  ],
  clean: [
    t('代码洁癖', 'Clean code'),
    t('命名清晰，减少重复', 'Clear names and less duplication'),
    t('沿用项目的命名和模块边界。优先用直白的数据流和已有工具，只处理本次触及的重复逻辑。更大范围的整理列为建议，避免顺手重构。', 'Follow local naming conventions and module boundaries. Favor straightforward data flow and existing helpers. Address duplication only in the affected code. List wider cleanup separately.'),
  ],
  beginner: [
    t('新手友好', 'Beginner friendly'),
    t('用日常语言解释关键选择', 'Explain choices in everyday language'),
    t('用一个实际例子解释关键选择对使用者的影响。遇到必须决定的技术问题时，说明代价并给出建议。最后告诉我从哪里开始、点哪里、正常情况下能看到什么。', 'Explain the user impact of important choices with a concrete example. When a technical decision is needed, explain the trade-off and recommend an option. End with where to start, what to click, and what to expect.'),
  ],
  lean: [
    t('Token 节约', 'Token saver'),
    t('按需阅读，只汇报关键信息', 'Limit context and report key findings'),
    t('沿用已确认的结论。先定位与任务直接相关的文件和符号，按证据扩大范围。只返回变更摘要、必要证据和待解决问题，省略重复背景和大段日志。', 'Reuse confirmed findings. Locate relevant files and symbols before expanding the search as needed. Report changes, decisive evidence, and open questions. Skip repeated background and lengthy logs.'),
  ],
  review: [
    t('严格审查', 'Rigorous review'),
    t('找出风险，给出复查证据', 'Check risks against concrete evidence'),
    t('主动寻找会推翻当前结论的反例，优先检查回归、空输入和失败路径。按影响排序，附具体位置、复现条件和证据。明确区分已验证、推测和未测项。', 'Look for counterexamples. Prioritize regressions, empty inputs, and failure paths. Rank findings by impact and provide locations, reproduction steps, and evidence. Distinguish verified facts, hypotheses, and untested cases.'),
  ],
  autonomous: [
    t('高度自主', 'High autonomy'),
    t('自行处理可逆的常规决定', 'Handle routine, reversible choices'),
    t('在授权范围内参考项目已有做法，自行处理常规、可逆的选择。遇到阻碍时先推进独立事项。涉及额外费用、对外发布、数据丢失或范围扩大时，先说明影响并确认授权。', 'Within the authorized scope, use project conventions to resolve routine, reversible decisions. Continue independent work when blocked. Before incurring costs, publishing externally, risking data loss, or expanding scope, explain the impact and confirm authorization.'),
  ],
}

export const isPreset = id => typeof id === 'string' && Object.hasOwn(presets, id)

export function presetText(id, fallback = '') {
  const key = id == null || id === 'default' ? fallback : id
  if (!isPreset(key)) return ''
  const [title, , instruction] = presets[key]
  return t('协作偏好 · ', 'Working style · ') + title + '\n' + instruction + '\n' +
    t('以本轮明确要求和授权范围为准。若只收到这段偏好，先问我想做什么，不改项目。', 'Explicit task requirements and authorization limits take priority. If this preference is all you received, ask for the task before changing anything.')
}

export function withPreset(text, id, fallback) {
  const instruction = presetText(id, fallback)
  return instruction ? text + '\n\n' + instruction : text
}
