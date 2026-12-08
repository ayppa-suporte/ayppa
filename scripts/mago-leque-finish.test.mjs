import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';

const root = new URL('../', import.meta.url);
const base = '44b75d1c4b2a02c7df35f29341c9c92cedbdfe2f';
const css = await readFile(new URL('assets/mago-leque-finish-v3.css', root), 'utf8');

test('finishing uses the existing navy leather and official brushed gold palette', async () => {
  const original = await readFile(new URL('assets/index-DV3TIO65.css', root), 'utf8');
  assert.match(css, /leather-navy-fine\.webp/);
  assert.match(css, /#0a1931/);
  assert.match(css, /repeating-linear-gradient\(105deg/);
  for (const token of ['#f1dfa9', '#d4b774', '#a98240', '#ead69d']) {
    assert.ok(css.includes(token));
    assert.ok(original.includes(token));
  }
  assert.match(css, /border: 1px solid var\(--mago-finish-wire\) !important/);
});

test('CSS stays inside the Leque standard dialog, without changing floating buttons or page layout', () => {
  assert.doesNotMatch(css, /\.ayppa-utility-dock|\.ayppa-mago-key|position:\s*fixed|\.ayppa-flyp-key|backdrop-filter|filter:\s*blur/);
  const selectors = [...css.matchAll(/([^{}]+)\{/g)].map(m => m[1].replace(/\/\*[\s\S]*?\*\//g, '').trim());
  for (const selector of selectors) if (!selector.startsWith('@media')) assert.ok(selector.startsWith('.ayppa-dialog.ayppa-support-dialog.ayppa-mago-leque-dialog.mago-layout-v1'), selector);
});

test('dialog, blue cards, action buttons and composer receive the same material system', () => {
  for (const selector of ['.mago-leque-card', '.mago-department-panel', '.mago-layout-detail', '.mago-department-actions', '.mago-leque-composer', '.mago-leque-notice']) assert.ok(css.includes(selector));
  assert.match(css, /button:not\(\.mago-leque-card\)/);
  assert.match(css, /background-image: var\(--mago-finish-gold\) !important/);
  assert.match(css, /:hover, :focus-visible, \[aria-pressed="true"\]/);
  assert.match(css, /color: #10263f !important/);
});

test('104 HTML change only by including the finishing CSS once', async () => {
  const paths = execFileSync('git', ['ls-files', '*.html'], { cwd: root, encoding: 'utf8' }).trim().split('\n');
  let count = 0;
  const line = '    <link rel="stylesheet" href="/assets/mago-leque-finish-v3.css?v=leque-finish-v3">\n  ';
  for (const path of paths) {
    const old = execFileSync('git', ['show', base + ':' + path], { cwd: root, encoding: 'utf8' });
    const current = await readFile(new URL(path, root), 'utf8');
    if (!old.includes('/assets/index-rPZ7sbNX.js') && !old.includes('/assets/index-DsA9xS6x.js')) { assert.equal(current, old); continue; }
    assert.equal(current.split('mago-leque-finish-v3.css').length - 1, 1);
    assert.equal(current.replace(line, ''), old);
    count++;
  }
  assert.equal(count, 104);
});

test('all tracked JavaScript, API and existing CSS are unchanged', () => {
  const changed = execFileSync('git', ['diff', '--name-only'], { cwd: root, encoding: 'utf8' }).trim().split('\n').filter(Boolean);
  assert.ok(changed.every(path => path.endsWith('.html')));
});
