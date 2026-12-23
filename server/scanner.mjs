import path from "node:path";

const EXTS = new Set([".swift", ".plist", ".xml", ".kt", ".java", ".dart", ".cs", ".js", ".mjs", ".cjs", ".ts", ".tsx", ".py", ".html", ".sql", ".json", ".yml", ".yaml", ".hcl", ".conf", ".sh"]);

export function isEligibleFile(filePath) {
  const norm = String(filePath || "").toLowerCase();
  const base = path.basename(norm);
  if (norm.endsWith(".d.ts") || norm.endsWith(".min.js") || base === "package-lock.json" || base === "last-scan.json") return false;
  return EXTS.has(path.extname(norm));
}

function codeLines(text, ext) {
  let src = String(text || "");
  const hashComment = ext === ".py" || ext === ".yml" || ext === ".yaml" || ext === ".hcl" || ext === ".conf" || ext === ".sh";
  const sqlComment = ext === ".sql";
  if (!hashComment && !sqlComment && ext !== ".xml" && ext !== ".plist" && ext !== ".html") src = src.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, " "));
  return src.split(/\r?\n/).map((line) => {
    if (hashComment) return line.replace(/(^|\s)#.*$/, "$1");
    if (sqlComment) return line.replace(/(^|\s)--.*$/, "$1");
    return line.replace(/(^|[^:"'\\])\/\/.*$/, "$1");
  });
}

export function scanText(rawText, fileLabel = "app/src/main/AndroidManifest.xml") {
  const ext = path.extname(String(fileLabel).toLowerCase());
  const rawLines = String(rawText || "").split(/\r?\n/);
  const lines = codeLines(rawText, ext);
  const findings = [];
  const push = (ruleId, severity, i, col, message, fixHint) => {
    findings.push({ ruleId, severity, file: fileLabel, line: i + 1, column: Math.max(1, col + 1), snippet: String(rawLines[i] || "").trim().slice(0, 140), message, fixHint });
  };
  for (let i = 0; i < lines.length; i += 1) {
    const code = lines[i];
    if (!code.trim()) continue;
    if (/android:debuggable\s*=\s*["']true["']/.test(code)) {
      push("ANDR_DEBUGGABLE_TRUE_RELEASE", "CRITICAL", i, 0,
        "android:debuggable='true' lets any attacker attach jdb/run-as and extract private app storage.",
        "Remove android:debuggable from AndroidManifest.xml and rely on build-type flags.");
    }
    if (/android:allowBackup\s*=\s*["']true["']/.test(code)) {
      push("ANDR_ALLOW_BACKUP_TRUE", "HIGH", i, 0,
        "android:allowBackup='true' permits ADB backup extraction of local SQLite DBs and prefs.",
        "Set android:allowBackup='false' or configure strict fullBackupContent exclusions.");
    }
    if (/android:usesCleartextTraffic\s*=\s*["']true["']/.test(code)) {
      push("ANDR_CLEARTEXT_TRAFFIC_TRUE", "CRITICAL", i, 0,
        "android:usesCleartextTraffic='true' allows unencrypted HTTP requests subject to MITM interception.",
        "Set usesCleartextTraffic='false' and supply network_security_config.xml.");
    }
    if (/android:exported\s*=\s*["']true["']/.test(code) && !/android:permission|MAIN/.test(lines.slice(Math.max(0, i - 1), i + 4).join(" "))) {
      push("ANDR_EXPORTED_NO_PERMISSION", "HIGH", i, 0,
        "Exported Android component lacks android:permission protection, allowing any installed app to invoke it.",
        "Set android:exported='false' or guard with a signature-level android:permission.");
    }
    if (/setAllowFileAccess\s*\(\s*true\s*\)|allowFileAccess\s*=\s*true|setAllowUniversalAccessFromFileURLs\s*\(\s*true\s*\)/.test(code)) {
      push("ANDR_WEBVIEW_ALLOW_FILE_ACCESS", "CRITICAL", i, 0,
        "Enabling WebView file access lets malicious scripts read local app sandbox files.",
        "Keep webSettings.allowFileAccess = false and allowUniversalAccessFromFileURLs = false.");
    }
  }
  return findings;
}
