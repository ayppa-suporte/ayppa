#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";

const rendererPath = new URL("../assets/p2-canonical-gandim.js", import.meta.url);
const source = readFileSync(rendererPath, "utf8");
const bundlePath = new URL("../assets/index-rPZ7sbNX.js", import.meta.url);
const bundle = readFileSync(bundlePath, "utf8");
const page = source.slice(source.indexOf("function renderDevelopmentPage"), source.indexOf("function renderDialog"));
const original = bundle.slice(bundle.indexOf("function bue("), bundle.indexOf("function yue("));
const checks = [
  ["renderers parse", () => [rendererPath,bundlePath].every((path) => spawnSync(process.execPath,["--check",path.pathname]).status === 0)],
  ["UUID-bounded deep route", () => source.includes("UUID.test(id)") && source.includes("DEVELOPMENT_ROUTE_RE")],
  ["canonical outer card is preserved", () => source.includes('link.className = "csp-project-card premium-gold-host"')],
  ["no independent replacement layout", () => !page.includes('createElement("table")') && !page.includes("p2-monaco-stage")],
  ["actual original component is mounted", () => page.includes("__AYPPA_MOUNT_CANONICAL_BUILDING__") && bundle.includes("__AYPPA_MOUNT_CANONICAL_BUILDING__")],
  ["original breadcrumbs and returns", () => ["Construtoras","GANDIN","Portfólio","Empreendimento","Unidades","Loja oficial da Gandin","Retorno"].every((value) => original.includes(value))],
  ["original media and card buttons", () => ["Fotos","Tour","Plantas","Informações","Tabelas","AYPPA° Card"].every((value) => original.includes(value))],
  ["original table columns", () => ["Unidade","Metragem","Valor","Status","Tenho Interesse"].every((value) => original.includes(`children:"${value}"`))],
  ["original filters are retained", () => original.includes('placeholder:"Buscar unidade"') && original.includes('"Disponíveis"')],
  ["sold values are not fabricated", () => page.includes('detail.tone === "sold" ? null')],
  ["original CSS rules are aliased instead of redesigned", () => source.includes("cloneRules(sheet.cssRules)") && !source.includes("grid-template-columns:minmax(0,48%)")],
  ["canonical image URLs are private and runtime-only", () => page.includes("await signedUrl(asset,600)") && page.includes("canonicalPhotos:images.map")],
  ["catalogue source is authenticated RLS", () => source.includes('readTable("ayppa_hive_pdf_catalog_pages"') && source.includes("asset.sha256 === page.source_sha256")],
  ["old ACK does not receive fabricated DOM proof", () => source.includes("p_route:path()") && !page.includes("void ack(")],
  ["source provenance guard retained", () => source.includes("historicalIds.length !== 46")],
  ["SSO server allowlist preserved", () => source.includes("route:ROUTES.has(route) ? route : PORTFOLIO_ROUTE")],
  ["no hardcoded zero price", () => !source.includes("price_amount || 0")],
  ["owner access remains available", () => source.includes("requestOwnerAccess()") && source.includes("renderLockedDevelopmentPage")],
  ["nested original dialogs are cleaned up", () => source.includes("state.originalPageMount?.unmount?.()")],
  ["specialty comes only from source title", () => page.includes('/\\bpenthouse\\b/i.test(title)') && !page.includes('type:"Penthouse"')],
];
let failed = 0;
for (const [label, check] of checks) {
  let ok = false;
  try { ok = Boolean(check()); } catch {}
  console.log(`${ok ? "PASS" : "FAIL"} ${label}`);
  if (!ok) failed++;
}
if (failed) process.exitCode = 1;
