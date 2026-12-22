import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import vm from 'node:vm';

const site = path.join(import.meta.dirname, '..', 'karibucongo', 'site');
const PARTNERS = /(?:emrld\.ltd|tpembd\.com)/i;
const DRIVE = 'https://emrld.ltd/NTUxNzE3.js?t=551717';

function files(ext: string): string[] {
  return fs
    .readdirSync(site, { recursive: true, encoding: 'utf8' })
    .filter((f) => f.endsWith(ext))
    .sort();
}
const read = (f: string) => fs.readFileSync(path.join(site, f), 'utf8');

/** Everything in a page that could contact a partner host without waiting for consent. */
function ungated(html: string): string[] {
  const found: string[] = [];
  const page = html.replace(/<!--[\s\S]*?-->/g, '');
  for (const [, attrs, body] of page.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    // Inert until consent.js swaps it in, or plain data.
    const type = attrs.match(/\btype=["']?([^"'\s>]+)/i)?.[1] ?? '';
    if (type === 'text/plain' || type === 'application/ld+json') continue;
    if (PARTNERS.test(attrs) || PARTNERS.test(body)) found.push(`<script${attrs}>`.slice(0, 120));
  }
  for (const [tag] of page.matchAll(/<(?:link|iframe|img|embed|object)\b[^>]*>/gi)) {
    const url = tag.match(/\s(?:src|href|data)=["']([^"']+)/i)?.[1] ?? '';
    if (PARTNERS.test(url)) found.push(tag.slice(0, 120));
  }
  return found;
}

test('karibucongo pages never load emrld.ltd or tpembd.com before consent', () => {
  const pages = files('.html');
  assert.ok(pages.length > 60, `only ${pages.length} pages found`);
  const bad = pages.flatMap((f) => ungated(read(f)).map((hit) => `${f}: ${hit}`));
  assert.deepEqual(bad, []);
});

test('the check catches each ungated form and allows the gated ones', () => {
  assert.equal(ungated(`<script>s.src = '${DRIVE}';</script>`).length, 1);
  assert.equal(ungated(`<script async src="${DRIVE}"></script>`).length, 1);
  assert.equal(ungated('<script src="https://tpembd.com/content?x=1"></script>').length, 1);
  assert.equal(ungated('<link rel="preconnect" href="https://tpembd.com">').length, 1);
  assert.equal(ungated('<script type="text/plain" data-consent-src="https://tpembd.com/content?x=1"></script>').length, 0);
});

test('only consent.js names the partner script, with the Karibu Congo ID', () => {
  const js = files('.js').filter((f) => /emrld\.ltd/.test(read(f)));
  assert.deepEqual(js, ['consent.js']);
  assert.deepEqual(read('consent.js').match(/https:\/\/emrld\.ltd\/[^'"\s]+/g), [DRIVE]);
});

test('karibucongo pages that queue a consent script also load consent.js', () => {
  for (const f of files('.html')) {
    const html = read(f);
    if (!/__samoriConsentQueue|data-consent-src/.test(html)) continue;
    assert.match(html, /src\s*=\s*["']\/consent\.js/, `${f} never loads consent.js`);
    for (const [, args] of html.matchAll(/__samoriConsentQueue \|\| \[\]\)\.push\(([^)]*)\)/g)) {
      for (const [, name] of args.matchAll(/'([^']+)'/g)) {
        assert.ok(read('consent.js').includes(`'${name}': function`), `${f} queues unknown loader ${name}`);
      }
    }
  }
});

/** Runs consent.js in a minimal fake page and returns the URLs it adds to <head>. */
function run(choice: 'granted' | 'denied' | null) {
  const added: string[] = [];
  const el = () => ({ style: {}, setAttribute() {}, appendChild() {}, addEventListener() {}, isConnected: true });
  const store = choice && JSON.stringify({ v: choice, t: Date.now() });
  const win: Record<string, unknown> = {
    __samoriConsentQueue: ['kc-travelpayouts', 'google-fonts', 'kc-travelpayouts'],
    addEventListener() {},
  };
  const document = {
    currentScript: null,
    readyState: 'complete',
    addEventListener() {},
    documentElement: {},
    body: el(),
    head: { appendChild: (n: { src?: string; href?: string }) => added.push(n.src ?? n.href ?? '') },
    createElement: el,
    createTextNode: el,
    querySelector: () => null,
    querySelectorAll: () => [],
  };
  vm.runInNewContext(read('consent.js'), {
    window: win,
    document,
    localStorage: { getItem: () => store, setItem() {} },
    setTimeout() {},
    clearTimeout() {},
  });
  return added;
}

test('consent.js loads the queued scripts only after Accept, and only once', () => {
  assert.deepEqual(run(null), []);
  assert.deepEqual(run('denied'), []);
  const added = run('granted');
  assert.equal(added.filter((u) => u === DRIVE).length, 1);
  assert.equal(added.length, 2);
});

const YOUTUBE = /(?:youtube(?:-nocookie)?\.com|youtu\.be|ytimg\.com|googlevideo\.com|ggpht\.com)/i;

/** YouTube iframes, thumbnails or scripts that would load before consent. */
function ungatedVideo(html: string): string[] {
  const page = html.replace(/<!--[\s\S]*?-->/g, '');
  const found: string[] = [];
  for (const [tag] of page.matchAll(/<(?:iframe|img|script|link|embed|object|source|video)\b[^>]*>/gi)) {
    const url = tag.match(/\s(?:src|href|data|poster|srcset)=["']([^"']+)/i)?.[1] ?? '';
    if (YOUTUBE.test(url)) found.push(tag.slice(0, 120));
  }
  return found;
}

test('karibucongo pages never load YouTube before consent', () => {
  const bad = files('.html').flatMap((f) => ungatedVideo(read(f)).map((hit) => `${f}: ${hit}`));
  assert.deepEqual(bad, []);
  assert.equal(ungatedVideo('<iframe src="https://www.youtube-nocookie.com/embed/x"></iframe>').length, 1);
  assert.equal(ungatedVideo('<img src="https://i.ytimg.com/vi/x/hqdefault.jpg">').length, 1);
  assert.equal(ungatedVideo('<iframe hidden data-kc-video="https://www.youtube-nocookie.com/embed/x"></iframe>').length, 0);
});

test('every gated video has a placeholder with an Accept button and a YouTube link, and loads consent.js', () => {
  for (const f of files('.html')) {
    const html = read(f);
    const videos = html.match(/<iframe hidden data-kc-video=/g)?.length ?? 0;
    if (!videos) continue;
    assert.equal(html.match(/<div data-kc-video-note/g)?.length, videos, `${f}: placeholders`);
    assert.equal(html.match(/data-kc-video-accept/g)?.length, videos, `${f}: Accept buttons`);
    assert.match(html, /src\s*=\s*["']\/consent\.js/, `${f} never loads consent.js`);
  }
  assert.ok(read('consent.js').includes('loaders.videos = function'));
});
