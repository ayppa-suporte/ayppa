#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import assert from "node:assert/strict";

const rendererPath = new URL("../assets/p2-canonical-gandim.js", import.meta.url);
const source = readFileSync(rendererPath, "utf8");
const buildStart = source.indexOf("  function buildCard(card) {");
const updateStart = source.indexOf("  function updateCard(element, card) {");
const installCardsStart = source.indexOf("  function installCards(grid) {");
assert(buildStart >= 0 && updateStart > buildStart && installCardsStart > updateStart, "card function anchors must exist");
const build = source.slice(buildStart, updateStart);
const update = source.slice(updateStart, installCardsStart);

const checks = [
  ["renderer parses", () => spawnSync(process.execPath, ["--check", rendererPath.pathname], { stdio: "inherit" }).status === 0],
  ["legacy root is an anchor", () => build.includes('document.createElement("a")') && build.includes('link.className = "csp-project-card premium-gold-host"')],
  ["legacy card has exactly the three root children", () => build.includes("link.append(photo, cta, body)") && !build.includes('document.createElement("article")')],
  ["legacy child classes are preserved", () => [
    'photo.className = "csp-project-photo"',
    'cta.className = "csp-project-cta premium-gold-action"',
    'body.className = "csp-project-body"',
    'body.dataset.approved = "false"',
  ].every((value) => build.includes(value))],
  ["GANDIN badge uses the existing logo asset", () => build.includes('logo.className = "premium-store-badge csp-project-brand"') && build.includes('logoImage.alt = "Logo GANDIN"') && build.includes('logoImage.src = "/assets/crm/stores/gandim/logo.webp"')],
  ["CTA matches the legacy card", () => build.includes('document.createTextNode("VER UNIDADES ")') && build.includes('arrow.setAttribute("class", "lucide lucide-arrow-right premium-gold-arrow")') && build.includes('shaft.setAttribute("d", "M5 12h14")') && build.includes('head.setAttribute("d", "m12 5 7 7-7 7")')],
  ["only canonical title and unit count are substituted", () => update.includes('element.querySelector(".csp-project-body h2")') && update.includes('element.querySelector(".csp-project-body>strong")') && update.includes('card.units.length === 1 ? "unidade" : "unidades"') && !update.includes("price(card)") && !update.includes("developmentLocation(card.development)")],
  ["private media remains signed and card-specific", () => build.includes("assetLinksFor(card, coverAsset)") && build.includes("preview(coverAsset, image)") && build.includes("coverAsset.id") && !build.toLowerCase().includes("maiorca") && !build.toLowerCase().includes("monaco")],
  ["card identity and navigation remain canonical", () => build.includes("link.dataset.p2CanonicalDevelopment = id") && build.includes("link.dataset.buildingKey = `gandim:${id}`") && build.includes("link.href = developmentHref(id)") && build.includes("openDevelopmentRoute(current)")],
  ["legacy card does not retain the previous custom template", () => !source.includes("p2-canonical-building") && !source.includes("p2-canonical-private-photo") && !source.includes("gandin-building-top") && !source.includes("Ver empreendimento")],
  ["legacy card CSS overrides are absent", () => !source.includes("p2-canonical-card-layout-style") && !source.includes("csp-project-card.p2-canonical-building") && !source.includes("p2-card-image")],
];

let failed = 0;
for (const [label, check] of checks) {
  let passed = false;
  try { passed = Boolean(check()); } catch { passed = false; }
  console.log(`${passed ? "PASS" : "FAIL"} ${label}`);
  if (!passed) failed += 1;
}
if (failed) process.exitCode = 1;
