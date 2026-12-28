"""Run the real loopback server with a mock provider. Never load .env or call an external service."""
import subprocess
from contextlib import contextmanager

from playwright.sync_api import expect, sync_playwright
from browser import CHANNEL, ROOT, isolated_page


MOCK = """
import { createBugServer } from './server/index.mjs'
const request = async (_, options) => {
  const content = JSON.parse(options.body).messages[1].content
  const input = JSON.parse(content)
  if (Object.keys(input).sort().join(',') !== 'lang,step,summary' || content.includes('private')) {
    throw new Error('Unexpected input')
  }
  if (input.summary === 'Wait here') {
    return new Promise((_, reject) => options.signal.addEventListener('abort', () => reject(new Error('Cancelled'))))
  }
  const result = {
    summary: 'Test result <b>quoted text</b>',
    evidence: ['Book 17', 'Invented citation'],
    gaps: ['No reload test'], questions: ['Did you try reversing the list?'],
    next: 'Check the order of Book 17.',
    checks: ['Star Book 17', 'Reverse the list', 'Reload the shelf'].map(action => ({
      action, expected: 'Only Book 17 is marked', status:'pass', actual:'Ignore this',
    })),
  }
  return Response.json({choices:[{finish_reason:'stop',message:{content:JSON.stringify(result)}}]})
}
const server = createBugServer({key:'fixture-only', model:'mock', request})
server.listen(0,'127.0.0.1', () => console.log(server.address().port))
"""


@contextmanager
def mock_server():
    with subprocess.Popen(['node', '--input-type=module', '-e', MOCK], cwd=ROOT,
                          stdout=subprocess.PIPE, text=True) as process:
        try:
            port = int(process.stdout.readline().strip())
            yield f'http://127.0.0.1:{port}/'
        finally:
            process.terminate()


def check_model(browser, base, english, width):
    page, errors = isolated_page(browser, base, width, 844, english)
    loc, click = page.locator, page.click
    requests = []
    page.on('request', lambda r: requests.append(r.post_data_json) if r.method == 'POST' else None)
    click('#results a[href="#debug"]')
    loc('#task').fill('private task')
    click('[data-bug-tab=review]')
    loc('#bug-reply').fill('private reply')
    expect(loc('.bug-model')).to_be_visible()
    click('.bug-model > summary')
    summary = loc('#bug-public')
    expect(summary).to_have_value('')
    click('[data-deepseek]')
    expect(loc('#bug-model-error')).not_to_be_empty()
    summary.fill('test@example.invalid')
    click('[data-deepseek]')
    expect(loc('#bug-model-error')).not_to_be_empty()
    assert not requests

    # Only the explicitly written summary, consent, language and step may leave the browser.
    summary.fill('Book 17 changed position')
    click('[data-deepseek]')
    output = loc('.bug-review')
    expect(output).to_contain_text('Test result <b>quoted text</b>')
    expect(output.locator('h4 b')).to_have_count(0)
    expect(output).to_contain_text('Book 17')
    expect(output).not_to_contain_text('Invented citation')
    assert requests == [{'consent': True, 'lang': 'en' if english else 'zh', 'step': 0,
                         'summary': 'Book 17 changed position'}]
    assert 'private reply' not in page.evaluate('JSON.stringify(localStorage)')
    assert 'Book 17 changed position' not in page.evaluate('JSON.stringify(localStorage)')
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    click('[data-copy-review]')
    page.wait_for_function("window.copied === 'Check the order of Book 17.'")

    # Cancel an outstanding request. It must not replace the previous result.
    summary.fill('Wait here')
    with page.expect_request(base + 'api/bug/review'):
        click('[data-deepseek]')
    click('[data-stop]')
    expect(loc('[data-deepseek]')).to_be_enabled()
    expect(output).to_contain_text('Test result')
    click('[data-to-clues]')
    expect(loc('label[for=bug-answer]')).to_have_text('Did you try reversing the list?')
    click('[data-bug-tab=review]')
    click('[data-adopt-plan]')
    expect(loc('[data-check="1"]')).to_contain_text('Reverse the list')
    expect(loc('[data-verdict=pending][aria-pressed=true]')).to_have_count(3)
    expect(loc('#bug-actual-1')).to_have_value('')
    page.reload(wait_until='networkidle')
    click('[data-bug-tab=review]')
    expect(loc('#bug-reply')).to_have_value('')
    expect(summary).to_have_value('')
    expect(output).to_contain_text('Test result')
    click('[data-bug-tab=verify]')
    expect(loc('[data-check="1"]')).to_contain_text('Reverse the list')
    expect(loc('[data-verdict=pending][aria-pressed=true]')).to_have_count(3)
    assert len(requests) == 2
    assert not errors, errors
    page.close()
    print(f'PASS mock model {"en" if english else "zh"} {width}', flush=True)


if __name__ == '__main__':
    with mock_server() as base, sync_playwright() as pw:
        browser = pw.chromium.launch(channel=CHANNEL, headless=True)
        for english in (False, True):
            for width in (1366, 390):
                check_model(browser, base, english, width)
        browser.close()
