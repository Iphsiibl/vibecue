import { t } from './i18n.js'

function ui(root) {
  const photos = [['nature', t('山湖', 'Lake')], ['minimal', t('木椅', 'Chair')]]
  root.innerHTML = `<div class="demo-row">${photos.map(([style, title]) =>
    `<button style="display:grid"><span class="sample ${style}" style="width:72px"></span>${title}</button>`).join('')}</div>
    <button hidden style="display:grid;margin:auto"><span role="img" style="width:166px"></span>${t('返回相册', 'Back to gallery')}</button>`
  const [gallery, viewer] = root.children
  const thumbs = [...gallery.children]
  let selected
  gallery.onkeydown = e => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') thumbs.find(b => b !== e.target)?.focus()
  }
  thumbs.forEach((button, i) => button.onclick = () => {
    selected = button
    viewer.firstElementChild.className = 'sample ' + photos[i][0]
    viewer.firstElementChild.setAttribute('aria-label', photos[i][1])
    gallery.hidden = true
    viewer.hidden = false
    viewer.focus({preventScroll: true})
  })
  viewer.onclick = () => {
    viewer.hidden = true
    gallery.hidden = false
    selected.focus({preventScroll: true})
  }
  viewer.onkeydown = e => {
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); viewer.click() }
  }
}

function creative(root) {
  const points = [[17,23],[50,10],[83,24]]
  root.innerHTML = `<div style="position:relative;background:#15203b;border-radius:8px;height:88px">
    <svg width="100%" height="100%" viewBox="0 0 100 36" preserveAspectRatio="none"><polyline fill="none" stroke="#ffbd5b" stroke-width="1"/></svg>
    ${points.map(([x,y],i) => `<button aria-label="${t('星星','Star')} ${i+1}" style="position:absolute;left:${x}%;top:${y/36*100}%;transform:translate(-50%,-50%);background:transparent;border:0;color:#ffda80;font-size:24px"></button>`).join('')}
    </div><div class="demo-row"><output></output><button>${t('重画','Redraw')}</button></div>`
  const path = []
  const stars = root.firstElementChild.querySelectorAll('button')
  function draw() {
    root.querySelector('polyline').setAttribute('points', path.map(i => points[i].join(',')).join(' '))
    stars.forEach((b,i) => {
      b.textContent = path.includes(i) ? '★' : '☆'
      b.setAttribute('aria-pressed', String(path.includes(i)))
    })
    root.querySelector('output').textContent = path.length === 3 ? t('星座亮了！','Stars connected!') : t('点亮三颗星','Tap all three stars')
  }
  stars.forEach((b,i) => b.onclick = () => { if (!path.includes(i)) path.push(i); draw() })
  root.lastElementChild.querySelector('button').onclick = () => { path.length = 0; draw() }
  draw()
}

function webDesign(root) {
  root.innerHTML = `<b>${t('90 分钟，亲手做一只杯子','Shape a cup by hand in 90 minutes')}</b>
    <button class="demo-primary" aria-expanded="false">${t('查看场次','View sessions')}</button>
    <p hidden>${t('示例排期 · 周六 10:00 已满，周日 14:00 可约。','Sample schedule · Sat 10 am full, Sun 2 pm available.')}</p>`
  const sessions = root.querySelector('p')
  root.querySelector('button').onclick = e => {
    sessions.hidden = !sessions.hidden
    e.currentTarget.setAttribute('aria-expanded', String(!sessions.hidden))
  }
}

function uiRedesign(root) {
  root.innerHTML = `<div class="demo-row"><strong>${t('待处理订单','Pending orders')}</strong><button>${t('金额','Amount')} <span>↑</span></button></div>
    <div style="display:grid;gap:5px">${[36,95].map((amount,i) => `<label class="demo-row"><span><input type="checkbox"> #${i+17}</span><b>${t('¥','$')}${amount}</b></label>`).join('')}</div>
    <output></output>`
  const [,rows,count] = root.children
  const arrow = root.querySelector('button span')
  root.querySelector('button').onclick = () => {
    rows.append(rows.firstElementChild)
    arrow.textContent = arrow.textContent === '↑' ? '↓' : '↑'
  }
  rows.onchange = () => {
    const n = rows.querySelectorAll(':checked').length
    count.textContent = t(`已选 ${n} 单`, `${n} selected`)
  }
  rows.onchange()
}

function uiSystem(root) {
  const pages = [t('课程列表','Courses'), t('课程详情','Course details'), t('报名表','Signup')]
  const actions = [t('查看课程','View course'), t('立即报名','Sign up'), t('提交报名','Submit')]
  root.innerHTML = `<b></b><p>${t('水彩入门 · 4 课时','Watercolor basics · 4 lessons')}</p>
    <div class="demo-row"><input hidden aria-label="${t('昵称','Nickname')}" placeholder="${t('昵称（必填）','Nickname (required)')}">
    <button class="demo-primary" style="flex:none"></button></div><output hidden></output>`
  const [title,course,form,message] = root.children
  const [field,next] = form.children
  let step = 0
  function render() {
    title.textContent = pages[step]
    course.hidden = step === 2
    field.hidden = step !== 2
    next.textContent = actions[step]
  }
  next.onclick = () => {
    if (step < 2) { step++; render(); return }
    const valid = !!field.value.trim()
    field.setAttribute('aria-invalid', String(!valid))
    message.hidden = false
    message.textContent = valid ? t('示例校验通过，未提交。','Valid sample. Nothing sent.') : t('请填写昵称。','Enter a nickname.')
    if (!valid) field.focus()
  }
  render()
}

function roadmap(root) {
  const recipes = [[t('马铃薯炖牛肉','Eggplant stew'), t('土豆','aubergine')], [t('番茄汤','Tomato soup')]]
  root.innerHTML = `<input type="search" aria-label="${t('搜索菜谱','Find recipes')}" placeholder="${t('试搜「土豆」','Try “aubergine”')}">
    <div class="demo-row"><button></button><button></button></div><output></output>`
  const query = root.querySelector('input')
  const cards = [...root.querySelectorAll('button')]
  const saved = [false, true]
  function render() {
    const term = query.value.trim().toLowerCase()
    cards.forEach((button,i) => {
      button.hidden = !recipes[i].some(name => name.toLowerCase().includes(term))
      button.setAttribute('aria-pressed', String(saved[i]))
      button.textContent = (saved[i] ? '★ ' : '☆ ') + recipes[i][0]
    })
    const n = saved.filter(Boolean).length
    root.lastElementChild.textContent = cards.every(b => b.hidden) ? t('没有匹配的菜谱','No matching recipe') : t(`收藏夹共 ${n} 道菜`, `${n} saved`)
  }
  cards.forEach((button,i) => button.onclick = () => { saved[i] = !saved[i]; render() })
  query.oninput = render
  render()
}

function bilingual(root) {
  root.innerHTML = `<div class="demo-row"><b></b><button></button></div>
    <label><input type="checkbox"> ${t('USB 充电线','USB cable')}</label><input>`
  const title = root.querySelector('b')
  const toggle = root.querySelector('button')
  const draft = root.lastElementChild
  let en = t(false, true)
  function render() {
    title.textContent = en ? 'Packing list' : '行李清单'
    toggle.textContent = en ? t('中文','Chinese') : 'English'
    draft.placeholder = en ? 'Add an item' : '添加物品'
    draft.setAttribute('aria-label', draft.placeholder)
  }
  toggle.onclick = () => { en = !en; render() }
  render()
}

export const designDemos = {ui, creative, 'web-design':webDesign, 'ui-redesign':uiRedesign, 'ui-system':uiSystem, roadmap, bilingual}
