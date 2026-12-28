import { t } from './i18n.js'

function toggle(root, start, back, render) {
  const button = root.querySelector('button')
  function show(switched) {
    button.textContent = switched ? back : start
    button.onclick = () => show(!switched)
    render(switched)
  }
  show(false)
}

function refactor(root) {
  root.innerHTML = `<label>${t('示例订单 · 九折，四舍五入到分', 'Sample order · 10% off, round half up')}
    <input inputmode="decimal" value="10.05"></label><output></output>`
  const amount = root.querySelector('input')
  const result = root.querySelector('output')
  function calculate() {
    const value = amount.value.trim()
    if (!/^\d{1,8}(?:\.\d{1,2})?$/.test(value)) {
      result.textContent = t('请输入金额，例如 10.05', 'Enter an amount such as 10.05')
      return
    }
    const cents = Math.round(Number(value) * 100)
    const price = (Math.round(cents * 9 / 10) / 100).toFixed(2)
    result.textContent = t(`订单页 ¥${price} · 导出 ${price}`, `Order $${price} · Export ${price}`)
  }
  amount.oninput = calculate
  calculate()
}

function release(root) {
  root.innerHTML = `<p>${t('示例文章', 'Sample article')} · /guide/start.html</p>
    <button type="button" class="demo-primary"></button><output></output>`
  toggle(root, t('改用 cover.svg', 'Use cover.svg'), t('改用 /cover.svg', 'Use /cover.svg'), relative => {
    const image = new URL(relative ? 'cover.svg' : '/cover.svg', 'https://example.invalid/guide/start.html')
    const inside = image.pathname.startsWith('/guide/')
    root.querySelector('output').textContent = image.pathname + ' · ' +
      (inside ? t('配图在站内', 'Inside /guide/') : t('配图路径超出 /guide/', 'Outside /guide/'))
  })
}

function api(root) {
  root.innerHTML = `<p>${t('模拟笔记 · 小林周五提交样稿。', 'Mock note · Lin will send the draft on Friday.')}</p>
    <output></output><div class="demo-row"><button type="button" class="demo-primary"></button>
      <button type="button">${t('取消', 'Cancel')}</button></div>`
  const [action, cancel] = root.querySelectorAll('button')
  function show(state) {
    const summary = t('小林 · 周五 · 提交样稿', 'Lin · Friday · Send draft')
    root.querySelector('output').textContent = state === 1 ? t('预览', 'Preview') + ' · ' + summary
      : state === 2 ? t('已追加', 'Appended') + ' · ' + summary : ''
    action.textContent = [t('生成摘要', 'Summarize'), t('确认追加', 'Append'), t('重试示例', 'Reset')][state]
    action.onclick = () => show((state + 1) % 3)
    cancel.hidden = state !== 1
  }
  cancel.onclick = () => show(0)
  show(0)
}

function performance(root) {
  const notes = t(['旅行日记', '清单', '旅行相册'], ['Travel diary', 'Packing', 'Travel photos'])
  root.innerHTML = `<label>${t('搜索 3 条示例笔记', 'Search 3 sample notes')}
    <input type="search" value="${t('旅行', 'travel')}"></label>
    <button type="button"></button><output></output>`
  const search = root.querySelector('input')
  function filter() {
    const hits = notes.filter(note => note.toLowerCase().includes(search.value.trim().toLowerCase()))
    root.querySelector('output').textContent = hits.join(' · ') || t('没有匹配笔记', 'No matches')
  }
  search.oninput = filter
  toggle(root, t('把清单改为旅行清单', 'Rename to Travel packing'), t('恢复原名', 'Undo rename'), edited => {
    notes[1] = edited ? t('旅行清单', 'Travel packing') : t('清单', 'Packing')
    filter()
  })
}

function promptLab(root) {
  root.innerHTML = `<p>${t('示例提示词 · 用三步画出输入、操作和结果。', 'Sample prompt · Show input, action and result in three steps.')}</p>
    <output></output><button type="button" class="demo-primary"></button>`
  toggle(root, t('换成记账教程', 'Try expenses'), t('换成书架教程', 'Try bookshelf'), expenses => {
    root.querySelector('output').textContent = expenses
      ? t('输入 28 元 → 保存 → 月支出增加 28 元', 'Enter $28 → Save → Monthly total rises by $28')
      : t('选一本书 → 点星标 → 书出现在收藏夹', 'Pick a book → Star it → Find it in Favorites')
  })
}

function showcase(root) {
  const rows = t([['书名','状态'], ['小王子','已读'], ['小岛','待读']],
    [['Title','Status'], ['The Little Prince','Read'], ['Little Island','To read']])
  root.innerHTML = `<p>${t('示例书单', 'Sample books')}</p><pre></pre><button type="button" class="demo-primary"></button>`
  toggle(root, t('转换为 Markdown', 'Convert to Markdown'), t('查看原表', 'Show source'), markdown => {
    const table = rows.map(row => markdown ? '|' + row.join('|') + '|' : row.join('  ·  '))
    if (markdown) table.splice(1, 0, '|---|---|')
    root.querySelector('pre').textContent = table.join('\n')
  })
}

export const deliveryDemos = { refactor, release, api, performance, 'prompt-lab': promptLab, showcase }
