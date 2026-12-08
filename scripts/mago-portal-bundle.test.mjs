import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";

const path = new URL("../assets/index-rPZ7sbNX.js", import.meta.url);
const source = await readFile(path, "utf8");
const start = source.indexOf("function Yut(){");
const end = source.indexOf("const Kut=", start);
assert.ok(start >= 0 && end > start);
const yut = source.slice(start, end);

test("React bundle remains syntactically valid", () => {
  const check = spawnSync(process.execPath, ["--check", path.pathname], { encoding: "utf8" });
  assert.equal(check.status, 0, check.stderr || check.stdout);
});

test("restored shell does not authorize departments or show Mago to an identified client", () => {
  assert.match(yut, /AYPPA_MAGO_ACCESS_V49/);
  assert.match(yut, /lequeAllowed/);
  assert.match(yut, /host&&shellVisible&&/);
  assert.match(yut, /shellVisible=gate\.context\?\.role!==.client./);
  assert.match(yut, /status===.authorized./);
  assert.match(yut, /lequeAllowed&&open&&/);
  assert.match(yut, /if\(!lequeAllowed\)return/);
});

test("departments retain the six published cards and exact labels", () => {
  for (const name of ["Waz", "Maky", "Fin", "Opy", "Jún", "Pipo"]) assert.match(yut, new RegExp(`name:'${name}'`));
  assert.match(yut, /Um Mago\. Seis departamentos/);
  assert.match(yut, /Mago da AYPPA/);
});

test("selection loads only the fixed local loader and close/route cleanup is present", () => {
  assert.match(yut, /AYPPA_MAGO_LEVE_V49/);
  assert.match(yut, /select\?\.\(item\.name\)/);
  assert.match(yut, /returnToShell/);
  assert.match(yut, /stopVoice\(\);stopLeve\(\)/);
  assert.match(source, /magoVoiceAllowed/);
  assert.match(source, /if\(!s\|\|magoGate\.context\?\.role===.client.\)return null/);
  assert.match(source, /function B\(\)\{if\(!magoVoiceAllowed\)/);
  assert.match(yut, /function listen\(\)\{\s*if\(!lequeAllowed\)/);
  assert.match(yut, /backend desconectado/);
});

test("bundle does not add a frontend JWT decoder or provider call for Mago", () => {
  assert.doesNotMatch(yut, /decodeJwt|jwt\.decode|atob\(|auth\/v1\/user|rpc\/ayppa_hive/);
  assert.doesNotMatch(yut, /runway|newbot|payment|publish/i);
});
