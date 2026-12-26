import assert from 'node:assert/strict'
import test from 'node:test'
import { audit } from '../data/audit.js'
import { acceptance } from '../data/acceptance.js'
import { checkpoint } from '../data/checkpoint.js'
import { deploy } from '../data/deploy.js'

test('交付工具可用默认值，保留两段原始输入和示例，非法输入安全回退', () => {
  const invalid = {
    task: ['invalid'], extra: 42, selected: true, choice: '__proto__',
    mode: 'constructor', platform: 'toString', symptom: ['refresh'],
  }
  const custom = { task: '打开 <order> & 确认\nCheck totals', extra: '保留旧版本\nDo not edit files' }
  for (const tool of [audit, acceptance, checkpoint, deploy]) {
    const initial = tool.build()
    assert.ok(initial.trim())
    for (const input of [null, [], {}, invalid, { task: ' ', extra: '\n' }]) {
      assert.equal(tool.build(input), initial)
    }
    for (const input of [custom, tool.example]) {
      const result = tool.build(Object.freeze({ ...input }))
      for (const part of [input.task, input.extra]) assert.equal(result.split(part).length, 2)
    }
    for (const { id, options, initial: value } of tool.controls || []) {
      assert.ok(Object.hasOwn(options, value))
      assert.ok(Object.hasOwn(options, tool.example[id]))
      assert.equal(tool.build({ [id]: value }), initial)
    }
    if (!tool.defaults) assert.ok(Object.hasOwn(tool.choices, tool.example.choice))
  }
})

test('体检与验收只列出选中的检查，去重后按页面顺序输出，可取消全部', () => {
  for (const tool of [audit, acceptance]) {
    const ids = Object.keys(tool.choices)
    const lines = selected => tool.build({ selected }).split('\n').filter(line => line.startsWith('• '))
    const all = lines(ids)
    assert.equal(new Set(all).size, ids.length)
    assert.deepEqual(lines([]), [])
    assert.deepEqual(lines([...ids].reverse()), all)
    assert.deepEqual(lines(undefined), lines(tool.defaults))
    assert.ok(tool.example.selected.every(id => ids.includes(id)))
    ids.forEach((id, index) => {
      assert.deepEqual(lines([id, id, null, ['bad'], 'constructor']), [all[index]])
    })
  }
})

test('八类项目体检保持只读，按影响分组，明确证据和授权边界', () => {
  const ids = Object.keys(audit.choices)
  assert.equal(ids.length, 8)
  const report = audit.build({ selected: ids })
  for (const phrase of [/只读/, /自动重构/, /优先处理、建议近期处理、后续优化、当前良好/,
    /文件位置或可复查行为/, /证据、影响、最小建议和验证方法/, /授权后再修改/,
    /不读取或展示真实记录与密钥/, /不估算提速/]) assert.match(report, phrase)
})

test('验收要求实测证据，邮件服务缺失不能算通过，兼顾手机与旧数据', () => {
  const report = acceptance.build({ selected: Object.keys(acceptance.choices) })
  for (const phrase of [/功能、预期、实测、验证证据、状态/, /已验证.*部分验证.*未验证.*失败/,
    /会话和受限页面/, /模拟接口/, /刷新并重新打开/, /重试/, /390px/, /旧格式测试数据/,
    /每个未测项注明障碍和下一步/, /不触发真实付费/]) assert.match(report, phrase)
  assert.match(acceptance.build(acceptance.example), /未配置邮件服务时，邮件发送必须标未验证/)
})

test('七种存档动作默认不写入，执行前需确认，对比始终只读', () => {
  const checks = {
    commit: /暂存区/, branch: /原分支仍指向原存档/, diff: /比较方向/,
    revert: /禁止整体回退/, merge: /保留源分支/, release: /不得挪用现有标签/, push: /不覆盖历史/,
  }
  assert.deepEqual(Object.keys(checkpoint.choices), Object.keys(checks))
  for (const [choice, behavior] of Object.entries(checks)) {
    const plan = checkpoint.build({ choice })
    assert.match(plan, behavior)
    assert.match(plan, /本轮只读/)
    assert.match(plan, /未提交改动.*备份位置和恢复路径/)
    const guided = checkpoint.build({ choice, mode: 'guided' })
    if (choice === 'diff') assert.equal(guided, plan)
    else assert.match(guided, /等我确认范围后再执行/)
    assert.match(guided, /不得丢弃未提交改动、覆盖他人工作、改写历史或强制推送/)
  }
})

test('上线规划各阶段、平台和问题可独立组合，保留线上验证和回滚边界', () => {
  const [platforms, symptoms] = deploy.controls
  assert.equal(Object.keys(deploy.choices).length, 6)
  assert.equal(Object.keys(platforms.options).length, 7)
  assert.equal(Object.keys(symptoms.options).length, 9)
  const prompts = new Set()
  for (const choice of Object.keys(deploy.choices)) {
    for (const [platform, host] of Object.entries(platforms.options)) {
      for (const [symptom, issue] of Object.entries(symptoms.options)) {
        const text = deploy.build({ choice, platform, symptom })
        if (platform !== platforms.initial) assert.ok(text.includes(host))
        if (symptom !== symptoms.initial) assert.ok(text.includes(issue))
        assert.match(text, /只读.*不执行回滚.*脱敏/)
        assert.match(text, /线上版本.*深层链接.*脚本、样式、图片.*真实业务路径/)
        prompts.add(text)
      }
    }
  }
  assert.equal(prompts.size, 6 * 7 * 9)
  assert.match(deploy.build(deploy.example), /GitHub Pages[\s\S]*前端路由回退/)
  assert.match(deploy.build({ choice: 'rollback' }), /数据库兼容性.*保护方式/)
  assert.match(deploy.build({ choice: 'choose' }), /官方来源及日期/)
})
