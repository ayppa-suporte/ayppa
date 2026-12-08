import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';

const root = new URL('../', import.meta.url);
const base = '0fb2b7958707cb057f1db65cbbdf5ac96d1d3c53';
const cssPath = 'assets/mago-leque-finish-v3.css';
const css = await readFile(new URL(cssPath, root), 'utf8');
const original = path => execFileSync('git', ['show', base + ':' + path], { cwd: root, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
const prefix = '.ayppa-dialog.ayppa-support-dialog.ayppa-mago-leque-dialog.mago-layout-v1';
const block = selector => css.slice(css.indexOf(selector + ' {')).split('}')[0];

test('approved navy leather remains on dialog, header/body, composer and notice', () => {
  assert.match(css, /--mago-finish-navy: #0a0c10/);
  for (const selector of [prefix, prefix + ' > header,\n' + prefix + ' > .ayppa-dialog-body', prefix + ' :is(.mago-leque-composer, .mago-leque-notice)']) {
    const old = original(cssPath);
    const previousBlock = old.slice(old.indexOf(selector + ' {')).split('}')[0];
    const expected = previousBlock;
    assert.equal(block(selector), expected);
  }
});

test('card is solid dark blue, four commands use a distinct official blue without leather or brushed gold', async () => {
  const official = await readFile(new URL('assets/index-DV3TIO65.css', root), 'utf8');
  assert.ok(official.includes('#0a1931') && official.includes('#234463'));
  assert.match(css, /--mago-finish-card: #0a1931/);
  assert.match(css, /--mago-finish-command: #234463/);
  const cards = block(prefix + ' :is(.mago-leque-card, .mago-department-panel, .mago-layout-detail)');
  assert.match(cards, /background-color: var\(--mago-finish-card\)/);
  assert.match(cards, /background-image: none !important/);
  const buttons = block(prefix + ' button:not(.mago-leque-card)');
  assert.match(buttons, /background-color: var\(--mago-finish-command\)/);
  assert.match(buttons, /background-image: none !important/);
  assert.match(buttons, /border: 1px solid var\(--mago-finish-wire\)/);
});

test('brushed gold applies only to the existing two bottom buttons, with its approved recipe unchanged', () => {
  assert.equal((css.match(/background-image: var\(--mago-finish-gold\)/g) || []).length, 1);
  const lower = block(prefix + ' .mago-department-bottom button');
  assert.match(lower, /background-image: var\(--mago-finish-gold\)/);
  assert.match(lower, /background-blend-mode: soft-light, normal/);
  const gold = text => text.split('\n').find(line => line.includes('--mago-finish-gold:'));
  assert.equal(gold(css), gold(original(cssPath)));
});

test('enabled buttons have motion and shine on hover/click, visible keyboard focus and reduced-motion support', () => {
  assert.match(css, /transition: transform \.18s ease, filter \.18s ease, box-shadow \.18s ease/);
  assert.match(css, /@media \(hover: hover\)/);
  assert.match(css, /transform: translateY\(-2px\)/);
  assert.match(css, /transform: translateY\(1px\) scale\(\.985\)/);
  assert.match(css, /filter: brightness\(1\.08\)/);
  assert.match(css, /filter: brightness\(1\.2\)/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(css, /transition: none !important;\n    transform: none !important/);
});

test('104 HTML change only canonical JavaScript queries; all finishing CSS queries stay intact', async () => {
  const paths = execFileSync('git', ['ls-files', '*.html'], { cwd: root, encoding: 'utf8' }).trim().split('\n');
  let count = 0;
  for (const path of paths) {
    const old = original(path);
    let expected = old;
    for (const bundle of ['index-rPZ7sbNX.js', 'index-DsA9xS6x.js']) expected = expected.replaceAll(bundle + '?v=leque-test-v2', bundle + '?v=leque-click-v6');
    assert.equal(await readFile(new URL(path, root), 'utf8'), expected);
    if (expected !== old) count++;
  }
  assert.equal(count, 104);
});

test('scope is two event patches, 104 HTML bundle queries and two tests; every CSS stays byte-identical', async () => {
  const changed = execFileSync('git', ['diff', '--name-only'], { cwd: root, encoding: 'utf8' }).trim().split('\n').filter(Boolean);
  const allowed = ['assets/index-rPZ7sbNX.js', 'assets/index-DsA9xS6x.js', 'scripts/mago-leque-finish.test.mjs', 'scripts/mago-portal-bundle.test.mjs'];
  assert.equal(changed.length, 108);
  assert.ok(changed.every(path => path.endsWith('.html') || allowed.includes(path)));
  const styles = execFileSync('git', ['ls-files', '*.css'], { cwd: root, encoding: 'utf8' }).trim().split('\n');
  for (const path of styles) assert.equal(await readFile(new URL(path, root), 'utf8'), original(path), path);
  assert.equal(execFileSync('git', ['ls-files', '--others', '--exclude-standard'], { cwd: root, encoding: 'utf8' }).trim(), '');
});
