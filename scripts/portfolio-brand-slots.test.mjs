#!/usr/bin/env node
import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import vm from "node:vm";

const bundlePath = new URL("../assets/index-rPZ7sbNX.js", import.meta.url);
const source = await readFile(bundlePath, "utf8");

function sliceBetween(startNeedle, endNeedle) {
  const start = source.indexOf(startNeedle);
  const end = source.indexOf(endNeedle, start + startNeedle.length);
  assert.ok(start >= 0 && end > start, `bundle anchors exist: ${startNeedle} -> ${endNeedle}`);
  return source.slice(start, end);
}

const yoeSource = sliceBetween("function yoe(", "const Nwe=");
const yoe = vm.runInNewContext(`(() => {
  const ly = { src: "/assets/gandim/brand/villa-maiorca-transparent.svg", alt: "RESIDENCIAL VILLA MAIORCA" };
  const r = {
    jsx(type, props) { return { type, props }; },
    jsxs(type, props) { return { type, props }; },
  };
  ${yoeSource}
  return yoe;
})()`, {});

function watermarkImage(element) {
  return element?.props?.children?.[0]?.props;
}

test("bundle syntax remains valid", () => {
  const result = spawnSync(process.execPath, ["--check", bundlePath.pathname], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr || result.stdout);
});

test("yoe preserves the byte-for-byte Maiorca fallback when brand is absent", () => {
  const element = yoe({ position: "top" });
  assert.equal(element.type, "div");
  assert.equal(element.props.className, "ayppa-watermark-inside");
  assert.equal(element.props["data-position"], "top");
  assert.equal(watermarkImage(element).src, "/assets/gandim/brand/villa-maiorca-transparent.svg");
  assert.equal(watermarkImage(element).alt, "RESIDENCIAL VILLA MAIORCA");
  assert.equal(yoe({ position: "none" }), null);
});

test("yoe accepts a proven canonical brand and fails closed for a brand without src", () => {
  const canonicalBrand = { src: "blob:https://private.example/monaco", alt: "Villa de Mônaco", source: "owner-pdf" };
  assert.equal(watermarkImage(yoe({ position: "bottom", brand: canonicalBrand })).src, canonicalBrand.src);
  assert.equal(watermarkImage(yoe({ position: "bottom", brand: canonicalBrand })).alt, canonicalBrand.alt);
  assert.equal(watermarkImage(yoe({ position: "bottom", brand: { alt: "Villa de Mônaco" } })).src, "/assets/gandim/brand/villa-maiorca-transparent.svg");
  assert.equal(watermarkImage(yoe({ position: "bottom", brand: { alt: "Villa de Mônaco" } })).alt, "RESIDENCIAL VILLA MAIORCA");
});

test("all requested slots reuse original classes/components and project canonicalBrand", () => {
  const bue = sliceBetween("function bue(", "function yue(");
  const wLe = sliceBetween("function wLe(", "function ELe(");
  const jLe = sliceBetween("function jLe(", "function vue(");
  const pLe = sliceBetween("function PLe(", "function bue(");
  const oe = sliceBetween("function _oe(", "function PLe(");

  assert.match(bue, /className:"gbv-project-mark"/);
  assert.match(bue, /m=e\.canonicalBrand\?\.src\?e\.canonicalBrand:null/);
  assert.match(bue, /\(m\|\|so\(e\)\)&&!L/);
  assert.match(bue, /r\.jsx\(wLe,\{information:ie,photo:be,brand:m/);
  assert.match(wLe, /o\?\.src\?r\.jsx\("img",\{src:o\.src,alt:o\.alt\|\|t\.name\|\|ly\.alt\}\):!t\.canonicalPrivate&&r\.jsx\("img"/);

  assert.match(jLe, /className:"ayppa-card-preview-photo"/);
  assert.match(jLe, /o=t\.canonicalBrand\?\.src\?t\.canonicalBrand:AR\(t\)\?ly:null/);
  assert.match(jLe, /o&&r\.jsx\(yoe,\{position:n\.watermark,brand:o\}\)/);

  assert.match(oe, /\(t\.canonicalBrand\?\.src\|\|I\)&&r\.jsx\(yoe,\{position:n\.watermark,brand:t\.canonicalBrand\?\.src\?t\.canonicalBrand:ly\}\)/);
  assert.match(pLe, /\(t\.canonicalBrand\?\.src\|\|AR\(t\)\)&&r\.jsxs\("details"/);
  assert.match(pLe, /className:"gbv-watermark-options"/);
  assert.match(pLe, /children:`Marca \$\{t\.name\} dentro do card`/);
  assert.doesNotMatch(pLe, /legend",\{children:"Marca Villa Maiorca dentro do card/);
});

test("Maiorca AR and unit 3901 fallback remain unchanged and are not broadened", () => {
  const arStart = source.indexOf("function AR(");
  const arEnd = source.indexOf("function RLe(", arStart);
  assert.ok(arStart >= 0 && arEnd > arStart);
  assert.equal(
    source.slice(arStart, arEnd),
    'function AR(t){if(t.storeId!=="gandim")return!1;const e=t.catalogId?.trim()||"",n=t.gandin?.id?.trim()||"";return e&&n&&e!==n?!1:e==="villa-maiorca"||n==="villa-maiorca"}',
  );
  const pLe = sliceBetween("function PLe(", "function bue(");
  assert.match(source, /const Hq="3901"/);
  assert.match(pLe, /Pe=x\.useMemo\(\(\)=>AR\(t\)\?h1\(l,Hq\):null,\[t,l\]\)/);
  const peStart = pLe.indexOf("Pe=x.useMemo");
  const peEnd = pLe.indexOf(",je=", peStart);
  assert.ok(peStart >= 0 && peEnd > peStart);
  assert.doesNotMatch(pLe.slice(peStart, peEnd), /canonicalBrand/);
});

test("canonical mount uses the original Ul/main/XL frame and no cloned header HTML", () => {
  const frame = sliceBetween("function __AYPPA_CANONICAL_BUILDING_FRAME__", "typeof globalThis<");
  assert.match(frame, /r\.jsx\(Ul,\{className:"crm-design",referenceWidth:1366,referenceHeight:650,safeBottom:0,workspace:!0,nativeWorkspace:!0/);
  assert.match(frame, /className:"crm-page crm-curation-page csp-page"/);
  assert.match(frame, /r\.jsx\(XL,g\)/);
  assert.match(frame, /className:"crm-footer cv-copyright-footer"/);
  assert.doesNotMatch(frame, /dangerouslySetInnerHTML|headerHtml/);
  assert.match(frame, /state:u/);
});
