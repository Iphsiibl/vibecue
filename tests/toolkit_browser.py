"""Exercise the toolkit locally or on VIBECUE_URL using browser.py's isolated clipboard."""
import re
import threading
from http.server import ThreadingHTTPServer

from playwright.sync_api import expect, sync_playwright
from browser import BASE, CHANNEL, LocalSite, isolated_page


def check_toolkit(browser, base, width, height, english):
    page, errors = isolated_page(browser, base, width, height, english)
    loc, click = page.locator, page.click
    url = base + ('?lang=en' if english else '')
    lean = 'Token saver' if english else 'Token 节约'
    task = 'Private <booking> & details\n' + 'x' * 96
    extra = '保留订单记录 / Keep existing orders'

    def fits():
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), page.url

    def copied(selector):
        page.evaluate('window.copied = null')
        click(selector)
        page.wait_for_function("typeof window.copied === 'string' && window.copied.length > 0")
        return page.evaluate('window.copied')

    def preview():
        text = copied('#kit-copy')
        assert text == loc('#kit-preview').text_content()
        assert bool(re.search(r'[\u3400-\u9fff]', text.replace(extra, ''))) != english
        fits()
        return text

    def open_tool(name):
        click('[data-page=tools]')
        expect(page).to_have_url(url + '#tools')
        expect(loc(f'#toolkit a[href="#{name}"]')).to_be_visible()
        fits()
        click(f'#toolkit a[href="#{name}"]')
        expect(page).to_have_url(url + '#' + name)
        expect(loc('#toolkit button[data-option]')).to_have_count(8)
        if english:
            assert not re.search(r'[\u3400-\u9fff]', loc('#toolkit').inner_text().replace(extra, ''))
        fits()

    open_tool('presets')
    click('[data-option=lean]')
    assert lean in preview()
    click('#kit-default')
    page.reload()

    for name, option in [('rescue', 'verify'), ('enhance', 'visual'), ('scope', 'schema')]:
        open_tool(name)
        expect(loc('#kit-preset')).to_have_value('default')
        original = preview()
        assert original.count(lean) == 1
        click('#kit-example')
        assert loc('#kit-task').input_value() and loc('#kit-task').input_value() in preview()
        click('#kit-reset')
        expect(loc('#kit-task')).to_have_value('')
        expect(loc('#kit-extra')).to_have_value('')
        click(f'[data-option={option}]')
        expect(loc(f'[data-option={option}]')).to_have_attribute('aria-pressed', 'true')
        assert preview() != original
        loc('#kit-task').fill(task)
        loc('#kit-extra').fill(extra)
        loc('#kit-preset').select_option('none')
        text = preview()
        assert lean not in text and text.count(task) == text.count(extra) == 1
        expect(loc('#kit-preview booking')).to_have_count(0)
        expect(page).to_have_url(url + '#' + name)
        if name == 'enhance':
            click('header.site-head button.language')
            expect(page).to_have_url(base + ('' if english else '?lang=en') + '#enhance')
            expect(loc('#kit-task')).to_have_value(task)
            expect(loc('#kit-extra')).to_have_value(extra)
            expect(loc('#kit-preset')).to_have_value('none')
            expect(loc('[data-option=visual]')).to_have_attribute('aria-pressed', 'true')
            assert copied('#kit-copy') != text
            click('header.site-head button.language')
            expect(page).to_have_url(url + '#enhance')
            assert preview() == text
        click('#kit-reset')
        click('#kit-undo')
        assert preview() == text
        loc('#kit-preset').select_option('lean')
        assert preview().count(lean) == 1

    click('[data-page=design]')
    expect(loc('#design-preset')).to_have_value('default')
    assert lean in copied('.design-copy')
    loc('#design-preset').select_option('none')
    assert lean not in copied('.design-copy')
    fits()
    click('[data-page=library]')
    click('[href="#mvp"]')
    expect(loc('#round-preset')).to_have_value('default')
    assert copied('[data-action=all]').count(lean) == 1
    if not loc('#round-preset').is_visible():
        click('#panel details summary')
    loc('#round-preset').select_option('none')
    assert lean not in copied('[data-action=copy]')
    assert copied('[data-action=link]') == url + '#mvp'
    click('[data-action=close]')
    click('[data-kind=singles]')
    assert lean not in copied('[data-copy=single-mvp]')

    open_tool('presets')
    click('#kit-disable')
    open_tool('scope')
    loc('#kit-preset').select_option('default')
    assert lean not in preview()
    click('[href="#guide"]')
    click('#clear-data')
    click('#confirm')
    expect(loc('#panel')).not_to_be_visible()
    expect(loc('#kit-task')).to_have_value('')
    expect(loc('#kit-extra')).to_have_value('')
    assert not errors, errors
    page.close()
    print(f'PASS toolkit {"en" if english else "zh-CN"} {width}x{height}', flush=True)


if __name__ == '__main__':
    if not BASE:
        server = ThreadingHTTPServer(('127.0.0.1', 0), LocalSite)
        threading.Thread(target=server.serve_forever, daemon=True).start()
        BASE = f'http://127.0.0.1:{server.server_port}/'
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel=CHANNEL, headless=True)
        for english in (False, True):
            check_toolkit(browser, BASE, 1366, 820, english)
            check_toolkit(browser, BASE, 390, 844, english)
        browser.close()
