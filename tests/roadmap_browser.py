"""Exercise VibeCue's planning, context, delivery and cost tools locally or on VIBECUE_URL."""
import json
import re
import threading
from http.server import ThreadingHTTPServer

from playwright.sync_api import expect, sync_playwright
from browser import BASE, CHANNEL, LocalSite, isolated_page


def check_roadmap(browser, base, width, height, english):
    page, errors = isolated_page(browser, base, width, height, english)
    loc, click = page.locator, page.click
    url = base + ('?lang=en' if english else '')
    preview = loc('#kit-preview')
    marker = 'private-draft-735'
    requests = []
    page.on('request', lambda req: requests.append(req.url))

    def check_page(name):
        expect(page).to_have_url(url + '#' + name)
        expect(loc('#toolkit')).to_have_attribute('data-page', name)
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), page.url
        if english:
            assert not re.search(r'[\u3400-\u9fff]', loc('#toolkit').inner_text()), name

    def open_tool(name):
        if page.url != url + '#tools':
            click('#toolkit .kit-back')
        click(f'#toolkit a[href="#{name}"]')
        check_page(name)

    def copied(selector):
        page.evaluate('window.copied = null')
        click(selector)
        page.wait_for_function("typeof window.copied === 'string' && window.copied.length > 0")
        return page.evaluate('window.copied')

    def download(selector, filename):
        with page.expect_download() as event:
            click(selector)
        assert event.value.suggested_filename == filename
        return event.value.path().read_bytes()

    jump = loc('#jump-situation')
    expect(jump.locator('optgroup')).to_have_count(4)
    expect(jump.locator('option')).to_have_count(20)
    for option in ('single-ui-minimal', 'single-readme-minimal'):
        expect(jump.locator(f'option[value="{option}"]')).to_have_count(1)
    jump.select_option('single-first-visit')
    expect(page).to_have_url(url + '#single-first-visit')
    expect(loc('#panel-title')).to_have_text('First-time user walkthrough' if english else '新手视角全站体验与改进')
    click('[data-action=close]')
    expect(page).to_have_url(url + '#library')
    jump.select_option('restore')
    check_page('checkpoint')
    expect(loc('[data-option=revert]')).to_have_attribute('aria-pressed','true')
    click('#kit-reset')
    click('[data-page=library]')
    jump.select_option('feature')
    expect(loc('#panel')).to_be_visible()
    loc('#task').fill('Keep my work')
    click('[data-action=close]')
    expect(loc('#jump-resume')).to_be_visible()
    click('#jump-resume')
    expect(loc('#task')).to_have_value('Keep my work')
    click('[data-action=close]')
    click('#jump a[href="#projects"]')
    check_page('projects')
    click('[data-use-round="0"]')
    check_page('memory')
    expect(loc('[data-context=goal]')).to_have_value('Keep my work')
    click('#ctx-reset')
    click('[data-page=tools]')
    check_page('tools')
    links = loc('#toolkit [data-section] a:visible')
    expect(links).to_have_count(15)
    for group, count in enumerate([4, 4, 4, 3]):
        click(f'[data-group="{group}"]')
        expect(loc(f'[data-section="{group}"]')).to_be_visible()
        expect(links).to_have_count(count)
    click('[data-group=all]')
    expect(links).to_have_count(15)

    for name in ['interview', 'decision', 'polish', 'team', 'checkpoint', 'audit', 'acceptance', 'deploy']:
        open_tool(name)
        original = preview.text_content()
        click('#kit-example')
        example = preview.text_content()
        for field in ['#kit-task', '#kit-extra']:
            value = loc(field).input_value()
            assert value and value in example, name
        for select in loc('select[data-control]').all():
            before = preview.text_content()
            alternative = select.locator('option:not(:checked)').first.get_attribute('value')
            select.select_option(alternative)
            assert preview.text_content() != before, (name, alternative)
        before = preview.text_content()
        loc('[data-option][aria-pressed=false]').first.click()
        custom = copied('#kit-copy')
        assert custom != before and custom == preview.text_content(), name
        check_page(name)
        click('#kit-reset')
        expect(loc('#kit-task')).to_have_value('')
        expect(loc('#kit-extra')).to_have_value('')
        assert preview.text_content() == original, name
        click('#kit-undo')
        assert preview.text_content() == custom, name

    open_tool('memory')
    expect(loc('#ctx-download')).to_be_disabled()
    click('#ctx-example')
    project = loc('[data-context=project]')
    project.fill(marker + ' <shelf> & books')
    loc('[data-context=issues]').fill('Unresolved issue #92')
    loc('#ctx-doc').select_option('agents')
    expect(loc('[data-context=issues]')).not_to_be_visible()
    md = download('#ctx-download', 'AGENTS.md').decode('utf-8')
    assert md == preview.text_content() and marker in md and 'Unresolved issue #92' not in md
    expect(loc('#kit-preview shelf')).to_have_count(0)
    record = download('#ctx-save', 'VibeCue-context.json')
    fields = json.loads(record)['fields']
    assert fields['project'] == project.input_value() and fields['issues'] == 'Unresolved issue #92'
    click('#ctx-reset')
    expect(project).to_have_value('')
    with page.expect_file_chooser() as chooser:
        click('#ctx-load')
    chooser.value.set_files({'name': 'record.json', 'mimeType': 'application/json', 'buffer': record})
    expect(project).to_have_value(fields['project'])
    expect(loc('#ctx-doc')).to_have_value('handoff')
    prompt = copied('#ctx-copy')
    assert prompt == preview.text_content() and fields['issues'] in prompt and marker in prompt
    check_page('memory')

    open_tool('tokens')
    expect(loc('[data-mode-id]')).to_have_count(8)
    expect(loc('[data-dial]')).to_have_count(4)
    expect(loc('[data-dial=scope]')).to_be_disabled()
    assert marker not in preview.text_content()
    loc('#ctx-include').check()
    expect(preview).to_contain_text(marker)
    line = 'shelf.load: missing favoriteId'
    raw = '\n'.join([line] * 4 + ['retry', line])
    folded = f'{line} ×4\nretry\n{line}'
    loc('#ctx-source').fill(raw)
    assert raw in preview.text_content()
    loc('#ctx-fold').check()
    expect(loc('#ctx-count')).to_contain_text(f'{len(raw)} → {len(folded)}')
    assert folded in preview.text_content()
    click('[data-mode-id=delta]')
    dial = loc('[data-dial=scope]')
    expect(dial).to_be_enabled()
    before = preview.text_content()
    dial.press('End')
    assert before != preview.text_content()
    prompt = copied('#ctx-copy')
    assert prompt == preview.text_content() and marker in prompt and folded in prompt
    loc('#ctx-include').uncheck()
    assert marker not in preview.text_content()
    check_page('tokens')
    click('.ctx-link')
    check_page('memory')
    expect(project).to_have_value(fields['project'])

    open_tool('cost')
    click('#cost-example')
    expect(loc('#cost-sample')).to_be_visible()
    expect(loc('[data-cost-row]')).to_have_count(3)
    assert loc('.cost-scenario strong').all_text_contents() == ['12.00', '22.00', '42.00']
    expect(loc('[data-scenario=growth]')).to_have_attribute('data-over', 'true')
    expect(loc('.cost-once b')).to_have_text('40.00')
    loc('[data-cost-row="0"] [data-field=name]').fill(marker + ' <api>')
    report = copied('#cost-copy-report')
    prompt = copied('#cost-copy-prompt')
    assert marker in report and 'demo.invalid' in report and report in prompt
    assert prompt == loc('#cost-preview').text_content() and prompt != report
    loc('#cost-budget').fill('-2')
    expect(loc('#cost-budget-error')).to_be_visible()
    click('#cost-reset')
    expect(loc('[data-cost-row]')).to_have_count(1)
    click('#cost-undo')
    expect(loc('[data-cost-row]')).to_have_count(3)
    check_page('cost')

    assert marker not in page.evaluate('JSON.stringify(localStorage)')
    assert not any(marker in address for address in requests)
    open_tool('memory')
    click('#ctx-snapshot')
    click('#ctx-reset')
    click('.project-save a')
    check_page('projects')
    expect(loc('.project-row').first).to_contain_text(marker)
    page.reload()
    click('[data-open-record="0"]')
    expect(project).to_have_value(fields['project'])
    click('#ctx-undo')
    expect(project).to_have_value('')
    click('.project-save a')
    click('[data-remove-record="0"]')
    click('#delete-record')
    expect(loc('[data-remove-record]')).to_have_count(0)
    open_tool('cost')
    click('[href="#guide"]')
    click('#clear-data')
    click('#confirm')
    expect(loc('#panel')).not_to_be_visible()
    expect(loc('[data-cost-row]')).to_have_count(1)
    assert marker not in page.evaluate('JSON.stringify(sessionStorage)')
    open_tool('tokens')
    expect(loc('#ctx-source')).to_have_value('')
    expect(loc('#ctx-include')).to_be_disabled()
    assert not errors, errors
    page.close()
    print(f'PASS roadmap {"en" if english else "zh-CN"} {width}x{height}', flush=True)


if __name__ == '__main__':
    if not BASE:
        server = ThreadingHTTPServer(('127.0.0.1', 0), LocalSite)
        threading.Thread(target=server.serve_forever, daemon=True).start()
        BASE = f'http://127.0.0.1:{server.server_port}/'
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel=CHANNEL, headless=True)
        for english in (False, True):
            check_roadmap(browser, BASE, 1366, 820, english)
            check_roadmap(browser, BASE, 390, 844, english)
        browser.close()
