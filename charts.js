/* THE THRESHOLD — native SVG chart kernel: themed via CSS classes, fully animated */
(function () {
  "use strict";
  var T = window.__ThresholdCore;
  var esc = T.esc;
  var fmt = T.fmt;

  function svgOpen(w, h, label) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(label) + '" preserveAspectRatio="xMidYMid meet">';
  }
  function startAnim(stage, starter) {
    if (stage.__anim) stage.__anim.cancel();
    stage.__anim = starter();
  }
  function maxOf(arr) { return Math.max.apply(null, arr); }

  /* ---------- horizontal bars ---------- */
  function renderBarsH(stage, items, o) {
    var width = 580;
    var rowH = o.compact ? 30 : 38;
    var topPad = o.refValue ? 30 : 14;
    var botPad = o.footnote ? 32 : 16;
    var leftPad = o.leftPad || 128;
    var rightPad = Math.max(106, o.rightPad || 108);
    var chartW = width - leftPad - rightPad;
    var maxVal = maxOf(items.map(function (d) { return Number(d.value) || 0; }).concat([o.refValue || 1])) * 1.08;
    var height = topPad + items.length * rowH + botPad;
    var s = svgOpen(width, height, o.ariaLabel || "横向实证对比图");
    for (var i = 0; i <= 4; i++) {
      var gx = leftPad + (chartW * i) / 4;
      s += '<line class="grid" x1="' + gx.toFixed(1) + '" y1="' + (topPad - 4) + '" x2="' + gx.toFixed(1) + '" y2="' + (height - botPad) + '"/>';
      if (!o.compact) s += '<text class="axis" x="' + gx.toFixed(1) + '" y="' + (height - botPad + 14) + '" text-anchor="middle">' + fmt((maxVal * i) / 4, maxVal >= 50 ? 0 : 1) + '</text>';
    }
    if (o.refValue) {
      var rx = leftPad + (chartW * o.refValue) / maxVal;
      s += '<line class="ref" x1="' + rx.toFixed(1) + '" y1="' + (topPad - 10) + '" x2="' + rx.toFixed(1) + '" y2="' + (height - botPad) + '"/>';
      s += '<text class="ref-lbl" x="' + rx.toFixed(1) + '" y="12" text-anchor="middle">' + esc(o.refLabel || "") + '</text>';
    }
    items.forEach(function (d, idx) {
      var y = topPad + idx * rowH;
      var val = Number(d.value) || 0;
      var bw = Math.max(3, (chartW * val) / maxVal);
      var tone = d.tone || "s1";
      var tip = "<strong>" + esc(d.label) + "</strong><br>实测值：" + esc(fmt(val)) + esc(o.unit || "") + (d.sub ? "<br>" + esc(d.sub) : "");
      s += '<g class="bar-row" data-tip="' + esc(tip) + '">';
      s += '<text class="lbl' + (idx === 0 ? " lead" : "") + '" x="' + (leftPad - 10) + '" y="' + (y + rowH * 0.58).toFixed(1) + '" text-anchor="end">' + esc(d.label) + "</text>";
      s += '<rect class="bar ' + tone + '" x="' + leftPad + '" y="' + (y + 6) + '" width="0" height="' + (rowH - 14) + '" rx="1" data-w="' + bw.toFixed(2) + '"/>';
      s += '<text class="val' + (tone === "accent" ? " accent-txt" : "") + '" x="' + (leftPad + 7) + '" y="' + (y + rowH * 0.58).toFixed(1) + '">' + esc(fmt(val)) + esc(o.unitSuffix || "") + "</text>";
      s += "</g>";
    });
    if (o.footnote) s += '<text class="foot" x="' + leftPad + '" y="' + (height - 4) + '">' + esc(o.footnote) + "</text>";
    stage.innerHTML = s + "</svg>";

    var rows = stage.querySelectorAll("g.bar-row");
    var decs = items.map(function (d) { return T.decimalsOf(d.value); });
    startAnim(stage, function () {
      var step = Math.min(45, 320 / Math.max(1, items.length - 1));
      var dur = 520;
      var total = dur + step * (items.length - 1);
      return T.tween(total, function (p) {
        var t = p * total;
        for (var k = 0; k < rows.length; k++) {
          var e = T.easeOutCubic(T.clamp((t - k * step) / dur, 0, 1));
          var rect = rows[k].querySelector("rect.bar");
          var val = rows[k].querySelector("text.val");
          var w = parseFloat(rect.getAttribute("data-w"));
          rect.setAttribute("width", (w * e).toFixed(2));
          val.setAttribute("x", (leftPad + w * e + 7).toFixed(2));
          val.textContent = p >= 1 ? fmt(items[k].value) + (o.unitSuffix || "") : fmt(items[k].value * e, decs[k]) + (o.unitSuffix || "");
        }
      });
    });
    T.bindTooltips(stage);
    T.dataTable(stage, ["项目", "数值" + (o.unit ? "（" + o.unit.trim() + "）" : "")], items.map(function (d) { return [d.label, fmt(d.value) + (o.unitSuffix || "")]; }));
  }

  /* ---------- columns + line ---------- */
  var comboId = 0;
  function renderCombo(stage, rows, cfg) {
    if (!rows.length) return;
    var areaId = 'combo-fill-' + (++comboId);
    var width = 580, height = 265, padL = 52, padR = 52, padT = 26, padB = 40;
    var cw = width - padL - padR, ch = height - padT - padB;
    var maxBar = maxOf(rows.map(function (r) { return Number(r[cfg.barKey]) || 0; }).concat([1])) * 1.15;
    var maxLine = maxOf(rows.map(function (r) { return Number(r[cfg.lineKey]) || 0; }).concat([1])) * 1.15;
    var step = cw / rows.length;
    var base = padT + ch;
    var s = svgOpen(width, height, cfg.ariaLabel);
    s += '<defs><linearGradient id="' + areaId + '" x1="0" x2="0" y1="0" y2="1">' +
      '<stop offset="0" class="combo-stop" stop-opacity=".24"/><stop offset="1" class="combo-stop" stop-opacity="0"/></linearGradient></defs>';
    s += '<rect class="bar s2" x="' + padL + '" y="5" width="11" height="11"/><text class="axis" x="' + (padL + 16) + '" y="14">' + esc(cfg.barLabel) + "</text>";
    s += '<circle class="pt accent" cx="' + (padL + 195) + '" cy="10.5" r="4.5"/><line class="line-accent" x1="' + (padL + 185) + '" y1="10.5" x2="' + (padL + 205) + '" y2="10.5"/>';
    s += '<text class="axis accent-txt" x="' + (padL + 211) + '" y="14">' + esc(cfg.lineLabel) + "</text>";
    for (var i = 0; i <= 3; i++) {
      var gy = padT + (ch * i) / 3;
      s += '<line class="grid" x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (width - padR) + '" y2="' + gy.toFixed(1) + '"/>';
      s += '<text class="axis axis-left" x="' + (padL - 5) + '" y="' + (gy + 4) + '" text-anchor="end">' + fmt(maxBar * (1 - i / 3), 1) + '</text>';
      s += '<text class="axis axis-right accent-txt" x="' + (width - padR + 5) + '" y="' + (gy + 4) + '">' + fmt(maxLine * (1 - i / 3), 1) + '</text>';
    }
    var pts = [];
    rows.forEach(function (r, idx) {
      var cx = padL + step * (idx + 0.5);
      var bVal = Number(r[cfg.barKey]) || 0, lVal = Number(r[cfg.lineKey]) || 0;
      var bh = (ch * bVal) / maxBar, by = base - bh, ly = base - (ch * lVal) / maxLine;
      pts.push([cx, ly, bVal, lVal, r[cfg.xKey]]);
      var tip = "<strong>" + esc(r[cfg.xKey]) + "</strong><br>" + esc(cfg.barLabel) + "：" + bVal + "<br>" + esc(cfg.lineLabel) + "：" + lVal;
      s += '<g class="bar-row" data-tip="' + esc(tip) + '">';
      s += '<rect class="bar s2" x="' + (cx - 22).toFixed(1) + '" y="' + base + '" width="44" height="0" rx="1" data-h="' + bh.toFixed(2) + '"/>';
      s += '<text class="val s2-txt" x="' + cx.toFixed(1) + '" y="' + (base - 5) + '" text-anchor="middle">' + bVal + "</text>";
      s += '<text class="lbl" x="' + cx.toFixed(1) + '" y="' + (height - 14) + '" text-anchor="middle">' + esc(r[cfg.xKey]) + "</text>";
      s += "</g>";
    });
    s += '<polygon class="combo-area" fill="url(#' + areaId + ')" points="' + pts[0][0] + ',' + base + ' ' + pts.map(function (p) { return p[0] + ',' + p[1]; }).join(' ') + ' ' + pts[pts.length - 1][0] + ',' + base + '"/>';
    s += '<polyline class="line-accent" points="' + pts.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ") + '"/>';
    pts.forEach(function (p) {
      var tip = "<strong>" + esc(p[4]) + "</strong><br>" + esc(cfg.lineLabel) + "：" + p[3] + "<br>" + esc(cfg.barLabel) + "：" + p[2];
      s += '<g class="bar-row pt-row" data-tip="' + esc(tip) + '" opacity="0"><circle class="pt accent" cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="5"/>';
      s += '<text class="val accent-txt" x="' + p[0].toFixed(1) + '" y="' + (p[1] - 9).toFixed(1) + '" text-anchor="middle">' + p[3] + "</text></g>";
    });
    stage.innerHTML = s + "</svg>";

    var rects = stage.querySelectorAll("rect.bar[data-h]");
    var bvals = stage.querySelectorAll("text.s2-txt");
    var poly = stage.querySelector("polyline");
    var ptRows = stage.querySelectorAll("g.pt-row");
    var len = 0;
    try { len = poly.getTotalLength(); } catch (_) { len = 0; }
    if (len) { poly.style.strokeDasharray = len; poly.style.strokeDashoffset = len; }
    startAnim(stage, function () {
      return T.tween(760, function (p) {
        var e = T.easeOutCubic(T.clamp(p / 0.7, 0, 1));
        for (var k = 0; k < rects.length; k++) {
          var h = parseFloat(rects[k].getAttribute("data-h")) * e;
          rects[k].setAttribute("y", (base - h).toFixed(2));
          rects[k].setAttribute("height", h.toFixed(2));
          bvals[k].setAttribute("y", (base - h - 5).toFixed(2));
        }
        poly.style.strokeDashoffset = p >= 1 ? "0" : (len * (1 - T.easeOutCubic(T.clamp((p - 0.25) / 0.6, 0, 1)))).toFixed(2);
        var o = T.clamp((p - 0.6) / 0.4, 0, 1);
        for (var j = 0; j < ptRows.length; j++) ptRows[j].setAttribute("opacity", p >= 1 ? "1" : o.toFixed(2));
      });
    });
    T.bindTooltips(stage);
    T.dataTable(stage, [cfg.xKey, cfg.barLabel, cfg.lineLabel], rows.map(function (r) { return [r[cfg.xKey], r[cfg.barKey], r[cfg.lineKey]]; }));
  }

  /* ---------- funnel ---------- */
  function renderFunnel(stage, rows) {
    var width = 560, rowH = 38, height = rows.length * rowH + 14;
    var maxCount = rows[0].count;
    var s = svgOpen(width, height, "目录阈值筛选漏斗");
    var prevW = 0;
    rows.forEach(function (f, idx) {
      var y = 6 + idx * rowH;
      var barW = Math.round(250 * (0.16 + 0.84 * Math.pow(f.count / maxCount, 0.36)));
      var tone = idx === rows.length - 1 ? "accent" : (idx >= 3 ? "s2" : "s1");
      var tip = "<strong>" + esc(f.stage) + "</strong><br>数量：" + Number(f.count).toLocaleString("en-US") + " 项<br>准则：" + esc(f.note);
      s += '<g class="bar-row" data-tip="' + esc(tip) + '">';
      s += '<text class="lbl' + (idx === rows.length - 1 ? " lead" : "") + '" x="195" y="' + (y + 22) + '" text-anchor="end">' + esc(f.stage) + "</text>";
      s += '<rect class="bar ' + tone + '" x="205" y="' + (y + 6) + '" width="' + barW + '" height="22" rx="1" data-w="' + barW + '" data-from="' + (idx ? prevW : barW) + '"/>';
      s += '<text class="val' + (idx === rows.length - 1 ? " accent-txt" : "") + '" x="' + (205 + barW + 8) + '" y="' + (y + 21) + '">' + Number(f.count).toLocaleString("en-US") + "</text>";
      s += "</g>";
      prevW = barW;
    });
    stage.innerHTML = s + "</svg>";
    var groups = stage.querySelectorAll("g.bar-row");
    startAnim(stage, function () {
      var step = 90, dur = 460, total = dur + step * (rows.length - 1);
      return T.tween(total, function (p) {
        var t = p * total;
        for (var k = 0; k < groups.length; k++) {
          var e = T.easeOutCubic(T.clamp((t - k * step) / dur, 0, 1));
          var rect = groups[k].querySelector("rect.bar");
          var from = parseFloat(rect.getAttribute("data-from"));
          var to = parseFloat(rect.getAttribute("data-w"));
          var w = from + (to - from) * e;
          rect.setAttribute("width", w.toFixed(2));
          groups[k].querySelector("text.val").setAttribute("x", (205 + w + 8).toFixed(2));
        }
      });
    });
    T.bindTooltips(stage);
    T.dataTable(stage, ["筛选层级", "数量", "准则"], rows.map(function (f) { return [f.stage, Number(f.count).toLocaleString("en-US"), f.note]; }));
  }

  /* ---------- region matrix ---------- */
  function renderMatrix(stage, rows, o) {
    var metric = o.metric || "open_valid_codes";
    var unit = o.unit || "张";
    var cols = 4, cellW = 138, cellH = 74, gap = 8;
    var width = cols * cellW + (cols - 1) * gap;
    var n = rows.length, r = Math.ceil(n / cols);
    var height = r * cellH + (r - 1) * gap;
    var sorted = rows.slice().sort(function (a, b) { return (Number(b[metric]) || 0) - (Number(a[metric]) || 0); });
    var vals = sorted.map(function (x) { return Number(x[metric]) || 0; });
    var max = maxOf(vals), min = Math.min.apply(null, vals);
    function bucket(v) { return max === min ? 3 : Math.min(4, Math.floor(((v - min) / (max - min)) * 5)) + 1; }
    var s = svgOpen(width, height, "浙江省本级与 11 设区市供给矩阵");
    sorted.forEach(function (row, i) {
      var x = (i % cols) * (cellW + gap), y = Math.floor(i / cols) * (cellH + gap);
      var tip = "<strong>" + esc(row.region) + "</strong><br>有效开放表：" + row.open_valid_codes + " 张（" + row.open_valid_pct + "%）<br>企业核心表：" + row.enterprise_codes + " 张<br>100% 完备表：" + row.complete_1_5_codes + " 张（" + row.complete_pct + "%）";
      s += '<g class="tile-row" data-region="' + esc(row.region) + '" data-tip="' + esc(tip) + '" opacity="0">';
      s += '<rect class="tile q' + bucket(Number(row[metric]) || 0) + '" x="' + x + '" y="' + y + '" width="' + cellW + '" height="' + cellH + '" rx="2"/>';
      s += '<text class="tile-lbl" x="' + (x + 10) + '" y="' + (y + 22) + '">' + esc(row.region) + "</text>";
      s += '<text class="tile-val" x="' + (x + 10) + '" y="' + (y + 50) + '">' + fmt(row[metric]) + '<tspan class="tile-unit" dx="4">' + esc(unit) + "</tspan></text>";
      s += '<text class="tile-sub" x="' + (x + cellW - 10) + '" y="' + (y + 22) + '" text-anchor="end">#' + (i + 1) + "</text>";
      s += "</g>";
    });
    stage.innerHTML = s + "</svg>";
    var tiles = stage.querySelectorAll("g.tile-row");
    startAnim(stage, function () {
      var step = 40, dur = 320, total = dur + step * (tiles.length - 1);
      return T.tween(total, function (p) {
        var t = p * total;
        for (var k = 0; k < tiles.length; k++) {
          tiles[k].setAttribute("opacity", T.clamp((t - k * step) / dur, 0, 1).toFixed(2));
        }
      });
    });
    T.bindTooltips(stage);
    T.dataTable(stage, ["地区", "有效开放表", "企业核心表", "100% 完备表", "有效开放率"], sorted.map(function (row) {
      return [row.region, row.open_valid_codes + " 张", row.enterprise_codes + " 张", row.complete_1_5_codes + " 张", row.open_valid_pct + "%"];
    }));
  }

  /* ---------- registry ---------- */
  function bars(stage, items, o) { renderBarsH(stage, items, o); }

  var DEFS = {
    mujun_comparison: { study: "manufacturing", run: function (c, stage) {
      bars(stage, c.mujun_comparison.map(function (r, i) { return { label: r.label, value: r.value, sub: r.sub, tone: i === 0 ? "accent" : "s1" }; }), {
        unit: " 万元/亩", unitSuffix: " 万/亩", ariaLabel: "浙江四市规上工业亩均增加值实证对标",
        footnote: "注：嘉兴亩均表核心数值返回 '6**6' 星号掩码，已由阈值门控自动拦截。"
      });
    } },
    jiaxing_2025: { study: "manufacturing", run: function (c, stage) {
      renderCombo(stage, c.jiaxing_2025, { xKey: "period", barKey: "profit", lineKey: "ind_power", barLabel: "规上工业累计利润（亿元）", lineLabel: "累计工业用电量（亿千瓦时）", ariaLabel: "嘉兴市 2025 年 6-9 月工业用电与利润全量联表" });
    } },
    wenzhou_robots: { study: "manufacturing", run: function (c, stage) {
      bars(stage, c.wenzhou_robots.map(function (r) { return { label: r.year + " 年", value: r.value, sub: "温州市经信局 100% 完备表 (5/5)", tone: (r.year === "2022" || r.year === "2024") ? "accent" : "s1" }; }), { unit: " 台", unitSuffix: " 台", leftPad: 86, ariaLabel: "温州市新增工业机器人台数全量序列" });
    } },
    ningbo_power: { study: "manufacturing", run: function (c, stage) {
      bars(stage, c.ningbo_power.map(function (r) { return { label: r.region, value: r.kwh_100m, sub: "同比增速 +" + r.yoy + "%｜" + r.source_label }; }), { unit: " 亿千瓦时", unitSuffix: " 亿kWh", leftPad: 86, ariaLabel: "宁波六区县工业用电量对比" });
    } },
    quzhou_dual: { study: "manufacturing", run: function (c, stage) {
      renderCombo(stage, c.quzhou_dual, { xKey: "year", barKey: "qujiang_va", lineKey: "jiangshan_va", barLabel: "衢江区工业增加值（亿元）", lineLabel: "江山市规上工业增加值（亿元）", ariaLabel: "衢江区与江山市工业增加值双城对比" });
    } },
    ningbo_rd: { study: "innovation", run: function (c, stage) {
      bars(stage, c.ningbo_rd.map(function (r, i) { return { label: r.region + " (+" + r.yoy + "%)", value: r.rd_yi, sub: "上年同期 " + r.prev_yi + " 亿元｜增速 +" + r.yoy + "%", tone: i < 2 ? "accent" : "s1" }; }), { unit: " 亿元", unitSuffix: " 亿", leftPad: 132, ariaLabel: "宁波五县市区规上工业研发费用" });
    } },
    quzhou_rd: { study: "innovation", run: function (c, stage) {
      bars(stage, c.quzhou_rd.map(function (r) { return { label: r.region, value: r.rd_ratio_pct, sub: "规上工业研发费用占营业收入比重" }; }), { unit: "%", unitSuffix: "%", leftPad: 92, refValue: 2.0, refLabel: "2.0% 研发强度参考线", ariaLabel: "衢州各区块规上研发占营收比" });
    } },
    xiaoshan_far: { study: "innovation", run: function (c, stage) {
      bars(stage, c.xiaoshan_far.map(function (r) { return { label: r.park, value: r.far, sub: "占地 " + r.land_mu + " 亩｜建面 " + r.bldg_wan_sqm + " 万㎡｜" + r.rating }; }), { unitSuffix: " 倍", leftPad: 165, ariaLabel: "萧山小微企业园空间容积率实测" });
    } },
    jiaxing_markets: { study: "trade", run: function (c, stage) {
      bars(stage, c.jiaxing_markets.map(function (r) { return { label: r.market + " (" + (r.yoy >= 0 ? "+" : "") + r.yoy + "%)", value: r.share_pct, sub: "累计出口 " + r.amount_yi + " 亿元｜同比 " + (r.yoy >= 0 ? "+" : "") + r.yoy + "%", tone: r.yoy >= 20 ? "accent" : (r.yoy > 0 ? "s2" : "s1") }; }), { unit: "%", unitSuffix: "%", leftPad: 148, ariaLabel: "嘉兴出口主要市场份额与同比增速" });
    } },
    ningbo_trade: { study: "trade", run: function (c, stage) {
      bars(stage, c.ningbo_trade.map(function (r, i) { return { label: r.region + " (+" + r.yoy_m06 + "%)", value: r.m06, sub: "2月 " + r.m02 + "亿 → 4月 " + r.m04 + "亿 → 6月 " + r.m06 + "亿元", tone: i < 2 ? "accent" : "s1" }; }), { unit: " 亿元", unitSuffix: " 亿", leftPad: 126, ariaLabel: "宁波六区县上半年进出口累计额" });
    } },
    tender_windows: { study: "trade", run: function (c, stage) {
      bars(stage, c.tender_windows.map(function (r) { return { label: r.project.length > 12 ? r.project.slice(0, 11) + "…" : r.project, value: r.days, sub: r.city + "｜" + r.stage_metric + "：" + r.days + " 自然日", tone: r.days >= 21 ? "accent" : "s2" }; }), { unit: " 自然日", unitSuffix: " 日", leftPad: 162, ariaLabel: "嘉兴工程准备窗与金华政采定标窗对照" });
    } },
    audit_funnel: { study: "audit", run: function (c, stage) { renderFunnel(stage, c.funnel); } },
    audit_regions: { study: "audit", run: function (c, stage) {
      bars(stage, c.regions.map(function (r) { return { label: r.region, value: r.open_valid_codes, sub: "总编码 " + r.total_codes + "｜企业核心表 " + r.enterprise_codes + "｜100%完备 " + r.complete_1_5_codes + " 张", tone: (r.region === "浙江省" || r.region === "杭州市") ? "s1" : "s2" }; }), { unit: " 张", leftPad: 76, ariaLabel: "浙江省本级与 11 地市有效无条件开放表分布" });
    } },
    region_matrix: { study: "audit", run: function (c, stage, opts) { renderMatrix(stage, c.regions, { metric: (opts && opts.metric) || "open_valid_codes" }); } }
  };

  function studiesOf(dataRoot) {
    if (dataRoot.studies) {
      var map = {};
      for (var i = 0; i < dataRoot.studies.length; i++) map[dataRoot.studies[i].id] = dataRoot.studies[i];
      return map;
    }
    var single = {};
    single[dataRoot.id] = dataRoot;
    return single;
  }

  function renderChartByKey(stage, key, dataRoot, opts) {
    if (!stage || !dataRoot) return;
    var def = DEFS[key];
    if (!def) return;
    var study = studiesOf(dataRoot)[def.study];
    if (!study || !study.charts) return;
    def.run(study.charts, stage, opts || {});
  }

  window.__ThresholdCharts = { renderChartByKey: renderChartByKey, renderHorizontalBars: renderBarsH, formatRichText: T.formatRichText, esc: esc };
})();
