const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

test("published page loads the broadcast configuration before using it", () => {
  const html = read("index.html");
  const configTag = html.indexOf('<script src="assets/js/config.js"></script>');
  const playerConfigUse = html.indexOf("window.TEOS_CONFIG&&window.TEOS_CONFIG.liveStreamUrl");
  assert.notEqual(configTag, -1, "config.js must be loaded by the published page");
  assert.notEqual(playerConfigUse, -1, "player must read the shared configuration");
  assert.ok(configTag < playerConfigUse, "configuration must load before player initialization");
});

test("stream configuration exposes the documented global setting", () => {
  const config = read("assets/js/config.js");
  assert.match(config, /window\.TEOS_CONFIG\s*=\s*\{/);
  assert.match(config, /liveStreamUrl:\s*["'][^"']*["']/);
});

test("mobile navigation remains visible without a missing menu control", () => {
  const html = read("index.html");
  assert.ok(html.includes("@media(max-width:800px)"), "expected the mobile breakpoint");
  assert.ok(html.includes(".nav{display:flex;width:100%"), "mobile navigation must remain visible");
  assert.ok(!html.includes(".nav{display:none"), "mobile navigation must not be hidden");
});

test("custom domain matches the canonical URL", () => {
  const domain = read("CNAME").trim();
  const html = read("index.html");
  assert.equal(domain, "radio.teosegypt.com");
  assert.match(html, new RegExp('rel="canonical" href="https://' + domain.replaceAll(".", "\\.") + '/"'));
});

test("all repository-local image references in the published page exist", () => {
  const html = read("index.html");
  const refs = [...html.matchAll(/(?:src|href)="(assets\/img\/[^"]+)"/g)].map((m) => m[1]);
  assert.ok(refs.length > 0, "expected local image references");
  for (const ref of refs) assert.ok(fs.existsSync(path.join(root, ref)), "missing asset: " + ref);
});
