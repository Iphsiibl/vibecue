"""Run with Python + Playwright. By default this starts a temporary local HTTP server."""
import os
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
BASE = os.environ.get('VIBECUE_URL')
CHANNEL = os.environ.get('BROWSER_CHANNEL', 'msedge' if os.name == 'nt' else 'chromium')


class LocalSite(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def log_message(self, *args):
        pass


def check_page(browser, base, width=1366, height=820):
    page = browser.new_page(viewport={'width':width, 'height':height})
    page.set_default_timeout(6000)
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.on('response', lambda response: errors.append(response.url) if response.status >= 400 else None)
    # Isolate the user's system clipboard while asserting the exact text requested for copying.
    page.add_init_script("""Object.defineProperty(navigator, 'clipboard', {
      value: {writeText: async text => { window.copied = text }}, configurable: true
    })""")
    page.goto(base, wait_until='networkidle')
    loc = page.locator
    click = page.click

    def copied():
        return page.evaluate('window.copied')

    def fits():
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        for el in loc('dialog[open], .panel-foot, .work-area, .panel-top').all():
            if el.is_visible():
                assert el.evaluate('el => el.scrollWidth <= el.clientWidth + 1'), el.get_attribute('class')

    def action(name):
        click('[data-action="' + name + '"]')

    def close():
        action('close')
        expect(loc('#panel')).not_to_be_visible()
        page.wait_for_url('**/#library')

    expect(loc('.card')).to_have_count(9)
    fits()
    page.keyboard.press('/')
    expect(loc('#search')).to_be_focused()
    loc('#search').fill('不存在的工作流')
    expect(loc('.empty')).to_be_visible()
    click('#clear')
    click('[data-category=新建项目]')
    click('[data-view=list]')
    click('[data-bookmark=mvp]')
    click('[href="#saved"]')
    expect(loc('.card')).to_have_count(1)
    click('[href="#library"]')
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
    loc('#body-text').fill('只评估本地方案')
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
    expect(loc('.card')).to_have_count(24)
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


if __name__ == '__main__':
    if not BASE:
        server = ThreadingHTTPServer(('127.0.0.1',0), LocalSite)
        threading.Thread(target=server.serve_forever,daemon=True).start()
        BASE = f'http://127.0.0.1:{server.server_port}/'
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel=CHANNEL, headless=True)
        check_page(browser, BASE)
        check_page(browser, BASE, 390, 844)
        browser.close()
