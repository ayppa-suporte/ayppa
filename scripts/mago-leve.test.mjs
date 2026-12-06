import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";

const root = new URL("../", import.meta.url);
const loader = await readFile(new URL("../assets/mago-leve-loader-v49.js", import.meta.url), "utf8");
const names = ["waz", "maky", "fin", "opy", "jun", "pipo"];

test("loader exposes exactly six fixed department imports and no arbitrary URL", () => {
  for (const name of names) assert.match(loader, new RegExp(`/assets/mago-department-${name}-v49\\.js`));
  assert.match(loader, /Object\.freeze\(\{[\s\S]*Waz:/);
  assert.match(loader, /latest-wins|generation|generation/);
  assert.match(loader, /returnToShell/);
  assert.doesNotMatch(loader, /location\.search|new URL\(|fetch\(|XMLHttpRequest|provider|runway|bot|generate/i);
});

test("loader implements single-active disposal and stale candidate disposal", () => {
  assert.match(loader, /await closeActive\(\)/);
  assert.match(loader, /token !== generation/);
  assert.match(loader, /await disposeQuietly\(implementation\)/);
  assert.match(loader, /typeof implementation\.dispose !== "function"/);
});

test("all six implementation modules are tiny lifecycle-only ESM factories", async () => {
  for (const name of names) {
    const path = new URL(`../assets/mago-department-${name}-v49.js`, import.meta.url);
    const source = await readFile(path, "utf8");
    assert.match(source, /export default/);
    assert.match(source, /dispose\(\)/);
    assert.doesNotMatch(source, /fetch\(|XMLHttpRequest|WebSocket|provider|runway|bot|payment|publish|generate/i);
    const check = spawnSync(process.execPath, ["--check", path.pathname], { encoding: "utf8" });
    assert.equal(check.status, 0, check.stderr || check.stdout);
  }
});

test("access client never uses browser storage or decodes JWT", async () => {
  const source = await readFile(new URL("../assets/mago-access-client-v49.js", import.meta.url), "utf8");
  assert.match(source, /requestMagoSurface/);
  assert.doesNotMatch(source, /fetch\(|Authorization:|Bearer \$\{token\}/);
  assert.doesNotMatch(source, /localStorage|sessionStorage|decodeJwt|atob\(|jwt\.decode|split\("\."\)/i);
  assert.doesNotMatch(source, /signIn|signUp|password|client_secret/i);
});
