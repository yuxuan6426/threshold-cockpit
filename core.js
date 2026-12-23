/* THE THRESHOLD — core helpers: escaping, rich text, motion, tooltips, data tables */
(function () {
  "use strict";

  var BT = String.fromCharCode(96);
  var CODE_RE = new RegExp(BT + "([^" + BT + "]+)" + BT, "g");

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatRichText(md) {
    var lines = String(md || "").split(/\n+/);
    var html = "";
    var inList = false;
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].trim();
      if (!line) continue;
      var codes = [];
      var fmt = esc(line)
        .replace(CODE_RE, function (_, c) {
          codes.push('<code class="code-chip">' + c + "</code>");
          return "\u0000CODE" + (codes.length - 1) + "\u0000";
        })
        .replace(/(\d)\*\*(\d)/g, "$1&#42;&#42;$2")
        .replace(/\*\*([^*]+?)\*\*/g, "<strong>$1</strong>")
        .replace(/\u0000CODE(\d+)\u0000/g, function (_, idx) { return codes[Number(idx)]; });
      var m = fmt.match(/^(\d+)\.\s+(.*)$/);
      if (m) {
        if (!inList) { html += "<ol>"; inList = true; }
        html += "<li>" + m[2] + "</li>";
      } else {
        if (inList) { html += "</ol>"; inList = false; }
        html += "<p>" + fmt + "</p>";
      }
    }
    if (inList) html += "</ol>";
    return html;
  }

  function reducedMotion() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }

  /* exact active-animation tracking: data-anim-ready flips to "true" only when nothing runs */
  var activeAnims = 0;
  var readyTimer = 0;
  function markAnimStart() {
    document.documentElement.setAttribute("data-anim-ready", "false");
    activeAnims++;
  }
  function markAnimEnd() {
    if (activeAnims > 0) activeAnims--;
    if (activeAnims === 0) {
      clearTimeout(readyTimer);
      readyTimer = setTimeout(function () {
        if (activeAnims === 0) document.documentElement.setAttribute("data-anim-ready", "true");
      }, 60);
    }
  }
  function activeAnimCount() { return activeAnims; }
  function markAnimReadyOnBoot() {
    if (activeAnims === 0) document.documentElement.setAttribute("data-anim-ready", "true");
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", markAnimReadyOnBoot);
  else markAnimReadyOnBoot();

  /* rAF tween; reduced motion jumps to the final state immediately */
  function tween(duration, onUpdate, onDone) {
    markAnimStart();
    if (reducedMotion() || !(duration > 0)) {
      onUpdate(1);
      if (onDone) onDone();
      markAnimEnd();
      return { cancel: function () {} };
    }
    var start = null;
    var raf = 0;
    var stopped = false;
    var settled = false;
    var deadline = setTimeout(finish, duration + 70);
    function settle() {
      if (settled) return;
      settled = true;
      markAnimEnd();
    }
    function cancel() {
      stopped = true;
      cancelAnimationFrame(raf);
      clearTimeout(deadline);
      settle();
    }
    function finish() {
      if (stopped) return;
      cancel();
      onUpdate(1);
      if (onDone) onDone();
    }
    function frame(ts) {
      if (stopped) return;
      if (start === null) start = ts;
      var p = clamp((ts - start) / duration, 0, 1);
      if (p >= 1) { finish(); return; }
      onUpdate(p);
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return { cancel: cancel };
  }

  function onceVisible(el, cb) {
    if (!("IntersectionObserver" in window)) { cb(); return; }
    var io = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) { io.disconnect(); cb(); return; }
      }
    }, { threshold: 0.12 });
    io.observe(el);
  }

  var store = {
    get: function (k) { try { return window.localStorage.getItem(k); } catch (_) { return null; } },
    set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (_) {} }
  };

  function decimalsOf(v) {
    var s = String(Number(v));
    var i = s.indexOf(".");
    return i >= 0 ? s.slice(i + 1).length : 0;
  }
  function fmt(v, decimals) {
    var n = Number(v);
    if (!isFinite(n)) return String(v);
    if (decimals == null) decimals = decimalsOf(n);
    if (decimals === 0) return Math.round(n).toLocaleString("en-US");
    return n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  }

  /* animate every numeric token inside a label while keeping its formatting */
  function countUpText(text, p) {
    if (p >= 1) return String(text);
    return String(text).replace(/-?\d[\d,]*(?:\.\d+)?/g, function (m) {
      var target = parseFloat(m.replace(/,/g, ""));
      if (!isFinite(target)) return m;
      var dec = decimalsOf(target);
      var hasSep = m.indexOf(",") !== -1;
      var v = target * p;
      var out = dec === 0 ? String(Math.round(v)) : v.toFixed(dec);
      if (hasSep) out = Number(out).toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });
      return out;
    });
  }
  function animateCountUp(el, text, duration) {
    if (!el) return;
    var target = String(text == null ? "" : text);
    el.setAttribute("data-final", target);
    if (el.__count) el.__count.cancel();
    if (reducedMotion()) { el.textContent = target; return; }
    el.textContent = countUpText(target, 0);
    el.__count = tween(duration || 620, function (p) {
      el.textContent = countUpText(target, easeOutCubic(p));
    });
  }
  function countUpAll(root, selector) {
    var nodes = (root || document).querySelectorAll(selector || ".kpi-value, .m-val");
    for (var i = 0; i < nodes.length; i++) {
      (function (el) {
        var text = el.getAttribute("data-final") || el.getAttribute("data-value") || el.textContent;
        if (!el.hasAttribute("data-final")) animateCountUp(el, text, 620);
      })(nodes[i]);
    }
  }

  /* tooltip: hover, tap and keyboard focus; clamped inside the viewport */
  var tip = null;
  function tooltipEl() { return tip || (tip = document.getElementById("chart-tooltip")); }
  function moveTip(x, y) {
    var t = tooltipEl();
    if (!t || t.hidden) return;
    var w = t.offsetWidth || 240;
    var h = t.offsetHeight || 70;
    t.style.left = clamp(x + 14, 8, Math.max(8, window.innerWidth - w - 8)) + "px";
    t.style.top = clamp(y + 14, 8, Math.max(8, window.innerHeight - h - 8)) + "px";
  }
  function showTip(html, x, y) {
    var t = tooltipEl();
    if (!t) return;
    t.innerHTML = html;
    t.hidden = false;
    moveTip(x, y);
  }
  function hideTip() { var t = tooltipEl(); if (t) t.hidden = true; }

  function bindTooltips(container) {
    if (!container) return;
    var groups = container.querySelectorAll("[data-tip]");
    for (var i = 0; i < groups.length; i++) {
      (function (el, idx) {
        el.addEventListener("mouseenter", function (e) { showTip(el.getAttribute("data-tip"), e.clientX, e.clientY); });
        el.addEventListener("mousemove", function (e) { moveTip(e.clientX, e.clientY); });
        el.addEventListener("mouseleave", hideTip);
        el.addEventListener("click", function (e) { showTip(el.getAttribute("data-tip"), e.clientX, e.clientY); });
        el.addEventListener("focus", function () {
          var r = el.getBoundingClientRect();
          showTip(el.getAttribute("data-tip"), r.left + r.width / 2, r.top + r.height / 2);
        });
        el.addEventListener("blur", hideTip);
        el.setAttribute("tabindex", idx === 0 ? "0" : "-1");
        el.setAttribute("role", "img");
        el.setAttribute("aria-label", el.getAttribute("data-tip").replace(/<br\s*\/?>/g, "，").replace(/<[^>]+>/g, ""));
      })(groups[i], i);
    }
    if (groups.length && !container.__keys) {
      container.__keys = true;
      container.addEventListener("keydown", function (e) {
        var keys = ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"];
        if (keys.indexOf(e.key) === -1) return;
        var list = container.querySelectorAll("[data-tip]");
        var cur = -1;
        for (var k = 0; k < list.length; k++) if (list[k] === document.activeElement) cur = k;
        if (cur === -1) return;
        e.preventDefault();
        var next = (cur + (e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1) + list.length) % list.length;
        list[cur].setAttribute("tabindex", "-1");
        list[next].setAttribute("tabindex", "0");
        list[next].focus();
      });
    }
  }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") hideTip(); });

  /* clean-room build: raw data tables are never injected under a public figure */
  function dataTable() {}

  window.__ThresholdCore = {
    esc: esc, formatRichText: formatRichText, reducedMotion: reducedMotion, clamp: clamp,
    easeOutCubic: easeOutCubic, tween: tween, activeAnims: activeAnimCount, onceVisible: onceVisible, store: store,
    fmt: fmt, decimalsOf: decimalsOf, countUpText: countUpText, animateCountUp: animateCountUp,
    countUpAll: countUpAll, bindTooltips: bindTooltips, showTip: showTip, hideTip: hideTip,
    dataTable: dataTable
  };
})();
