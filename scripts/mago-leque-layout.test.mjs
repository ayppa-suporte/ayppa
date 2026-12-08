import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { catalog } from '../assets/mago-leque-layout-v1.js';

test('six exact department names, four commands each, without duplicated Mago', () => {
  assert.deepEqual(catalog.map(item => item.name), ['Waz', 'Maky', 'Fin', 'Opy', 'Jún', 'Pipo']);
  assert.deepEqual(catalog.map(item => item.role), ['Vendas', 'Marketing', 'Financeiro', 'Operações', 'Jurídico', 'Suporte']);
  for (const department of catalog) {
    assert.equal(department.actions.length, 4);
    assert.equal(new Set(department.actions.map(item => item.id)).size, 4);
    assert.ok(department.actions.some(item => item.id === department.primary));
    assert.ok(department.actions.every(item => item.label && item.description));
  }
});

test('catalog exports only inert display data: no network, storage, voice or service dispatch', async () => {
  const module = await import('../assets/mago-leque-layout-v1.js');
  assert.deepEqual(Object.keys(module), ['catalog']);
  const source = await readFile(new URL('../assets/mago-leque-layout-v1.js', import.meta.url), 'utf8');
  assert.doesNotMatch(source, /fetch\(|XMLHttpRequest|localStorage|SpeechRecognition|dispatchEvent|window\.open|Authorization/);
  assert.ok(Object.isFrozen(catalog));
  assert.ok(Object.isFrozen(catalog[0].actions));
});

test('layout CSS extends existing standard card without a new scrim or blurred background', async () => {
  const source = await readFile(new URL('../assets/mago-leque-layout-v1.css', import.meta.url), 'utf8');
  assert.match(source, /\.mago-layout-v1 \.mago-department-panel/);
  assert.match(source, /filter:none!important/);
  assert.match(source, /leather-navy-fine\.webp/);
  assert.match(source, /max-width:420px/);
  assert.doesNotMatch(source, /blur\(/);
});
