import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const source = await readFile(new URL("../assets/p2-canonical-gandim.js", import.meta.url), "utf8");
const helperStart = source.indexOf("  function catalogueUnitDetails(card, unit) {");
const helperEnd = source.indexOf("  function keepBaseRootHidden", helperStart);
assert(helperStart >= 0 && helperEnd > helperStart, "catalogue helper anchors must exist");
const helper = source.slice(helperStart, helperEnd);

const catalogueUnitDetails = vm.runInNewContext(`(() => {
  const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  const SHA256 = /^[0-9a-f]{64}$/i;
  ${helper}
  return catalogueUnitDetails;
})()`, {});

const ASSET_ID = "11111111-1111-4111-8111-111111111111";
const SOURCE_SHA256 = "a".repeat(64);
const DEVELOPMENT_ID = "22222222-2222-4222-8222-222222222222";
const card = {
  development: { id: DEVELOPMENT_ID, private_address: "Rua documentada, 123" },
  cataloguePages: [{
    id: "page-index-row",
    development_id: DEVELOPMENT_ID,
    asset_id: ASSET_ID,
    source_sha256: SOURCE_SHA256,
    page_number: 1,
  }],
};

function details(overrides = {}) {
  return {
    version: "catalogue-unit-details-v1",
    asset_id: ASSET_ID,
    source_sha256: SOURCE_SHA256,
    page_number: 1,
    typology: "Apartamento tipo",
    suites: 4,
    parking: 3,
    citations: { suites: "4 suítes", parking: "3 vagas" },
    ...overrides,
  };
}

function recordFor(unit) {
  const sourceDetails = catalogueUnitDetails(card, unit);
  return {
    suites: sourceDetails?.suites ?? null,
    parking: sourceDetails?.parking ?? null,
  };
}

test("reads catalogue suites and parking only when the exact owner-index page matches", () => {
  assert.deepEqual(JSON.parse(JSON.stringify(catalogueUnitDetails(card, { attributes: { catalogue_details: details() } }))), {
    suites: 4,
    parking: 3,
    typology: "Apartamento tipo",
    pageNumber: 1,
  });
});

test("fails closed when the catalogue proof is absent or mismatched", () => {
  assert.equal(catalogueUnitDetails(card, {}), null);
  assert.equal(catalogueUnitDetails(card, { attributes: { catalogue_details: details({ page_number: 2 }) } }), null);
  assert.equal(catalogueUnitDetails(card, { attributes: { catalogue_details: details({ source_sha256: "b".repeat(64) }) } }), null);
  assert.equal(catalogueUnitDetails(card, { attributes: { catalogue_details: details({ asset_id: "33333333-3333-4333-8333-333333333333" }) } }), null);
});

test("does not invent zero parking and canonical records stay null without source proof", () => {
  assert.equal(catalogueUnitDetails(card, { attributes: { catalogue_details: details({ parking: 0 }) } }), null);
  assert.deepEqual(recordFor({ attributes: { catalogue_details: details({ parking: 0 }) } }), { suites: null, parking: null });
  assert.deepEqual(recordFor({}), { suites: null, parking: null });
  assert.equal(catalogueUnitDetails(card, { attributes: { catalogue_details: details({ typology: "Penthouse", parking: null, suites: 5, citations: { suites: "5 suítes", parking: null } }) } }).parking, null);
});

test("canonical page uses the real private address, original React mount, and projection gate", () => {
  assert.match(source, /address:card\.development\.private_address \|\| ""/);
  assert.match(source, /\{label:"Endereço",value:tx\(card\.development\.private_address,/);
  assert.match(source, /__AYPPA_MOUNT_CANONICAL_BUILDING__\(host/);
  assert.doesNotMatch(source, /address:"Rua|address:'Rua/);
  assert.match(source, /PORTAL_PROJECTION_TABLE/);
  assert.match(source, /PORTAL_PROJECTION_SOURCE_SHA256/);
  assert.match(source, /readPortalProjection\(state\.ownerId,\s*signal\)/);
  assert.match(source, /portalFeedMetadata\(card,\s*catalogue\)/);
});

const catalogueAmenities = vm.runInNewContext(`(() => { ${helper}; return catalogueAmenities; })()`, {});

test("amenities use only documented leisure bullets, not document titles or airport references", () => {
  const input = { cataloguePages: [{ text: "TÍTULO DO PDF\n• Aeroporto mencionado\nÁrea total de Lazer: 100 m2\nRooftop:\n• Jardim de teste\n• Academia de teste\nAPARTAMENTOS TIPO\n04 Suítes" }] };
  assert.deepEqual(JSON.parse(JSON.stringify(catalogueAmenities(input))), ["Jardim de teste", "Academia de teste"]);
  assert.deepEqual(JSON.parse(JSON.stringify(catalogueAmenities({ cataloguePages: [{ text: "• Item sem seção de lazer" }] }))), []);
});
