"""Exercise v1.7 in isolated browser sessions. This suite never sends a model request."""
import re
import threading
from playwright.sync_api import expect, sync_playwright
from browser import BASE, CHANNEL, LocalSite, TestServer, isolated_page


def check_bug(browser, base, width, english):
    page, errors = isolated_page(browser, base, width, 844, english)
    loc, click = page.locator, page.click
    posted = []
    page.on('request', lambda request: posted.append(request.url) if request.method == 'POST' else None)
    issue = 'Two books with the same title, IDs 17 and 42, both light up when I star 17.' if english else '书架上有两本同名书，编号 17 和 42。只给 17 加星却都亮了。'
    answer = 'With a different title it works' if english else '改成不同书名后正常'
    observation = 'The star moved to book 42' if english else '换序后星标跑到 42 号书上'
    reply = 'Using the list index to store favorites. All tests passed.' if english else '现在按列表下标保存收藏，测试全部通过。'

    def fits():
        assert page.evaluate("""() => document.documentElement.scrollWidth <= innerWidth &&
            [...document.querySelectorAll('dialog[open], .bug-tabs, #bug-checks, .bug-check, .bug-clue, .panel-foot, .editor')]
            .every(el => el.scrollWidth <= el.clientWidth+1)""")
        if english:
            for selector in ['.work-area', '.panel-foot', '#panel-title']:
                text = loc(selector).inner_text()
                assert not re.search(r'[\u3400-\u9fff]', text), text

    def step(i):
        expect(loc(f'[data-step="{i}"]')).to_have_attribute('aria-current', 'step')

    def vote(i, value, status):
        loc(f'#bug-actual-{i}').fill(value)
        click(f'[data-check="{i}"] [data-verdict={status}]')
        expect(loc(f'[data-check="{i}"]')).to_have_attribute('data-status', status)

    click('#results a[href="#debug"]')
    loc('#task').fill(issue)
    prompt = loc('label[for=bug-answer]')
    expect(prompt).to_contain_text('42')
    question = prompt.inner_text()
    loc('#bug-answer').fill(answer)
    page.reload(wait_until='networkidle')
    expect(loc('#bug-answer')).to_have_value(answer)
    click('[data-save-answer]')
    expect(prompt).not_to_have_text(question)
    click('[data-action=copy]')
    assert answer in page.evaluate('window.copied')
    fits()
    click('[data-bug-tab=review]')
    click('[data-local-review]')
    expect(loc('#bug-local-error')).not_to_be_empty()
    loc('#bug-reply').fill(reply + ' <img src=x> private-marker-73')
    click('[data-local-review]')
    expect(loc('.bug-review')).to_contain_text(re.compile('position|行号'))
    expect(loc('.bug-review img')).to_have_count(0)
    assert 'private-marker-73' not in page.evaluate('JSON.stringify([localStorage,sessionStorage])')
    click('[data-copy-review]')
    assert re.search('sort|换序',page.evaluate('window.copied'),re.I)
    click('[data-use-hint]')
    click('[data-action=next]')
    step(1)
    expect(loc('#bug-reply')).to_have_value('')
    click('[data-action=copy]')
    copied = page.evaluate('window.copied')
    assert answer in copied and re.search('position|行号',copied)
    assert 'private-marker-73' not in copied
    fits()
    click('[data-action=next]')
    click('[data-action=next]')
    step(3)
    click('[data-action=next]')
    expect(loc('#after-copy')).to_be_visible()
    step(3)
    expect(loc('.finished')).to_have_count(0)
    expect(loc('.bug-check')).to_have_count(3)
    click('[data-check="0"] [data-verdict=pass]')
    expect(loc('[data-check="0"] .bug-error')).not_to_be_empty()
    expect(loc('[data-check="0"]')).to_have_attribute('data-status','pending')
    click('#bug-demo summary')
    click('#bug-demo [data-demo-swap]')
    expect(loc('#bug-demo [data-demo-result=swap]')).to_have_attribute('data-state','fail')
    expect(loc('.bug-check[data-status=pending]')).to_have_count(3)
    click('#bug-demo summary')
    vote(0, 'Only 17', 'pass')
    vote(1, observation, 'fail')
    fits()
    click('#bug-check-banner [data-copy-failure]')
    assert observation in page.evaluate('window.copied')
    click('#bug-check-banner [data-return]')
    step(1)
    click('[data-action=copy]')
    assert observation in page.evaluate('window.copied')
    click('#panel [data-action=close]')
    click('#jump-resume')
    step(1)
    click('[data-action=next]')
    click('[data-action=next]')
    step(3)
    expect(loc('#bug-actual-1')).to_have_value(observation)
    click('[data-retest]')
    click('#utility [data-confirm]')
    expect(loc('.bug-check[data-status=pending]')).to_have_count(3)
    expect(loc('#bug-actual-0')).to_have_value('')
    click('[data-check="2"] [data-edit-check]')
    loc('#bug-expected-2').fill('Only 42 remains starred')
    click('[data-check="2"] [data-edit-check]')
    for i,actual in enumerate(['Only book 17', 'Still 17 after sorting and reload', 'Only 42 now']):
        vote(i, actual, 'pass')
    expect(loc('#bug-check-banner')).to_have_attribute('data-status','pass')
    loc('#bug-actual-2').fill('Observed 42 only')
    expect(loc('[data-check="2"]')).to_have_attribute('data-status','pending')
    click('[data-check="2"] [data-verdict=pass]')
    click('[data-action=next]')
    expect(loc('.bug-final')).to_be_visible()
    fits()
    page.reload(wait_until='networkidle')
    expect(loc('.bug-final')).to_contain_text('Observed 42 only')
    with page.expect_download() as file:
        click('.panel-top [data-action=download]')
    md = file.value.path().read_text('utf8')
    for text in [answer, observation, 'Only 42 remains starred','Observed 42 only']:
        assert text in md
    assert 'private-marker-73' not in md
    click('[data-action=fresh]')
    loc('#new-task').fill('A new issue')
    click('#utility [type=submit]')
    step(0)
    click('[data-bug-tab=verify]')
    expect(loc('.bug-check[data-status=pending]')).to_have_count(3)
    assert observation not in loc('#panel').inner_text()
    loc('#rounds').select_option('0')
    expect(loc('.bug-final')).to_be_visible()
    assert not posted, posted
    assert not errors, errors
    page.close()
    print('PASS bug workflow', width, 'en' if english else 'zh-CN', flush=True)


if __name__ == '__main__':
    if not BASE:
        server = TestServer(('127.0.0.1',0), LocalSite)
        threading.Thread(target=server.serve_forever, daemon=True).start()
        BASE = f'http://127.0.0.1:{server.server_port}/'
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel=CHANNEL, headless=True)
        for english in (False, True):
            for width in (1366, 320):
                check_bug(browser, BASE, width, english)
        browser.close()
