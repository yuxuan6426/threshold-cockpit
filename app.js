/* THE THRESHOLD — page bootstrap: theme, screen mode, charts, ask desk, report tools */
(function () {
  "use strict";
  var T = window.__ThresholdCore;
  var C = window.__ThresholdCharts;
  var L = window.__ThresholdLive;
  var esc = T.esc;
  var bundleEl = document.getElementById("threshold-bundle");
  if (!bundleEl) return;
  var bundle;
  try { bundle = JSON.parse(bundleEl.textContent); } catch (_) { return; }

  var pageType = document.body.getAttribute("data-page");
  var root = document.body.getAttribute("data-root") || "./";
  var params = new URLSearchParams(window.location.search);
  var html = document.documentElement;
  function codeChip(code) { return '<code class="code-chip">' + esc(code) + '</code>'; }
  function agencyChip(label) { return '<span class="agency-chip">' + esc(label) + '</span>'; }
  function linkNews(url, label) {
    try {
      var parsed = new URL(url);
      if (parsed.protocol === "https:" && !parsed.username && !parsed.password) return '<a href="' + esc(parsed.href) + '" rel="noreferrer">' + esc(label) + '</a>';
    } catch (_) { /* a missing URL is plain text */ }
    return esc(label);
  }

  function study(id) {
    var list = bundle.studies || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function kpiCards(metrics) {
    return (metrics || []).map(function (m, i) {
      return '<div class="kpi-card' + (i === 0 ? " accent" : "") + '"><div class="kpi-label">' + esc(m.label) +
        '</div><div class="kpi-value num">' + esc(m.value) + '</div><div class="kpi-delta">' + esc(m.delta) +
        ' · <span>' + esc(m.note) + "</span></div></div>";
    }).join("");
  }

  /* ---------- theme, layout & screen mode ---------- */
  var themeBtn = document.getElementById("theme-toggle");
  var layoutBtn = document.getElementById("layout-toggle");
  var savedTheme = T.store.get("threshold-theme-v2");
  var urlTheme = params.get("theme");
  var baseTheme = (urlTheme === "paper" || urlTheme === "cockpit") ? urlTheme : (savedTheme === "paper" ? "paper" : "cockpit");

  function applyTheme(theme, persist) {
    html.setAttribute("data-theme", theme);
    if (persist) T.store.set("threshold-theme-v2", theme);
    if (themeBtn) themeBtn.textContent = theme === "paper" ? "切换深色版" : "切换纸面版";
  }
  function applyLayout(layout, persist) {
    var isScreen = layout === "cockpit-screen";
    html.setAttribute("data-layout", isScreen ? "cockpit-screen" : "editorial");
    if (persist) {
      T.store.set("threshold-layout-v1", isScreen ? "cockpit-screen" : "editorial");
      html.setAttribute("data-screen", "off");
    }
    if (layoutBtn) {
      layoutBtn.setAttribute("aria-pressed", String(isScreen));
      layoutBtn.textContent = isScreen ? "返回数字报版面" : "切换大屏态势";
    }
  }
  var isScreenParam = params.get("screen") === "1" || params.get("layout") === "screen";
  var savedLayout = T.store.get("threshold-layout-v1");
  var baseLayout = isScreenParam ? "cockpit-screen" : (params.get("layout") === "editorial" ? "editorial" : (savedLayout === "cockpit-screen" ? "cockpit-screen" : "editorial"));
  html.setAttribute("data-screen", params.get("screen") === "1" ? "on" : "off");
  applyTheme(baseTheme, false);
  applyLayout(baseLayout, false);
  if (themeBtn) themeBtn.addEventListener("click", function () { applyTheme(html.getAttribute("data-theme") === "paper" ? "cockpit" : "paper", true); });
  if (layoutBtn) layoutBtn.addEventListener("click", function () { applyLayout(html.getAttribute("data-layout") === "cockpit-screen" ? "editorial" : "cockpit-screen", true); });
  setTimeout(function () { if (T.activeAnims() === 0) html.setAttribute("data-anim-ready", "true"); }, 950);

  /* ---------- reading progress ---------- */
  (function () {
    var bar = document.getElementById("nav-progress-bar");
    if (!bar) return;
    function upd() {
      var max = html.scrollHeight - html.clientHeight;
      bar.style.width = (max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0) + "%";
    }
    window.addEventListener("scroll", upd, { passive: true });
    window.addEventListener("resize", upd);
    upd();
  })();

  /* ================= HOME ================= */
  if (pageType === "home") {
    var heroStage = document.getElementById("hero-svg-stage");
    var heroTitle = document.getElementById("hero-chart-title");
    var heroSub = document.getElementById("hero-chart-sub");
    var heroTabs = document.querySelectorAll("[data-hero-chart]");
    var heroKey = "mujun_comparison";
    var carouselPaused = false;
    var HERO_META = {
      mujun_comparison: { title: "浙江四市规上工业亩均增加值", sub: "万元/亩 · 各地年份、累计月份不同，读图时请核对期间", digest: "当前主图基准：温州 2023Q3 亩均增加值 160.3 万元/亩（+55.6%）· 湖州 2024 亩均税收 37.0 万元/亩", sources: ["温州市经信局", "湖州市经信局", "金华市经信局", "绍兴市经信局"] },
      jiaxing_2025: { title: "嘉兴工业用电量与规上工业利润", sub: "累计利润（亿元）与累计工业用电（亿千瓦时）｜独立双轴", digest: "当前主图基准：嘉兴 2025 年 9 月累计利润 513.46 亿元 · 工业用电占比由 76.3% 回落至 73.6%", sources: ["嘉兴市统计局 · 工业经济库"] },
      wenzhou_robots: { title: "温州新增工业机器人 · 有数据的五个年份", sub: "单位：台｜实得年度序列，不外推缺失年份", digest: "当前主图基准：温州有记录的五个年份共新增工业机器人 9,840 台 · 2022 峰值 2,538 台、2024 新增 2,070 台", sources: ["温州市经信局 · 智能制造库"] },
      ningbo_trade: { title: "宁波六区县上半年进出口累计额", sub: "单位：亿元｜同比增速见数据条", digest: "当前主图基准：余姚、慈溪合计占宁波六区县上半年进出口总额 53.7% · 嘉兴对东盟出口 +21.0%", sources: ["宁波市统计局 · 县域外贸库"] }
    };

    function renderHero(key) {
      heroKey = key;
      C.renderChartByKey(heroStage, key, bundle);
      var meta = HERO_META[key];
      if (meta) {
        heroTitle.textContent = meta.title;
        heroSub.textContent = meta.sub;
        document.getElementById("hero-sources").innerHTML = "数据出处：" + meta.sources.map(agencyChip).join(" ");
        var digestEl = document.getElementById("hero-digest");
        if (digestEl && meta.digest) digestEl.textContent = meta.digest;
      }
      for (var i = 0; i < heroTabs.length; i++) {
        var selected = heroTabs[i].getAttribute("data-hero-chart") === key;
        heroTabs[i].setAttribute("aria-selected", String(selected));
        heroTabs[i].tabIndex = selected ? 0 : -1;
      }
      var heroJumps = document.querySelectorAll("[data-hero-jump]");
      for (var j = 0; j < heroJumps.length; j++) {
        heroJumps[j].setAttribute("aria-current", String(heroJumps[j].getAttribute("data-hero-jump") === key));
      }
      carouselElapsed = 0;
    }
    var heroJumpBtns = document.querySelectorAll("[data-hero-jump]");
    for (var hj = 0; hj < heroJumpBtns.length; hj++) {
      (function (btn) {
        btn.addEventListener("click", function () { renderHero(btn.getAttribute("data-hero-jump")); });
      })(heroJumpBtns[hj]);
    }
    for (var t = 0; t < heroTabs.length; t++) {
      (function (btn) {
        btn.addEventListener("click", function () { renderHero(btn.getAttribute("data-hero-chart")); });
      })(heroTabs[t]);
    }
    var carouselElapsed = 0;
    var carouselBar = document.getElementById("hero-carousel-bar");
    var heroFig = heroStage.closest(".figure-card");
    function cycleHero(offset, focus) {
      var keys = Array.from(heroTabs, function (tab) { return tab.getAttribute("data-hero-chart"); });
      var next = (keys.indexOf(heroKey) + offset + keys.length) % keys.length;
      renderHero(keys[next]);
      if (focus) heroTabs[next].focus();
    }
    heroFig.addEventListener("keydown", function (event) {
      if (event.target.matches("[data-hero-chart]") && /^(ArrowLeft|ArrowRight)$/.test(event.key)) {
        event.preventDefault();
        cycleHero(event.key === "ArrowRight" ? 1 : -1, true);
      }
    });
    var carouselControl = document.getElementById("carousel-pause");
    carouselControl.addEventListener('click', function () {
      var paused = carouselControl.getAttribute('aria-pressed') !== 'true';
      carouselControl.setAttribute('aria-pressed', String(paused));
      carouselControl.textContent = paused ? '播放主图轮播' : '暂停主图轮播';
    });
    setInterval(function () {
      if (T.reducedMotion()) { carouselBar.style.width = "0%"; return; }
      if (document.hidden || heroFig.matches(":hover, :focus-within") || carouselPaused || carouselControl.getAttribute('aria-pressed') === 'true') return;
      carouselElapsed += 100;
      if (carouselElapsed >= 8000) cycleHero(1, false);
      carouselBar.style.width = (carouselElapsed / 80) + "%";
    }, 100);
    heroFig.addEventListener("mouseenter", function () { carouselPaused = true; });
    heroFig.addEventListener("mouseleave", function () { carouselPaused = false; });
    renderHero(heroKey);

    /* region matrix */
    var matrixStage = document.getElementById("home-matrix-stage");
    var matrixMetric = "open_valid_codes";
    var matrixBtns = document.querySelectorAll("[data-matrix-metric]");
    var selectedCity = "温州市";
    var cityCard = document.getElementById("city-drilldown");
    function selectCity(region) {
      selectedCity = region;
      matrixStage.querySelectorAll("[data-region]").forEach(function (tile) {
        tile.setAttribute("aria-pressed", String(tile.dataset.region === region));
      });
      var profile = (bundle.city_profiles || []).find(function (p) { return p.region === region; });
      if (!profile) { cityCard.textContent = region + " · 暂无区域画像"; return; }
      cityCard.innerHTML = '<h3>' + esc(region) + '</h3><p class="city-metrics num">本刊健康分 ' + esc(profile.health_score) + ' · 有效开放表 ' + T.fmt(profile.open_valid_codes) + ' 张</p>' +
        '<p>' + esc(profile.headline) + '</p>' + (profile.sample_tables.length ? '<ul>' + profile.sample_tables.slice(0, 2).map(function (row) {
          return '<li>' + agencyChip(row.source_label) + ' ' + esc(row.title) + '<br>' + esc(row.preview || '暂无可公开汇总指标') + '</li>';
        }).join('') + '</ul>' : '<p>暂无可公开的详情样本。</p>');
    }
    function renderMatrix() {
      C.renderChartByKey(matrixStage, "region_matrix", bundle, { metric: matrixMetric });
      var svg = matrixStage.querySelector("svg");
      if (!svg) return;
      svg.setAttribute("role", "group");
      matrixStage.querySelectorAll("[data-region]").forEach(function (tile) {
        tile.setAttribute("role", "button");
        tile.setAttribute("aria-controls", "city-drilldown");
        tile.tabIndex = tile.dataset.region === selectedCity ? 0 : -1;
      });
      selectCity(selectedCity);
    }
    matrixStage.addEventListener("click", function (event) {
      var tile = event.target.closest("[data-region]");
      if (tile) selectCity(tile.dataset.region);
    });
    matrixStage.addEventListener("keydown", function (event) {
      var tile = event.target.closest("[data-region]");
      if (tile && (event.key === "Enter" || event.key === " ")) {
        event.preventDefault();
        selectCity(tile.dataset.region);
      }
    });
    for (var m = 0; m < matrixBtns.length; m++) {
      (function (btn) {
        btn.addEventListener("click", function () {
          matrixMetric = btn.getAttribute("data-matrix-metric");
          for (var k = 0; k < matrixBtns.length; k++) matrixBtns[k].setAttribute("aria-pressed", String(matrixBtns[k] === btn));
          renderMatrix();
        });
      })(matrixBtns[m]);
    }

    function renderGovernance() {
      C.renderChartByKey(document.getElementById("home-funnel-stage"), "audit_funnel", bundle);
      renderMatrix();
      var aud = study("audit");
      var host = document.querySelector(".trap-list");
      if (aud && host) {
        host.innerHTML = aud.charts.traps.map(function (x) {
          return '<div class="trap-row"><div><strong>实测拦截 · ' + esc(x.trap) + "</strong> — " + esc(x.example_title) +
            '（' + agencyChip(x.example_agency) + "）</div>" +
            '<div class="trap-meta">现象：' + esc(x.symptom) + " ｜ 处置：" + esc(x.action) + "</div></div>";
        }).join("");
      }
    }

    function renderStudies() {
      var cols = document.querySelectorAll(".study-col[data-study]");
      for (var i = 0; i < cols.length; i++) {
        (function (col) {
          var st = study(col.getAttribute("data-study"));
          if (!st) return;
          var h3 = col.querySelector("h3");
          if (h3) h3.innerHTML = '<a href="reports/' + esc(st.id) + '/">' + esc(st.title.replace("四大实测陷阱", "五类实测陷阱")) + "</a>";
          var sum = col.querySelector(".study-summary");
          if (sum) sum.textContent = st.subtitle;
          var rub = col.querySelector(".rubric-tag");
          if (rub) rub.textContent = st.rubric;
          var pills = col.querySelector(".study-metrics");
          if (pills) {
            pills.innerHTML = st.lead_metrics.slice(0, 2).map(function (x) {
              return '<div class="metric-pill"><span class="m-lbl">' + esc(x.label) + '</span><span class="m-val num">' + esc(x.value) + "</span></div>";
            }).join("");
            T.countUpAll(pills);
          }
          var foot = col.querySelector(".study-foot span");
          if (foot) foot.textContent = st.threshold_tier;
          var stage = col.querySelector("[data-mini-chart]");
          if (stage) C.renderChartByKey(stage, stage.getAttribute("data-mini-chart"), bundle);
        })(cols[i]);
      }
    }

    function renderLead() {
      var lead = study(bundle.lead_study_id);
      if (!lead) return;
      var h = document.getElementById("lead-heading");
      if (h) h.innerHTML = '<a href="reports/' + esc(lead.id) + '/">' + esc(lead.title) + "</a>";
      var copy = document.querySelector(".lead-copy");
      if (!copy) return;
      var deck = copy.querySelector(".lead-deck");
      if (deck) deck.textContent = lead.subtitle;
      var rub = copy.querySelector(".rubric-tag");
      if (rub) rub.textContent = lead.rubric;
      var tier = copy.querySelector(".tier-badge");
      if (tier) tier.textContent = lead.threshold_tier;
      var grid = copy.querySelector(".kpi-grid");
      if (grid) { grid.innerHTML = kpiCards(lead.lead_metrics); T.countUpAll(grid); }
      var list = copy.querySelector(".finding-list");
      if (list) list.innerHTML = lead.key_takeaways.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("");
      var box = copy.querySelector(".boundary-box");
      if (box) box.innerHTML = "<strong>适用边界与门控记录：</strong>" + esc(lead.boundary);
    }

    /* sub-threshold clues */
    var clueFilter = "all";
    var cluePills = document.querySelectorAll("[data-clue-filter]");
    function applyClueFilter() {
      var cards = document.querySelectorAll(".clue-card");
      for (var i = 0; i < cards.length; i++) {
        cards[i].hidden = !(clueFilter === "all" || cards[i].getAttribute("data-domain") === clueFilter);
      }
    }
    function renderClues() {
      var host = document.getElementById("clue-list");
      if (!host) return;
      host.innerHTML = (bundle.clues || []).map(function (c, i) {
        return '<details class="clue-card" data-domain="' + esc(c.domain) + '" id="' + esc(c.id) + '"' + (i < 2 ? " open" : "") + "><summary>" +
          '<div class="clue-head"><span class="clue-title">' + esc(c.title) + '</span><span class="clue-tag">' + esc(c.domain) + " · " + esc(c.region) + "</span></div>" +
          '<div class="clue-sub">权威出处 ' + agencyChip(c.source_agency) + " ｜ 实得覆盖：" + esc(c.coverage) + "</div></summary>" +
          '<div class="clue-body"><p><strong>已观测信号：</strong>' + esc(c.observed_signal) + "</p><p><strong>未过阈值原因：</strong>" + esc(c.blocking_reason) +
          "</p><p><strong>补证解锁条件：</strong>" + esc(c.unlock_condition) + "</p></div></details>";
      }).join("");
      applyClueFilter();
    }
    for (var p = 0; p < cluePills.length; p++) {
      (function (pill) {
        pill.addEventListener("click", function () {
          clueFilter = pill.getAttribute("data-clue-filter");
          for (var k = 0; k < cluePills.length; k++) cluePills[k].setAttribute("aria-pressed", String(cluePills[k] === pill));
          applyClueFilter();
        });
      })(cluePills[p]);
    }

    /* Public snapshot and live pulse share the same presentation contract. */
    var ticker = document.getElementById("ticker-track");
    var feed = document.getElementById("live-pulse-feed");
    var pulseStatus = document.getElementById("pulse-status");
    var pulseBtn = document.getElementById("pulse-sync-btn");
    var tickerPause = document.getElementById("ticker-pause");
    var news = bundle.live_news || [];
    var cases = bundle.case_ticker || [];
    var rotation = 0;
    var reportForTag = { "智造亩均": "manufacturing", "专精特新": "innovation", "商贸出海": "trade", "阈值拦截": "audit" };
    function newsKey(item) { return item.url || item.matched_source + '|' + item.title; }
    function pulseCard(item) {
      var origin = item.source === "bocha" ? "收录报道" : item.source === "bundle" ? "省平台实证快讯" : "产业动态快照";
      return '<article class="pulse-card"><p class="pulse-origin">' + esc(origin + ' · ' + (item.site || '') + ' · ' + (item.date || '日期未标注')) + '</p><h3>' + linkNews(item.url, item.title) + '</h3>' +
        (item.matched_source ? '<p class="pulse-ref">同域省表对照 ' + agencyChip(item.matched_source) + '</p>' : '') + '<p>' + esc(item.empirical_note || '关联浙江省数据开放平台同域实证指标。') + '</p></article>';
    }
    function renderPulse() {
      var items = cases.map(function (item) {
        return '<a class="ticker-item" href="reports/' + (reportForTag[item.tag] || 'audit') + '/"><b data-tag="' + esc(item.tag) + '">' + esc(item.tag) + '</b> ' + esc(item.region + ' · ' + item.text) + '</a>';
      }).concat(news.map(function (item) {
        var label = item.source === 'bundle' ? '实证快讯' : '产业动态';
        return '<span class="ticker-item"><b data-tag="新闻">' + label + '</b> ' + linkNews(item.url, item.title) + '</span>';
      })).join('');
      ticker.innerHTML = items ? '<div class="ticker-group">' + items + '</div><div class="ticker-group" aria-hidden="true" inert>' + items + '</div>' : '暂无快讯';
      feed.innerHTML = news.map(pulseCard).join('') || '<p>暂无产业动态快照。</p>';
    }
    function prependPulse(item) {
      if (!item || !item.title) return;
      news = [item].concat(news.filter(function (n) { return newsKey(n) !== newsKey(item); })).slice(0, 20);
      renderPulse();
      feed.scrollTop = 0;
      pulseStatus.textContent = item.source === 'bocha' ? '已同步最新浙江产业动态 · 关联同域省表' : '已切换省平台实证快讯';
    }
    function applyPulseSnapshot(data) {
      if (!data) return;
      cases = data.case_ticker || cases;
      news = data.live_news || news;
      if (data.city_profiles) { bundle.city_profiles = data.city_profiles; selectCity(selectedCity); }
      renderPulse();
      if (data.last) prependPulse(data.last);
    }
    tickerPause.addEventListener('click', function () {
      var paused = tickerPause.getAttribute('aria-pressed') !== 'true';
      tickerPause.setAttribute('aria-pressed', String(paused));
      tickerPause.textContent = paused ? '播放' : '暂停';
      ticker.classList.toggle('paused', paused);
    });
    pulseBtn.addEventListener('click', async function () {
      pulseBtn.disabled = true;
      pulseStatus.textContent = L.state.apiBase ? '正在同步…' : '切换本期快讯…';
      try {
        var item = await L.refreshPulse();
        if (item) prependPulse(item);
        else {
          var snapshots = bundle.live_news || [];
          if (snapshots.length) prependPulse(snapshots[++rotation % snapshots.length]);
          pulseStatus.textContent = '静态快照轮播 · 展示已收录产业动态与源表对照';
        }
      } finally { pulseBtn.disabled = false; }
    });
    L.onPulse(prependPulse);
    L.ready.then(function () { L.loadPulse().then(applyPulseSnapshot); });
    renderPulse();
    renderGovernance();
    renderStudies();
    T.countUpAll(document);

    /* ---------- cyber theater: radar arcs, shockwaves and the live battle feed ----------
       Ambient motion never touches T.activeAnims(), so data-anim-ready still flips to
       "true" within the boot budget while the radar keeps sweeping. */
    (function () {
      var root = document.getElementById("cyber-theater");
      if (!root) return;
      var feed = document.getElementById("theater-feed");
      var svg = root.querySelector(".cyber-radar-svg");
      var pauseBtn = document.getElementById("theater-pause");
      var readout = document.getElementById("theater-readout");
      if (!feed || !svg) return;

      var items = Array.prototype.slice.call(feed.querySelectorAll(".ct-feed-item"));
      var nodes = Array.prototype.slice.call(svg.querySelectorAll("[data-radar-region]"));
      var arcs = {};
      Array.prototype.forEach.call(svg.querySelectorAll(".ct-arc"), function (p) {
        arcs[p.getAttribute("data-arc-region")] = p;
      });
      var eventArc = svg.querySelector("#theater-event-arc");
      var shockA = svg.querySelector("#theater-shock-a");
      var shockB = svg.querySelector("#theater-shock-b");
      var hubRipple = svg.querySelector("#theater-hub-ripple");
      var reticle = svg.querySelector("#theater-reticle");
      var lock = svg.querySelector("#theater-lock");
      var hubDot = svg.querySelector(".ct-node-hub .ct-node-dot");

      var userPaused = false;
      var hoverPaused = false;
      var raf = 0;
      var lastTs = 0;
      var clock = 0;
      var nextAt = 0;
      var cursor = 0;
      var ev = null;
      var STEP = 2400;

      function setState(state) { root.setAttribute("data-theater-state", state); }

      function highlight(idx) {
        for (var i = 0; i < items.length; i++) items[i].classList.toggle("is-active", i === idx);
        var item = items[idx];
        if (!item) return;
        var top = item.offsetTop - feed.offsetTop;
        feed.scrollTop = Math.max(0, top - feed.clientHeight / 2 + item.offsetHeight / 2);
      }

      function clearEvent() {
        ev = null;
        eventArc.style.opacity = "0";
        shockA.setAttribute("r", "0"); shockA.style.opacity = "0";
        shockB.setAttribute("r", "0"); shockB.style.opacity = "0";
        hubRipple.setAttribute("r", "0"); hubRipple.style.opacity = "0";
        reticle.style.opacity = "0";
      }

      function fire(idx) {
        var item = items[idx];
        if (!item) return;
        highlight(idx);
        var tone = item.getAttribute("data-tone") || "issue";
        var arc = arcs[item.getAttribute("data-region")];
        if (!arc) { clearEvent(); return; }
        eventArc.setAttribute("d", arc.getAttribute("d"));
        eventArc.setAttribute("class", "ct-event-arc tone-" + tone);
        reticle.setAttribute("class", "ct-reticle tone-" + tone);
        shockA.setAttribute("class", "ct-shock ct-shock-a tone-" + tone);
        shockB.setAttribute("class", "ct-shock ct-shock-b tone-" + tone);
        ev = {
          start: clock,
          tone: tone,
          ix: parseFloat(arc.getAttribute("data-ix")) || 0,
          iy: parseFloat(arc.getAttribute("data-iy")) || 0,
          s: parseFloat(arc.getAttribute("data-s")) || 0.62,
          hx: hubDot ? parseFloat(hubDot.getAttribute("cx")) : 315,
          hy: hubDot ? parseFloat(hubDot.getAttribute("cy")) : 102
        };
      }

      function renderEvent() {
        if (!ev) return;
        var p = (clock - ev.start) / STEP;
        if (p >= 1 || p < 0) { clearEvent(); return; }
        var travel = T.clamp(p / 0.42, 0, 1);
        var stop = ev.tone === "issue" ? 1 : ev.s;
        eventArc.style.strokeDashoffset = (16 - 100 * travel * stop).toFixed(2);
        eventArc.style.opacity = p < 0.82 ? "1" : String(Math.max(0, (1 - p) / 0.18));
        if (ev.tone === "issue") {
          var rp = T.clamp((p - 0.4) / 0.45, 0, 1);
          hubRipple.setAttribute("r", (6 + rp * 26).toFixed(1));
          hubRipple.style.opacity = rp > 0 && rp < 1 ? String(1 - rp) : "0";
          shockA.setAttribute("r", "0"); shockA.style.opacity = "0";
          shockB.setAttribute("r", "0"); shockB.style.opacity = "0";
          reticle.style.opacity = "0";
          return;
        }
        var ip = T.clamp((p - 0.42) / 0.4, 0, 1);
        var ip2 = T.clamp((p - 0.52) / 0.38, 0, 1);
        shockA.setAttribute("cx", ev.ix); shockA.setAttribute("cy", ev.iy);
        shockA.setAttribute("r", (4 + ip * 24).toFixed(1));
        shockA.style.opacity = ip > 0 && ip < 1 ? String(1 - ip) : "0";
        shockB.setAttribute("cx", ev.ix); shockB.setAttribute("cy", ev.iy);
        shockB.setAttribute("r", (4 + ip2 * 24).toFixed(1));
        shockB.style.opacity = ip2 > 0 && ip2 < 1 ? String(1 - ip2) : "0";
        reticle.setAttribute("transform", "translate(" + ev.ix.toFixed(1) + " " + ev.iy.toFixed(1) + ")");
        reticle.style.opacity = p > 0.42 && p < 0.9 ? "1" : "0";
        hubRipple.setAttribute("r", "0"); hubRipple.style.opacity = "0";
      }

      function frame(ts) {
        if (!raf) return;
        clock += lastTs ? Math.min(80, ts - lastTs) : 16;
        lastTs = ts;
        if (clock >= nextAt && !hoverPaused) {
          fire(cursor % items.length);
          cursor = (cursor + 1) % items.length;
          nextAt = clock + STEP;
        }
        renderEvent();
        raf = requestAnimationFrame(frame);
      }

      function start() {
        if (raf || T.reducedMotion()) return;
        lastTs = 0;
        raf = requestAnimationFrame(frame);
      }
      function stop() {
        if (raf) { cancelAnimationFrame(raf); raf = 0; }
      }
      function sync() {
        if (T.reducedMotion()) {
          stop();
          clearEvent();
          setState("static");
          highlight(0);
          return;
        }
        setState(userPaused ? "paused" : "live");
        if (userPaused) { stop(); return; }
        start();
      }

      function lockRegion(region) {
        var node = null;
        for (var i = 0; i < nodes.length; i++) {
          var on = nodes[i].getAttribute("data-radar-region") === region;
          nodes[i].classList.toggle("is-locked", on);
          nodes[i].setAttribute("aria-pressed", String(on));
          if (on) node = nodes[i];
        }
        if (node && lock) {
          var dot = node.querySelector(".ct-node-dot");
          lock.setAttribute("transform", "translate(" + dot.getAttribute("cx") + " " + dot.getAttribute("cy") + ")");
          lock.classList.add("is-on");
        }
        var profile = (bundle.city_profiles || []).filter(function (p) { return p.region === region; })[0];
        if (profile && readout) {
          readout.innerHTML = '<span class="ct-ro-k">当前锁定节点</span><b>' + esc(region) + "</b> · 本刊健康分 " +
            esc(String(profile.health_score)) + " · 有效开放表 " + T.fmt(profile.open_valid_codes) +
            " 张 · 100% 完备表 " + T.fmt(profile.complete_1_5_codes) + " 张 · " + esc(profile.headline);
        }
        selectCity(region);
      }

      svg.addEventListener("click", function (e) {
        var node = e.target && e.target.closest ? e.target.closest("[data-radar-region]") : null;
        if (node) lockRegion(node.getAttribute("data-radar-region"));
      });
      svg.addEventListener("keydown", function (e) {
        var node = e.target && e.target.closest ? e.target.closest("[data-radar-region]") : null;
        if (node && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          lockRegion(node.getAttribute("data-radar-region"));
        }
      });
      feed.addEventListener("mouseenter", function () { hoverPaused = true; });
      feed.addEventListener("mouseleave", function () { hoverPaused = false; });
      if (pauseBtn) {
        pauseBtn.addEventListener("click", function () {
          userPaused = pauseBtn.getAttribute("aria-pressed") !== "true";
          pauseBtn.setAttribute("aria-pressed", String(userPaused));
          pauseBtn.textContent = userPaused ? "恢复态势动效" : "暂停态势动效";
          sync();
        });
      }
      var mq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
      if (mq) {
        if (mq.addEventListener) mq.addEventListener("change", sync);
        else if (mq.addListener) mq.addListener(sync);
      }

      lockRegion("温州市");
      highlight(0);
      sync();
    })();

    /* ---------- ask desk ---------- */
    var modelWrap = document.getElementById("ask-model-wrap");
    var modelSelect = document.getElementById("ask-model-select");
    var askForm = document.getElementById("ask-form");
    var askInput = document.getElementById("ask-input");
    var askSubmit = document.getElementById("ask-submit");
    var askDrawer = document.getElementById("ask-drawer");
    var askClose = document.getElementById("ask-close");
    var resMode = document.getElementById("ask-res-mode");
    var resBadge = document.getElementById("ask-res-badge");
    var resLink = document.getElementById("ask-res-link");
    var resText = document.getElementById("ask-res-text");
    var resSources = document.getElementById("ask-res-sources");
    var askSvgStage = document.getElementById("ask-svg-stage");

    async function loadModelSelector(apiBase) {
      if (!modelWrap || !modelSelect) return;
      try {
        var resp = await fetch(apiBase + "/models", { headers: { Accept: "application/json" } });
        if (!resp.ok) return;
        var catalog = await resp.json();
        var allowed = ['gemini-4-carbon', 'gpt-6.2-sol', 'deepseek-v3.2', 'kimi-k3', 'qwen-plus'];
        var featured = new Map((catalog.featured || []).map(function (model) { return [model.id, model.label]; }));
        if (!allowed.every(function (id) { return featured.has(id); })) return;
        modelSelect.innerHTML = allowed.map(function (id) {
          return '<option value="' + id + '">' + esc(featured.get(id)) + '</option>';
        }).join('');
        modelSelect.value = 'gemini-4-carbon';
        modelWrap.hidden = false;
      } catch (_) { /* keep default model */ }
    }

    var CITY_CARD_IDS = {
      "省本级": "q-city-zhejiang",
      "杭州": "q-city-hangzhou", "萧山": "q-city-hangzhou",
      "宁波": "q-city-ningbo", "慈溪": "q-city-ningbo", "余姚": "q-city-ningbo",
      "温州": "q-city-wenzhou",
      "嘉兴": "q-city-jiaxing",
      "湖州": "q-city-huzhou",
      "绍兴": "q-city-shaoxing", "柯桥": "q-city-shaoxing",
      "金华": "q-city-jinhua", "义乌": "q-city-jinhua", "东阳": "q-city-jinhua",
      "衢州": "q-city-quzhou", "常山": "q-city-quzhou", "开化": "q-city-quzhou",
      "舟山": "q-city-zhoushan", "普陀": "q-city-zhoushan",
      "台州": "q-city-taizhou", "路桥": "q-city-taizhou", "黄岩": "q-city-taizhou",
      "丽水": "q-city-lishui"
    };

    function matchStaticPreset(q) {
      var presets = bundle.qa_presets || [];
      if (!presets.length) return null;
      var text = String(q || "").normalize("NFKC").toLowerCase().trim();
      if (!text.trim()) return null;

      var normalized = text.replace(/[\s？?。！!]+/g, "");
      var exact = presets.find(function (preset) {
        return [preset.prompt, preset.id, preset.short_label].concat(preset.question_aliases || []).some(function (question) {
          return String(question || "").toLowerCase().replace(/[\s？?。！!]+/g, "") === normalized;
        });
      });
      if (exact) return exact;

      var cityId = "";
      for (var key in CITY_CARD_IDS) {
        if (Object.prototype.hasOwnProperty.call(CITY_CARD_IDS, key) && text.indexOf(key) !== -1) {
          cityId = CITY_CARD_IDS[key];
          break;
        }
      }

      var grams = [];
      var runs = text.match(/[\u4e00-\u9fa5]+/g) || [];
      for (var r = 0; r < runs.length; r++) {
        for (var j = 0; j + 2 <= runs[r].length; j++) grams.push(runs[r].substr(j, 2));
      }

      var best = presets[0];
      var bestScore = 0;
      for (var i = 0; i < presets.length; i++) {
        var p = presets[i];
        var score = 0;
        if (cityId && p.id === cityId) score += 10;
        var kws = p.keywords || [];
        var kwHits = 0;
        for (var k = 0; k < kws.length && kwHits < 3; k++) {
          if (kws[k] && text.indexOf(String(kws[k]).toLowerCase()) !== -1) { score += 3; kwHits++; }
        }
        var prompt = String(p.prompt || "").toLowerCase();
        var overlap = 0;
        for (var t = 0; t < grams.length && overlap < 6; t++) {
          if (prompt.indexOf(grams[t]) !== -1) { score += 1; overlap++; }
        }
        var label = String(p.short_label || "").toLowerCase();
        if (label && text.indexOf(label) !== -1) score += 4;
        if (score > bestScore) { bestScore = score; best = p; }
      }
      return bestScore >= 3 ? best : null;
    }

    var staticStreamTimer = 0;
    function streamStaticPreset(p) {
      clearInterval(staticStreamTimer);
      staticStreamTimer = 0;
      resSources.innerHTML = "<span>权威数据出处：</span>" + (p.sources || []).map(agencyChip).join(" ");
      if (T.reducedMotion()) {
        resText.innerHTML = T.formatRichText(p.answer);
        document.documentElement.setAttribute("data-anim-ready", "true");
        return;
      }
      var text = String(p.answer || "");
      var chunks = Math.min(18, Math.max(14, Math.round(text.length / 40)));
      var step = Math.max(1, Math.ceil(text.length / chunks));
      var pos = 0;
      document.documentElement.setAttribute("data-anim-ready", "false");
      resText.innerHTML = '<span class="cursor" aria-hidden="true"></span>';
      staticStreamTimer = setInterval(function () {
        pos = Math.min(text.length, pos + step);
        if (pos >= text.length) {
          clearInterval(staticStreamTimer);
          staticStreamTimer = 0;
          resText.innerHTML = T.formatRichText(text);
          document.documentElement.setAttribute("data-anim-ready", "true");
          return;
        }
        resText.innerHTML = T.formatRichText(text.slice(0, pos)) + '<span class="cursor" aria-hidden="true"></span>';
      }, 26);
    }

    function clearDesk() {
      clearInterval(staticStreamTimer);
      staticStreamTimer = 0;
      askSvgStage.replaceChildren();
      askSvgStage.closest(".figure-card").hidden = true;
      resSources.replaceChildren();
      resText.replaceChildren();
      resLink.hidden = true;
      resLink.removeAttribute("href");
      askDrawer.hidden = false;
      delete askDrawer.dataset.card;
      T.hideTip();
    }
    function drawAnswer(key) {
      if (!key) return;
      C.renderChartByKey(askSvgStage, key, bundle);
      askSvgStage.closest(".figure-card").hidden = !askSvgStage.firstElementChild;
    }
    function renderStaticFallback(question, presetOverride) {
      clearDesk();
      var p = presetOverride || matchStaticPreset(question);
      if (!p) {
        resMode.textContent = "本期问答库";
        resBadge.textContent = "未命中";
        resText.textContent = question.trim()
          ? "没有匹配到本期问题。试试“用电”“投标”或点选上方的一张问答卡。"
          : "请输入问题，或从本期问答卡中选一个。";
        html.setAttribute("data-anim-ready", "true");
        return;
      }
      askDrawer.dataset.card = p.id;
      resMode.textContent = "本期收录 · " + p.short_label;
      resBadge.textContent = p.badge;
      resLink.href = p.study_link;
      resLink.hidden = false;
      drawAnswer(p.id === "q-topic-keqiao" ? "fabric_price_bands" : p.chart_ref);
      streamStaticPreset(p);
    }

    async function runAsk(question, presetId) {
      var q = String(question || "").trim();
      if (askSubmit.disabled) return;
      var preset = (bundle.qa_presets || []).find(function (item) { return item.id === presetId; });
      askInput.value = q;
      clearDesk();
      requestAnimationFrame(function () {
        if (!askDrawer.hidden) askDrawer.focus({ preventScroll: true });
        if (!askDrawer.hidden) askDrawer.scrollIntoView({ behavior: T.reducedMotion() ? "auto" : "smooth", block: "start" });
      });
      var apiBase = L.state.apiBase;
      if (!q || !L.state.live || !apiBase || preset) {
        renderStaticFallback(q, preset);
        return;
      }
      askSubmit.disabled = true;
      resMode.textContent = "实时流式推理中…";
      resBadge.textContent = "受控实证上下文注入";
      resText.innerHTML = "<p>正在检索实证索引并流式生成结论…</p>";
      resSources.innerHTML = "";
      var chosenModel = modelSelect && !modelWrap.hidden ? modelSelect.value : "";
      try {
        var resp = await fetch(apiBase + "/ask", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question: q, model: chosenModel })
        });
        if (!resp.ok || !resp.body) throw new Error("Gateway HTTP " + resp.status);
        var reader = resp.body.getReader();
        var decoder = new TextDecoder("utf-8");
        var buf = "";
        var fullText = "";
        while (true) {
          var chunk = await reader.read();
          if (chunk.done) break;
          buf += decoder.decode(chunk.value, { stream: true });
          var parts = buf.split("\n\n");
          buf = parts.pop() || "";
          for (var i = 0; i < parts.length; i++) {
            var dataLine = parts[i].split("\n").filter(function (l) { return l.indexOf("data:") === 0; })[0];
            if (!dataLine) continue;
            var payloadStr = dataLine.slice(5).trim();
            if (payloadStr === "[DONE]") continue;
            var msg = JSON.parse(payloadStr);
            if (msg.type === "meta") {
              resMode.textContent = "实时大模型流式实证 · " + (msg.provider ? msg.provider + " / " : "") + (msg.model || "LLM");
              resBadge.textContent = msg.badge || "阈值受控核验";
              if (msg.study_link && /^reports[/](manufacturing|innovation|trade|audit)[/](#[a-z0-9-]+)?$/.test(msg.study_link)) {
                resLink.href = msg.study_link;
                resLink.hidden = false;
              }
              if (msg.chart_ref) drawAnswer(msg.chart_ref);
              if (msg.sources) {
                resSources.innerHTML = "<span>命中的本地实证源表：</span>" + msg.sources.map(function (c) { return '<code class="code-chip">' + esc(c) + "</code>"; }).join(" ");
              }
            } else if (msg.type === "model_Notice" && msg.actual_model) {
              resMode.textContent = "实时大模型流式实证 · " + (L.state.provider || "OpenDev") + " / " + msg.actual_model;
            } else if (msg.type === "delta" && msg.content) {
              fullText += msg.content;
              resText.innerHTML = T.formatRichText(fullText) + '<span class="cursor" aria-hidden="true"></span>';
            } else if (msg.type === "fallback") {
              renderStaticFallback(q);
            }
          }
        }
        if (!fullText.trim()) renderStaticFallback(q);
        else resText.innerHTML = T.formatRichText(fullText);
      } catch (_) {
        renderStaticFallback(q);
      } finally {
        askSubmit.disabled = false;
      }
    }

    askForm.addEventListener("submit", function (e) {
      e.preventDefault();
      runAsk(askInput.value);
    });
    var chips = document.querySelectorAll("[data-ask-preset]");
    for (var c = 0; c < chips.length; c++) {
      (function (chip) {
        chip.addEventListener("click", function () { runAsk(chip.getAttribute("data-prompt"), chip.getAttribute("data-ask-preset")); });
      })(chips[c]);
    }
    askClose.addEventListener("click", function () {
      clearInterval(staticStreamTimer);
      askDrawer.hidden = true;
      askInput.focus();
    });
    // Links can only select a published preset. They never submit free text or call a model.
    var permalink = (bundle.qa_presets || []).find(function (item) { return item.id === params.get("card"); });
    if (permalink) {
      askInput.value = permalink.prompt;
      renderStaticFallback(permalink.prompt, permalink);
    }

    L.ready.then(function (info) {
      if (info && L.state.live) loadModelSelector(L.state.apiBase);
    });

    window.__ThresholdApply = function (next) {
      if (!next) return false;
      bundle = next;
      var scope = next.audit_summary;
      if (scope) document.getElementById('scope-counts').textContent = '全省 1+11 节点 ' + T.fmt(scope.distinct_codes) + ' 项资源门控监测 / ' + T.fmt(scope.inspected_detail_tables) + ' 项深度实证';
      applyPulseSnapshot(next);
      renderLead();
      renderHero(heroKey);
      renderStudies();
      renderGovernance();
      renderClues();
      return true;
    };
  }

  /* ================= REPORT ================= */
  if (pageType === "report") {
    var chartNodes = document.querySelectorAll("[data-report-chart]");
    for (var n = 0; n < chartNodes.length; n++) C.renderChartByKey(chartNodes[n], chartNodes[n].getAttribute("data-report-chart"), bundle);
    T.countUpAll(document);
    var studyId = bundle.id;

    function numberInput(id, label, positive) {
      var el = document.getElementById(id);
      var value = el.valueAsNumber;
      if (!Number.isFinite(value)) throw new Error("请填写有效的" + label + "。");
      if (positive && value <= 0) throw new Error(label + "须大于 0。");
      if (!positive && value < 0) throw new Error(label + "不能为负数。");
      return value;
    }
    function fixed(n, decimals) {
      if (!Number.isFinite(n) || Math.abs(n) >= 1e15) throw new Error("结果超出显示范围，请检查单位和输入。");
      var value = n.toFixed(decimals);
      return n > 0 && Number(value) === 0 ? "低于 " + Math.pow(10, -decimals).toFixed(decimals) : value;
    }
    function calculator(id, compute) {
      var btn = document.getElementById(id + "-calc-btn");
      var output = document.getElementById(id + "-calc-out");
      var controls = btn.closest(".tool-controls");
      function refresh() {
        try {
          output.innerHTML = compute();
          delete output.dataset.invalid;
        } catch (error) {
          output.textContent = error.message;
          output.dataset.invalid = "true";
        }
      }
      controls.addEventListener("input", refresh);
      controls.addEventListener("change", refresh);
      controls.addEventListener("keydown", function (event) {
        if (event.key === "Enter" && event.target.nodeName === "INPUT") {
          event.preventDefault();
          refresh();
        }
      });
      btn.addEventListener("click", refresh);
      refresh();
    }

    if (studyId === "manufacturing") {
      calculator("mfg", function () {
        var mu = numberInput("inp-land-mu", "用地面积", true);
        var va = numberInput("inp-va-wan", "年度工业增加值", false);
        var tax = numberInput("inp-tax-wan", "年度实缴税金", false);
        return "<p>年度亩均增加值 <strong>" + fixed(va / mu, 1) + " 万元/亩</strong>，年度亩均税收 <strong>" +
          fixed(tax / mu, 1) + " 万元/亩</strong>。</p>" +
          "<p>分别用增加值和实缴税金除以用地面积。温州、金华图中的前三季度累计值与全年数口径不同。湖州 2024 年全年亩均税收为 37.0 万元/亩，比较时还需核对行业和统计对象。</p>";
      });
    }

    if (studyId === "innovation") {
      calculator("inn", function () {
        var rev = numberInput("inp-rev-wan", "营业收入", true);
        var rd = numberInput("inp-rd-wan", "研发费用", false);
        var filter = document.getElementById("inp-park-filter").value;
        var parks = bundle.charts.park_samples.filter(function (p) {
          if (filter === "high") return /A档/.test(p.grade);
          if (filter === "warn") return /C档|D档/.test(p.grade);
          if (filter === "stars") return /星/.test(p.grade);
          if (filter === "b") return /B档/.test(p.grade);
          return true;
        });
        return "<p>研发费用占营业收入的 <strong>" + fixed(rd / rev * 100, 2) +
          "%</strong>。同口径的县域数据可作参考，单项占比无法判断企业申报资格。</p>" +
          "<p>匹配园区 " + parks.length + " 家。星级认定和年度绩效分别标示。</p>" +
          '<ul class="park-results">' + parks.map(function (p) {
            return "<li><strong>" + esc(p.park) + "</strong><span>" + esc(p.city) + " · " + esc(p.year) + " · " + esc(p.grade) + "</span></li>";
          }).join("") + "</ul>";
      });
    }

    var trdSel = document.getElementById("trd-unit-select");
    if (trdSel && studyId === "trade") {
      var updateTrd = function () {
        var unit = trdSel.value;
        var bands = bundle.charts.fabric_price_bands[unit];
        var unitName = unit === "meter" ? "元/米" : "元/公斤";
        var list = bundle.charts.evergreen_fabrics.filter(function (f) { return f.unit === unitName; });
        document.getElementById("trd-calc-out").innerHTML =
          "计价口径隔离结果（<strong>" + unitName + "</strong>，样本 n=" + bands.n + "）：最低 <strong>" + bands.min.toFixed(2) + " " + unitName + "</strong>，均值 <strong>" + bands.avg.toFixed(2) + " " + unitName + "</strong>，最高 <strong>" + bands.max.toFixed(2) + " " + unitName + "</strong>。" +
          "连续 3 期全勤常青款：" +
          list.map(function (f) { return "<strong>" + esc(f.name) + "</strong>（" + esc(f.spec) + "，" + f.price.toFixed(2) + " " + unitName + "）"; }).join("、") + "。";
      };
      trdSel.addEventListener("change", updateTrd);
      updateTrd();
    }

    var audSel = document.getElementById("aud-sort-select");
    if (audSel && studyId === "audit") {
      var renderSorted = function () {
        var key = audSel.value;
        var regs = (bundle.charts.regions || []).slice().sort(function (a, b) { return Number(b[key]) - Number(a[key]); });
        var unit = key === "open_valid_pct" ? "%" : " 张";
        var rows = regs.map(function (r) {
          return "<li><span>" + esc(r.region) + "</span><strong>" + esc(T.fmt(r[key])) + unit + "</strong></li>";
        });
        document.getElementById("aud-calc-out").innerHTML =
          "<p>按所选指标从高到低排列。并列时保留原表顺序。省本级单独统计。</p>" +
          '<ol class="region-results">' + rows.join("") + "</ol>";
      };
      audSel.addEventListener("change", renderSorted);
      renderSorted();
    }

    /* a new revision replaces narrative prose too, so reload instead of hot-patching */
    window.__ThresholdApply = function () {
      window.setTimeout(function () { window.location.reload(); }, 1200);
      return true;
    };
  }
})();
