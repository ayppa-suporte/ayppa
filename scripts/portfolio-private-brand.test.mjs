import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {webcrypto, createHash} from "node:crypto";
import vm from "node:vm";

const source = await readFile(new URL("../assets/p2-canonical-gandim.js", import.meta.url), "utf8");
const start = source.indexOf("  async function catalogueBrand(card) {");
const end = source.indexOf("  function keepBaseRootHidden", start);
assert(start > 0 && end > start);
const readBrand = vm.runInNewContext(`(()=>{const SHA256=/^[0-9a-f]{64}$/i;${source.slice(start,end)};return catalogueBrand})()`, {crypto:webcrypto,URL,Blob,atob,Uint8Array});
const bytes = Buffer.from([137,80,78,71,13,10,26,10,1,2,3,4]);
const sha = createHash("sha256").update(bytes).digest("hex");
function card(overrides={}) {
  const mark={version:"catalogue-brand-v11",development_id:"development",asset_id:"asset",source_sha256:"a".repeat(64),page_number:1,mime_type:"image/png",sha256:sha,data_uri:`data:image/png;base64,${bytes.toString("base64")}`,...overrides};
  return {development:{id:"development",display_name:"Nome da fonte"},cataloguePages:[{asset_id:"asset",source_sha256:"a".repeat(64),page_number:1,structured:{brand_mark:mark}}]};
}
test("private brand bytes match their exact catalogue source and SHA before a session blob is created",async()=>{
  const brand=await readBrand(card());
  assert(brand.src.startsWith("blob:"));
  assert.equal(brand.alt,"Nome da fonte");assert.equal(brand.sha256,sha);
  assert.deepEqual(Buffer.from(await (await fetch(brand.src)).arrayBuffer()),bytes);
  URL.revokeObjectURL(brand.src);
});
test("fails closed for absent, mismatched, non-PNG or corrupted brand proof",async()=>{
  assert.equal(await readBrand({development:{id:"development"},cataloguePages:[]}),null);
  for(const overrides of [{development_id:"other"},{asset_id:"other"},{source_sha256:"b".repeat(64)},{page_number:2},{mime_type:"image/svg+xml"},{sha256:"b".repeat(64)},{data_uri:"https://example.test/public-logo.png"}]) assert.equal(await readBrand(card(overrides)),null);
});
test("brand is only read through owner RLS; no official logo bytes or public logo URL are embedded",()=>{
  assert.match(source,/text_sha256,text_bytes,structured/);
  assert.match(source,/canonicalPrivate:true,canonicalBrand,canonicalUnits:units/);
  assert.match(source,/URL\.revokeObjectURL\(state\.pageBrandUrl\)/);
  assert.doesNotMatch(source,/data:image\/png;base64,iVBOR/);
  assert.doesNotMatch(source,/villa-de-monaco.*\.(png|svg)/i);
});

const core=await readFile(new URL("../assets/index-rPZ7sbNX.js",import.meta.url),"utf8");
test("complete portrait framing retains the original dimensional component and pointer depth",()=>{
  const a=core.indexOf("function eoe(");const b=core.indexOf("function ",a+14);
  const component=vm.runInNewContext(`(()=>{${core.slice(a,b)};return eoe})()`,{x:{useRef:()=>({current:null})},r:{jsx:(type,props)=>({type,props})},Mf:()=>{},window:{}});
  const photo=component({photo:{source:"private-source",fit:"complete"},panoramic:true,depth:true});
  assert.equal(photo.props["data-photo-fit"],"complete");
  assert.equal(photo.props["data-photo-depth"],"pointer");
  assert(photo.props.className.includes("building-full-photo--dimensional"));
  assert(!photo.props.className.includes("building-full-photo--panoramic"));
  assert.match(core,/style:t\.fit==="complete"\?\{objectFit:"contain"\}:void 0/);
});
