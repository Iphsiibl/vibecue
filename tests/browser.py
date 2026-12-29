"""Run with Python + Playwright. By default this starts a temporary local HTTP server."""
import os
import re
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
BASE = os.environ.get('VIBECUE_URL')
CHANNEL = os.environ.get('BROWSER_CHANNEL', 'msedge' if os.name == 'nt' else 'chromium')
SINGLE_COUNT = 49


class TestServer(ThreadingHTTPServer):
    # Accept parallel requests for the catalog modules and workflow illustrations.
    request_queue_size = 64


class LocalSite(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def log_message(self, *args):
        pass


def isolated_page(browser, base, width, height, english):
    page = browser.new_page(viewport={'width':width, 'height':height})
    page.set_default_timeout(6000)
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.on('response', lambda response: errors.append(response.url) if response.status >= 400 else None)
    # Isolate the user's system clipboard while asserting the exact text requested for copying.
    page.add_init_script("""Object.defineProperty(navigator, 'clipboard', {
      value: {writeText: async text => { window.copied = text }}, configurable: true
    })""")
    page.goto(base + ('?lang=en' if english else ''), wait_until='networkidle')
    return page, errors


def check_page(browser, base, width=1366, height=820, english=False):
    page, errors = isolated_page(browser, base, width, height, english)
    loc = page.locator
    click = page.click

    def copied():
        return page.evaluate('window.copied')

    def check_workflow_art():
        assert loc('.card').evaluate_all("""cards => cards.length > 0 && cards.every(card => {
            const img = card.querySelector('.flow-art')
            const id = card.querySelector('h2 a').hash.slice(1)
            return img && img.naturalWidth > 0 && img.clientWidth > 0 &&
                img.getAttribute('src') === 'assets/flows/' + id + '.svg'
        })""")

    def fits():
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        for el in loc('dialog[open], .panel-foot, .work-area, .panel-top').all():
            if el.is_visible():
                assert el.evaluate('el => el.scrollWidth <= el.clientWidth + 1'), el.get_attribute('class')

    # The initial list is distraction-free. A collapsed filter still shows
    # what is applied, and clearing it leaves the search and view intact.
    expect(loc('.factory')).to_be_visible()
    assert loc('.factory').evaluate('img => img.naturalWidth > 0')
    expect(loc('#results')).to_have_class('results list')
    expect(loc('.card .number').first).to_have_text('01')
    expect(loc('[data-kind=singles]')).to_have_attribute('aria-pressed', 'true')
    expect(loc('#results [data-copy]')).to_have_count(SINGLE_COUNT)
    expect(loc('#results [data-copy]').first).to_have_attribute('data-copy', 'single-debug')
    click('[data-kind=flows]')
    check_workflow_art()
    expect(loc('#filter-panel')).to_be_hidden()
    loc('#search').fill('MVP')
    click('#filter-toggle')
    expect(loc('#filter-toggle')).to_have_attribute('aria-expanded', 'true')
    click('[data-category=新建项目]')
    loc('#sort').select_option('title')
    click('[data-view=grid]')
    fits()
    page.keyboard.press('Escape')
    expect(loc('#filter-toggle')).to_be_focused()
    expect(loc('#filter-toggle')).to_have_attribute('aria-expanded', 'false')
    expect(loc('#active-filters')).to_contain_text('New projects' if english else '新建项目')
    expect(loc('#active-filters')).to_contain_text('Name A–Z' if english else '按名称排序')
    click('#active-filters button')
    expect(loc('#active-filters')).to_be_hidden()
    expect(loc('#search')).to_have_value('MVP')
    expect(loc('#sort')).to_have_value('default')
    page.reload(wait_until='networkidle')
    expect(loc('#results')).to_have_class('results grid')
    expect(loc('#results [data-copy]')).to_have_count(SINGLE_COUNT)
    click('[data-kind=flows]')
    check_workflow_art()
    click('#filter-toggle')
    click('[data-view=list]')
    click('#filter-toggle')
    expect(loc('#results')).to_have_class('results list')

    for collection in ('saved', 'recent'):
        click(f'[data-page="{collection}"]')
        expect(loc('.empty')).to_be_visible()
        expect(loc('.factory')).to_be_hidden()
        expect(loc('#search')).to_be_hidden()
        expect(loc('#filter-toggle')).to_be_hidden()
        click('.empty button')
        expect(loc('#search')).to_be_visible()
        expect(loc('.factory')).to_be_visible()
        expect(loc('#filter-toggle')).to_be_visible()

    if english:
        check_english(page, base, fits)
        assert not errors, errors
        page.close()
        print(f'PASS en {width}x{height}: UI, language switching, progress, drafts, copy, export', flush=True)
        return

    def action(name):
        click('[data-action="' + name + '"]')

    def close():
        action('close')
        expect(loc('#panel')).not_to_be_visible()
        page.wait_for_url('**/#library')

    expect(loc('.card')).to_have_count(16)
    fits()
    page.keyboard.press('/')
    expect(loc('#search')).to_be_focused()
    loc('#search').fill('不存在的工作流')
    expect(loc('.empty')).to_be_visible()
    click('#clear')
    click('#filter-toggle')
    click('[data-category=新建项目]')
    click('[data-bookmark=mvp]')
    click('[href="#saved"]')
    expect(loc('.card')).to_have_count(1)
    click('[href="#library"]')
    click('#filter-toggle')
    click('[data-view=grid]')
    click('[href="#mvp"]')
    expect(loc('.step-menu button')).to_have_count(5)
    fits()
    action('example')
    click('details summary')
    loc('#notes').fill('仅保存在本地')
    loc('#handoff').fill('A 轮摘要 <section>')
    action('copy')
    assert 'A 轮摘要 <section>' in copied() and '自由职业者' in copied()
    assert '第 2 步' not in copied() and '选定方案' not in copied()
    action('next')
    expect(loc('#handoff')).to_have_value('')
    action('edit')
    loc('#body-text').fill('只评估本地方案')
    action('edit')
    expect(loc('#reading')).to_have_text('只评估本地方案')
    action('all')
    assert '只评估本地方案' in copied() and '5. 交付与迭代' in copied()
    assert copied().count('仅保存在本地') == 1
    page.reload(wait_until='networkidle')
    expect(loc('#body-text')).to_have_value('只评估本地方案')
    expect(loc('.checked')).to_have_count(1)
    for _ in range(4):
        action('next')
    expect(loc('.finished')).to_be_visible()
    fits()
    click('.finished [data-action=iteration]')
    loc('#new-task').fill('增加月度视图')
    click('#utility button[type=submit]')
    expect(loc('.step-menu button')).to_have_count(4)
    expect(loc('#notes')).to_have_value('仅保存在本地')
    expect(loc('#task')).to_have_value('增加月度视图')
    action('link')
    assert copied() == base + '#feature', copied()
    action('next')
    action('copy')
    assert '自由职业者' not in copied()
    loc('#rounds').select_option('0')
    expect(loc('.finished')).to_be_visible()
    with page.expect_download() as download:
        click('.panel-top [data-action=download]')
    md = download.value.path().read_text(encoding='utf-8')
    assert '增加月度视图' in md and '只评估本地方案' in md
    close()
    click('[data-kind=singles]')
    expect(loc('.card')).to_have_count(SINGLE_COUNT)
    expect(loc('.card .flow-art')).to_have_count(0)
    click('[href="#single-mvp"]')
    fits()
    loc('#task').fill('私有草稿')
    action('copy')
    assert '私有草稿' in copied()
    close()
    click('[data-copy=single-mvp]')
    assert '私有草稿' not in copied() and '第一版' in copied(), copied()
    click('[href="#recent"]')
    expect(loc('[href="#single-mvp"]')).to_be_visible()
    page.evaluate('delete navigator.clipboard; Object.defineProperty(navigator, "clipboard", {value:null})')
    click('[data-copy=single-mvp]')
    expect(loc('#utility textarea')).to_be_visible()
    page.keyboard.press('Escape')
    click('[href="#guide"]')
    click('#clear-data')
    click('#confirm')
    expect(loc('.empty')).to_be_visible()
    assert not errors, errors
    page.close()
    print(f'PASS {width}x{height}: search, copy, persistence, follow-up, export, fallback, clear', flush=True)


def check_english(page, base, fits):
    loc = page.locator
    click = page.click
    site = base + '?lang=en'
    task = 'Keep favorites after refresh'
    notes = 'Reuse local storage'
    handoff = '手动输入的交接信息'
    english_edit = 'Test two books with the same title.'
    chinese_edit = '仅中文版使用的自定义正文'

    def no_han(text):
        # A shared user note may contain Chinese even in an English prompt.
        match = re.search(r'[\u3400-\u9fff]+', text.replace(handoff, ''))
        assert not match, f'Unexpected Chinese text: {match.group()} on {page.url}'

    def english_ui():
        expect(loc('html')).to_have_attribute('lang', 'en')
        # The language switch intentionally displays the other language's name.
        no_han(page.evaluate("""() => {
          const root = document.body.cloneNode(true)
          root.querySelectorAll('[data-language], noscript, script, style').forEach(el => el.remove())
          const labels = Array.from(root.querySelectorAll('*'), el =>
            [el.title, el.alt, el.placeholder, el.getAttribute('aria-label')].join(' '))
          return [document.title, root.textContent, ...labels].join(' ')
        }"""))
        fits()

    def copied(selector):
        page.evaluate('window.copied = null')
        click(selector)
        page.wait_for_function("typeof window.copied === 'string' && window.copied.length > 0")
        text = page.evaluate('window.copied')
        no_han(text)
        return text

    def shared_step():
        expect(loc('#panel')).to_be_visible()
        expect(loc('[data-step="1"]')).to_have_attribute('aria-current', 'step')
        expect(loc('.checked')).to_have_count(1)
        for selector, value in [('#task', task), ('#notes', notes), ('#handoff', handoff)]:
            expect(loc(selector)).to_have_value(value)

    expect(loc('.card')).to_have_count(16)
    english_ui()
    click('[data-bookmark=mvp]')
    click('[href="#saved"]')
    expect(loc('.card')).to_have_count(1)
    click('header.site-head button.language')
    expect(page).to_have_url(base + '#saved')
    expect(loc('html')).to_have_attribute('lang', 'zh-CN')
    expect(loc('.card')).to_have_count(1)
    click('header.site-head button.language')
    expect(page).to_have_url(site + '#saved')
    expect(loc('.card')).to_have_count(1)
    english_ui()
    click('[href="#library"]')
    click('[data-kind=flows]')
    click('#filter-toggle')
    click('[data-category=新建项目]')
    click('[href="#mvp"]')
    expect(loc('.step-menu button')).to_have_count(5)
    english_ui()
    click('[data-action=example]')
    example = loc('#task').input_value()
    assert example and example in copied('[data-action=copy]')
    loc('#task').fill(task)
    click('details summary')
    loc('#notes').fill(notes)
    click('[data-action=next]')
    loc('#handoff').fill(handoff)
    click('[data-action=edit]')
    loc('#body-text').fill(english_edit)
    step = copied('[data-action=copy]')
    assert all(value in step for value in [task, notes, handoff, english_edit])
    click('#panel [data-language]')
    expect(page).to_have_url(base + '#mvp')
    expect(loc('html')).to_have_attribute('lang', 'zh-CN')
    shared_step()
    assert re.search(r'[\u3400-\u9fff]', loc('#body-text').input_value())
    click('[data-action=edit]')
    loc('#body-text').fill(chinese_edit)
    click('[data-action=copy]')
    zh_text = page.evaluate('window.copied')
    assert chinese_edit in zh_text and english_edit not in zh_text
    saved = page.evaluate("JSON.parse(localStorage.getItem('vibecue.local.v1')).work.mvp.rounds[0]")
    assert saved['edits']['1'] == chinese_edit and saved['editsEn']['1'] == english_edit
    click('#panel [data-language]')
    expect(page).to_have_url(site + '#mvp')
    shared_step()
    expect(loc('#body-text')).to_have_value(english_edit)
    english_ui()
    assert copied('[data-action=copy]') == step
    whole = copied('[data-action=all]')
    assert whole.count(english_edit) == 1 and whole.count(handoff) == 1
    assert copied('[data-action=link]') == site + '#mvp'
    with page.expect_download() as download:
        click('.panel-top [data-action=download]')
    md = download.value.path().read_text(encoding='utf-8')
    no_han(md)
    assert whole in md and '- [x]' in md and '- [ ]' in md
    click('[data-action=close]')
    click('[data-kind=singles]')
    expect(loc('.card')).to_have_count(SINGLE_COUNT)
    english_ui()
    original = copied('[data-copy=single-mvp]')
    click('[href="#single-mvp"]')
    expect(loc('#body-text')).to_have_value(original)
    english_ui()
    loc('#task').fill(task)
    assert task in copied('[data-action=copy]')
    click('[data-action=close]')
    assert copied('[data-copy=single-mvp]') == original
    click('[href="#guide"]')
    expect(loc('.guide-body')).to_be_visible()
    english_ui()
    click('#clear-data')
    expect(loc('#confirm')).to_be_visible()
    english_ui()


def check_design(browser, base, width, height, english):
    page, errors = isolated_page(browser, base, width, height, english)
    loc, click = page.locator, page.click
    task = 'Bring <booking> into focus & keep artwork visible.'
    keep = 'Preserve the calendar and links.'
    language = 'en' if english else 'zh-CN'
    url = base + ('?lang=en' if english else '')

    def check_draft(en):
        expect(page).to_have_url(base + ('?lang=en' if en else '') + '#design')
        expect(loc('html')).to_have_attribute('lang', 'en' if en else 'zh-CN')
        expect(loc('#design-page')).to_have_value('landing')
        expect(loc('#design-task')).to_have_value(task)
        expect(loc('#design-keep')).to_have_value(keep)
        for control in ['mode=create', 'style=editorial', 'focus=spacing', 'focus=hierarchy']:
            expect(loc(f'[data-{control}]')).to_have_attribute('aria-pressed', 'true')
        expect(loc('.design-body booking')).to_have_count(0)
        lines = loc('.design-body p').all_text_contents()
        assert sum(line.startswith('•') for line in lines) == 2
        text = '\n'.join(lines)
        for value in [task, keep, 'Editorial' if en else '杂志排版', '1440px', '390px']:
            assert value in text, value
        assert bool(re.search(r'[\u3400-\u9fff]', text)) != en
        page.evaluate('window.copied = null')
        click('.design-copy')
        page.wait_for_function("typeof window.copied === 'string'")
        copied = page.evaluate('window.copied')
        # The preview renders each paragraph separately, while the clipboard keeps blank lines.
        assert re.split(r'\n+', copied) == lines
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        return copied

    click('[data-page=design]')
    expect(loc('.design-body')).to_be_visible()
    expect(loc('.direction-grid [data-style]')).to_have_count(6)
    expect(loc('.design-focus [data-focus]')).to_have_count(7)
    if width <= 740:
        expect(loc('[data-quick-copy]')).to_be_in_viewport()
        click('[data-quick-copy]')
        page.wait_for_function("typeof window.copied === 'string'")
        assert re.split(r'\n+', page.evaluate('window.copied')) == loc('.design-body p').all_text_contents()
        click('[data-preview]')
        expect(loc('#design-preview')).to_be_in_viewport()
        expect(loc('.design-body')).to_be_focused()
    else:
        expect(loc('.design-quick')).not_to_be_visible()
        expect(loc('.design-copy')).to_be_in_viewport()
    expect(loc('.card a[href="#web-design"]')).to_be_visible()
    expect(loc('.card a[href="#mvp"]')).to_have_count(0)
    click('[data-mode=create]')
    loc('#design-page').select_option('landing')
    click('[data-style=editorial]')
    if width > 740:
        rule = loc('.design-body p').filter(has_text='Editorial' if english else '杂志排版')
        expect(rule).to_be_in_viewport()
    click('[data-focus=spacing]')
    click('[data-focus=hierarchy]')
    loc('#design-task').fill(task)
    loc('#design-keep').fill(keep)
    original = check_draft(english)
    click('header.site-head button.language')
    assert check_draft(not english) != original
    click('header.site-head button.language')
    assert check_draft(english) == original

    click('.design-reset')
    expect(loc('#design-task')).to_have_value('')
    expect(loc('#design-keep')).to_have_value('')
    expect(loc('#design-page')).to_have_value('general')
    expect(loc('[data-focus][aria-pressed=true]')).to_have_count(0)
    expect(loc('[data-style=auto]')).to_have_attribute('aria-pressed', 'true')
    expect(loc('.design-body')).not_to_contain_text(keep)
    click('.design-undo')
    assert check_draft(english) == original

    click('.design-next')
    expect(page).to_have_url(url + '#web-design')
    expect(loc('#task')).to_have_value(task)
    notes = loc('#notes').input_value()
    assert keep in notes and notes in original
    click('[data-action=next]')
    click('[data-action=close]')
    assert check_draft(english) == original
    click('.design-next')
    expect(loc('#rounds option')).to_have_count(1)
    expect(loc('[data-step="1"]')).to_have_attribute('aria-current', 'step')
    click('[data-action=close]')
    expect(page).to_have_url(url + '#design')

    click('[data-mode=review]')
    expect(loc('.design-body')).to_contain_text('without changing files' if english else '不修改任何文件')
    click('.design-next')
    expect(loc('[data-mode=refine]')).to_have_attribute('aria-pressed', 'true')
    expect(loc('#panel')).not_to_be_visible()
    click('.design-next')
    expect(page).to_have_url(url + '#ui-redesign')
    assert task in loc('#task').input_value()
    click('[data-action=close]')
    expect(page).to_have_url(url + '#design')
    click('[href="#guide"]')
    click('#clear-data')
    click('#confirm')
    expect(loc('#panel')).not_to_be_visible()
    expect(loc('#design-task')).to_have_value('')
    expect(loc('[data-mode=improve]')).to_have_attribute('aria-pressed', 'true')
    expect(loc('.design-body')).not_to_contain_text(keep)
    assert not errors, errors
    page.close()
    print(f'PASS design {language} {width}x{height}: preview, copy, language, reset, workflows', flush=True)


if __name__ == '__main__':
    if not BASE:
        server = TestServer(('127.0.0.1',0), LocalSite)
        threading.Thread(target=server.serve_forever,daemon=True).start()
        BASE = f'http://127.0.0.1:{server.server_port}/'
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel=CHANNEL, headless=True)
        check_page(browser, BASE)
        check_page(browser, BASE, 390, 844)
        check_page(browser, BASE, english=True)
        check_page(browser, BASE, 390, 844, english=True)
        for english in [False, True]:
            check_design(browser, BASE, 1366, 820, english)
            check_design(browser, BASE, 390, 844, english)
        browser.close()
