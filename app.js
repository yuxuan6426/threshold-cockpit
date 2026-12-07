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

  /* ---------- theme & screen mode ---------- */
  var themeBtn = document.getElementById("theme-toggle");
  var savedTheme = T.store.get("threshold-theme-v2");
  var urlTheme = params.get("theme");
  var baseTheme = (urlTheme === "paper" || urlTheme === "cockpit") ? urlTheme : (savedTheme === "paper" ? "paper" : "cockpit");

  function applyTheme(theme, persist) {
    html.setAttribute("data-theme", theme);
    if (persist) T.store.set("threshold-theme-v2", theme);
    if (themeBtn) themeBtn.textContent = theme === "paper" ? "切换指挥舱" : "切换纸面版";
  }
  html.setAttribute("data-screen", params.get("screen") === "1" ? "on" : "off");
  applyTheme(baseTheme, false);
  if (themeBtn) themeBtn.addEventListener("click", function () { applyTheme(html.getAttribute("data-theme") === "paper" ? "cockpit" : "paper", true); });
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
      mujun_comparison: { title: "浙江四市规上工业亩均增加值跨期实证对标", sub: "万元/亩｜同源省回流账本，排除掩码表", digest: "当前主图基准：温州 2023Q3 亩均增加值 160.3 万元/亩（+55.6%）· 湖州 2024 亩均税收 37.0 万元/亩", sources: ["温州市经信局", "湖州市经信局", "金华市经信局", "绍兴市经信局"] },
      jiaxing_2025: { title: "嘉兴工业用电量与规上工业利润", sub: "累计利润（亿元）与累计工业用电（亿千瓦时）｜独立双轴", digest: "当前主图基准：嘉兴 2025 年 9 月累计利润 513.46 亿元 · 工业用电占比由 76.3% 回落至 73.6%", sources: ["嘉兴市统计局 · 工业经济库"] },
      wenzhou_robots: { title: "温州市新增工业机器人台数全量序列", sub: "单位：台｜实得年度序列，不外推缺失年份", digest: "当前主图基准：温州五年累计新增工业机器人 9,840 台 · 2022 峰值 2,538 台、2024 新增 2,070 台", sources: ["温州市经信局 · 智能制造库"] },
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
          if (h3) h3.innerHTML = '<a href="reports/' + esc(st.id) + '/">' + esc(st.title) + "</a>";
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
      var origin = item.source === "bocha" ? "实时产业动态" : item.source === "bundle" ? "省平台实证快讯" : "产业动态快照";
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
      pulseStatus.textContent = '正在同步…';
      try {
        var item = await L.refreshPulse();
        if (item) prependPulse(item);
        else {
          var snapshots = bundle.live_news || [];
          if (snapshots.length) prependPulse(snapshots[rotation++ % snapshots.length]);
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
      var text = String(q || "").toLowerCase();
      if (!text) return presets[0];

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
      return best;
    }

    var staticStreamTimer = 0;
    function streamStaticPreset(p) {
      clearInterval(staticStreamTimer);
      staticStreamTimer = 0;
      C.renderChartByKey(askSvgStage, p.chart_ref, bundle);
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

    function renderStaticFallback(question, presetOverride) {
      var p = presetOverride || matchStaticPreset(question);
      if (!p) return;
      askDrawer.hidden = false;
      resMode.textContent = "智能实证研判 · 已核验基准";
      resBadge.textContent = p.badge;
      resLink.href = p.study_link;
      streamStaticPreset(p);
    }

    async function runAsk(question, presetId) {
      var q = String(question || "").trim();
      if (!q || askSubmit.disabled) return;
      var preset = (bundle.qa_presets || []).find(function (item) { return item.id === presetId; });
      askInput.value = q;
      askDrawer.hidden = false;
      askDrawer.scrollIntoView({ behavior: T.reducedMotion() ? "auto" : "smooth", block: "nearest" });
      var apiBase = L.state.apiBase;
      if (!L.state.live || !apiBase) {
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
              if (msg.study_link) resLink.href = msg.study_link;
              if (msg.chart_ref) C.renderChartByKey(askSvgStage, msg.chart_ref, bundle);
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
      runAsk(askInput.value || askInput.placeholder.replace(/^.*例如：/, ""));
    });
    var chips = document.querySelectorAll("[data-ask-preset]");
    for (var c = 0; c < chips.length; c++) {
      (function (chip) {
        chip.addEventListener("click", function () { runAsk(chip.getAttribute("data-prompt"), chip.getAttribute("data-ask-preset")); });
      })(chips[c]);
    }
    askClose.addEventListener("click", function () { askDrawer.hidden = true; askInput.focus(); });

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

    var mfgBtn = document.getElementById("mfg-calc-btn");
    if (mfgBtn && studyId === "manufacturing") {
      var updateMfg = function () {
        var mu = Math.max(0.1, parseFloat(document.getElementById("inp-land-mu").value) || 15);
        var va = Math.max(0, parseFloat(document.getElementById("inp-va-wan").value) || 1800);
        var tax = Math.max(0, parseFloat(document.getElementById("inp-tax-wan").value) || 480);
        var vaPerMu = (va / mu).toFixed(1);
        var taxPerMu = (tax / mu).toFixed(1);
        var vsWz = (((va / mu - 160.3) / 160.3) * 100).toFixed(1);
        var vsJh = (((va / mu - 97.1) / 97.1) * 100).toFixed(1);
        var vsHzTax = (((tax / mu - 37.0) / 37.0) * 100).toFixed(1);
        document.getElementById("mfg-calc-out").innerHTML =
          "测算结果：企业当前亩均增加值为 <strong>" + vaPerMu + " 万元/亩</strong>（对比金华 2024Q3 基准 97.1 万/亩 <strong>" + (vsJh >= 0 ? "+" : "") + vsJh + "%</strong>，对比温州 2023Q3 标杆 160.3 万/亩 <strong>" + (vsWz >= 0 ? "+" : "") + vsWz + "%</strong>）；" +
          "亩均税收为 <strong>" + taxPerMu + " 万元/亩</strong>（对比湖州 2024 全年规上均值 37.0 万/亩 <strong>" + (vsHzTax >= 0 ? "+" : "") + vsHzTax + "%</strong>）。";
      };
      mfgBtn.addEventListener("click", updateMfg);
      updateMfg();
    }

    var innBtn = document.getElementById("inn-calc-btn");
    if (innBtn && studyId === "innovation") {
      var updateInn = function () {
        var rev = Math.max(1, parseFloat(document.getElementById("inp-rev-wan").value) || 5000);
        var rd = Math.max(0, parseFloat(document.getElementById("inp-rd-wan").value) || 165);
        var gradeFilter = document.getElementById("inp-park-filter").value;
        var ratio = ((rd / rev) * 100).toFixed(2);
        var status = ratio >= 3.0
          ? "达到常山（3.10%）/ 开化（2.99%）高强度研发梯队，具备冲刺专精特新与高企核心研发指标条件"
          : (ratio >= 2.0
            ? "跨过柯城（2.07%）与普陀（1.93%–2.31%）规上基准线，建议进一步归集研发辅助账冲刺 3% 档"
            : "低于浙江抽检县区 2.0% 规上工业研发强度底线，申报专精特新存在硬指标短板");
        var parks = (bundle.charts && bundle.charts.park_samples) || [];
        var matched = parks.filter(function (p) {
          if (gradeFilter === "high") return /A档|三星|五星/.test(p.grade);
          if (gradeFilter === "warn") return /C档|D档|一星/.test(p.grade);
          return true;
        });
        document.getElementById("inn-calc-out").innerHTML =
          "<p>研发自检：当前研发费用占营业收入比重为 <strong>" + ratio + "%</strong> —— " + status + "。</p>" +
          '<p style="margin-top:0.4rem">匹配载体（' + matched.length + " 家）：" +
          matched.slice(0, 6).map(function (p) { return esc(p.city) + "·<strong>" + esc(p.park) + "</strong>［" + esc(p.grade) + "］"; }).join("；") + "。</p>";
      };
      innBtn.addEventListener("click", updateInn);
      document.getElementById("inp-park-filter").addEventListener("change", updateInn);
      updateInn();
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
        var top = regs.slice(0, 4).map(function (r) { return r.region + "（" + r[key] + "）"; }).join("、");
        document.getElementById("aud-calc-out").innerHTML =
          "按所选口径排序前列地区：<strong>" + esc(top) + "</strong>。全量 12 个省市节点明细见下方数据表。";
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
