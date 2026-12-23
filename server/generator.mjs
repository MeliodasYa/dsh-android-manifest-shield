function parseKv(input) {
  const out = {};
  for (const part of String(input || "").trim().split(/\s+/)) {
    const idx = part.indexOf("=");
    if (idx > 0) out[part.slice(0, idx).trim()] = part.slice(idx + 1).trim();
  }
  return out;
}
export function generate({ input = "domain=api.example.com" } = {}) {
  const kv = parseKv(input);
  const domain = kv.domain || "api.example.com";
  if (!/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(domain)) {
    return { ok: false, error: "domain must be a valid hostname." };
  }
  const lines = [
    "<?xml version=\"1.0\" encoding=\"utf-8\"?>",
    "<network-security-config>",
    "  <base-config cleartextTrafficPermitted=\"false\" />",
    "  <domain-config cleartextTrafficPermitted=\"false\">",
    "    <domain includeSubdomains=\"false\">" + domain + "</domain>",
    "  </domain-config>",
    "</network-security-config>",
  ];
  return { ok: true, domain, code: lines.join("\n") + "\n" };
}
