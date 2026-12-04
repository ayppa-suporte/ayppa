import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { readFile } from "node:fs/promises";
import { createPortalCatalogReaderModel, PORTAL_CATALOG_READER_VERSION } from "./portal-reader-native-renderer.mjs";

const adapter = await readFile(new URL("../assets/p2-canonical-gandim.js", import.meta.url), "utf8");
const nativeBundle = await readFile(new URL("../assets/index-rPZ7sbNX.js", import.meta.url), "utf8");
const css = await readFile(new URL("../assets/index-DV3TIO65.css", import.meta.url), "utf8");

const OWNER_ID = "632778dc-8a2a-4f8f-9639-535e4f0bdf6b";
const DEVELOPMENT_ID = "8de75f05-1c02-4f8b-867b-e7df4a626f57";
const ASSET_ID = "a01aa673-c344-47f8-8333-c6a47b9e4d81";
const LINK_ID = "83963b33-1982-4158-8d76-5f101d493185";
const SOURCE_SHA256 = "2a797f00f656257efac8b827823b3b3097412f0d36cceba2da7d6fecf2ca2a23";
const DRAFT_ID = "11111111-1111-4111-8111-111111111111";
const MANIFEST_SHA256 = "b".repeat(64);

function exactProjectionSelect() {
  const match = adapter.match(/const PORTAL_PROJECTION_SELECT = "([^"]+)"/);
  assert.ok(match, "projection select must be declared");
  return match[1].split(",");
}

function readPortalFeedMetadata() {
  const start = adapter.indexOf("  function portalFeedMetadata(card, catalogue) {");
  const end = adapter.indexOf("  function renderDevelopmentPage(card) {", start);
  assert.ok(start >= 0 && end > start, "metadata helper anchors must exist");
  const helper = adapter.slice(start, end);
  return vm.runInNewContext(`(() => {
    const OWNER_ID = ${JSON.stringify(OWNER_ID)};
    const PORTAL_READER_VERSION = ${JSON.stringify(PORTAL_CATALOG_READER_VERSION)};
    const state = { ownerId: OWNER_ID };
    const num = (value) => value === null || value === undefined || value === "" || !Number.isFinite(Number(value)) ? null : Number(value);
    ${helper}
    return portalFeedMetadata;
  })()`, { Object, Number, String });
}

function validFixture() {
  return {
    development: { id: DEVELOPMENT_ID },
    assetLinks: [{ id: LINK_ID, owner_id: OWNER_ID, asset_id: ASSET_ID, development_id: DEVELOPMENT_ID }],
    portalProjection: {
      owner_id: OWNER_ID,
      node_id: "EARTH-01",
      bot_id: "portal",
      development_id: DEVELOPMENT_ID,
      asset_id: ASSET_ID,
      canonical_link_id: LINK_ID,
      draft_id: DRAFT_ID,
      manifest_sha256: MANIFEST_SHA256,
      source_sha256: SOURCE_SHA256,
      source_size: 22606003,
      destination_route: `/crm/construtoras/gandim/empreendimentos/${DEVELOPMENT_ID}`,
      destination_section: "Plantas → Catálogo",
      presentation_mode: "full_viewport",
      visibility: "private",
      publication_allowed: false,
      status: "applied",
      reader_version: PORTAL_CATALOG_READER_VERSION,
      applied_at: "2026-12-04T11:40:00.000Z",
    },
  };
}


test("projection fetch selects only the table contract with an explicit bounded page", () => {
  assert.deepEqual(exactProjectionSelect(), [
    "owner_id", "node_id", "bot_id", "development_id", "asset_id", "canonical_link_id", "draft_id",
    "manifest_sha256", "source_sha256", "source_size", "destination_route", "destination_section",
    "presentation_mode", "visibility", "publication_allowed", "status", "applied_at",
  ]);
  assert.match(adapter, /readPortalProjection\(ownerId, signal\)/);
  assert.match(adapter, /headers\(state\.token\)/);
  assert.match(adapter, /url\.searchParams\.set\("limit", "1"\)/);
  assert.match(adapter, /url\.searchParams\.set\("offset", "0"\)/);
  assert.match(adapter, /row\.status === "applied"/);
  assert.match(adapter, /row\.publication_allowed === false/);
});

test("only the exact private catalog asset/link fixture produces portalFeed metadata", () => {
  const helper = readPortalFeedMetadata();
  const card = validFixture();
  const catalogue = {
    label: "Catálogo Villa de Mônaco.pdf",
    source: "https://owner-session.invalid/catalog.pdf",
    asset: { owner_id: OWNER_ID, id: ASSET_ID, sha256: SOURCE_SHA256, size_bytes: 22606003, mime_type: "application/pdf" },
  };
  const metadata = helper(card, catalogue);
  assert.equal(metadata.presentationMode, "full_viewport");
  assert.equal(metadata.projectionDraftId, DRAFT_ID);
  assert.equal(metadata.manifestSha256, MANIFEST_SHA256);
  assert.equal(metadata.sourceAssetId, ASSET_ID);
  assert.equal(metadata.destinationSection, "Plantas → Catálogo");
  assert.equal(metadata.publicationAllowed, false);

  for (const mutate of [
    (fixture) => { fixture.portalProjection.reader_version = "wrong-version"; },
    (fixture) => { fixture.portalProjection.source_sha256 = "c".repeat(64); },
    (fixture) => { fixture.assetLinks[0].id = "99999999-9999-4999-8999-999999999999"; },
    (fixture) => { fixture.assetLinks[0].owner_id = "99999999-9999-4999-8999-999999999999"; },
  ]) {
    const invalid = validFixture();
    mutate(invalid);
    assert.equal(helper(invalid, catalogue), null);
  }
});

test("projection reader is not part of mutation scheduling and reader CSS is neutral full viewport", () => {
  const syncStart = adapter.indexOf("  function syncDom() {");
  const scheduleStart = adapter.indexOf("  const scheduleDom", syncStart);
  assert.ok(syncStart >= 0 && scheduleStart > syncStart);
  assert.doesNotMatch(adapter.slice(syncStart, scheduleStart), /readPortalProjection|fetch\(/);
  assert.match(nativeBundle, /ne\?\.portalFeed\?\.presentationMode===\"full_viewport\"/);
  assert.match(nativeBundle, /data-projection-draft-id/);
  assert.match(nativeBundle, /data-projection-asset-id/);
  assert.match(nativeBundle, /data-projection-source-sha256/);
  assert.match(nativeBundle, /data-reader-version/);
  assert.ok(nativeBundle.includes('ne.portalFeed.readerVersion==="portal-catalog-full-viewport-v26"'));
  assert.match(adapter, /manifest\.readerVersion !== PORTAL_READER_VERSION/);
  assert.match(adapter, /actualSha !== row\.manifest_sha256/);
  assert.match(nativeBundle, /Fechar leitor do catálogo/);
  assert.match(css, /gbv-catalog-reader-dialog\.ayppa-dialog\{position:fixed;inset:0/);
  assert.match(css, /gbv-catalog-reader-frame\{display:block;flex:1 1 auto;width:100%/);
  assert.match(css, /gbv-catalog-reader-dialog\.ayppa-dialog::backdrop\{background:#000\}/);
});

test("readable companion emits the same load-only native reader proof", () => {
  const model = createPortalCatalogReaderModel({
    label: "Catálogo Villa de Mônaco.pdf",
    source: "https://owner-session.invalid/catalog.pdf",
    portalFeed: {
      projectionDraftId: DRAFT_ID,
      manifestSha256: MANIFEST_SHA256,
      sourceAssetId: ASSET_ID,
      sourceSha256: SOURCE_SHA256,
      presentationMode: "full_viewport",
      readerVersion: PORTAL_CATALOG_READER_VERSION,
    },
  });
  assert.equal(model.frame.loadOnly, true);
  assert.equal(model.dialog.closeAction, "return-to-plans");
  assert.equal(model.proof["data-projection-draft-id"], DRAFT_ID);
  assert.equal(model.proof["data-projection-asset-id"], ASSET_ID);
  assert.equal(model.proof["data-reader-version"], PORTAL_CATALOG_READER_VERSION);
  assert.equal(createPortalCatalogReaderModel({ source: model.frame.source, portalFeed: { presentationMode: "inline" } }), null);
});
