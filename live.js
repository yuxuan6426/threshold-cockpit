/* THE THRESHOLD — freshness manifest, gateway probe, SSE push with polling fallback */
(function () {
  "use strict";
  var T = window.__ThresholdCore;
  var esc = T.esc;
  var root = document.body.getAttribute("data-root") || "./";
  var params = new URLSearchParams(window.location.search);
  var state = { apiBase: null, live: false, revision: "", manifest: null, channel: "checking", pollMs: 120000, nextRefreshAt: "", progress: "", es: null, pollTimer: 0 };
  var pinned = document.body.getAttribute("data-static-edition");
  var listeners = [];
  var pulseListeners = [];
  var toastTimer = 0;

  function $(id) { return document.getElementById(id); }
  function setText(id, text) { var el = $(id); if (el) el.textContent = text; }
  function manifestUrl() { return root + "data/manifest.json"; }
  function bundleUrl() { return root + "data/cockpit-view.json"; }

  async function fetchJson(url) {
    try {
      var resp = await fetch(url, { cache: "no-store", headers: { Accept: "application/json" } });
      if (!resp.ok) return null;
      return await resp.json();
    } catch (_) { return null; }
  }

  function toast(msg) {
    var el = $("live-toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.hidden = true; }, 7000);
  }

  function fmtTime(iso) {
    if (!iso) return "—";
    var d = new Date(iso);
    if (isNaN(d.getTime())) return String(iso);
    return d.toLocaleString("zh-CN", { hour12: false });
  }
  function channelLabel() {
    if (state.channel === "snapshot") return "本期快照";
    if (state.channel === "sse") return "实时推送（SSE）";
    if (state.channel === "polling") return "轮询（每 " + Math.round(state.pollMs / 1000) + " 秒）";
    return "检测中";
  }

  function renderFreshness() {
    var m = state.manifest;
    if (!m) return;
    var snap = m.snapshot || {};
    setText("fx-snapshot", snap.date || "—");
    setText("fx-verified", fmtTime(snap.verified_at));
    setText("fx-built", fmtTime(m.built_at));
    setText("fx-revision", m.revision || "—");
    setText("fx-channel", channelLabel());
    setText("fx-next", state.nextRefreshAt ? fmtTime(state.nextRefreshAt) : (state.apiBase ? "未启用定时刷新" : "静态托管 · 手动刷新"));
    var chip = $("fx-chip");
    if (chip) {
      var home = document.body.dataset.page === 'home';
      chip.innerHTML = (home ? '基准 <b>' : '数据基准 <b>') + esc(snap.date || '—') + '</b> · ' + (pinned || m.static_only ? '本期快照' : '版本已核对');
    }
    document.documentElement.setAttribute('data-revision', m.revision || '');
    var hist = $("fx-history");
    if (hist) {
      var items = (m.history || []).slice(-5).reverse();
      hist.innerHTML = items.length
        ? items.map(function (h) { return "<li>" + esc(fmtTime(h.at)) + " · " + esc(h.revision) + (h.note ? " · " + esc(h.note) : "") + "</li>"; }).join("")
        : "<li>暂无变更记录</li>";
    }
    var btn = $("fx-refresh-btn");
    if (btn) btn.hidden = !state.apiBase;
  }

  async function applyUpdate(m) {
    var bundle = await fetchJson(bundleUrl());
    if (!bundle) return;
    var applied = true;
    if (typeof window.__ThresholdApply === "function") applied = window.__ThresholdApply(bundle, m) !== false;
    for (var i = 0; i < listeners.length; i++) listeners[i](bundle, m);
    var changed = (m.changed || []).length;
    toast("数据已更新 · 版本 " + m.revision + (changed ? " · 变更 " + changed + " 项" : "") + (applied ? "" : " · 刷新页面查看全文"));
  }

  async function loadManifest(apply) {
    var m = await fetchJson(manifestUrl());
    if (!m || (pinned && m.revision !== pinned)) return null;
    var prev = state.revision;
    state.manifest = m;
    state.revision = m.revision || "";
    if (apply && prev && m.revision && m.revision !== prev) await applyUpdate(m);
    renderFreshness();
    return m;
  }

  function startPolling() {
    state.channel = "polling";
    clearInterval(state.pollTimer);
    state.pollTimer = setInterval(function () { if (!document.hidden) loadManifest(true); }, state.pollMs);
    document.addEventListener("visibilitychange", function () { if (!document.hidden) loadManifest(true); });
    renderFreshness();
  }

  function parseEvent(e) { try { return JSON.parse(e.data); } catch (_) { return null; } }

  function startSse() {
    if (!state.apiBase || !("EventSource" in window)) { startPolling(); return; }
    var es;
    try { es = new EventSource(state.apiBase + "/events"); } catch (_) { startPolling(); return; }
    state.es = es;
    var active = false;
    var connectTimer = setTimeout(fallback, 3500);
    function fallback() {
      clearTimeout(connectTimer);
      es.close();
      state.es = null;
      startPolling();
    }
    es.addEventListener("hello", function (e) {
      var d = parseEvent(e);
      if (d) {
        active = true;
        clearTimeout(connectTimer);
        state.nextRefreshAt = d.next_refresh_at || "";
        state.channel = "sse";
        renderFreshness();
        if (d.revision && d.revision !== state.revision) loadManifest(true);
      }
    });
    es.addEventListener("pulse", function (e) {
      var item = parseEvent(e);
      if (item) pulseListeners.forEach(function (cb) { cb(item); });
    });
    es.addEventListener("revision", function () { loadManifest(true); });
    es.addEventListener("refresh", function (e) {
      var d = parseEvent(e);
      state.progress = d && d.message ? (d.stage || "refresh") + "：" + d.message : "";
      setText("fx-progress", state.progress);
      if (d && d.stage === "done") loadManifest(true);
    });
    es.onerror = function () {
      if (!active || es.readyState === 2) fallback();
    };
    renderFreshness();
  }

  async function detectGateway() {
    var badge = $("gateway-status");
    var hint = $("ask-mode-hint");
    var candidates = state.manifest && state.manifest.static_only ? [] :
      Array.from(new Set([root + "api/health", "/api/health"].map(function (url) { return new URL(url, location.href).pathname; })));
    for (var i = 0; i < candidates.length; i++) {
      var ctrl = new AbortController();
      var timer = setTimeout(function () { ctrl.abort(); }, 2000);
      try {
        var resp = await fetch(candidates[i], { signal: ctrl.signal, headers: { Accept: "application/json" } });
        if (!resp.ok) continue;
        var info = await resp.json();
        if (!info || info.ok !== true) continue;
        state.apiBase = candidates[i].replace(/\/health$/, "");
        state.live = info.live_llm === true;
        state.provider = info.provider;
        if (badge) {
          badge.dataset.mode = state.live ? 'live' : 'static';
          badge.textContent = state.live ? '智能研判 · 实时流式' : '智能研判 · 实证库';
        }
        if (hint) hint.textContent = state.live ? '智能实证研判引擎 · 实时流式推理' : '智能实证研判引擎 · 已核验实证库即时响应';
        return info;
      } catch (_) { /* static hosting */ }
      finally { clearTimeout(timer); }
    }
    if (badge) { badge.dataset.mode = 'static'; badge.textContent = '智能研判 · 实证库'; }
    if (hint) hint.textContent = '智能实证研判引擎 · 覆盖全省 12 节点与四大产业专题';
    return null;
  }

  async function refreshNow() {
    if (!state.apiBase) return false;
    try {
      var resp = await fetch(state.apiBase + "/refresh", { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" });
      if (!resp.ok) { setText("fx-progress", "刷新请求失败（HTTP " + resp.status + "）"); return false; }
      setText("fx-progress", "已提交刷新任务，等待流水线进度…");
      return true;
    } catch (_) {
      setText("fx-progress", "刷新请求失败");
      return false;
    }
  }

  function bindRefresh() {
    var btn = $("fx-refresh-btn");
    if (!btn) return;
    var armed = 0;
    btn.addEventListener("click", function () {
      if (!state.apiBase) return;
      if (!armed) {
        btn.textContent = "再点一次确认";
        armed = setTimeout(function () { armed = 0; btn.textContent = "立即刷新"; }, 4000);
        return;
      }
      clearTimeout(armed);
      armed = 0;
      btn.textContent = "立即刷新";
      refreshNow();
    });
  }

  function loadPulse() {
    return state.apiBase && $("live-pulse-feed") ? fetchJson(state.apiBase + "/pulse") : Promise.resolve(null);
  }
  async function refreshPulse() {
    if (!state.apiBase) return null;
    try {
      var response = await fetch(state.apiBase + "/pulse/refresh", { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' });
      if (response.ok) return (await response.json()).item;
    } catch (_) { /* keep the published snapshot */ }
    return null;
  }

  async function init() {
    var poll = parseInt(params.get("poll") || "", 10);
    if (poll > 0) state.pollMs = Math.max(2, poll) * 1000;
    bindRefresh();
    if (pinned) {
      state.channel = "snapshot";
      state.revision = pinned;
      document.documentElement.setAttribute("data-revision", pinned);
      setText("gateway-status", "本期问答");
      if ($("gateway-status")) $("gateway-status").dataset.mode = "static";
      setText("ask-mode-hint", "本页查找已收录的问题。输入内容留在浏览器内。");
      var loaded = await loadManifest(false);
      if (!loaded) setText("fx-channel", "使用随页附带的版本");
      return null;
    }
    await loadManifest(false);
    var info = await detectGateway();
    if (state.apiBase) startSse(); else startPolling();
    return info;
  }

  window.__ThresholdLive = {
    state: state,
    ready: init(),
    refreshNow: refreshNow,
    loadPulse: loadPulse,
    refreshPulse: refreshPulse,
    onPulse: function (cb) { pulseListeners.push(cb); },
    onRevision: function (cb) { listeners.push(cb); }
  };
})();
