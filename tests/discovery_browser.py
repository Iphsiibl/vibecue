"""End-to-end request routing, editable drafts, and resuming the last real step."""
import threading
from playwright.sync_api import expect, sync_playwright
from browser import BASE, CHANNEL, LocalSite, TestServer, isolated_page


def check_discovery(browser, base, width, height, english):
    page, errors = isolated_page(browser, base, width, height, english)
    loc, click = page.locator, page.click
    url = base + ('?lang=en' if english else '')
    requests = []
    page.on('request', lambda req: requests.append(req.url))
    search = loc('#search')
    resume = loc('#jump-resume')
    marker = 'draft-921'
    task = ('Add a favorites-only toggle to my reading list' if english else '给我的书单加一个只看收藏的开关') + f' <{marker}> & "test"'
    step = loc('#panel [data-step="1"]')
    notes = 'Keep the old order'

    def close():
        click('#panel [data-action=close]')
        expect(page).to_have_url(url + '#library')

    def fits():
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), page.url

    def open_first(query, destination, field):
        search.fill(query)
        expect(loc('#suggest.task-picks a').first).to_have_attribute('href', '#' + destination)
        search.press('Enter')
        expect(page).to_have_url(url + '#' + destination)
        expect(loc(field)).to_have_value(query)
        fits()

    # Browse the interactive example without persisting it, then use the original request.
    search.fill(task)
    search.press('ArrowDown')
    expect(loc('#suggest a').first).to_be_focused()
    click('#suggest [data-case=feature]')
    expect(loc('.shelf-book:visible')).to_have_count(2)
    loc('.shelf-filter [type=checkbox]').check()
    expect(loc('.shelf-book:visible')).to_have_count(1)
    click('.shelf-book:visible')
    expect(loc('.shelf-book:visible')).to_have_count(0)
    loc('.shelf-filter [type=checkbox]').uncheck()
    loc('.shelf-filter [type=search]').fill('')
    expect(loc('.shelf-book:visible')).to_have_count(3)
    page.keyboard.press('Escape')
    expect(loc('#case-view')).not_to_be_visible()
    expect(resume).to_be_hidden()
    click('#suggest [data-case=feature]')
    expect(loc('.shelf-book:visible')).to_have_count(2)
    click('[data-case-open]')
    expect(loc('#task')).to_have_value(task)
    expect(loc('#notes')).to_have_value('')
    expect(page).to_have_url(url + '#feature')
    click('#panel details summary')
    loc('#notes').fill(notes)
    click('[data-action=copy]')
    assert task in page.evaluate('window.copied')
    click('[data-action=next]')
    expect(step).to_have_attribute('aria-current', 'step')
    click('#panel [data-step="0"]')
    close()
    click('#clear')
    expect(resume.locator('.resume-task')).to_have_text(task)
    expect(resume.locator('.resume-step')).to_contain_text('2/4')
    expect(loc(marker)).to_have_count(0)
    fits()

    # Merely viewing another template or another step must not change Resume.
    click('#results [data-case=mvp]')
    expect(loc('.ledger output')).to_contain_text('34')
    loc('#case-view .demo-switch button').last.click()
    expect(loc('.ledger output')).to_contain_text('20')
    click('[data-case-open]')
    expect(loc('#task')).to_have_value('')
    close()
    page.reload(wait_until='networkidle')
    resume.click()
    expect(page).to_have_url(url + '#feature')
    expect(step).to_have_attribute('aria-current', 'step')
    expect(loc('#notes')).to_have_value(notes)
    click('#panel [data-step="0"]')
    close()
    open_first(task, 'feature', '#task')
    expect(step).to_have_attribute('aria-current', 'step')
    expect(loc('#notes')).to_have_value(notes)
    close()
    open_first(task + ' V2', 'feature', '#task')
    expect(loc('#rounds option')).to_have_count(2)
    loc('#rounds').select_option('0')
    expect(loc('#task')).to_have_value(task)
    expect(loc('#notes')).to_have_value(notes)
    close()
    resume.click()
    expect(loc('#task')).to_have_value(task + ' V2')
    close()

    # The no-match picker carries the text even if no route recognizes it.
    query = 'Zazula-314'
    search.fill(query)
    click('#results .empty [data-pick]')
    click('#results .summary a[href="#debug"]')
    expect(loc('#task')).to_have_value(query)
    close()
    click('#clear')

    # Plain aliases are navigation. A full request never silently replaces a draft.
    asset = 'Give each card an illustration' if english else '为每一个工作流配一个图'
    open_first(asset, 'single-assets', '#task')
    close()
    for choice in ('keep', 'replace'):
        search.fill(asset + ' V2')
        search.press('Enter')
        expect(loc('#utility')).to_be_visible()
        expect(loc('#task')).to_have_value(asset)
        click(f'[data-{choice}]')
        expect(loc('#task')).to_have_value(asset if choice == 'keep' else asset + ' V2')
        close()

    deploy = 'Images are missing after deployment' if english else '部署后图片不显示'
    open_first(deploy, 'deploy', '#kit-task')
    expect(loc('[data-option=diagnose]')).to_have_attribute('aria-pressed', 'true')
    expect(loc('[data-control=symptom]')).to_have_value('image')
    expect(loc('#kit-preview')).to_contain_text(deploy)
    click('[data-page=library]')
    search.fill('Deploy my image gallery to GitHub Pages')
    click('#suggest a[href="#deploy"]')
    click('#utility [data-replace]')
    expect(loc('[data-option=preflight]')).to_have_attribute('aria-pressed', 'true')
    expect(loc('[data-control=symptom]')).to_have_value('none')
    click('[data-page=library]')
    for query, route, field in [
        ('How much will my app cost?' if english else '我想知道开发成本有多高', 'cost', '#cost-task'),
        ('Please make my page look pretty' if english else '网页不好看', 'design', '#design-task'),
        ('Help me improve my prompt' if english else '请帮我优化提示词', 'enhance', '#kit-task'),
    ]:
        open_first(query, route, field)
        if route == 'cost':
            expect(loc('#cost-preview')).to_contain_text(query)
        click('[data-page=library]')

    search.fill('MVP')
    expect(loc('#suggest.task-picks')).to_have_count(0)
    search.press('Enter')
    expect(loc('#task')).to_have_value('')
    close()
    search.fill('memory')
    search.press('Enter')
    loc('#ctx-doc').select_option('decisions')
    click('[data-page=library]')
    goal = 'Please prepare my handoff' if english else '请帮我整理项目交接'
    open_first(goal, 'memory', '[data-context=goal]')
    expect(loc('[data-context=goal]')).to_be_visible()
    expect(loc('#kit-preview')).to_contain_text(goal)
    click('[data-page=library]')

    # Replacing a kit example should remove its sample notes, but not a user's notes.
    search.fill('enhance')
    search.press('Enter')
    click('#kit-reset')
    click('#kit-example')
    assert loc('#kit-extra').input_value()
    for extra in ('', 'Keep this detail'):
        if extra:
            loc('#kit-extra').fill(extra)
        click('[data-page=library]')
        query = 'Please improve my prompt ' + ('B' if extra else 'A')
        search.fill(query)
        search.press('Enter')
        click('#utility [data-replace]')
        expect(loc('#kit-task')).to_have_value(query)
        expect(loc('#kit-extra')).to_have_value(extra)
    click('[data-page=library]')

    # A second tab can move the resume target while this tab is sitting idle.
    with page.expect_popup() as popup:
        page.evaluate("href => { window.open(href, '_blank') }", url + '#mvp')
    other = popup.value
    other.locator('#task').fill(marker)
    expect(resume.locator('.resume-task')).to_have_text(marker)
    other.close()
    resume.click()
    expect(loc('#task')).to_have_value(marker)
    close()
    search.fill(task)
    click('header.site-head a[href="#guide"]')
    click('#clear-data')
    click('#confirm')
    expect(search).to_have_value('')
    expect(loc('#suggest')).not_to_be_visible()
    expect(resume).to_be_hidden()
    assert not any(marker in address for address in requests)
    assert not errors, errors
    page.close()
    print(f'PASS discovery {"en" if english else "zh-CN"} {width}x{height}', flush=True)


if __name__ == '__main__':
    if not BASE:
        server = TestServer(('127.0.0.1', 0), LocalSite)
        threading.Thread(target=server.serve_forever, daemon=True).start()
        BASE = f'http://127.0.0.1:{server.server_port}/'
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel=CHANNEL, headless=True)
        for english in (False, True):
            check_discovery(browser, BASE, 1366, 820, english)
            check_discovery(browser, BASE, 390, 844, english)
        browser.close()
