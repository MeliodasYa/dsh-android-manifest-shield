import assert from "node:assert/strict";
import test from "node:test";
import { apply as applyPlugin } from "../index.mjs";
import { generate } from "../server/generator.mjs";
import { scanText } from "../server/scanner.mjs";

test("scanner catches all 5 Android security flaws", () => {
  const xml = [
    '<application android:debuggable="true" android:allowBackup="true" android:usesCleartextTraffic="true">',
    '  <service android:name=".SyncSvc" android:exported="true" />',
    "</application>",
  ].join("\n");
  const kt = "webView.settings.setAllowFileAccess(true)\n";
  assert.equal(new Set([...scanText(xml, "AndroidManifest.xml"), ...scanText(kt, "Web.kt")].map((f) => f.ruleId)).size, 5);
  assert.equal(scanText(generate().code, "network_security_config.xml").length, 0);
});

test("generator validates domain and emits strict network_security_config.xml", () => {
  assert.equal(generate({ input: "domain=bad" }).ok, false);
  const res = generate({ input: "domain=api.example.com" });
  assert.equal(res.ok, true);
  assert.equal(res.code.includes('cleartextTrafficPermitted="false"'), true);
});

test("Cordis plugin owner gate works", async () => {
  const routes = []; const tools = new Map();
  applyPlugin({ inject: (deps, fn) => {
    if (deps.includes("tools")) fn({ tools: { register: (t) => tools.set(t.name, t) } });
    if (deps.includes("webServer")) fn({ connection: { ownerId: "u1" }, webServer: { register: (r) => routes.push(r) } });
  }});
  let status = 0; const resMock = { headersSent: false, writeHead: (s) => { status = s; }, end: () => {} };
  await routes[0].handler({ method: "GET", url: "/dsh-android-manifest-shield/api/state", headers: {} }, resMock, { principal: { kind: "guest" } });
  assert.equal(status, 403);
  await routes[0].handler({ method: "GET", url: "/dsh-android-manifest-shield/api/state", headers: {} }, resMock, { principal: { kind: "owner" } });
  assert.equal(status, 200); assert.equal(tools.size, 2);
});
