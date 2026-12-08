import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { spawnSync, execFileSync } from 'node:child_process';
import { catalog } from '../assets/mago-leque-layout-v1.js';

const root = new URL('../', import.meta.url);
const base = 'da6fa2b3c109cae860ebfc1e79b9f9d3ffe75a26';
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
  test(file + ': existing access gate remains and identified clients have no Mago', () => {
    assert.match(yut, /AYPPA_MAGO_ACCESS_V49/);
    assert.match(yut, /host&&shellVisible&&/);
    assert.match(yut, /role!==.client./);
    assert.match(yut, /role===.broker./);
    assert.match(yut, /lequeAllowed&&open&&/);
    assert.match(yut, /if\(!liveAllowed\(\)/);
    assert.match(yut, /sessionKey,lequeAllowed,route/);
  });
  test(file + ': reuses standard dialog and one card, without blurred overlay', () => {
    assert.match(yut, /r\.jsxs\((?:rn|sn),/);
    assert.match(yut, /mago-department-panel/);
    assert.match(yut, /Voltar para o Leque/);
    assert.match(yut, /data-layout-action/);
    assert.match(yut, /data-selected-action/);
    assert.doesNotMatch(yut, /mago-department-scrim|data-subopen|inert:/);
    assert.deepEqual(catalog.map(item => item.name), ['Waz', 'Maky', 'Fin', 'Opy', 'Jún', 'Pipo']);
  });
  test(file + ': layout does not connect services, microphone, upload, memory or provider', () => {
    assert.doesNotMatch(yut, /fetch\(|XMLHttpRequest|SpeechRecognition|type:'file'|localStorage|AYPPA_MAGO_LEVE|mago-service-request|window\.open|newbot/);
    assert.match(yut, /Layout navegável/);
    assert.match(yut, /Nenhum microfone foi iniciado/);
  });
  test(file + ': pre-existing global voice handler is byte-for-byte unchanged', () => {
    const original = execFileSync('git', ['show', base + ':' + file], { cwd: root, encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 });
    const extract = value => { const a = value.indexOf('function ' + voice + '('); return value.slice(a, value.indexOf(voiceBoundary, a)); };
    assert.equal(extract(source), extract(original));
  });
}
