import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { spawnSync, execFileSync } from 'node:child_process';
import { catalog } from '../assets/mago-leque-layout-v1.js';

const root = new URL('../', import.meta.url);
const base = '6e9c2cbd7d7b969c45007fcf3cba31771021cbdb';
const clickBase = '0fb2b7958707cb057f1db65cbbdf5ac96d1d3c53';
const clickTransforms = {"old_anchor": "className:'ayppa-mago-fan-anchor',onPointerEnter:event=>{if(event.pointerType==='mouse')openFan()},onPointerLeave:event=>{if(event.pointerType==='mouse')scheduleFanClose()},\n    onFocus:event=>{if(event.target.matches(':focus-visible'))openFan()},onBlur:event=>{if(!event.currentTarget.contains(event.relatedTarget))scheduleFanClose()},", "new_anchor": "className:'ayppa-mago-fan-anchor',\n    onBlur:event=>{if(!event.currentTarget.contains(event.relatedTarget))scheduleFanClose()},", "old_effect_template": "__R__.useEffect(()=>{if(!fanOpen)return;const onKey=event=>{if(event.key==='Escape'){event.preventDefault();event.stopPropagation();setFanOpen(false);cancelFanClose();fanTrigger.current?.focus()}};window.addEventListener('keydown',onKey);return()=>window.removeEventListener('keydown',onKey)},[fanOpen]);", "new_effect_template": "__R__.useEffect(()=>{if(!fanOpen)return;const onKey=event=>{if(event.key==='Escape'){event.preventDefault();event.stopPropagation();setFanOpen(false);cancelFanClose();fanTrigger.current?.focus()}};const onOutside=event=>{if(!fanTrigger.current?.closest('.ayppa-mago-fan-anchor')?.contains(event.target)){setFanOpen(false);cancelFanClose()}};window.addEventListener('keydown',onKey);document.addEventListener('pointerdown',onOutside);return()=>{window.removeEventListener('keydown',onKey);document.removeEventListener('pointerdown',onOutside)}},[fanOpen]);"};
for (const [file, component, boundary, voice, voiceBoundary] of [
  ['assets/index-rPZ7sbNX.js', 'Yut', 'const Kut=', 'odt', 'const vO='],
  ['assets/index-DsA9xS6x.js', 'Fvt', 'function jie(', 'Xvt', 'function Zvt(']
]) {
  const path = new URL(file, root);
  const source = await readFile(path, 'utf8');
  const start = source.indexOf('function ' + component + '(){');
  const end = source.indexOf(boundary, start);
  const yut = source.slice(start, end);
  test(file + ': compiled bundle stays syntactically valid', () => {
    const check = spawnSync(process.execPath, ['--check', path.pathname], { encoding: 'utf8' });
    assert.equal(check.status, 0, check.stderr || check.stdout);
  });
  test(file + ': only trigger events change; click/touch/native keyboard toggle without hover opening', () => {
    const before = execFileSync('git', ['show', clickBase + ':' + file], { cwd: root, encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 });
    const react = component === 'Yut' ? 'x' : 'S';
    const expected = before.replace(clickTransforms.old_anchor, clickTransforms.new_anchor).replace(clickTransforms.old_effect_template.replaceAll('__R__', react), clickTransforms.new_effect_template.replaceAll('__R__', react));
    assert.equal(source, expected);
    const start = yut.indexOf("className:'ayppa-mago-fan-anchor'");
    const anchor = yut.slice(start, yut.indexOf('children:[', start));
    assert.doesNotMatch(anchor, /onPointerEnter|onPointerLeave|onFocus:/);
    assert.match(yut, /setFanOpen\(value=>!value\)/);
    assert.match(yut, /document\.addEventListener\('pointerdown',onOutside\)/);
    assert.match(yut, /document\.removeEventListener\('pointerdown',onOutside\)/);
    assert.match(yut, /aria-expanded/);
  });
  test(file + ': UI-only test mode bypasses layout gate, not authentication', () => {
    assert.match(yut, /const layoutTestMode=true/);
    assert.match(yut, /lequeAllowed=layoutTestMode\|\|authorizedLeque/);
    assert.match(yut, /shellVisible=layoutTestMode\|\|/);
    assert.match(yut, /if\(layoutTestMode\)return true/);
    assert.match(yut, /role==='broker'/);
    assert.match(yut, /sessionKey,lequeAllowed,route/);
    assert.match(yut, /Teste de layout sem cadastro/);
    assert.doesNotMatch(yut, /setState\(|setSession\(|signIn|Authorization|cookie=/);
  });
  test(file + ': reuses standard dialog and six functions with 24 local actions', () => {
    assert.match(yut, /r\.jsxs\((?:rn|sn),/);
    assert.match(yut, /mago-department-panel/);
    assert.match(yut, /Voltar para o Leque/);
    assert.match(yut, /data-layout-action/);
    assert.match(yut, /data-selected-action/);
    assert.doesNotMatch(yut, /mago-department-scrim|data-subopen|inert:/);
    assert.deepEqual(catalog.map(item => item.name), ['Waz', 'Maky', 'Fin', 'Opy', 'Jún', 'Pipo']);
  });
  test(file + ': layout has no service, microphone, upload, memory or provider calls', () => {
    assert.doesNotMatch(yut, /fetch\(|XMLHttpRequest|SpeechRecognition|type:'file'|localStorage|AYPPA_MAGO_LEVE|mago-service-request|window\.open|newbot/);
    assert.match(yut, /Nenhum microfone foi iniciado/);
  });
  test(file + ': global voice behavior unchanged except four button labels', () => {
    const original = execFileSync('git', ['show', base + ':' + file], { cwd: root, encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 });
    const extract = value => { const a = value.indexOf('function ' + voice + '('); return value.slice(a, value.indexOf(voiceBoundary, a)); };
    const oldVoice = extract(original);
    const a = oldVoice.indexOf('const H=');
    const b = oldVoice.indexOf('onClick:B,children:', a);
    const labels = oldVoice.slice(a, b);
    assert.equal((labels.match(/Assistente AYPPA°/g) || []).length, 4);
    const expected = oldVoice.slice(0, a) + labels.replaceAll('Assistente AYPPA°', 'Mago da Ayppa') + oldVoice.slice(b);
    assert.equal(extract(source), expected);
    assert.match(extract(source), /title:"Mago da Ayppa"/);
  });
}

test('production access handlers, loaders and catalog remain byte-identical', async () => {
  for (const file of ['api/mago-access.mjs', 'assets/mago-access-client-v49.js', 'assets/mago-leve-loader-v49.js', 'assets/mago-leque-layout-v1.js', 'assets/mago-leque-layout-v1.css']) {
    const expected = execFileSync('git', ['show', base + ':' + file], { cwd: root });
    assert.deepEqual(await readFile(new URL(file, root)), expected, file);
  }
});

test('scoped correction restores gold CRM button, transparent hat and four hover/focus rings', async () => {
  const css = await readFile(new URL('assets/mago-leque-test-v2.css', root), 'utf8');
  assert.match(css, /ayppa-support-key\.ayppa-mago-key\[data-mago-global="true"\]/);
  assert.match(css, /background: linear-gradient\([^;]+!important/);
  assert.match(css, /fill: none !important/);
  for (const selector of ['.aiv-mic-button', '.ayppa-mago-key', '.ayppa-flyp-key', '.ayppa-install-key']) assert.ok(css.includes(selector));
  assert.match(css, /cursor: pointer/);
  assert.match(css, /:hover, :focus-visible/);
  assert.match(css, /outline: 2px solid #f1dfa9 !important/);
});

test('104 shared entrypoints use one canonical URL per bundle before lazy module loading', async () => {
  const paths = execFileSync('git', ['ls-files', '*.html'], { cwd: root, encoding: 'utf8' }).trim().split('\n');
  let count = 0;
  for (const path of paths) {
    const html = await readFile(new URL(path, root), 'utf8');
    if (!html.includes('/assets/index-rPZ7sbNX.js') && !html.includes('/assets/index-DsA9xS6x.js')) continue;
    const match = html.match(/<script type="importmap">([^<]+)<\/script>/);
    assert.ok(match, path);
    const map = JSON.parse(match[1]);
    for (const bundle of ['index-rPZ7sbNX.js', 'index-DsA9xS6x.js']) assert.equal(map.imports['/assets/' + bundle], '/assets/' + bundle + '?v=leque-click-v6', path);
    assert.ok(html.indexOf('type="importmap"') < html.indexOf('type="module"'), path);
    assert.equal((html.match(/mago-leque-test-v2\.css/g) || []).length, 1, path);
    count++;
  }
  assert.equal(count, 104);
});
