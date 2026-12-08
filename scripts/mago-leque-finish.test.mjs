import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';

const root = new URL('../', import.meta.url);
const base = '27020890622204b434f12a87bf7a20f591e574c8';
const cssPath = 'assets/mago-leque-finish-v3.css';
const css = await readFile(new URL(cssPath, root), 'utf8');
const original = path => execFileSync('git', ['show', base + ':' + path], { cwd: root, encoding: 'utf8' });

test('reference is the effective dark storefront composition, not the old blue Leque', async () => {
  const official = await readFile(new URL('assets/index-DV3TIO65.css', root), 'utf8');
  assert.ok(official.includes('linear-gradient(#0a0c1099,#0a0c1099)'));
  assert.match(css, /--mago-finish-navy: #0a0c10/);
  assert.equal((css.match(/linear-gradient\(#0a0c1099, #0a0c1099\)/g) || []).length, 4);
  assert.equal((css.match(/background-position: center, center !important/g) || []).length, 4);
  assert.match(css, /leather-navy-fine\.webp/);
  assert.doesNotMatch(css, /#102b5680|#081a3980|#173462cc|#0b1c38e6/);
});

test('only background recipe changes; brushed gold, borders, typography and all other CSS stay exact', () => {
  let expected = original(cssPath);
  expected = expected.replace('--mago-finish-navy: #0a1931;', '--mago-finish-navy: #0a0c10;');
  expected = expected.replaceAll('linear-gradient(135deg, #102b5680, #081a3980)', 'linear-gradient(#0a0c1099, #0a0c1099)');
  expected = expected.replaceAll('linear-gradient(145deg, #173462cc, #0b1c38e6)', 'linear-gradient(#0a0c1099, #0a0c1099)');
  expected = expected.replaceAll('  background-size: auto, 920px 920px !important;', '  background-size: auto, 920px 920px !important;\n  background-position: center, center !important;');
  expected = expected.replaceAll('  background-repeat: repeat !important;', '  background-repeat: repeat, repeat !important;');
  expected = expected.replace('  border: 1px solid var(--mago-finish-wire) !important;\n  box-shadow: inset 0 1px 0 #f5e8c433;', '  background-repeat: repeat, repeat !important;\n  border: 1px solid var(--mago-finish-wire) !important;\n  box-shadow: inset 0 1px 0 #f5e8c433;');
  assert.equal(css, expected);
});

test('104 HTML change only the cache version of the existing finishing stylesheet', async () => {
  const paths = execFileSync('git', ['ls-files', '*.html'], { cwd: root, encoding: 'utf8' }).trim().split('\n');
  let count = 0;
  for (const path of paths) {
    const old = original(path);
    const current = await readFile(new URL(path, root), 'utf8');
    const previous = 'mago-leque-finish-v3.css?v=leque-finish-v3';
    if (!old.includes(previous)) { assert.equal(current, old); continue; }
    assert.equal(current, old.replace(previous, 'mago-leque-finish-v3.css?v=leque-dark-v4'));
    count++;
  }
  assert.equal(count, 104);
});

test('no changes to JavaScript, APIs, data, floating controls or other stylesheets', () => {
  const changed = execFileSync('git', ['diff', '--name-only'], { cwd: root, encoding: 'utf8' }).trim().split('\n').filter(Boolean);
  assert.equal(changed.length, 106);
  assert.ok(changed.every(path => path.endsWith('.html') || path === cssPath || path === 'scripts/mago-leque-finish.test.mjs'));
});
