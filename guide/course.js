window.COURSE = {
  "title": [
    "阈值 · 浙江公共数据读数指南",
    "The Threshold · A reader’s guide to Zhejiang data"
  ],
  "kicker": [
    "四个专题 · 一份可以核对的数字报",
    "Four reports, one verifiable edition"
  ],
  "lead": [
    "温州规上工业亩均增加值增长 55.6%，用哪两期数据算出来的？换成年份不同的两座城市，试试哪些话还能写进报告。",
    "Which two periods support the 55.6% increase in Wenzhou? Change the dates and cities to see which claims can go into your report."
  ],
  "heading": [
    "带着数据出处写下一段",
    "Write with the evidence at hand"
  ],
  "search": [
    "搜地区、数字或统计口径。每个例子都有一条离线命令，并标出本期公开文件中可以核对的那一行。",
    "Search by place, number or unit. Each example includes a local command and the exact source line in this edition."
  ],
  "placeholder": [
    "试试 55.6%、掩码、柯桥",
    "Try 55.6%, masked or Keqiao"
  ],
  "sourceTitle": [
    "快照与引用",
    "Edition and attribution"
  ],
  "source": [
    "创刊号采用 2026 年 12 月 7 日目录快照，12 月 10 日编排。数据来自赛事指定接口、浙江省数据开放平台和专题中列明的补充材料。引述时带上地区、期间、单位、来源和数据限制。",
    "Catalogue snapshot of 7 Dec 2026, assembled on 10 Dec. The issue draws on the competition feed, Zhejiang’s public data platform and the materials cited by each report. Include the region, period, unit, source and limits."
  ],
  "rights": [
    "代码按 Apache-2.0 许可。字体许可随站提供。引用的公共数据和外部资料按各自来源的使用条件处理。",
    "Apache-2.0 covers the code. Font licences ship with the site. Original terms apply to quoted data and external material."
  ],
  "limits": [
    "问答和报道保留刊发时的中文内容。查询仅在本机执行。文中统计口径与样本只适用于该期，涉及资质、价格或规则时请另查新近原件。",
    "The Chinese articles and answers reflect the publication date. Search stays local. Check the latest primary records before relying on eligibility criteria, quotations or rules."
  ],
  "guard": [
    "区分目录和抽检，列出年份、单位与样本范围。保留缺失值，不推测被掩码的数字。",
    "Distinguish catalogue and sample. State periods, units and coverage. Keep masked values missing."
  ],
  "name": "阈值 · 读数指南",
  "repo": "https://github.com/yuxuan6426/threshold-cockpit",
  "drill": false,
  "first": "wenzhou",
  "runtime": "Node.js 22.13+",
  "docs": [
    "https://github.com/yuxuan6426/threshold-cockpit/blob/main/README.md",
    "https://github.com/yuxuan6426/threshold-cockpit/blob/main/README.en.md"
  ],
  "maintain": "https://github.com/yuxuan6426/threshold-cockpit/blob/main/docs/edition.md",
  "assets": [
    [
      "agent.json",
      "../agent.json"
    ],
    [
      "llms.txt",
      "../llms.txt"
    ],
    [
      "llms-full.txt",
      "../llms-full.txt"
    ]
  ]
};
window.PRODUCT_DATA = {
  "date": "2026-12-07",
  "pairs": [
    {
      "date": "2026-12-07",
      "key": "wenzhou",
      "measure": "规上工业亩均增加值",
      "unit": "万元/亩",
      "report": "https://yuxuan6426.github.io/threshold-cockpit/reports/manufacturing/",
      "guide": "https://yuxuan6426.github.io/threshold-cockpit/guide/?example=wenzhou#compare",
      "left": {
        "label": "温州 2018Q3",
        "value": 103,
        "source": "data/cockpit-view.json#/studies/0/charts/mujun_comparison/0/sub"
      },
      "right": {
        "label": "温州 2023Q3",
        "value": 160.3,
        "sub": "2018Q3 为 103.0 (+55.6%)",
        "source": "data/cockpit-view.json#/studies/0/charts/mujun_comparison/0"
      },
      "comparable": true,
      "growth_pct": 55.6,
      "reason": "同城、同指标、同为前三季度累计。比较两个时点，不能补出缺失季度或归因于单一政策。"
    },
    {
      "date": "2026-12-07",
      "key": "cities",
      "measure": "规上工业亩均增加值",
      "unit": "万元/亩",
      "report": "https://yuxuan6426.github.io/threshold-cockpit/reports/manufacturing/",
      "guide": "https://yuxuan6426.github.io/threshold-cockpit/guide/?example=cities#compare",
      "left": {
        "label": "湖州 2018Q4",
        "value": 71.6,
        "sub": "2024 全年亩均税收 37.0",
        "source": "data/cockpit-view.json#/studies/0/charts/mujun_comparison/4"
      },
      "right": {
        "label": "温州 2023Q3",
        "value": 160.3,
        "sub": "2018Q3 为 103.0 (+55.6%)",
        "source": "data/cockpit-view.json#/studies/0/charts/mujun_comparison/0"
      },
      "comparable": false,
      "reason": "年份、地区和累计月份都不同，不能据此给城市排位。"
    },
    {
      "date": "2026-12-07",
      "key": "jinhua",
      "measure": "规上工业亩均增加值",
      "unit": "万元/亩",
      "report": "https://yuxuan6426.github.io/threshold-cockpit/reports/manufacturing/",
      "guide": "https://yuxuan6426.github.io/threshold-cockpit/guide/?example=jinhua#compare",
      "left": {
        "label": "金华 2024Q2",
        "value": 58.7,
        "sub": "上半年累计 (+12.5%)",
        "source": "data/cockpit-view.json#/studies/0/charts/mujun_comparison/5"
      },
      "right": {
        "label": "金华 2024Q3",
        "value": 97.1,
        "sub": "同比 +15.5%",
        "source": "data/cockpit-view.json#/studies/0/charts/mujun_comparison/2"
      },
      "comparable": false,
      "reason": "半年和前三季度是两个累计区间。不能拿这两个值计算第三季度的同比增速。"
    },
    {
      "date": "2026-12-07",
      "key": "jiaxing",
      "measure": "规上工业亩均增加值",
      "unit": "万元/亩",
      "report": "https://yuxuan6426.github.io/threshold-cockpit/reports/manufacturing/",
      "guide": "https://yuxuan6426.github.io/threshold-cockpit/guide/?example=jiaxing#compare",
      "left": {
        "label": "温州 2023Q3",
        "value": 160.3,
        "sub": "2018Q3 为 103.0 (+55.6%)",
        "source": "data/cockpit-view.json#/studies/0/charts/mujun_comparison/0"
      },
      "right": {
        "label": "嘉兴",
        "value": null,
        "source": "data/cockpit-view.json#/clues/0"
      },
      "comparable": false,
      "reason": "公开切片含星号，保留缺失。补齐可核验的数字、统计期和单位后再比较。"
    }
  ],
  "coverage": {
    "date": "2026-12-07",
    "catalog": {
      "rows": 23897,
      "unique": 23476,
      "repeated_rows": 421,
      "repeated_ids": 383,
      "open_with_rows": 19956,
      "complete": 457
    },
    "inspected": {
      "tables": 578,
      "complete": 74,
      "usable": 559,
      "empty": 14,
      "excluded": 5,
      "masked": 10,
      "clear": 549
    },
    "note": "全库与抽检的完整表分开计数。抽检表不能代表全库。",
    "source": "data/cockpit-view.json#/audit_summary",
    "report": "https://yuxuan6426.github.io/threshold-cockpit/reports/audit/"
  },
  "regions": [
    {
      "date": "2026-12-07",
      "region": "浙江省",
      "headline": "省本级开放目录枢纽与进出口分月总账",
      "total_codes": 4258,
      "open_valid_codes": 837,
      "enterprise_codes": 158,
      "complete_1_5_codes": 8,
      "inspected_tables": 37,
      "clean_tables": 36,
      "source": "data/cockpit-view.json#/city_profiles/0",
      "report": "https://yuxuan6426.github.io/threshold-cockpit/reports/audit/",
      "guide": "https://yuxuan6426.github.io/threshold-cockpit/guide/?region=%E6%B5%99%E6%B1%9F%E7%9C%81#map"
    },
    {
      "date": "2026-12-07",
      "region": "杭州市",
      "headline": "三星A档小微园标杆（容积率 5.19）与钱江海关月度外贸",
      "total_codes": 3686,
      "open_valid_codes": 3680,
      "enterprise_codes": 429,
      "complete_1_5_codes": 37,
      "inspected_tables": 39,
      "clean_tables": 37,
      "source": "data/cockpit-view.json#/city_profiles/1",
      "report": "https://yuxuan6426.github.io/threshold-cockpit/reports/audit/",
      "guide": "https://yuxuan6426.github.io/threshold-cockpit/guide/?region=%E6%9D%AD%E5%B7%9E%E5%B8%82#map"
    },
    {
      "date": "2026-12-07",
      "region": "金华市",
      "headline": "97.1 万/亩工业效度、东阳智能工厂与园区 C–D 档预警、义乌拼箱出口",
      "total_codes": 2272,
      "open_valid_codes": 2272,
      "enterprise_codes": 459,
      "complete_1_5_codes": 43,
      "inspected_tables": 91,
      "clean_tables": 91,
      "source": "data/cockpit-view.json#/city_profiles/2",
      "report": "https://yuxuan6426.github.io/threshold-cockpit/reports/audit/",
      "guide": "https://yuxuan6426.github.io/threshold-cockpit/guide/?region=%E9%87%91%E5%8D%8E%E5%B8%82#map"
    },
    {
      "date": "2026-12-07",
      "region": "宁波市",
      "headline": "六区县工业用电/外贸同构面板与慈溪余姚规上研发领跑",
      "total_codes": 2066,
      "open_valid_codes": 2066,
      "enterprise_codes": 403,
      "complete_1_5_codes": 30,
      "inspected_tables": 56,
      "clean_tables": 50,
      "source": "data/cockpit-view.json#/city_profiles/3",
      "report": "https://yuxuan6426.github.io/threshold-cockpit/reports/audit/",
      "guide": "https://yuxuan6426.github.io/threshold-cockpit/guide/?region=%E5%AE%81%E6%B3%A2%E5%B8%82#map"
    },
    {
      "date": "2026-12-07",
      "region": "温州市",
      "headline": "前三季亩均增加值 160.3 万/亩（较 2018Q3 +55.6%）与 9,840 台工业机器人全量账本",
      "total_codes": 1985,
      "open_valid_codes": 1985,
      "enterprise_codes": 244,
      "complete_1_5_codes": 39,
      "inspected_tables": 35,
      "clean_tables": 34,
      "source": "data/cockpit-view.json#/city_profiles/4",
      "report": "https://yuxuan6426.github.io/threshold-cockpit/reports/audit/",
      "guide": "https://yuxuan6426.github.io/threshold-cockpit/guide/?region=%E6%B8%A9%E5%B7%9E%E5%B8%82#map"
    },
    {
      "date": "2026-12-07",
      "region": "绍兴市",
      "headline": "规上流动资产研发 129.56 亿元与柯桥面料双计价常青榜",
      "total_codes": 1822,
      "open_valid_codes": 1822,
      "enterprise_codes": 216,
      "complete_1_5_codes": 29,
      "inspected_tables": 47,
      "clean_tables": 47,
      "source": "data/cockpit-view.json#/city_profiles/5",
      "report": "https://yuxuan6426.github.io/threshold-cockpit/reports/audit/",
      "guide": "https://yuxuan6426.github.io/threshold-cockpit/guide/?region=%E7%BB%8D%E5%85%B4%E5%B8%82#map"
    },
    {
      "date": "2026-12-07",
      "region": "台州市",
      "headline": "路桥规上工业增加值序列、天台省级小微园与黄岩模具碳排样本",
      "total_codes": 1709,
      "open_valid_codes": 1659,
      "enterprise_codes": 341,
      "complete_1_5_codes": 6,
      "inspected_tables": 47,
      "clean_tables": 46,
      "source": "data/cockpit-view.json#/city_profiles/6",
      "report": "https://yuxuan6426.github.io/threshold-cockpit/reports/audit/",
      "guide": "https://yuxuan6426.github.io/threshold-cockpit/guide/?region=%E5%8F%B0%E5%B7%9E%E5%B8%82#map"
    },
    {
      "date": "2026-12-07",
      "region": "衢州市",
      "headline": "衢江 15 张 100% 完备表与五年面板、常山县 3.10% 研发强度",
      "total_codes": 1581,
      "open_valid_codes": 1581,
      "enterprise_codes": 240,
      "complete_1_5_codes": 80,
      "inspected_tables": 78,
      "clean_tables": 78,
      "source": "data/cockpit-view.json#/city_profiles/7",
      "report": "https://yuxuan6426.github.io/threshold-cockpit/reports/audit/",
      "guide": "https://yuxuan6426.github.io/threshold-cockpit/guide/?region=%E8%A1%A2%E5%B7%9E%E5%B8%82#map"
    },
    {
      "date": "2026-12-07",
      "region": "嘉兴市",
      "headline": "2025 四表全量用电利润联立、东盟出口 +21.0% 与亩均星号掩码治理",
      "total_codes": 1230,
      "open_valid_codes": 1229,
      "enterprise_codes": 201,
      "complete_1_5_codes": 23,
      "inspected_tables": 43,
      "clean_tables": 43,
      "source": "data/cockpit-view.json#/city_profiles/8",
      "report": "https://yuxuan6426.github.io/threshold-cockpit/reports/audit/",
      "guide": "https://yuxuan6426.github.io/threshold-cockpit/guide/?region=%E5%98%89%E5%85%B4%E5%B8%82#map"
    },
    {
      "date": "2026-12-07",
      "region": "湖州市",
      "headline": "全年亩均税收跃升至 37.0 万/亩与两山指数外贸增速全省前三",
      "total_codes": 1071,
      "open_valid_codes": 1057,
      "enterprise_codes": 100,
      "complete_1_5_codes": 66,
      "inspected_tables": 31,
      "clean_tables": 27,
      "source": "data/cockpit-view.json#/city_profiles/9",
      "report": "https://yuxuan6426.github.io/threshold-cockpit/reports/audit/",
      "guide": "https://yuxuan6426.github.io/threshold-cockpit/guide/?region=%E6%B9%96%E5%B7%9E%E5%B8%82#map"
    },
    {
      "date": "2026-12-07",
      "region": "丽水市",
      "headline": "省级专精特新/科技小巨人专题库与自营出口多市场序列",
      "total_codes": 1039,
      "open_valid_codes": 1033,
      "enterprise_codes": 136,
      "complete_1_5_codes": 70,
      "inspected_tables": 57,
      "clean_tables": 54,
      "source": "data/cockpit-view.json#/city_profiles/10",
      "report": "https://yuxuan6426.github.io/threshold-cockpit/reports/audit/",
      "guide": "https://yuxuan6426.github.io/threshold-cockpit/guide/?region=%E4%B8%BD%E6%B0%B4%E5%B8%82#map"
    },
    {
      "date": "2026-12-07",
      "region": "舟山市",
      "headline": "普陀规上研发占营收比 1.93%–2.31% 月度跟踪与海岛文旅盘活",
      "total_codes": 757,
      "open_valid_codes": 735,
      "enterprise_codes": 73,
      "complete_1_5_codes": 26,
      "inspected_tables": 17,
      "clean_tables": 16,
      "source": "data/cockpit-view.json#/city_profiles/11",
      "report": "https://yuxuan6426.github.io/threshold-cockpit/reports/audit/",
      "guide": "https://yuxuan6426.github.io/threshold-cockpit/guide/?region=%E8%88%9F%E5%B1%B1%E5%B8%82#map"
    }
  ],
  "cards": [
    {
      "date": "2026-12-07",
      "id": "q-mujun",
      "label": "各市亩均水平与嘉兴掩码原因",
      "prompt": "浙江各市规上工业亩均增加值和亩均税收目前是什么水平？为什么没有嘉兴的均值？",
      "chart": "mujun_comparison",
      "report": "https://yuxuan6426.github.io/threshold-cockpit/reports/manufacturing/",
      "answer": "根据温州、湖州、金华、绍兴四市经信部门同源「省回流」明文表核验：\n1. **规上工业亩均增加值**：温州市 2023 年前三季度达 **160.3 万元/亩**（2018Q3 为 103.0 (+55.6%)）；金华市 2024Q3 为 **97.1 万元/亩**（同比 +15.5%）；绍兴市 2019Q4 全年为 **91.0 万元/亩**；湖州市 2018Q4 全年为 **71.6 万元/亩**。\n2. **规上工业亩均税收**：湖州市全年亩均税收升至 **37.0 万/亩**；温州市一季度基准稳定在 **13.3–13.4 万元/亩**（2022 全年达 30.9 万元/亩）。\n3. **嘉兴缺席原因（阈值拦截）**：嘉兴市《规上工业亩均增加值信息》虽标记为无条件开放，但接口实测返回 `6**6`、`5***` 等星号掩码，已被本系统证据门控自动移入「阈下线索池」，杜绝残缺数据污染跨城对标。",
      "source": "data/cockpit-view.json#/qa_presets/0",
      "guide": "https://yuxuan6426.github.io/threshold-cockpit/guide/?topic=q-mujun#desk",
      "keywords": [
        "亩均",
        "亩均增加值",
        "亩均税收",
        "温州",
        "湖州",
        "金华",
        "绍兴",
        "嘉兴",
        "工业",
        "掩码",
        "省回流"
      ],
      "aliases": [],
      "sources": [
        "温州市经信局 · 省回流亩均统计库",
        "湖州市经信局 · 省回流亩均税收库",
        "金华市经信局 · 省回流亩均统计库",
        "嘉兴市经信部门 · 省回流季度库"
      ]
    },
    {
      "date": "2026-12-07",
      "id": "q-innovation-parks",
      "label": "专精特新研发水位与小微园避坑",
      "prompt": "中小企业准备申报专精特新或入驻小微企业园，研发占比要达到多少？怎么避开低效园区？",
      "chart": "ningbo_rd",
      "report": "https://yuxuan6426.github.io/threshold-cockpit/reports/innovation/",
      "answer": "结合科技与经信部门实证表，建议按两条硬刻度自检：\n1. **研发投入刻度**：衢州市分县区实测显示，规上工业研发费用占营收比在常山县（**3.10%**）、开化县（**2.99%**）均高于 **2.0%** 基准线；舟山普陀区月度亦稳定在 **1.93%–2.31%**。宁波制造强县慈溪市、余姚市研发经费增速分别达 **+51.6%** 与 **+64.4%**。\n2. **小微企业园选址避坑**：跨市园区评价表揭示显著的 **A–D 档分化**。衢州、东阳与宁波江北均披露了多处 **C 档及 D 档预警园区**；而杭州三星 A 档标杆（如杭州湾信息港，容积率 **5.19**）在空间集约度与公共服务配套上优势显著。签约前应核验最近一年度经信绩效等级而非早期挂牌名称。",
      "source": "data/cockpit-view.json#/qa_presets/1",
      "guide": "https://yuxuan6426.github.io/threshold-cockpit/guide/?topic=q-innovation-parks#desk",
      "keywords": [
        "专精特新",
        "研发",
        "小微",
        "园区",
        "选址",
        "孵化",
        "高新",
        "容积率",
        "研发强度",
        "A档",
        "C档",
        "D档"
      ],
      "aliases": [],
      "sources": [
        "衢州市科技局 · 县域研发强度库",
        "宁波市统计局 · 县域规上研发库",
        "衢州市经信局 · 小微企业园绩效库",
        "东阳市经信局 · 小微园年度绩效库"
      ]
    },
    {
      "date": "2026-12-07",
      "id": "q-trade-asean-tender",
      "label": "东盟出口增速与工程投标窗口",
      "prompt": "外贸出海哪块市场增速最快？如果在省内参与政府采购或工程投标，一般留给企业多少天准备？",
      "chart": "jiaxing_markets",
      "report": "https://yuxuan6426.github.io/threshold-cockpit/reports/trade/",
      "answer": "外贸订单结构与省内招采窗口呈现清晰的双线规律：\n1. **出海增量锁定东盟与拉美**：嘉兴出口主要市场表显示，欧盟（27）占比最高（**19.67%**，同比 **+1.3%**），但 **东盟（10）以 +21.0% 的高增速追至 18.06% 份额**；拉丁美洲亦增长 **+11.4%**。申领出口信保补贴时实发金额受「地方综合贡献额」审核上限约束。\n2. **省内工程与政采时间窗**：嘉兴经开区五表串联叠加交易网原件核验显示，工程项目从招标公告发布到投标截止的法定准备窗口为 **21–30 个自然日**；金华市政采项目从开标到成交公告间隔为 **6–16 个自然日**。企业须提前备齐甲级/贰级等硬性资质文件。",
      "source": "data/cockpit-view.json#/qa_presets/2",
      "guide": "https://yuxuan6426.github.io/threshold-cockpit/guide/?topic=q-trade-asean-tender#desk",
      "keywords": [
        "出口",
        "外贸",
        "东盟",
        "欧盟",
        "拉美",
        "招投标",
        "投标",
        "采购",
        "政采",
        "信保",
        "出海"
      ],
      "aliases": [],
      "sources": [
        "嘉兴市商务局 · 出口市场统计库",
        "磐安县府办 · 出口信保奖励公示库",
        "嘉兴经开区 · 公共资源交易联表"
      ]
    },
    {
      "date": "2026-12-07",
      "id": "q-audit-traps",
      "label": "2.3 万张开放表五大 AI 数据坑",
      "prompt": "赛事提供的 2.3 万张浙江开放数据表里，直接使用 AI 分析会踩哪些数据坑？",
      "chart": "audit_funnel",
      "report": "https://yuxuan6426.github.io/threshold-cockpit/reports/audit/",
      "answer": "全量扫描 **23,897** 行目录与 **578** 张实测详情表后，无门控 AI 直接读表会踩中五大硬伤：\n1. **5 行切片幻觉**：**19,956** 张有效开放表中仅 **457 张（2.29%）** 能由 5 行预览完整覆盖，**7,052 张（35.3%）** 为 500 行以上大表切片；\n2. **权限与重复冲突**：存在 **383** 个重复编码，其中 **56** 个同时标记无条件开放与受限开放；\n3. **明文表内嵌星号掩码**：如嘉兴亩均表返回 `6**6`；\n4. **表名与表内地区错配**：如绍兴进出口分月表内实为浙江省本级数据；\n5. **算术符号反转与年份错标**：如宁波海关农水产品表累计值为负数、衢江社零简介年份比明细晚 5 年。《阈值》在构建期自动拦截上述异常并逐表披露完备率。",
      "source": "data/cockpit-view.json#/qa_presets/3",
      "guide": "https://yuxuan6426.github.io/threshold-cockpit/guide/?topic=q-audit-traps#desk",
      "keywords": [
        "数据坑",
        "陷阱",
        "切片",
        "脱敏",
        "掩码",
        "空壳",
        "冲突",
        "完备",
        "阈值",
        "治理",
        "AI"
      ],
      "aliases": [],
      "sources": [
        "浙江省数据开放平台 · 全景目录库",
        "嘉兴市经信部门 · 省回流季度库",
        "绍兴市经信部门 · 进出口分月进度库",
        "宁波海关 · 农水产品进出口库"
      ]
    },
    {
      "date": "2026-12-07",
      "id": "q-topic-robots",
      "label": "机器换人与自动化投入回报",
      "prompt": "机器换人还有没有投入回报？温州的工业机器人装机节奏说明什么？",
      "chart": "wenzhou_robots",
      "report": "https://yuxuan6426.github.io/threshold-cockpit/reports/manufacturing/",
      "answer": "温州市经信局全量完备表（5/5 行零截断）记录了完整的自动化投入轨迹：\n1. **装机节奏**：5 个年度合计新增工业机器人 **9,840 台**，2022 年触及 **2,538 台**峰值，2024 年仍保持 **2,070 台**高位。\n2. **投入回报参照**：同期温州规上工业亩均增加值升至 **160.3 万元/亩**（2018Q3 为 103.0 (+55.6%)），自动化扩张与亩均产出跃升同步发生。\n3. **申报建议**：东阳市数字化改造公示显示企业上云单笔核定奖补为 **4–14 万元**，深度数字化改造重点项目达 **12–200 万元**，建议按产线自动化与工业互联网平台分梯队申报。",
      "source": "data/cockpit-view.json#/qa_presets/4",
      "guide": "https://yuxuan6426.github.io/threshold-cockpit/guide/?topic=q-topic-robots#desk",
      "keywords": [
        "机器换人",
        "机器人",
        "自动化",
        "技改",
        "产线",
        "装机",
        "温州"
      ],
      "aliases": [],
      "sources": [
        "温州市经信局 · 工业机器人统计库",
        "温州市经信局 · 省回流亩均统计库",
        "东阳市经信局 · 数字化改造公示库"
      ]
    },
    {
      "date": "2026-12-07",
      "id": "q-topic-power-profit",
      "label": "工业用电与利润剪刀差研判",
      "prompt": "工业用电与利润的剪刀差怎么研判？嘉兴近期的景气度如何？",
      "chart": "jiaxing_2025",
      "report": "https://yuxuan6426.github.io/threshold-cockpit/reports/manufacturing/",
      "answer": "嘉兴市统计局 4 张 100% 完备月度表按「年份×月份」主键横向拼合后可读出清晰剪刀差：\n1. **用电占比回落**：工业用电占全社会用电比重由 **76.28%** 回落至 **73.60%**。\n2. **利润同步扩张**：规上工业累计利润总额由 **321.56 亿元**增至 **513.46 亿元**，单季净增 **191.90 亿元**。\n3. **研判结论**：单位用电的利润产出在改善，扩产选址应优先核查目标园区的配电容量与亩均门槛，而非单纯追逐低电价。",
      "source": "data/cockpit-view.json#/qa_presets/5",
      "guide": "https://yuxuan6426.github.io/threshold-cockpit/guide/?topic=q-topic-power-profit#desk",
      "keywords": [
        "用电",
        "利润",
        "剪刀差",
        "景气",
        "电力",
        "负荷",
        "嘉兴"
      ],
      "aliases": [],
      "sources": [
        "嘉兴市统计局 · 工业用电与利润库",
        "嘉兴市统计局 · 全社会用电统计库",
        "嘉兴市统计局 · 规上工业利润库",
        "嘉兴市统计局 · 工业增加值增速库"
      ]
    },
    {
      "date": "2026-12-07",
      "id": "q-topic-park-far",
      "label": "小微园容积率与 C/D 档避坑",
      "prompt": "小微企业园容积率多少算优质？签约前怎么识别 C/D 档载体？",
      "chart": "xiaoshan_far",
      "report": "https://yuxuan6426.github.io/threshold-cockpit/reports/innovation/",
      "answer": "对萧山区小微企业园认定表核算土地集约度后，可给出明确的选址刻度：\n1. **容积率标杆**：5星标杆杭州湾信息港占地 **81 亩**、建筑面积 **28 万平方米**，容积率达 **5.19**，显著高于普通园区。\n2. **C/D 档预警**：衢州全量表、东阳与宁波江北园区绩效表均披露了 C 档乃至 D 档低效园区，签约前务必调阅经信部门最新年度绩效档次。\n3. **决策建议**：优先选择三星 A 档及以上载体，以保障扩产配电、环评与政策兑现。",
      "source": "data/cockpit-view.json#/qa_presets/6",
      "guide": "https://yuxuan6426.github.io/threshold-cockpit/guide/?topic=q-topic-park-far#desk",
      "keywords": [
        "容积率",
        "小微园",
        "小微企业园",
        "园区",
        "C档",
        "D档",
        "A档",
        "载体",
        "选址"
      ],
      "aliases": [],
      "sources": [
        "杭州市萧山区经信局 · 小微园载体库",
        "衢州市经信局 · 小微企业园绩效库",
        "东阳市经信局 · 小微园年度绩效库"
      ]
    },
    {
      "date": "2026-12-07",
      "id": "q-topic-county-rd",
      "label": "县域研发强度对标与申报",
      "prompt": "县域研发强度对标线是多少？申报专精特新前研发账目要怎么归集？",
      "chart": "quzhou_rd",
      "report": "https://yuxuan6426.github.io/threshold-cockpit/reports/innovation/",
      "answer": "衢州市科技局三表联立给出县域研发强度的可对标刻度：\n1. **高强度梯队**：常山县（**3.10%**）与开化县（**2.99%**）突破 3% 关口，反超主城柯城区（**2.07%**）。\n2. **认定规模**：全市单年认定省科技型中小企业 **894 家**（柯城 235 家、衢江 228 家）。\n3. **申报建议**：以 **2.0%** 为规上基准线、**3.0%** 为高强度冲刺线，同步归集研发辅助账与高新投资凭证。",
      "source": "data/cockpit-view.json#/qa_presets/7",
      "guide": "https://yuxuan6426.github.io/threshold-cockpit/guide/?topic=q-topic-county-rd#desk",
      "keywords": [
        "研发强度",
        "研发占比",
        "县域",
        "对标",
        "专精特新",
        "申报",
        "科技型中小企业",
        "衢州"
      ],
      "aliases": [],
      "sources": [
        "衢州市科技局 · 县域研发强度库",
        "衢州市科技局 · 高新投资增速库",
        "衢州市科技局 · 省科技型中小企业库"
      ]
    },
    {
      "date": "2026-12-07",
      "id": "q-topic-ningbo-trade",
      "label": "宁波六区县外贸与用电面板",
      "prompt": "宁波六区县的外贸和工业用电格局如何？哪几个区县值得优先布局？",
      "chart": "ningbo_trade",
      "report": "https://yuxuan6426.github.io/threshold-cockpit/reports/trade/",
      "answer": "横向对齐宁波市统计局 6 个区县同构面板后可见：\n1. **外贸主力**：余姚市（**585.52 亿元**，同比 **+35.5%**）与慈溪市（**529.14 亿元**，**+32.7%**）占据绝对主力。\n2. **用电负荷**：慈溪市累计工业用电 **79.68 亿千瓦时**（同比 **+32.40%**）居首。\n3. **布局建议**：优先考虑外贸体量与工业用电负荷双高的区县，其产业链配套与出口服务成熟度更优。",
      "source": "data/cockpit-view.json#/qa_presets/8",
      "guide": "https://yuxuan6426.github.io/threshold-cockpit/guide/?topic=q-topic-ningbo-trade#desk",
      "keywords": [
        "宁波",
        "六区县",
        "区县",
        "外贸",
        "进出口",
        "用电",
        "慈溪",
        "余姚",
        "布局"
      ],
      "aliases": [],
      "sources": [
        "宁波市统计局 · 余姚外贸月度库",
        "宁波市统计局 · 慈溪外贸月度库",
        "宁波市统计局 · 慈溪工业用电库"
      ]
    },
    {
      "date": "2026-12-07",
      "id": "q-topic-tender",
      "label": "投标准备期与政采定标窗口",
      "prompt": "工程招投标的准备期和政采定标窗口分别有多长？团队该怎么排期？",
      "chart": "tender_windows",
      "report": "https://yuxuan6426.github.io/threshold-cockpit/reports/trade/",
      "answer": "赛事招投标表串联并叠加公共资源交易网原件核验后，时间窗非常稳定：\n1. **工程准备窗**：从招标公告发布到投标截止为 **21–30 个自然日**，均设甲级监理或市政/机电贰级总包硬门槛。\n2. **政采定标窗**：金华市政采联表显示开标至成交公告间隔为 **6–16 个自然日**。\n3. **排期建议**：中小企业投标团队应在公告发布首周即完成联合体与资质核验，避免窗口后半段集中补件。",
      "source": "data/cockpit-view.json#/qa_presets/9",
      "guide": "https://yuxuan6426.github.io/threshold-cockpit/guide/?topic=q-topic-tender#desk",
      "keywords": [
        "投标",
        "招投标",
        "准备期",
        "定标",
        "政采",
        "采购",
        "公告",
        "资质",
        "排期"
      ],
      "aliases": [],
      "sources": [
        "嘉兴经开区 · 公共资源交易联表",
        "金华市财政局 · 政府采购联表"
      ]
    },
    {
      "date": "2026-12-07",
      "id": "q-topic-keqiao",
      "label": "柯桥面料双计价选品基准",
      "prompt": "柯桥轻纺城的面料报价怎么比价？元和公斤两套计价能混算吗？",
      "chart": "fabric_price_bands",
      "report": "https://yuxuan6426.github.io/threshold-cockpit/reports/trade/",
      "answer": "柯桥轻纺城价格榜单必须按计价单位隔离后再比较：\n1. **按米计价**：样本 n=21，区间 **7.60–30.80 元/米**，均值 **20.44 元/米**。\n2. **按公斤计价**：样本 n=9，区间 **18.50–32.50 元/公斤**，均值 **25.60 元/公斤**。\n3. **选品建议**：两套口径混排于同一榜单，直接求均会导致严重误判；采购比价须先锁定计价单位再谈单价。",
      "source": "data/cockpit-view.json#/qa_presets/10",
      "guide": "https://yuxuan6426.github.io/threshold-cockpit/guide/?topic=q-topic-keqiao#desk",
      "keywords": [
        "柯桥",
        "面料",
        "轻纺城",
        "比价",
        "选品",
        "计价",
        "元/米",
        "元/公斤",
        "纺织"
      ],
      "aliases": [],
      "sources": [
        "绍兴柯桥 · 轻纺城价格指数库",
        "嘉兴市商务局 · 出口市场统计库"
      ]
    },
    {
      "date": "2026-12-07",
      "id": "q-topic-governance",
      "label": "开放数据五类质量门控治理",
      "prompt": "政务开放数据有哪五类质量问题？企业该怎么使用门控结果？",
      "chart": "audit_regions",
      "report": "https://yuxuan6426.github.io/threshold-cockpit/reports/audit/",
      "answer": "本刊对高价值企业表逐列体检后，将质量异常归为五类并前置机审拦截：\n1. **数值星号掩码**：标为无条件开放但核心指标返回 `6**6`；\n2. **表名与主体错位**：表名属地与内嵌行政区划不一致；\n3. **空壳与全「无」占位**：返回行全为空值或占位符；\n4. **符号与时间元数据漂移**：累计值正负号反转、简介年份与明细脱节；\n5. **开放属性冲突**：同一编码同时标记无条件开放与受限开放。\n企业使用门控结果时，应只采信已通过完备度与非空率门控的表，其余信号一律进入「阈下线索池」待补证。",
      "source": "data/cockpit-view.json#/qa_presets/11",
      "guide": "https://yuxuan6426.github.io/threshold-cockpit/guide/?topic=q-topic-governance#desk",
      "keywords": [
        "质量",
        "门控",
        "治理",
        "异常",
        "拦截",
        "空壳",
        "符号",
        "错配",
        "年份"
      ],
      "aliases": [],
      "sources": [
        "浙江省数据开放平台 · 全景目录库",
        "嘉兴市经信部门 · 省回流季度库",
        "衢江区统计局 · 社会消费品零售库"
      ]
    },
    {
      "date": "2026-12-07",
      "id": "q-city-zhejiang",
      "label": "省本级节点实证画像",
      "prompt": "省本级的开放数据供给与企业实证画像如何？研发、园区与外贸有哪些已核验结论？",
      "chart": "audit_regions",
      "report": "https://yuxuan6426.github.io/threshold-cockpit/reports/audit/",
      "answer": "浙江省节点实证画像（本刊健康分 **82**）：\n1. **开放供给**：有效无条件开放表 **837 张**（有效开放率 **19.7%**），企业经营核心表 **158 张**，100% 完备母体表 **8 张**。\n2. **实测门控**：本机逐列体检 **37 张**详情表，其中 **36 张**通过非空与非自然人字段门控，明文占比 **97%**。\n3. **产业特征**：省本级有效无条件开放表 837 张；全省 23,476 个唯一编码中，100% 完备母体表仅 457 张。",
      "source": "data/cockpit-view.json#/qa_presets/12",
      "guide": "https://yuxuan6426.github.io/threshold-cockpit/guide/?topic=q-city-zhejiang#desk",
      "keywords": [
        "省本级",
        "浙江省",
        "画像",
        "供给",
        "开放表",
        "健康分",
        "实证",
        "节点"
      ],
      "aliases": [],
      "sources": [
        "浙江省商务厅 · 进出口分月总账库",
        "浙江省数据开放平台 · 全景目录库"
      ]
    },
    {
      "date": "2026-12-07",
      "id": "q-city-hangzhou",
      "label": "杭州节点实证画像",
      "prompt": "杭州的开放数据供给与企业实证画像如何？研发、园区与外贸有哪些已核验结论？",
      "chart": "xiaoshan_far",
      "report": "https://yuxuan6426.github.io/threshold-cockpit/reports/innovation/",
      "answer": "杭州市节点实证画像（本刊健康分 **92**）：\n1. **开放供给**：有效无条件开放表 **3,680 张**（有效开放率 **99.8%**），企业经营核心表 **429 张**，100% 完备母体表 **37 张**。\n2. **实测门控**：本机逐列体检 **39 张**详情表，其中 **37 张**通过非空与非自然人字段门控，明文占比 **95%**。\n3. **产业特征**：萧山小微园实测容积率标杆 5.19（杭州湾信息港，81 亩 / 28 万㎡）。",
      "source": "data/cockpit-view.json#/qa_presets/13",
      "guide": "https://yuxuan6426.github.io/threshold-cockpit/guide/?topic=q-city-hangzhou#desk",
      "keywords": [
        "杭州",
        "杭州市",
        "画像",
        "供给",
        "开放表",
        "健康分",
        "实证",
        "节点"
      ],
      "aliases": [],
      "sources": [
        "杭州市萧山区经信局 · 小微园载体库",
        "杭州市经信局 · 数字化园区库"
      ]
    },
    {
      "date": "2026-12-07",
      "id": "q-city-ningbo",
      "label": "宁波节点实证画像",
      "prompt": "宁波的开放数据供给与企业实证画像如何？研发、园区与外贸有哪些已核验结论？",
      "chart": "ningbo_rd",
      "report": "https://yuxuan6426.github.io/threshold-cockpit/reports/innovation/",
      "answer": "宁波市节点实证画像（本刊健康分 **92**）：\n1. **开放供给**：有效无条件开放表 **2,066 张**（有效开放率 **100.0%**），企业经营核心表 **403 张**，100% 完备母体表 **30 张**。\n2. **实测门控**：本机逐列体检 **56 张**详情表，其中 **50 张**通过非空与非自然人字段门控，明文占比 **100%**。\n3. **产业特征**：慈溪市 1-4 月规上研发 26.51 亿元（+51.6%）、余姚市 23.60 亿元（+64.4%）；六区县外贸 余姚市 585.52 亿元（+35.5%）。",
      "source": "data/cockpit-view.json#/qa_presets/14",
      "guide": "https://yuxuan6426.github.io/threshold-cockpit/guide/?topic=q-city-ningbo#desk",
      "keywords": [
        "宁波",
        "宁波市",
        "画像",
        "供给",
        "开放表",
        "健康分",
        "实证",
        "节点"
      ],
      "aliases": [],
      "sources": [
        "宁波市统计局 · 县域规上研发库",
        "宁波市统计局 · 余姚外贸月度库"
      ]
    },
    {
      "date": "2026-12-07",
      "id": "q-city-wenzhou",
      "label": "温州节点实证画像",
      "prompt": "温州的开放数据供给与企业实证画像如何？研发、园区与外贸有哪些已核验结论？",
      "chart": "mujun_comparison",
      "report": "https://yuxuan6426.github.io/threshold-cockpit/reports/manufacturing/",
      "answer": "温州市节点实证画像（本刊健康分 **93**）：\n1. **开放供给**：有效无条件开放表 **1,985 张**（有效开放率 **100.0%**），企业经营核心表 **244 张**，100% 完备母体表 **39 张**。\n2. **实测门控**：本机逐列体检 **35 张**详情表，其中 **34 张**通过非空与非自然人字段门控，明文占比 **97%**。\n3. **产业特征**：2023Q3 规上工业亩均增加值 160.3 万元/亩（2018Q3 为 103.0 (+55.6%)）；5 个年度合计新增工业机器人 9,840 台。",
      "source": "data/cockpit-view.json#/qa_presets/15",
      "guide": "https://yuxuan6426.github.io/threshold-cockpit/guide/?topic=q-city-wenzhou#desk",
      "keywords": [
        "温州",
        "温州市",
        "画像",
        "供给",
        "开放表",
        "健康分",
        "实证",
        "节点"
      ],
      "aliases": [],
      "sources": [
        "温州市经信局 · 省回流亩均统计库",
        "温州市经信局 · 工业机器人统计库"
      ]
    },
    {
      "date": "2026-12-07",
      "id": "q-city-jiaxing",
      "label": "嘉兴节点实证画像",
      "prompt": "嘉兴的开放数据供给与企业实证画像如何？研发、园区与外贸有哪些已核验结论？",
      "chart": "jiaxing_2025",
      "report": "https://yuxuan6426.github.io/threshold-cockpit/reports/manufacturing/",
      "answer": "嘉兴市节点实证画像（本刊健康分 **91**）：\n1. **开放供给**：有效无条件开放表 **1,229 张**（有效开放率 **99.9%**），企业经营核心表 **201 张**，100% 完备母体表 **23 张**。\n2. **实测门控**：本机逐列体检 **43 张**详情表，其中 **43 张**通过非空与非自然人字段门控，明文占比 **95%**。\n3. **产业特征**：2025 年 9 月累计规上工业利润 513.46 亿元、工业用电占比 73.60%；对东盟（10）出口 +21.0%。",
      "source": "data/cockpit-view.json#/qa_presets/16",
      "guide": "https://yuxuan6426.github.io/threshold-cockpit/guide/?topic=q-city-jiaxing#desk",
      "keywords": [
        "嘉兴",
        "嘉兴市",
        "画像",
        "供给",
        "开放表",
        "健康分",
        "实证",
        "节点"
      ],
      "aliases": [],
      "sources": [
        "嘉兴市统计局 · 工业用电与利润库",
        "嘉兴市商务局 · 出口市场统计库"
      ]
    },
    {
      "date": "2026-12-07",
      "id": "q-city-huzhou",
      "label": "湖州节点实证画像",
      "prompt": "湖州的开放数据供给与企业实证画像如何？研发、园区与外贸有哪些已核验结论？",
      "chart": "mujun_comparison",
      "report": "https://yuxuan6426.github.io/threshold-cockpit/reports/manufacturing/",
      "answer": "湖州市节点实证画像（本刊健康分 **95**）：\n1. **开放供给**：有效无条件开放表 **1,057 张**（有效开放率 **98.7%**），企业经营核心表 **100 张**，100% 完备母体表 **66 张**。\n2. **实测门控**：本机逐列体检 **31 张**详情表，其中 **27 张**通过非空与非自然人字段门控，明文占比 **100%**。\n3. **产业特征**：全年规上工业亩均税收升至 37.0 万/亩，与 2018Q4 亩均增加值 71.6 万元/亩形成跨期对照。",
      "source": "data/cockpit-view.json#/qa_presets/17",
      "guide": "https://yuxuan6426.github.io/threshold-cockpit/guide/?topic=q-city-huzhou#desk",
      "keywords": [
        "湖州",
        "湖州市",
        "画像",
        "供给",
        "开放表",
        "健康分",
        "实证",
        "节点"
      ],
      "aliases": [],
      "sources": [
        "湖州市经信局 · 省回流亩均税收库",
        "湖州市商务局 · 外贸监测库"
      ]
    },
    {
      "date": "2026-12-07",
      "id": "q-city-shaoxing",
      "label": "绍兴节点实证画像",
      "prompt": "绍兴的开放数据供给与企业实证画像如何？研发、园区与外贸有哪些已核验结论？",
      "chart": "mujun_comparison",
      "report": "https://yuxuan6426.github.io/threshold-cockpit/reports/manufacturing/",
      "answer": "绍兴市节点实证画像（本刊健康分 **92**）：\n1. **开放供给**：有效无条件开放表 **1,822 张**（有效开放率 **100.0%**），企业经营核心表 **216 张**，100% 完备母体表 **29 张**。\n2. **实测门控**：本机逐列体检 **47 张**详情表，其中 **47 张**通过非空与非自然人字段门控，明文占比 **98%**。\n3. **产业特征**：2019Q4 规上工业亩均增加值 91.0 万元/亩（全年累计 (+21.0%)）；柯桥轻纺城建立分计价单位比价基准。",
      "source": "data/cockpit-view.json#/qa_presets/18",
      "guide": "https://yuxuan6426.github.io/threshold-cockpit/guide/?topic=q-city-shaoxing#desk",
      "keywords": [
        "绍兴",
        "绍兴市",
        "画像",
        "供给",
        "开放表",
        "健康分",
        "实证",
        "节点"
      ],
      "aliases": [],
      "sources": [
        "绍兴市经信局 · 规上工业效度库",
        "绍兴市统计局 · 规上工业研发费用库"
      ]
    },
    {
      "date": "2026-12-07",
      "id": "q-city-jinhua",
      "label": "金华节点实证画像",
      "prompt": "金华的开放数据供给与企业实证画像如何？研发、园区与外贸有哪些已核验结论？",
      "chart": "mujun_comparison",
      "report": "https://yuxuan6426.github.io/threshold-cockpit/reports/manufacturing/",
      "answer": "金华市节点实证画像（本刊健康分 **93**）：\n1. **开放供给**：有效无条件开放表 **2,272 张**（有效开放率 **100.0%**），企业经营核心表 **459 张**，100% 完备母体表 **43 张**。\n2. **实测门控**：本机逐列体检 **91 张**详情表，其中 **91 张**通过非空与非自然人字段门控，明文占比 **100%**。\n3. **产业特征**：2024Q3 规上工业亩均增加值 97.1 万元/亩（同比 +15.5%）；东阳数字化改造奖补与园区 C–D 档预警并存。",
      "source": "data/cockpit-view.json#/qa_presets/19",
      "guide": "https://yuxuan6426.github.io/threshold-cockpit/guide/?topic=q-city-jinhua#desk",
      "keywords": [
        "金华",
        "金华市",
        "画像",
        "供给",
        "开放表",
        "健康分",
        "实证",
        "节点"
      ],
      "aliases": [],
      "sources": [
        "金华市经信局 · 省回流亩均统计库",
        "东阳市经信局 · 数字化改造公示库"
      ]
    },
    {
      "date": "2026-12-07",
      "id": "q-city-quzhou",
      "label": "衢州节点实证画像",
      "prompt": "衢州的开放数据供给与企业实证画像如何？研发、园区与外贸有哪些已核验结论？",
      "chart": "quzhou_rd",
      "report": "https://yuxuan6426.github.io/threshold-cockpit/reports/innovation/",
      "answer": "衢州市节点实证画像（本刊健康分 **96**）：\n1. **开放供给**：有效无条件开放表 **1,581 张**（有效开放率 **100.0%**），企业经营核心表 **240 张**，100% 完备母体表 **80 张**。\n2. **实测门控**：本机逐列体检 **78 张**详情表，其中 **78 张**通过非空与非自然人字段门控，明文占比 **99%**。\n3. **产业特征**：常山县 3.10%、开化县 2.99% 规上研发占营收比；单年认定省科技型中小企业 894 家。",
      "source": "data/cockpit-view.json#/qa_presets/20",
      "guide": "https://yuxuan6426.github.io/threshold-cockpit/guide/?topic=q-city-quzhou#desk",
      "keywords": [
        "衢州",
        "衢州市",
        "画像",
        "供给",
        "开放表",
        "健康分",
        "实证",
        "节点"
      ],
      "aliases": [],
      "sources": [
        "衢州市科技局 · 县域研发强度库",
        "衢州市经信局 · 小微企业园绩效库"
      ]
    },
    {
      "date": "2026-12-07",
      "id": "q-city-zhoushan",
      "label": "舟山节点实证画像",
      "prompt": "舟山的开放数据供给与企业实证画像如何？研发、园区与外贸有哪些已核验结论？",
      "chart": "audit_regions",
      "report": "https://yuxuan6426.github.io/threshold-cockpit/reports/audit/",
      "answer": "舟山市节点实证画像（本刊健康分 **91**）：\n1. **开放供给**：有效无条件开放表 **735 张**（有效开放率 **97.1%**），企业经营核心表 **73 张**，100% 完备母体表 **26 张**。\n2. **实测门控**：本机逐列体检 **17 张**详情表，其中 **16 张**通过非空与非自然人字段门控，明文占比 **88%**。\n3. **产业特征**：普陀区规上工业研发占营收比按月跟踪，可作为海岛县域研发投入的连续观测样本。",
      "source": "data/cockpit-view.json#/qa_presets/21",
      "guide": "https://yuxuan6426.github.io/threshold-cockpit/guide/?topic=q-city-zhoushan#desk",
      "keywords": [
        "舟山",
        "舟山市",
        "画像",
        "供给",
        "开放表",
        "健康分",
        "实证",
        "节点"
      ],
      "aliases": [],
      "sources": [
        "舟山市普陀区科技局 · 规上研发强度库"
      ]
    },
    {
      "date": "2026-12-07",
      "id": "q-city-taizhou",
      "label": "台州节点实证画像",
      "prompt": "台州的开放数据供给与企业实证画像如何？研发、园区与外贸有哪些已核验结论？",
      "chart": "audit_regions",
      "report": "https://yuxuan6426.github.io/threshold-cockpit/reports/audit/",
      "answer": "台州市节点实证画像（本刊健康分 **90**）：\n1. **开放供给**：有效无条件开放表 **1,659 张**（有效开放率 **97.1%**），企业经营核心表 **341 张**，100% 完备母体表 **6 张**。\n2. **实测门控**：本机逐列体检 **47 张**详情表，其中 **46 张**通过非空与非自然人字段门控，明文占比 **100%**。\n3. **产业特征**：路桥区规上工业增加值序列可对齐月度口径；黄岩模具碳排样本具备乡镇街道级颗粒度。",
      "source": "data/cockpit-view.json#/qa_presets/22",
      "guide": "https://yuxuan6426.github.io/threshold-cockpit/guide/?topic=q-city-taizhou#desk",
      "keywords": [
        "台州",
        "台州市",
        "画像",
        "供给",
        "开放表",
        "健康分",
        "实证",
        "节点"
      ],
      "aliases": [],
      "sources": [
        "台州市路桥区经信局 · 规上工业增加值库",
        "台州市经信部门 · 模具企业碳排放库"
      ]
    },
    {
      "date": "2026-12-07",
      "id": "q-city-lishui",
      "label": "丽水节点实证画像",
      "prompt": "丽水的开放数据供给与企业实证画像如何？研发、园区与外贸有哪些已核验结论？",
      "chart": "audit_regions",
      "report": "https://yuxuan6426.github.io/threshold-cockpit/reports/audit/",
      "answer": "丽水市节点实证画像（本刊健康分 **95**）：\n1. **开放供给**：有效无条件开放表 **1,033 张**（有效开放率 **99.4%**），企业经营核心表 **136 张**，100% 完备母体表 **70 张**。\n2. **实测门控**：本机逐列体检 **57 张**详情表，其中 **54 张**通过非空与非自然人字段门控，明文占比 **100%**。\n3. **产业特征**：省级专精特新与科技小巨人专题库含认定时间与行业领域，可支撑山区县企业梯度培育对标。",
      "source": "data/cockpit-view.json#/qa_presets/23",
      "guide": "https://yuxuan6426.github.io/threshold-cockpit/guide/?topic=q-city-lishui#desk",
      "keywords": [
        "丽水",
        "丽水市",
        "画像",
        "供给",
        "开放表",
        "健康分",
        "实证",
        "节点"
      ],
      "aliases": [],
      "sources": [
        "丽水市经信局 · 专精特新专题库",
        "丽水市商务部门 · 外贸月度库"
      ]
    },
    {
      "date": "2026-12-07",
      "id": "q-zhejiang-eu-trade-risk",
      "label": "欧盟 CBAM 外贸风险",
      "prompt": "浙江企业如何核查欧盟 CBAM 外贸风险？",
      "chart": "",
      "report": "https://yuxuan6426.github.io/threshold-cockpit/reports/trade/#zhejiang-trade-risk",
      "answer": "**欧盟碳边境调节机制（CBAM） · 企业核查**\n\n贸易暴露额待补证。嘉兴、宁波、其他浙江设区市及浙江省级公开材料中，尚未取得可复核的 HS/CN 子类 × 欧盟目的地 × 同期出口金额联合表。嘉兴、宁波两期各有公开读数。自营进出口与货物贸易的统计口径待核，增速差暂置空。\n\n外贸与关务先从对欧订单抽取实报 HS/CN 编码，逐项核对附件 I 和映射，先复核钢铁紧固件与铝条、杆及型材。\n合规联络欧盟进口商或代理，按进口商与日历年核对适用货品累计净重、申报身份和规则例外。\n对编码命中的订单，由工厂核对生产地点、产品及核算边界，向进口商确认嵌入排放资料和各自交付时间。",
      "source": "data/cockpit-view.json#/qa_presets/24",
      "guide": "https://yuxuan6426.github.io/threshold-cockpit/guide/?topic=q-zhejiang-eu-trade-risk#desk",
      "keywords": [
        "cbam",
        "碳边境调节"
      ],
      "aliases": [
        "浙江企业怎么核查CBAM",
        "嘉兴宁波CBAM出口风险",
        "浙江CBAM贸易暴露",
        "欧盟碳边境调节机制如何影响浙江外贸"
      ],
      "sources": [
        "义乌市政府",
        "国际在线转引嘉兴日报",
        "宁波晚报",
        "欧盟出版局",
        "欧盟委员会"
      ]
    }
  ]
};
