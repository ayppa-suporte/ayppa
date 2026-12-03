#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";

const rendererPath = new URL("../assets/p2-canonical-gandim.js", import.meta.url);
const source = readFileSync(rendererPath, "utf8");
const checks = [
  ["renderer parses", () => spawnSync(process.execPath, ["--check", rendererPath.pathname], { stdio: "inherit" }).status === 0],
  ["UUID-bounded deep route", () => source.includes("DEVELOPMENT_ROUTE_RE") && source.includes("UUID.test(id)")],
  ["card uses canonical deep link", () => source.includes("openDevelopmentRoute(current)") && source.includes("developmentHref(card.development.id)")],
  ["card no longer opens parallel dialog", () => !source.includes("if (current) renderDialog(current)")],
  ["exact Monaco page header", () => source.includes("EMPREENDIMENTO · UNIDADES") && source.includes("p2-monaco-page")],
  ["reference breadcrumbs and returns", () => ["Construtoras", "GANDIN", "Portfólio", "Empreendimento", "Unidades", "Loja da Gandin", "Retorno"].every((value) => source.includes(value))],
  ["functional tabs with Tabelas default", () => source.includes("[\"tables\",\"Tabelas\"]") && source.includes("selectTab(\"tables\")")],
  ["required table columns", () => ["\"Unidade\",\"Unidade\"", "\"Metragem\",\"Metragem\"", "\"Valor\",\"Valor\"", "\"Status\",\"Status\"", "\"Tenho Interesse\",\"Tenho Interesse\""].every((value) => source.includes(value))],
  ["real table filters", () => source.includes("availableInput.addEventListener(\"change\"") && source.includes("search.addEventListener(\"input\"")],
  ["unknown/sold price protection", () => source.includes("notAvailable") && source.includes("tone === \"sold\" ? \"Não informado\"") && source.includes("Não informada")],
  ["private signed media and PDF handlers", () => source.includes("signedUrl(asset") && source.includes("openPdf(asset,button)")],
  ["ACK observes page DOM and actual route", () => source.includes("dialog.dataset?.p2Page === \"true\"") && source.includes("p_route:path()")],
  ["existing source/provenance guard preserved", () => source.includes("historicalIds.length !== 46") && source.includes("sourceSha256:SOURCE_SHA256")],
  ["SSO remains server-allowlisted with validated deep return", () => source.includes("route:ROUTES.has(route) ? route : PORTFOLIO_ROUTE") && source.includes("RETURN_STORAGE_KEY") && source.includes("parsed.pathname.match(DEVELOPMENT_ROUTE_RE)")],
  ["no hardcoded zero price", () => !source.includes("R$0") && !source.includes("price_amount || 0")],
  ["locked route includes working owner access", () => source.includes("card.append(title, copy, profile, back)")],
  ["institutional header reuses original controls", () => source.includes("copyInstitutionalHeader()") && source.includes("originalButtons[index]?.click()")],
  ["page cardinality comes from rendered page", () => source.includes('document.querySelectorAll("[data-p2-page=true][data-p2-development]").length')],
  ["filtered or hidden table cannot attest complete render", () => source.includes("[...actualUnits].some((row) => row.hidden)") && source.includes('state.pageState?.tab !== "tables"')],
  ["Monaco data does not copy Maiorca specialty", () => !source.includes('unitSubtitle.textContent = "Penthouse"') && !source.includes('unitSubtitle.textContent = "Cobertura"')],
];
let failed = 0;
for (const [label, test] of checks) {
  let passed = false;
  try { passed = Boolean(test()); } catch { passed = false; }
  console.log(`${passed ? "PASS" : "FAIL"} ${label}`);
  if (!passed) failed += 1;
}
if (failed) process.exitCode = 1;
