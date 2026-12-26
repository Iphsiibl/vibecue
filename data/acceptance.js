import { t } from '../i18n.js'

const choices = {
  connected: [t('真实功能', 'Real behavior'), t('检查按钮和接口是否接通', 'Follow actions past the UI')],
  mock: [t('占位与模拟', 'Placeholders'), t('找出假数据和模拟成功', 'Distinguish mocks from real results')],
  persistence: [t('保存与刷新', 'Persistence'), t('重新打开，检查数据还在不在', 'Reload and check saved data')],
  recovery: [t('异常与恢复', 'Recovery'), t('检查失败提示、重试和重复提交', 'Check errors, retries, and duplicate actions')],
  mobile: [t('手机端', 'Mobile'), t('在窄屏上走完核心操作', 'Complete the task on a small screen')],
  regression: [t('旧功能回归', 'Regression'), t('复查旧数据和相邻功能', 'Recheck related features and older data')],
}

const rules = {
  connected: t('从用户入口操作到最终结果，核对真实服务或应用状态。登录需验证会话和受限页面，邮件需验证测试收件箱收到对应邮件。', 'Follow the action to its final effect in the service or app state. For sign-in, confirm the session and access to a restricted page. For email, check receipt in a test inbox.'),
  mock: t('用一条可区分的测试输入追踪结果来源，识别占位按钮、硬编码返回和模拟接口。把模拟环境的结果与真实集成分开。', 'Trace a distinctive test input to its source. Look for inert controls, hardcoded responses, and mocked services. Report simulated results separately from live integrations.'),
  persistence: t('用测试记录完成保存，再刷新并重新打开入口，核对关键字段、条数和原有记录是否符合预期。', 'Save a test record, reload, and reopen the entry point. Check key fields, record counts, and pre-existing test records.'),
  recovery: t('在隔离环境用无效输入或模拟中断触发一次失败，观察提示、输入保留和重试结果，确认同一次操作没有重复生效。', 'In isolation, use invalid input or a simulated interruption. Check the message, retained input, and retry outcome. Confirm one action did not take effect twice.'),
  mobile: t('在 390px 窄屏试一次完整操作，检查键盘遮挡、长文本和主按钮。写清是真机、模拟器还是仅调整窗口。', 'Complete the task at 390px width. Check keyboard overlap, long text, and access to the main action. Name the device, emulator, or resized viewport used.'),
  regression: t('挑一条受本次改动影响的旧路径，用旧格式测试数据对照既有行为。没有可用基准时注明缺口。', 'Choose one existing path affected by the change and compare its behavior with a known baseline using older-format test data. Flag any missing baseline.'),
}

const defaults = ['connected', 'mock', 'persistence', 'recovery']

function build(input) {
  const task = typeof input?.task === 'string' ? input.task.trim() : ''
  const extra = typeof input?.extra === 'string' ? input.extra.trim() : ''
  const selected = Array.isArray(input?.selected) ? input.selected : defaults
  const checks = Object.keys(choices).filter(id => selected.includes(id))
  return [
    t('请从普通用户视角验收这次交付。先确认版本、环境和可观察的成功条件。仅用获准的测试账号和隔离数据，不改代码，不触发真实付费、对外通知或生产写入。', 'Verify this delivery as an end user. Confirm the version, environment, and observable success criteria first. Use only approved test accounts and isolated data. Do not edit code, charge real users, send external notifications, or write to production.'),
    task ? t('要验收的功能\n', 'Feature to verify\n') + task
      : t('从当前任务中提取一个能实际完成的用户目标。目标不清时先问我怎样才算成功。', 'Identify a concrete user outcome in the current task. If unclear, ask what success should look like.'),
    extra && t('环境与预期\n', 'Environment and expectations\n') + extra,
    checks.length ? checks.map(id => '• ' + rules[id]).join('\n')
      : t('选择一条最短的真实操作路径，从入口走到目标结果。', 'Check the shortest real path from the entry point to the intended outcome.'),
    t('用「功能、预期、实测、验证证据、状态」表格逐项报告。只在完整观察到预期结果时标「已验证」。只覆盖一部分标「部分验证」，无法执行标「未验证」，观察到偏差标「失败」。构建通过、成功提示或模拟返回不足以证明真实功能可用。未配置邮件服务时，邮件发送必须标未验证。', 'Use a table with Feature, Expected, Observed, Evidence, and Status. Mark Verified only for a fully observed match, Partially verified for incomplete coverage, Unverified when blocked, and Failed for an observed mismatch. A passing build, success message, or mock response alone cannot verify real behavior. Email delivery stays Unverified if the mail service is not configured.'),
    t('附脱敏证据和我能照做的复查步骤，写清点哪里、做什么、会看到什么。每个未测项注明障碍和下一步，失败项指出首次偏差。', 'Include redacted evidence and plain-language steps I can repeat, with what to click, do, and expect. Give a blocker and next step for every untested part, and the first mismatch for each failure.'),
  ].filter(Boolean).join('\n\n')
}

export const acceptance = {
  title: t('产品验收助手', 'Acceptance checks'),
  summary: t('沿用户的实际操作检查交付，把已验证和未测项分开。', 'Test real user journeys and separate verified results from open questions.'),
  heading: t('哪些结果必须确认？', 'What should be verified?'),
  action: t('准备验收', 'Plan checks'),
  choices, defaults, build,
  taskLabel: t('要验收的功能', 'Feature to verify'),
  taskHint: t('例如，提交反馈后刷新页面，我应当只看到一条新记录。', 'For example, after I send feedback and reload, I should see exactly one new entry.'),
  extraLabel: t('环境与预期', 'Environment and expectations'),
  extraHint: t('例如，只能在本机预览，不能发真实邮件。请勿填写账号、密码或令牌。', 'For example, use the local preview only and never send real emails. Omit credentials and tokens.'),
  example: {
    selected: ['connected', 'mock', 'persistence', 'mobile'],
    task: t('手机上登录后收藏一篇文章。刷新后仍在收藏夹，且只出现一次。', 'Sign in on mobile and bookmark an article. It should appear exactly once after a reload.'),
    extra: t('仅使用预览环境。邮件服务还没配置，请单列登录提醒邮件的验证状态。', 'Use the preview environment only. Mail is not configured yet. Report the sign-in notification email separately.'),
  },
}
