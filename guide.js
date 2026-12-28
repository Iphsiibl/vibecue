import { english, t } from './i18n.js'
import { icon } from './icons.js'

// All guide copy and links are static. Drafts and project data stay out of the markup.
function topic(question, answer) {
  return `<details>
    <summary>${question}${icon('down', 17)}</summary>
    <p>${answer}</p>
  </details>`
}

export function guideBody() {
  const steps = [
    [
      t('用一句话描述想法', 'Describe one thing you want'),
      t('例如「做个家务清单，勾选后刷新页面，完成的事还打着勾」。也可以先点「填入示例」。',
        'Try “Make a chore list that keeps completed items checked after a refresh.” Or select Try example.'),
    ],
    [
      t('把提示词发给 AI 编程助手', 'Send the prompt to your AI coding assistant'),
      t('点「打开第一步」，再点「复制当前步骤」。打开你常用的助手，粘贴提示词并发送。',
        'Select Open first step, then Copy step. Open your preferred assistant, paste the prompt, and send it.'),
    ],
    [
      t('检查结果，再继续', 'Check the result before moving on'),
      t('先看 AI 是否理解了你的想法。等页面能打开了，亲自勾一项再刷新。每一步符合预期后，回这里点「完成并继续」。',
        'First check that the assistant understood your idea. Once the page runs, tick an item and refresh. When each step looks right, return here and select Mark done.'),
    ],
  ]
  return `<div class="guide-body guide-manual">
    <p class="guide-intro">${t('提示词就是你发给 AI 的指令。VibeCue 在浏览器里帮你整理文字，不调用模型或运行代码。',
      'A prompt is an instruction you give to AI. VibeCue prepares the text in your browser. It does not call a model or run your code.')}</p>
    <ol class="guide-steps">
      ${steps.map(([title, text]) => `<li><h3>${title}</h3><p>${text}</p></li>`).join('')}
    </ol>
    <a class="primary guide-start" href="#start">${t('从第一条提示词开始', 'Create your first prompt')}${icon('arrow', 17)}</a>
    <div class="guide-topics">
      ${topic(t('怎样用一句话找到模板？', 'How do I find a template for my request?'), t(
        '在首页输入「给我的书单加一个只看收藏的开关」。按回车带入首条推荐，或点「自己选模板」。点「查看案例」可以先试用书架。想用自己的原话就点「用我的需求」，想照着示例练习就点「带入案例」。首页的「继续任务」会回到上次实际编辑或推进的步骤。',
        'Type “Add a favorites-only toggle to my reading list” on the home page. Press Enter to use the first match or select Choose a template. Select Example to try the bookshelf, then Use my request or Use example. Resume returns to the last step you edited or advanced to.'
      ))}
      ${topic(t('什么时候用工作流？', 'When should I use a workflow?'), t(
        '新建项目、修 Bug、加功能时，工作流会把任务拆成几步。目标已经明确，也可以「复制整套」。只想检查一段代码或补测试，选独立提示词。在<a href="#library">提示词库</a>按 <kbd>/</kbd> 搜索，点书签收藏常用条目。步骤里的灯泡提示仅供参考，不会一起复制。',
        'Workflows break building an app, fixing a bug, or adding a feature into steps. Use Copy all if the goal is clear. For a single review or test, choose a standalone prompt. In the <a href="#library">library</a>, press <kbd>/</kbd> to search and bookmark favorites. Lightbulb tips stay here when you copy.'
      ))}
      ${topic(t('怎么写清任务，之后再加功能？', 'How do I define a task and add a feature later?'), t(
        '在「想让 AI 做什么？」写下项目名、谁要做什么，以及怎样算成功。例如「书架 · 读者收藏一本书，刷新后还能在收藏夹找到它」。下一轮点「追加需求」，写明要新增的操作、要保留的旧功能和检查方法。可切换轮次查看旧进度，或导出 Markdown 文本。',
        'Under “What should the AI do?”, name the project, user, and expected result. Try “Bookshelf · A reader saves a book and finds it in Favorites after refreshing.” Choose Follow-up to add a change, a behavior to preserve, and a test. Switch rounds to revisit earlier work, or export all rounds as Markdown.'
      ))}
      ${topic(t('网页不好看，怎么说才具体？', 'How do I describe a visual problem?'), t(
        '在<a href="#design">前端设计</a>选喜欢的样例，勾选「字和内容太挤」等问题。把提示词和遮住个人信息的截图或页面路径一起发给助手。想分步改版，先选好语言，再点「带入分步工作流」。',
        'Pick a style in <a href="#design">Web design</a> and select an issue such as Crowded text. Send the prompt with a page path or a screenshot with private details removed. For a guided redesign, choose your language first, then select Use in a workflow.'
      ))}
      ${topic(t('AI 没有按我的想法做，怎么办？', 'What if the assistant misses the point?'), t(
        '先说清你期待的结果和实际看到的差别。反复修不好就用<a href="#rescue">急救箱</a>。需求太泛时用<a href="#enhance">提示词增强器</a>，只想改一处用<a href="#scope">精准修改助手</a>。在<a href="#presets">行为预设</a>里可把「新手友好」设为浏览器默认，单次任务也能关闭。',
        'Explain how the actual result differs from what you expected. Try the <a href="#rescue">rescue kit</a> for repeated failures, the <a href="#enhance">prompt enhancer</a> for vague requests, or <a href="#scope">precision edits</a> for one small change. In <a href="#presets">Agent presets</a>, set Beginner friendly as your browser default or turn presets off for one task.'
      ))}
      ${topic(t('换了对话或设备，怎么接着做？', 'How do I continue in a new chat or on another device?'), t(
        '同一对话通常不用重复粘贴日志。换对话时，在交接摘要写下关键决定、文件位置、验证结果和未完成项。也可以从<a href="#projects">项目空间</a>把一轮任务带入项目记忆，补上排除过的方案和下一步。存为快照可在本机继续。换设备前点「保存项目记录」下载 JSON 文件，再到新设备的<a href="#memory">项目长期记忆</a>点「载入记录」。',
        'Avoid repeating logs in the same chat. For a new chat, include key decisions, file paths, verified results, and unfinished work in the handoff. In <a href="#projects">Projects</a>, bring a round into project memory and add rejected ideas and next steps. Save a local snapshot, or use Save project record to download a JSON file. On another device, choose Load record in <a href="#memory">Project memory</a>.'
      ))}
    </div>
    <div class="privacy"><b>${t('数据留在本机', 'Stored on this device')}</b>
      <p>${t('设计和工具草稿保留在当前标签页。工作流、收藏、预设和主动保存的项目快照留在当前浏览器。分享模板链接只含语言和模板编号。请勿填写密钥或真实用户资料。',
        'Design and tool drafts stay in this tab. Workflows, bookmarks, presets, and saved project snapshots stay in this browser. Shared template links contain only the language and template ID. Keep secrets and personal data out of prompts.')}</p>
    </div>
    <div class="guide-links">
      <a href="https://github.com/Iphsiibl/vibecue/blob/main/docs/tools${english ? '.en' : ''}.md" target="_blank" rel="noopener noreferrer">${t('阅读实战案例', 'Read the walkthrough')}${icon('upRight', 15)}</a>
      <button type="button" id="clear-data">${t('清除本地记录', 'Clear local data')}</button>
    </div>
  </div>`
}
