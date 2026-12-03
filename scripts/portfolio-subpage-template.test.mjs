import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const source = await readFile(new URL("../assets/p2-canonical-gandim.js", import.meta.url),"utf8");
const bundle = await readFile(new URL("../assets/index-rPZ7sbNX.js", import.meta.url),"utf8");
const page = source.slice(source.indexOf("function renderDevelopmentPage"),source.indexOf("function renderDialog"));

test("the new development mounts the real original renderer, not parallel HTML", () => {
  assert.match(page,/__AYPPA_MOUNT_CANONICAL_BUILDING__/);
  assert.match(bundle,/__AYPPA_MOUNT_CANONICAL_BUILDING__/);
  assert.doesNotMatch(page,/createElement\("(?:table|aside|form)"\)/);
  assert.doesNotMatch(page,/p2-monaco-stage|p2-local-card-editor/);
});
test("styling is reused from the original stylesheets without invented dimensions or colours", () => {
  const styles=source.slice(source.indexOf("function installDevelopmentPageStyles"),source.indexOf("async function boot"));
  assert.match(styles,/cloneRules\(sheet\.cssRules\)/);
  assert.doesNotMatch(styles,/48%|52%|background:|border-radius:|font-size:/);
});
test("private source data is read at runtime rather than embedded in a public script", () => {
  assert.match(source,/readTable\("ayppa_hive_pdf_catalog_links"/);
  assert.match(source,/readTable\("ayppa_hive_pdf_catalog_pages"/);
  assert.match(source,/asset\.sha256 === page\.source_sha256/);
  assert.match(page,/signedUrl\(asset,600\)/);
  assert.doesNotMatch(page,/5482|1\.354|150m|43 andares/);
});
test("canonical units and source specialties are passed to the existing unit and card components", () => {
  assert.match(page,/canonicalUnits:units/);
  assert.match(page,/currentTableUnit:title \?/);
  assert.match(page,/offer\?\.title/);
  assert.match(page,/canonicalDetails:/);
  assert.match(page,/detail\.tone === "sold" \? null/);
});
test("component cleanup and real authentication are preserved", () => {
  assert.match(source,/state\.originalPageMount\?\.unmount\?\.\(\)/);
  assert.match(source,/ownerFromToken\(state\.token\)/);
  assert.match(source,/validOwnerRow\(row, ownerId\)/);
  assert.doesNotMatch(page,/localStorage\.setItem|window\.open\("\/v\//);
});
