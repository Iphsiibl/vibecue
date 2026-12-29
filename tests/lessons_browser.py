"""Exercise the project-inspired library entries locally or on VIBECUE_URL."""
import re
import threading

from playwright.sync_api import expect, sync_playwright
from browser import BASE, CHANNEL, LocalSite, TestServer, isolated_page


FLOWS = ('roadmap', 'bilingual', 'showcase', 'prompt-lab')
SINGLES = (
    'single-name', 'single-pain-points', 'single-roadmap', 'single-checkpoints',
    'single-diagram', 'single-navigation', 'single-extract', 'single-github-start',
)
ROLES = (
    'single-design-tour', 'single-business-demo', 'single-ops-shift',
    'single-support-recovery', 'single-keyboard', 'single-data-check',
)


def check_lessons(browser, base, width, height, english):
    page, errors = isolated_page(browser, base, width, height, english)
    loc, click = page.locator, page.click
    url = base + ('?lang=en' if english else '')
    expect(loc('html')).to_have_attribute('lang', 'en' if english else 'zh-CN')

    def localized(text):
        assert text.strip(), page.url
        assert bool(re.search(r'[\u3400-\u9fff]', text)) != english, page.url

    def check_panel():
        # The language switch intentionally names the other language.
        localized(loc('#panel').evaluate("""el => {
          const panel = el.cloneNode(true)
          panel.querySelectorAll('[data-language]').forEach(el => el.remove())
          return panel.textContent
        }"""))
        # The mobile step menu scrolls within its row. The editor itself must fit.
        overflow = loc('html, #panel, .panel-top, .work-area, .editor, #reading, .panel-foot').evaluate_all("""
          nodes => nodes.filter(el => el.scrollWidth > el.clientWidth + 1)
                        .map(el => el.id || el.className || el.tagName)
        """)
        assert not overflow, (page.url, overflow)

    def copied(action):
        page.evaluate('window.copied = null')
        click(f'#panel [data-action="{action}"]')
        expect(loc('#after-copy')).to_be_visible()
        result = page.evaluate('window.copied')
        localized(result)
        return result

    loc('#search').fill('Computer Use' if english else '角色代入')
    expect(loc('#results [data-copy]')).to_have_count(len(ROLES))
    expect(loc('#results [data-include-task]')).to_have_count(0)
    for key in ROLES:
        title = loc(f'#results a[href="#{key}"]').inner_text().strip()
        click(f'#results [data-copy="{key}"]')
        original = page.evaluate('window.copied')
        assert 'computer-use' in original, key
        loc('#jump-situation').select_option(key)
        expect(page).to_have_url(url + '#' + key)
        expect(loc('#panel-title')).to_have_text(title)
        expect(loc('#task')).to_have_value('')
        expect(loc('#body-text')).to_have_value(original)
        check_panel()
        click('[data-action=example]')
        assert copied('copy').endswith(original)
        click('[data-action=close]')
        expect(page).to_have_url(url + '#library')
    click('#clear')
    loc('#jump-situation').select_option('prompt-lab')
    expect(page).to_have_url(url + '#prompt-lab')
    click('[data-action=close]')
    expect(page).to_have_url(url + '#library')
    loc('#search').fill('blurry screenshot' if english else '截图太糊')
    expect(loc('#suggest a').first).to_have_attribute('href', '#single-diagram')
    click('#clear')
    searches = {
        'single-readme-minimal': 'declutter my README' if english else 'README 太挤',
        'single-ui-minimal': 'reduce visual clutter' if english else '减少视觉干扰',
    }
    for kind, entries in [('flows', FLOWS), ('singles', (*SINGLES, *searches))]:
        click(f'[data-kind="{kind}"]')
        for key in entries:
            card = loc(f'#results a[href="#{key}"]')
            title = card.inner_text().strip()
            localized(title)
            card.click()
            expect(page).to_have_url(url + '#' + key)
            expect(loc('#panel-title')).to_have_text(title)
            expect(loc('#panel [data-step]')).to_have_count(4 if kind == 'flows' else 0)
            expect(loc('#reading')).to_be_visible()
            click('[data-action=example]')
            example = loc('#task').input_value()
            body = loc('#body-text').input_value()
            localized(example)
            localized(body)
            result = copied('copy')
            assert result.count(example) == result.count(body) == 1, key
            assert loc('#panel .tip p').text_content() not in result, key
            check_panel()

            if key == 'bilingual':
                click('[data-action=next]')
                expect(loc('[data-step="1"]')).to_have_attribute('aria-current', 'step')
                expect(loc('#task')).to_have_value(example)
                second = loc('#body-text').input_value()
                assert second and second != body
                whole = copied('all')
                assert whole.count(example) == 1 and body in whole and second in whole
                check_panel()
                with page.expect_download() as download:
                    click('.panel-top [data-action=download]')
                markdown = download.value.path().read_text(encoding='utf-8')
                localized(markdown)
                assert whole in markdown and '- [x]' in markdown and '- [ ]' in markdown

            click('[data-action=close]')
            expect(page).to_have_url(url + '#library')

            if key in searches:
                loc('#search').fill(searches[key])
                loc('#search').press('Enter')
                expect(page).to_have_url(url + '#' + key)
                click('[data-action=preview]')
                assert loc('.full-preview').text_content() == result, key
                click('#back-to-edit')
                click('[data-action=close]')
                expect(page).to_have_url(url + '#library')
                click('#clear')

    assert not errors, errors
    page.close()
    print(f'PASS lessons {"en" if english else "zh-CN"} {width}x{height}', flush=True)


if __name__ == '__main__':
    if not BASE:
        server = TestServer(('127.0.0.1', 0), LocalSite)
        threading.Thread(target=server.serve_forever, daemon=True).start()
        BASE = f'http://127.0.0.1:{server.server_port}/'
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel=CHANNEL, headless=True)
        for english in (False, True):
            check_lessons(browser, BASE, 1366, 820, english)
            check_lessons(browser, BASE, 390, 844, english)
        browser.close()
