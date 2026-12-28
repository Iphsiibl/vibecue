"""Exercise both shelf fixes without changing the user's project or browser data."""
import re
import threading

from playwright.sync_api import expect, sync_playwright
from browser import BASE, CHANNEL, LocalSite, TestServer, isolated_page


def check_books(browser, base, english):
    page, errors = isolated_page(browser, base, 1100, 820, english)
    storage = 'JSON.stringify([localStorage,sessionStorage])'
    before = page.evaluate(storage)
    if not page.locator('link[href$="bug-demo.css"]').count():
        page.add_style_tag(url=base + 'bug-demo.css')
    page.evaluate("""async () => {
        const {mountBugDemo} = await import('./bug-demo.js')
        const panel = document.querySelector('#panel')
        panel.innerHTML = '<div class="editor"><details open><summary>Practice</summary><div id="bug-demo"></div></details></div>'
        panel.showModal()
        const root = document.querySelector('#bug-demo')
        mountBugDemo(root)
        window.edits = 0
        for (const event of ['input','change','click']) {
            panel.addEventListener(event, () => window.edits++)
        }
    }""")
    root = page.locator('#bug-demo')
    exercise = root.locator
    note = exercise('[data-demo-note]')

    def assert_results(star, swap, reload):
        for target, state in [('star', star), ('swap', swap), ('reload', reload)]:
            expect(exercise(f'[data-demo-result="{target}"]')).to_have_attribute('data-state', state)
        assert root.evaluate('el => el.scrollWidth <= el.clientWidth + 1')
        if english:
            assert not re.search(r'[\u3400-\u9fff]', root.inner_text())

    def starred(book):
        expect(exercise('[data-demo-book][aria-pressed=true]')).to_have_attribute('data-demo-book', str(book))

    def press(control):
        exercise(f'[data-demo-{control}]').click()

    for width in [560, 280]:
        root.evaluate('(el,w) => el.style.width = w+"px"', width)
        assert_results('pass', 'pending', 'pending')
        starred(17)
        press('swap')
        expect(exercise('[data-demo-book]').first).to_have_attribute('data-demo-book', '42')
        starred(42)
        assert_results('pass', 'fail', 'pending')
        press('reload')
        assert_results('pass', 'fail', 'fail')
        note.fill('Observation <example>')
        press('copy')
        report = page.evaluate('window.copied')
        assert all(value in report for value in ['#17', '#42', 'Observation <example>', 'row' if english else '行号'])
        press('mode=B')
        starred(17)
        expect(note).to_have_value('')
        assert_results('pass', 'pass', 'pass')
        press('mode=A')
        expect(note).to_have_value('Observation <example>')
        press('swap')
        starred(17)
        assert_results('pass', 'fail', 'fail')  # Undoing the sort cannot hide the observed failure.
        press('book="42"')
        assert_results('pending', 'pending', 'pending')
        press('book="17"')
        starred(42)
        press('reload')
        assert_results('pass', 'pending', 'pass')
        press('swap')
        starred(17)
        assert_results('pass', 'fail', 'pass')
        press('mode=B')
        starred(42)
        assert_results('pass', 'pass', 'pass')
        press('swap')
        press('book="17"')
        press('book="42"')
        press('mode=A')

    assert not page.evaluate('window.edits')
    assert page.evaluate(storage) == before
    assert not errors, errors
    page.close()
    print(f'PASS book practice {"en" if english else "zh-CN"} 560/280', flush=True)


if __name__ == '__main__':
    if not BASE:
        server = TestServer(('127.0.0.1', 0), LocalSite)
        threading.Thread(target=server.serve_forever, daemon=True).start()
        BASE = f'http://127.0.0.1:{server.server_port}/'
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel=CHANNEL, headless=True)
        for english in (False, True):
            check_books(browser, BASE, english)
        browser.close()
