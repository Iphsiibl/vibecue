import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { flows } from '../data/flows.js'
import { singles } from '../data/singles.js'
import { flows as enFlows } from '../data/flows.en.js'
import { singles as enSingles } from '../data/singles.en.js'

const site = 'https://iphsiibl.github.io/vibecue/'

function promptBlock({ tip, prompt }) {
  // Preserve the original prompt, even if a future entry contains fenced code.
  const fence = '`'.repeat(Math.max(2, ...(prompt.match(/`+/g) || []).map(run => run.length)) + 1)
  return `> ${tip}\n\n${fence}text\n${prompt}\n${fence}`
}

function catalog(workflows, prompts, en) {
  const t = (zh, english) => en ? english : zh
  const url = site + t('', '?lang=en')
  const flowLabel = t('工作流', 'Workflows')
  const singleLabel = t('独立提示词', 'Standalone prompts')
  const sections = [
    t('**简体中文** · [English](prompts.en.md)', '[简体中文](prompts.md) · **English**')
      + ` · [${t('打开网页版', 'Open the app')} ↗](${url})`,
    '<a name="index"></a>',
    `# VibeCue · ${t('提示词全集', 'Prompt library')}`,
    t('选择下表中的任务，点击代码块右上角的复制按钮。把自己的任务和约束写在正文前，发给编程助手。工作流每次复制一步，验收后再继续。点击条目标题可在网页版编辑和保存进度。',
      'Pick a task below and use the copy button on its code block. Add your goal and constraints above the prompt before sending it to your coding assistant. For a workflow, verify each step before moving on. Open any title in the app to customize the prompt and save progress.'),
  ]

  // Group related choices together without adding another set of category translations.
  const table = [
    `| [${flowLabel}](#all-workflows) · ${workflows.length} | [${singleLabel}](#all-prompts) · ${prompts.length} |`,
    '| --- | --- |',
  ]
  const links = (items, category) => items.filter(item => item.category === category)
    .map(item => `[${item.title}](#${item.id})`).join(' · ')
  for (const category of new Set(workflows.map(item => item.category))) {
    table.push(`| ${links(workflows, category)} | ${links(prompts, category)} |`)
  }
  sections.push(table.join('\n'))

  for (const [anchor, label, items] of [
    ['all-workflows', flowLabel, workflows],
    ['all-prompts', singleLabel, prompts],
  ]) {
    sections.push(`<a name="${anchor}"></a>`, `## ${label}`)
    for (const item of items) {
      sections.push(
        `<a name="${item.id}"></a>`,
        `### [${item.title} ↗](${url}#${item.id})`,
        item.desc,
        `**${t('任务示例', 'Example task')}** · ${item.example}`,
      )
      if (item.steps) {
        for (const [i, step] of item.steps.entries()) {
          sections.push(`#### ${i + 1} · ${step.title}`, promptBlock(step))
        }
      } else {
        sections.push(promptBlock(item))
      }
      sections.push(`[↑ ${t('返回目录', 'Back to index')}](#index)`)
    }
  }
  return sections.join('\n\n') + '\n'
}

for (const [filename, content] of [
  ['docs/prompts.md', catalog(flows, singles, false)],
  ['docs/prompts.en.md', catalog(enFlows, enSingles, true)],
]) {
  const path = new URL('../' + filename, import.meta.url)
  if (process.argv.includes('--check')) {
    if (!existsSync(path) || readFileSync(path, 'utf8').replaceAll('\r\n', '\n') !== content) {
      console.error(`${filename} is missing or outdated. Run node scripts/catalog.js`)
      process.exitCode = 1
    }
  } else {
    writeFileSync(path, content)
    console.log(`Generated ${filename}`)
  }
}
