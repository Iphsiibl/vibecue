"""Check the beginner experience locally or on VIBECUE_URL with an isolated clipboard."""
import re
import threading

from playwright.sync_api import expect, sync_playwright
from browser import BASE, CHANNEL, LocalSite, TestServer, isolated_page


def check_newcomer(browser, base, width, height, english):
    page, errors = isolated_page(browser, base, width, height, english)
    loc, click = page.locator, page.click
    url = base + ('?lang=en' if english else '')
    other = base + ('' if english else '?lang=en')
    task = 'private-draft-937 </textarea><my-demo> & "notes"'
    assistant = 'AI coding assistant' if english else 'AI 编程助手'
    requests = []
    page.on('request', lambda request: requests.append(request.url))

    def fits():
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), page.url
        for el in loc('dialog[open], .work-area, .panel-foot').all():
            assert el.evaluate('el => el.scrollWidth <= el.clientWidth + 1'), el.get_attribute('class')
        expect(loc('my-demo')).to_have_count(0)

    def start(goal, text):
        click('#open-start')
        expect(page).to_have_url(url + '#start')
        click(f'[data-goal="{goal}"]')
        loc('#first-task').fill(text)
        click('#first-go')
        expect(page).to_have_url(url + '#' + goal)
        expect(loc('#task')).to_have_value(text)
        fits()

    click('header.site-head a[href="#guide"]')
    expect(loc('.guide-steps')).to_contain_text(assistant)
    click('[data-action=close]')

    # Typed text stays intact, while built-in examples follow the language.
    click('#open-start')
    expect(page).to_have_url(url + '#start')
    expect(loc('.start-body > p')).to_contain_text(assistant)
    expect(loc('[data-goal=mvp]')).to_have_attribute('aria-pressed', 'true')
    loc('#first-task').fill(task)
    click('[data-goal=debug]')
    click('#first-example')
    click('[data-goal=mvp]')
    fits()
    for target, lang in [(other, not english), (url, english)]:
        click('dialog[open] [data-language]')
        expect(page).to_have_url(target + '#start')
        expect(loc('html')).to_have_attribute('lang', 'en' if lang else 'zh-CN')
        expect(loc('#first-task')).to_have_value(task)
        click('[data-goal=debug]')
        example = loc('#first-task').input_value()
        assert example and bool(re.search(r'[\u3400-\u9fff]', example)) != lang
        click('[data-goal=mvp]')
        fits()
    click('#first-go')
    expect(page).to_have_url(url + '#mvp')
    expect(loc('#task')).to_have_value(task)
    expect(loc('#round-preset')).to_have_value('beginner')
    click('[data-action=preview]')
    preview = loc('.full-preview').text_content()
    fits()
    click('#copy-preview')
    expect(loc('#after-copy')).to_be_visible()
    expect(loc('#after-copy')).to_contain_text(assistant)
    next_label = loc('[data-action=next]').inner_text().strip()
    expect(loc('#after-copy')).to_contain_text(next_label)
    copied = page.evaluate('window.copied')
    assert copied == preview
    assert copied.count(task) == 1
    assert copied.count('Beginner friendly' if english else '新手友好') == 1
    fits()
    click('[data-action=all]')
    expect(loc('#after-copy')).to_contain_text(assistant)
    expect(loc('#after-copy')).not_to_contain_text(next_label)
    click('[data-action=next]')
    expect(loc('[data-step="1"]')).to_have_attribute('aria-current', 'step')
    click('[data-action=edit]')
    loc('#body-text').fill('Keep my edits')
    click('[data-action=undo-step]')
    expect(loc('[data-step="0"]')).to_have_attribute('aria-current', 'step')
    expect(loc('.step-menu .checked')).to_have_count(0)
    expect(loc('#task')).to_have_value(task)
    click('[data-action=next]')
    expect(loc('#body-text')).to_have_value('Keep my edits')
    click('[data-action=undo-step]')
    click('[data-action=link]')
    page.wait_for_function('expected => window.copied === expected', arg=url + '#mvp')
    click('[data-action=close]')

    # Reopening a prior request must preserve the other round and avoid duplicates.
    start('mvp', 'Second project')
    click('[data-action=close]')
    start('mvp', task)
    expect(loc('#rounds option')).to_have_count(2)
    loc('#rounds').select_option('1')
    expect(loc('#task')).to_have_value('Second project')
    click('[data-action=close]')
    for goal in ['feature', 'debug']:
        start(goal, 'New task ' + goal)
        click('[data-action=close]')

    search = loc('#search')
    search.fill('first-time user' if english else '新手视角')
    search.press('Enter')
    expect(page).to_have_url(url + '#single-first-visit')
    click('[data-action=example]')
    click('[data-action=copy]')
    expect(loc('#after-copy')).to_be_visible()
    expect(loc('#after-copy')).to_contain_text(assistant)
    expect(loc('#after-copy')).not_to_contain_text(next_label)
    result = page.evaluate('window.copied')
    for phrase in (['chore tracker', 'browser', 'GitHub'] if english else ['家务打卡', '浏览器', 'GitHub']):
        assert phrase in result
    fits()
    click('[data-action=close]')
    click('#clear')
    for query, route in [('make it pretty' if english else '网页不好看', 'design'),
                         ('prompt enhancer' if english else '提示词增强器', 'enhance')]:
        search.fill(query)
        expect(loc(f'#suggest a[href="#{route}"]').first).to_be_visible()
        fits()
        click('#clear')
    for kind, target in [('singles', 'mvp'), ('flows', 'single-spacing')]:
        click(f'[data-kind="{kind}"]')
        search.fill('Build an MVP from scratch' if target == 'mvp' else 'Give text room to breathe')
        # A single exact match with a copy action appears once, in the recommendation.
        visible = loc(f'#suggest a[href="#{target}"]:visible, #results a[href="#{target}"]:visible')
        expect(visible.first).to_be_visible()
        if target == 'single-spacing':
            expect(visible).to_have_count(1)
            expect(loc('#suggest [data-copy=single-spacing]')).to_be_visible()
            expect(loc('[data-kind=singles]')).to_have_attribute('aria-pressed', 'true')
        else:
            expect(loc('#results a[href="#mvp"]')).to_be_visible()
        click('#clear')
        expect(loc(f'[data-kind="{kind}"]')).to_have_attribute('aria-pressed', 'true')
    assert not any('private-draft-937' in request for request in requests)
    assert not errors, errors
    page.close()
    print(f'PASS newcomer {"en" if english else "zh-CN"} {width}x{height}', flush=True)


if __name__ == '__main__':
    if not BASE:
        server = TestServer(('127.0.0.1', 0), LocalSite)
        threading.Thread(target=server.serve_forever, daemon=True).start()
        BASE = f'http://127.0.0.1:{server.server_port}/'
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel=CHANNEL, headless=True)
        for english in (False, True):
            check_newcomer(browser, BASE, 1366, 820, english)
            check_newcomer(browser, BASE, 390, 844, english)
        browser.close()
