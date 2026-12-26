import { t } from '../i18n.js'

const choices = {
  commit: [t('保存当前进度', 'Save progress'), t('在本地留下可回看的存档', 'Record a local checkpoint')],
  branch: [t('创建实验版本', 'Try a new version'), t('保留原版，另开分支试方案', 'Keep the original on a separate branch')],
  diff: [t('对比两个版本', 'Compare versions'), t('只读查看功能和文件差异', 'Inspect behavior and files without edits')],
  revert: [t('恢复某个功能', 'Restore a feature'), t('只撤销目标变化，保留其他工作', 'Undo one change without losing other work')],
  merge: [t('合并满意的方案', 'Merge a version'), t('把实验成果带回目标分支', 'Bring tested work into the target branch')],
  release: [t('发布正式版本', 'Publish a release'), t('为选定版本打标签并发布', 'Tag and publish a specific revision')],
  push: [t('备份到云端', 'Back up online'), t('将已提交的进度同步到远端', 'Send committed work to the remote')],
}

const rules = {
  commit: t('保存进度（git commit）。区分已暂存、未暂存和新文件。只纳入指定改动，排除密钥、本地配置和无关生成物。若暂存区混有他人修改，先说明怎样隔离。核对提交差异、提交号与剩余改动。说明哪些内容只保存在本机。', 'Save progress with git commit. Separate staged, unstaged, and new files. Include only the requested changes and exclude secrets, local config, and unrelated build output. If unrelated work is staged, explain how to isolate it first. Check the commit diff, ID, and remaining edits. Explain what stays local.'),
  branch: t('创建实验版本（git branch）。记录原分支和起点提交，确认当前设计已存档。未提交的设计不会因新建分支自动保存。为实验选择新分支名，必要时用独立工作区。说明怎样分别预览两种方案，核对原分支仍指向原存档。', 'Create an experiment with git branch. Note the original branch and starting commit. Confirm the current design is saved. Creating a branch alone will not save pending edits. Choose a fresh experiment name and consider a separate worktree. Explain how to preview each design and verify the original branch still points to its checkpoint.'),
  diff: t('只读对比（git diff）。明确旧版本、新版本和比较方向，区分两个提交之间的差异与本地未提交的修改。先按功能概括用户会看到什么变化，再列相关文件和回归检查。不要切换分支或写入文件。', 'Compare with git diff in read-only mode. Identify the old and new revisions and the comparison direction. Separate committed differences from pending local edits. Summarize visible changes first, then relevant files and regression checks. Do not switch branches or write files.'),
  revert: t('恢复目标功能。先定位引入该变化的提交，核对后续依赖。独立提交可考虑 git revert 生成反向提交。若混有其他功能，只计划有针对性的逆向修改，禁止整体回退。用一个旧功能例子和一个无关的新改动分别验证，确认两者都保留所需行为。', 'Restore one feature. Identify the introducing commit and inspect later dependencies. Consider git revert for an isolated commit. For a mixed commit, plan a targeted inverse change and leave unrelated work intact. Verify the restored behavior and a separate newer change with one example each.'),
  merge: t('合并方案（git merge）。明确源分支和目标分支，核对两边独有的提交、共同修改的文件和基线测试。先在隔离环境验证组合效果。遇到有歧义的冲突时保留双方内容并列出差异，等我决定。合并后检查目标功能和一条原有路径，保留源分支。', 'Merge with git merge. Identify source and target branches, unique commits, overlapping files, and baseline tests. Verify the combination in isolation first. Preserve both sides of ambiguous conflicts and ask me to choose. Check the new feature and an existing path after the merge. Keep the source branch.'),
  release: t('准备正式版本（git tag 和 release）。核对目标提交、版本号、现有标签、测试结果、发布说明和附件。检查制品中没有敏感配置，确认公开范围和可能触发的自动部署。不得挪用现有标签。核对发布页、标签指向和下载内容，区分创建本地标签与实际发布。', 'Prepare a git tag and release. Check the target commit, version, existing tags, test results, notes, and artifacts. Exclude private configuration and confirm visibility and deployment triggers. Never move an existing tag. Check the release page, tag target, and downloads. Distinguish a local tag from publication.'),
  push: t('备份已提交的进度（git push）。先核对远端归属、可见性、源分支和目标分支，检查待发提交中的敏感内容与部署触发器。远端有分歧时停下说明，不覆盖历史。只同步指定分支，对照本地和远端提交号。单列未提交、忽略或未跟踪的内容，它们不在这次备份中。', 'Back up commits with git push. Verify remote ownership and visibility, source and destination branches, sensitive content in outgoing commits, and deployment triggers. Stop if histories diverge. Sync only the specified branch and compare local and remote commit IDs. List pending, ignored, or untracked work separately because it is outside this backup.'),
}

const controls = [{
  id: 'mode',
  label: t('操作方式', 'How to proceed'),
  options: {
    plan: t('仅查看与规划', 'Review and plan only'),
    guided: t('确认范围后执行', 'Act after confirmation'),
  },
  initial: 'plan',
}]

function build(input) {
  const choice = typeof input?.choice === 'string' && Object.hasOwn(choices, input.choice) ? input.choice : 'commit'
  const task = typeof input?.task === 'string' ? input.task.trim() : ''
  const extra = typeof input?.extra === 'string' ? input.extra.trim() : ''
  const guided = input?.mode === 'guided' && choice !== 'diff'
  return [
    t('先只读确认仓库、当前分支、提交号和未提交改动，区分我已有的工作与本次目标。用日常语言说明影响范围、备份位置和恢复路径。目标不清时，按时间和可见改动列出候选版本让我认，不要求我记住提交号。', 'Start read-only. Identify the repository, current branch, commit ID, and pending edits. Separate my existing work from this request. Explain impact, backup location, and recovery in plain language. If the target is unclear, help me identify it by date and visible changes without requiring a commit ID.'),
    task && t('本次目标\n', 'Goal\n') + task,
    extra && t('需要保留的工作\n', 'Work to preserve\n') + extra,
    rules[choice],
    guided ? t('先列出拟执行的步骤、具体对象和风险，等我确认范围后再执行。对外推送或发布须明确获准。只报告实际执行和验证的结果。', 'List the proposed steps, exact targets, and risks. Wait for my confirmation of scope before acting. Push or publish only with explicit permission. Report only actions and checks actually performed.')
      : t('本轮只读。仅给出检查结果、建议步骤和验证方法，不执行任何写入、切换、推送或发布。', 'Read-only for this turn. Provide observations, proposed steps, and verification methods only. Do not write, switch branches, push, or publish.'),
    t('不得丢弃未提交改动、覆盖他人工作、改写历史或强制推送。不要展示密钥。', 'Never discard pending changes, overwrite others’ work, rewrite history, or force-push. Keep secrets out of the report.'),
  ].filter(Boolean).join('\n\n')
}

export const checkpoint = {
  title: t('开发存档助手', 'Git checkpoints'),
  summary: t('保存进度、试验新方案或恢复功能，先看会影响什么。', 'See what will change before saving, experimenting, or restoring a feature.'),
  heading: t('想怎样管理这个版本？', 'What do you want to do?'),
  action: t('规划存档', 'Plan a checkpoint'),
  choices, controls, build,
  taskLabel: t('本次目标', 'Goal'),
  taskHint: t('例如，保留现有首页，另开一个版本试验大图布局。', 'For example, try a larger hero without losing the current homepage.'),
  extraLabel: t('需要保留的工作', 'Work to preserve'),
  extraHint: t('哪些文件、功能或其他人的修改不能动？', 'Which files, features, or edits should stay untouched?'),
  example: {
    choice: 'branch',
    mode: 'plan',
    task: t('保留当前首页 A 版，为 B 版创建实验分支，方便我分别预览。', 'Keep homepage A and create an experimental branch for B so I can preview both.'),
    extra: t('A 版的配色还没提交。另有同事在改登录页，不能把这些修改混进存档。', 'The colors in A are not committed. Keep my teammate’s login edits out of the checkpoint.'),
  },
}
