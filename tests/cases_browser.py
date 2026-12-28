"""Run with Python + Playwright against a temporary site or VIBECUE_URL."""
import re
import threading

from playwright.sync_api import expect, sync_playwright

from browser import BASE, CHANNEL, LocalSite, TestServer, isolated_page


def check_cases(browser, base, width, height, english):
    page, errors = isolated_page(browser, base, width, height, english)
    loc = page.locator
    url = base + ('?lang=en' if english else '')
    preview = loc('dialog#case-view[open]')
    resume = loc('#jump-resume')
    cards = loc('#results .flow-card')
    page.click('[data-kind=flows]')
    expect(cards).to_have_count(16)
    ids = cards.locator('h2 a').evaluate_all('links => links.map(link => link.hash.slice(1))')
    assert len(set(ids)) == 16
    expect(cards.locator('button[data-case]')).to_have_count(len(ids))

    # Previewing any case should leave both Recent and Resume empty.
    counts = {}
    for key in ids:
        button = cards.filter(has=loc(f'h2 a[href="#{key}"]')).locator('button[data-case]')
        expect(button).to_have_attribute('data-case', key)
        button.click()
        expect(preview).to_be_visible()
        expect(preview.locator('#case-title')).to_have_text(re.compile(r'\S'))
        expect(preview.locator('[data-case-start]')).to_be_visible()
        assert preview.evaluate('el => el.scrollWidth <= el.clientWidth + 1'), key
        counts[key] = preview.locator('.case-steps > li').count()
        assert counts[key] > 0, key
        preview.locator('[data-case-close]').click()
        expect(preview).to_have_count(0)
        expect(loc('#panel')).not_to_be_visible()
        expect(resume).to_be_hidden()

    page.click('[data-page=recent]')
    expect(loc('#results .empty')).to_be_visible()
    page.click('[data-page=library]')
    page.click('[data-kind=singles]')
    expect(loc('#results .card').first).to_be_visible()
    expect(loc('#results button[data-case]')).to_have_count(0)
    page.click('[data-kind=flows]')

    # Each case should open its own workflow and fill the task and constraints.
    for key in ids:
        page.click(f'#results button[data-case="{key}"]')
        preview.locator('[data-case-start]').click()
        expect(preview).to_have_count(0)
        expect(page).to_have_url(url + '#' + key)
        expect(loc('#panel .step-menu [data-step]')).to_have_count(counts[key])
        for field in ('#task', '#notes'):
            expect(loc(field)).to_have_value(re.compile(r'\S'))
            assert bool(re.search(r'[\u3400-\u9fff]', loc(field).input_value())) != english, key
        page.click('#panel [data-action=close]')
        expect(page).to_have_url(url + '#library')

    # Opening a different preview also preserves the task already in progress.
    expect(resume).to_be_visible()
    current = resume.get_attribute('title')
    page.click(f'#results button[data-case="{ids[0]}"]')
    preview.locator('[data-case-close]').click()
    expect(resume).to_have_attribute('title', current)
    resume.click()
    expect(page).to_have_url(url + '#' + ids[-1])
    assert not errors, errors
    page.close()
    print(f'PASS cases {"en" if english else "zh-CN"} {width}x{height}', flush=True)


if __name__ == '__main__':
    if not BASE:
        server = TestServer(('127.0.0.1', 0), LocalSite)
        threading.Thread(target=server.serve_forever, daemon=True).start()
        BASE = f'http://127.0.0.1:{server.server_port}/'
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel=CHANNEL, headless=True)
        for english in (False, True):
            check_cases(browser, BASE, 1366, 820, english)
            check_cases(browser, BASE, 390, 844, english)
        browser.close()
