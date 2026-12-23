/**
 * dsh-android-manifest-shield — Browser UI (Apple HIG Android Shield Workbench, zero external deps).
 */
window.__ModuleLoader__.load({
  id: "dsh-android-manifest-shield",
  factory: (require) => {
    const React = require("react");
    const { useState, useEffect, useCallback } = React;
    const h = React.createElement;

    const PANEL_ID = "dsh-android-manifest-shield-panel";
    const SIDE_ID = "dsh-android-manifest-shield-side";
    const API_BASE = "/dsh-android-manifest-shield/api";
    const STYLE_ID = "dsh-android-manifest-shield-style";

    const I18N = {
      "en": {
        "filesScanned": "Files",
        "critical": "Critical",
        "liveAlerts": "Live Alerts",
        "scanning": "Auditing...",
        "title": "Android Shield",
        "subtitle": "Exported No Perm · debuggable=true · allowBackup=true · Cleartext · WebView File",
        "auditTab": "Android Risks",
        "guardTab": "NetSec XML Gen",
        "hits": "Android Risks",
        "scanBtn": "Audit Android",
        "genBtn": "Generate NetSec Config",
        "noScan": "Click Audit Android to catch exposed IPC components and cleartext network configs.",
        "cleanMsg": "Android manifest disables debuggable/backup/cleartext and gates exported components."
      },
      "zh": {
        "filesScanned": "已扫文件",
        "critical": "高危",
        "liveAlerts": "写入告警",
        "scanning": "正在审计...",
        "title": "Android Shield 清单与组件盾",
        "subtitle": "导出组件无权控 · 开启调试 · 允许备份 · 允许明文 · WebView 读本地",
        "auditTab": "安卓隐患",
        "guardTab": "网络安全配置生成",
        "hits": "安卓风险",
        "scanBtn": "审计 Android",
        "genBtn": "生成 NetSec XML",
        "noScan": "点击「审计 Android」，发包前堵住未保护的 exported 组件与明文网络配置。",
        "cleanMsg": "禁调试、禁明文备份、网络安全 XML 与组件权限隔离均已就位！"
      }
    };

    const CSS = `
.ad-root { --ad-bg:#f5f5f7; --ad-surface:#ffffff; --ad-glass:rgba(255,255,255,0.78); --ad-fill:rgba(118,118,128,0.12); --ad-border:rgba(60,60,67,0.12); --ad-text:#1d1d1f; --ad-text-2:rgba(29,29,31,0.68); --ad-blue:#0071e3; --ad-green:#248a3d; --ad-red:#d70015; --ad-red-tint:rgba(255,59,48,0.14); --ad-font:-apple-system,BlinkMacSystemFont,"SF Pro Display","SF Pro Text","PingFang SC",sans-serif; --ad-mono:ui-monospace,"SF Mono",Menlo,Consolas,monospace; font-family:var(--ad-font); color:var(--ad-text); background:var(--ad-bg); height:100%; display:flex; flex-direction:column; overflow:hidden; -webkit-font-smoothing:antialiased; }
html.dark .ad-root,[data-theme="dark"] .ad-root,[data-color-mode="dark"] .ad-root { --ad-bg:#000000; --ad-surface:#1c1c1e; --ad-glass:rgba(28,28,30,0.78); --ad-fill:rgba(118,118,128,0.24); --ad-border:rgba(255,255,255,0.12); --ad-text:#f5f5f7; --ad-text-2:rgba(245,245,247,0.70); --ad-blue:#0a84ff; --ad-green:#30d158; --ad-red:#ff453a; --ad-red-tint:rgba(255,69,58,0.18); }
@media (prefers-color-scheme:dark) { .ad-root { --ad-bg:#000000; --ad-surface:#1c1c1e; --ad-glass:rgba(28,28,30,0.78); --ad-fill:rgba(118,118,128,0.24); --ad-border:rgba(255,255,255,0.12); --ad-text:#f5f5f7; --ad-text-2:rgba(245,245,247,0.70); --ad-blue:#0a84ff; --ad-green:#30d158; --ad-red:#ff453a; --ad-red-tint:rgba(255,69,58,0.18); } }
.ad-num { font-variant-numeric:tabular-nums; }
.ad-bar { display:flex; align-items:center; justify-content:space-between; gap:10px; padding:12px 16px; background:var(--ad-glass); backdrop-filter:blur(20px) saturate(180%); border-bottom:1px solid var(--ad-border); flex-wrap:wrap; }
.ad-seg { display:inline-flex; padding:2px; gap:2px; background:var(--ad-fill); border-radius:10px; }
.ad-seg button { border:0; background:transparent; color:var(--ad-text-2); font-size:12px; font-weight:500; padding:4px 10px; border-radius:8px; cursor:pointer; }
.ad-seg button[aria-selected="true"] { background:var(--ad-surface); color:var(--ad-text); box-shadow:0 1px 3px rgba(0,0,0,0.12); }
.ad-btn { border:0; border-radius:9999px; font-size:12px; font-weight:500; padding:6px 13px; cursor:pointer; background:var(--ad-fill); color:var(--ad-text); }
.ad-btn-primary { background:var(--ad-blue); color:#fff; }
.ad-body { flex:1; overflow-y:auto; padding:14px 16px; display:flex; flex-direction:column; gap:12px; }
.ad-bento { display:grid; grid-template-columns:repeat(auto-fit,minmax(135px,1fr)); gap:10px; }
.ad-card { background:var(--ad-surface); border:1px solid var(--ad-border); border-radius:14px; padding:13px 15px; }
.ad-kpi-label { font-size:11px; color:var(--ad-text-2); font-weight:500; }
.ad-kpi-val { font-size:21px; font-weight:600; letter-spacing:-0.025em; margin-top:3px; }
.ad-pill { display:inline-flex; align-items:center; gap:6px; padding:3px 9px; border-radius:9999px; font-size:11px; font-weight:600; border:1px solid var(--ad-border); background:var(--ad-fill); cursor:pointer; }
.ad-badge { display:inline-flex; align-items:center; padding:2px 8px; border-radius:9999px; font-size:11px; font-weight:600; }
.ad-area { width:100%; min-height:110px; box-sizing:border-box; background:var(--ad-fill); border:1px solid transparent; border-radius:10px; padding:9px 11px; color:var(--ad-text); font-family:var(--ad-mono); font-size:12px; outline:none; resize:vertical; }
`;

    function ensureStyle() { if (typeof document !== "undefined" && !document.getElementById(STYLE_ID)) { const el = document.createElement("style"); el.id = STYLE_ID; el.textContent = CSS; document.head.appendChild(el); } }
    function GlyphIcon({ size = 18 }) {
      return h("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.75, strokeLinecap: "round", strokeLinejoin: "round" },
        h("path", { d: "M6 10L18 10L18 19L6 19L6 10M7 10L9 6L15 6L17 10M8 4L9 6M16 4L15 6" })
      );
    }
    async function apiFetch(route, opts = {}) { const res = await fetch(`${API_BASE}${route}`, { headers: { "Content-Type": "application/json", ...(opts.headers || {}) }, ...opts }); return res.json(); }
    class ErrorBoundary extends React.Component {
      constructor(props) { super(props); this.state = { error: null }; }
      static getDerivedStateFromError(error) { return { error }; }
      render() { return this.state.error ? h("div", { className: "ad-root", style: { padding: 16 } }, String(this.state.error.message || this.state.error)) : this.props.children; }
    }

    function MainPanel({ defaultLang = "zh" }) {
      const [lang, setLang] = useState(defaultLang);
      const t = I18N[lang] || I18N.en;
      const [tab, setTab] = useState("audit");
      const [state, setState] = useState(null);
      const [scan, setScan] = useState(null);
      const [ifaceIn, setIfaceIn] = useState("domain=api.example.com");
      const [gRes, setGRes] = useState(null);
      const [busy, setBusy] = useState(false);

      useEffect(() => { ensureStyle(); }, []);
      const refresh = useCallback(async () => { try { const r = await apiFetch("/state"); if (r?.ok) { setState(r); if (r.lastScan) setScan(r.lastScan); } } catch {} }, []);
      useEffect(() => { refresh(); }, [refresh]);

      async function runScan() { setBusy(true); try { const r = await apiFetch("/scan", { method: "POST", body: JSON.stringify({}) }); if (r?.ok) setScan(r); } finally { setBusy(false); } }
      async function genGuard() { setBusy(true); try { setGRes(await apiFetch("/generate", { method: "POST", body: JSON.stringify({ input: ifaceIn }) })); } finally { setBusy(false); } }

      return h("div", { className: "ad-root" },
        h("div", { className: "ad-bar" },
          h("div", { style: { display: "flex", alignItems: "center", gap: 10 } }, h(GlyphIcon, { size: 19 }),
            h("div", null, h("div", { style: { fontSize: 14, fontWeight: 600, letterSpacing: "-0.02em" } }, t.title), h("div", { style: { fontSize: 11, color: "var(--ad-text-2)" } }, t.subtitle))
          ),
          h("div", { style: { display: "flex", alignItems: "center", gap: 8 } },
            h("div", { className: "ad-seg" },
              h("button", { "aria-selected": tab === "audit", onClick: () => setTab("audit") }, t.auditTab),
              h("button", { "aria-selected": tab === "guard", onClick: () => setTab("guard") }, t.guardTab)
            ),
            h("button", { className: "ad-btn", onClick: () => setLang(lang === "zh" ? "en" : "zh") }, lang === "zh" ? "EN" : "中文"),
            h("button", { className: "ad-btn ad-btn-primary", disabled: busy, onClick: runScan }, busy ? t.scanning : t.scanBtn)
          )
        ),
        h("div", { className: "ad-body" },
          h("div", { className: "ad-bento ad-num" },
            h("div", { className: "ad-card" }, h("div", { className: "ad-kpi-label" }, t.filesScanned), h("div", { className: "ad-kpi-val" }, scan?.filesScanned ?? 0)),
            h("div", { className: "ad-card" }, h("div", { className: "ad-kpi-label" }, t.hits), h("div", { className: "ad-kpi-val", style: { color: (scan?.totalFindings || 0) > 0 ? "var(--ad-red)" : "var(--ad-green)" } }, scan?.totalFindings ?? 0)),
            h("div", { className: "ad-card" }, h("div", { className: "ad-kpi-label" }, t.critical), h("div", { className: "ad-kpi-val", style: { color: (scan?.criticalCount || 0) > 0 ? "var(--ad-red)" : "var(--ad-text)" } }, scan?.criticalCount ?? 0)),
            h("div", { className: "ad-card" }, h("div", { className: "ad-kpi-label" }, t.liveAlerts), h("div", { className: "ad-kpi-val" }, state?.liveAlerts?.length ?? 0))
          ),
          tab === "audit" && (!scan ? h("div", { className: "ad-card", style: { color: "var(--ad-text-2)", fontSize: 13 } }, t.noScan)
            : scan.totalFindings === 0 ? h("div", { className: "ad-card", style: { color: "var(--ad-green)", fontSize: 13, fontWeight: 500 } }, t.cleanMsg)
            : h("div", { style: { display: "flex", flexDirection: "column", gap: 8 } },
                ...scan.findings.slice(0, 60).map((f, idx) => h("div", { key: idx, className: "ad-card" },
                  h("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
                    h("span", { style: { fontFamily: "var(--ad-mono)", fontWeight: 600, fontSize: 12.5 } }, `${f.file}:${f.line}:${f.column}`),
                    h("span", { className: "ad-badge", style: { background: "var(--ad-red-tint)", color: "var(--ad-red)" } }, `${f.severity} · ${f.ruleId}`)
                  ),
                  h("div", { style: { fontSize: 12, color: "var(--ad-text-2)", marginTop: 4 } }, f.message),
                  h("div", { style: { fontSize: 11.5, color: "var(--ad-green)", marginTop: 4 } }, f.fixHint)
                )))),
          tab === "guard" && h("div", { className: "ad-card", style: { display: "flex", flexDirection: "column", gap: 10 } },
            h("textarea", { className: "ad-area", value: ifaceIn, onChange: (e) => setIfaceIn(e.target.value) }),
            h("div", null, h("button", { className: "ad-btn ad-btn-primary", disabled: busy, onClick: genGuard }, t.genBtn)),
            gRes && h("pre", { style: { fontFamily: "var(--ad-mono)", fontSize: 11.5, background: "var(--ad-fill)", padding: "8px 10px", borderRadius: 10, margin: 0, overflowX: "auto" } }, gRes.code || JSON.stringify(gRes, null, 2))
          )
        )
      );
    }

    function HeaderPill({ onClick }) {
      const [scan, setScan] = useState(null);
      useEffect(() => { ensureStyle(); let a = true; const l = async () => { try { const r = await apiFetch("/state"); if (a && r?.ok) setScan(r.lastScan); } catch {} }; l(); const t = setInterval(l, 15000); return () => { a = false; clearInterval(t); }; }, []);
      const c = scan?.totalFindings ?? 0;
      return h("button", { className: "ad-pill ad-num", onClick, title: "Open Android Shield" },
        h("span", { style: { width: 7, height: 7, borderRadius: "50%", background: !scan ? "#8e8e93" : c > 0 ? "#ff3b30" : "#34c759", display: "inline-block" } }),
        h("span", null, scan ? `ANDR · ${c} risks` : "ANDR · Ready")
      );
    }

    function apply(ctx) {
      const lang = String(ctx?.locale?.current || (typeof navigator !== "undefined" ? navigator.language : "zh")).toLowerCase().startsWith("zh") ? "zh" : "en";
      const wrap = () => () => h(ErrorBoundary, null, h(MainPanel, { defaultLang: lang }));
      try {
        ctx.slots?.inject?.("main", function* () { yield ctx.slots.register({ name: "main", key: PANEL_ID }, wrap()); });
        ctx.slots?.inject?.("sidebar.panellist", () => ctx.slots.register({ name: "sidebar.panellist", id: PANEL_ID, order: 278, label: () => "Android Shield" }, () => h(GlyphIcon, { size: 18 })));
      } catch {}
      try {
        ctx.effect?.(() => ctx.sidebarRightTabs?.register?.({
          id: SIDE_ID, kind: SIDE_ID, priority: "extension", title: () => "Android Shield",
          guide: [{ id: "adguide", order: 268, title: () => "Android Shield", description: () => "AndroidManifest.xml, Exported IPC & WebView Security Auditor" }],
        }), "dsh-android-manifest-shield: side tab");
        ctx.slots?.inject?.("sidebar.right.pane.tab", () => ctx.slots.register({ name: "sidebar.right.pane.tab", key: SIDE_ID }, wrap()));
        ctx.slots?.inject?.("conversation.session.header.utilities", () => ctx.slots.register({ name: "conversation.session.header.utilities", id: "dsh-android-manifest-shield-hdr", order: 250 }, () =>
          h(HeaderPill, { onClick: () => ctx.sidebarRight?.open?.({ kind: SIDE_ID }) || ctx.layout?.openPanel?.(PANEL_ID) })
        ));
      } catch {}
    }

    return { apply, inject: ["slots", "locale", "sidebarRightTabs", "sidebarRight", "layout"] };
  },
});
