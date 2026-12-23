window.ENTRIES = [
  {
    "id": "wenzhou",
    "title": "温州 55.6% 的来历",
    "en": "Reproduce Wenzhou’s 55.6%",
    "path": "data/cockpit-view.json",
    "anchor": "2018Q3 为 103.0 (+55.6%)",
    "tags": [
      "增长",
      "温州",
      "亩均增加值",
      "growth",
      "Wenzhou"
    ],
    "evidence": [
      "温州规上工业亩均增加值，2018 和 2023 年前三季度累计。",
      "Industrial value added per mu among above-scale firms, Jan–Sep 2018 and 2023."
    ],
    "request": [
      "用原始两个读数复算变化率。解释为何不能把它当作同比或年均增速。",
      "Recompute the percentage change from both points. Explain why it is neither a one-year nor an annualized rate."
    ],
    "expected": [
      "103.0 到 160.3 万元/亩，变化为 +55.6%。",
      "From 103.0 to 160.3 in 10,000 yuan per mu, up 55.6%."
    ],
    "command": "node tools/issue.mjs compare wenzhou",
    "url": "https://github.com/yuxuan6426/threshold-cockpit/blob/main/data/cockpit-view.json#L129",
    "lookup": "node tools/reuse.mjs show wenzhou"
  },
  {
    "id": "periods",
    "title": "金华半年与前三季度",
    "en": "Two cumulative periods in Jinhua",
    "path": "data/cockpit-view.json",
    "anchor": "金华 2024Q2",
    "tags": [
      "金华",
      "月份",
      "累计",
      "Jinhua",
      "cumulative"
    ],
    "evidence": [
      "2024 年上半年与前三季度都从一月开始。",
      "Both 2024 figures start in January."
    ],
    "request": [
      "分别标注 58.7 和 97.1 的统计期间，判断能否用两数求第三季度同比。",
      "Label the periods for 58.7 and 97.1. Can they establish year-on-year growth for Q3?"
    ],
    "expected": [
      "累计月份不同，且没有上年同季的单季值。",
      "The reporting windows overlap and the year-ago quarter is missing."
    ],
    "command": "node tools/issue.mjs compare jinhua",
    "url": "https://github.com/yuxuan6426/threshold-cockpit/blob/main/data/cockpit-view.json#L156",
    "lookup": "node tools/reuse.mjs show periods"
  },
  {
    "id": "cities",
    "title": "能给湖州和温州排位吗？",
    "en": "Can Huzhou and Wenzhou be ranked?",
    "path": "data/cockpit-view.json",
    "anchor": "湖州 2018Q4",
    "tags": [
      "湖州",
      "温州",
      "地区",
      "时间",
      "ranking"
    ],
    "evidence": [
      "湖州 2018 全年和温州 2023 前三季度的单位相同。",
      "The unit matches, while dates and accumulation periods differ."
    ],
    "request": [
      "判断两项亩均读数是否可用于城市排名。说明还需要哪些相同条件。",
      "Examine whether these points support a ranking and say what else has to match."
    ],
    "expected": [
      "不排位。需同一年、同期累计且统计对象一致的记录。",
      "Do not rank them. Require the same year, reporting period and population."
    ],
    "command": "node tools/issue.mjs compare cities",
    "url": "https://github.com/yuxuan6426/threshold-cockpit/blob/main/data/cockpit-view.json#L150",
    "lookup": "node tools/reuse.mjs show cities"
  },
  {
    "id": "masked",
    "title": "嘉兴的数字为什么空着？",
    "en": "Why is Jiaxing missing?",
    "path": "data/cockpit-view.json",
    "anchor": "嘉兴市规上工业亩均增加值与亩均税收季度序列",
    "tags": [
      "掩码",
      "缺失值",
      "嘉兴",
      "masked",
      "null"
    ],
    "evidence": [
      "能核对季度和单位，核心数字含星号。",
      "Periods and units survive, but asterisks obscure the figures."
    ],
    "request": [
      "只报告已知字段和缺失原因，指出需要取得什么材料再比较。",
      "List verified fields, why a value is missing and what would make a comparison possible."
    ],
    "expected": [
      "嘉兴值为 null。保留线索和记录出处。",
      "Jiaxing stays null. Keep its citation and the lead."
    ],
    "command": "node tools/issue.mjs compare jiaxing",
    "url": "https://github.com/yuxuan6426/threshold-cockpit/blob/main/data/cockpit-view.json#L1344",
    "lookup": "node tools/reuse.mjs show masked"
  },
  {
    "id": "scope",
    "title": "457 和 74 各数什么？",
    "en": "What do 457 and 74 count?",
    "path": "data/cockpit-view.json",
    "anchor": "\"complete_verified_details\": 74",
    "tags": [
      "抽检",
      "样本",
      "全库",
      "分母",
      "catalogue",
      "sample"
    ],
    "evidence": [
      "目录统计与逐表抽检是两个范围。",
      "Catalogue and inspection have different bases."
    ],
    "request": [
      "引用分子、分母和数据日期，核对抽检明细的拆分是否相加一致。",
      "Report the numerators, denominators and date. Reconcile the sample breakdown."
    ],
    "expected": [
      "全库 457/19,956，抽检 74/578。抽检中 549 + 10 + 14 + 5 = 578。",
      "Catalogue 457/19,956. Sample 74/578. Its groups sum to 549 + 10 + 14 + 5 = 578."
    ],
    "command": "node tools/issue.mjs coverage",
    "url": "https://github.com/yuxuan6426/threshold-cockpit/blob/main/data/cockpit-view.json#L26",
    "lookup": "node tools/reuse.mjs show scope"
  },
  {
    "id": "duplicates",
    "title": "重复行和重复编码",
    "en": "Duplicate rows and identifiers",
    "path": "data/cockpit-view.json",
    "anchor": "\"duplicate_codes\": 383",
    "tags": [
      "审计",
      "重复",
      "421",
      "383",
      "duplicate",
      "rows"
    ],
    "evidence": [
      "同一编码可能出现多次。",
      "A resource ID may occur more than twice."
    ],
    "request": [
      "从 23,897 行和 23,476 个唯一编码求合并行数，对比出现重复的编码数。",
      "Use 23,897 rows and 23,476 IDs to count excess rows. Compare with the repeated ID count."
    ],
    "expected": [
      "合并了 421 行，涉及 383 个重复编码。",
      "421 excess rows across 383 repeated IDs."
    ],
    "command": "node tools/issue.mjs coverage",
    "url": "https://github.com/yuxuan6426/threshold-cockpit/blob/main/data/cockpit-view.json#L17",
    "lookup": "node tools/reuse.mjs show duplicates"
  },
  {
    "id": "robots",
    "title": "温州 9,840 台分布在哪几年？",
    "en": "Find the five years behind 9,840 robots",
    "path": "data/cockpit-view.json",
    "anchor": "\"wenzhou_robots\": [",
    "tags": [
      "工业机器人",
      "新增",
      "温州",
      "robot",
      "years"
    ],
    "evidence": [
      "五条记录跨越 2018 到 2024 年。",
      "Five yearly entries span 2018 through 2024."
    ],
    "request": [
      "按图表键查五条原值，合计新增数量，并写出中间缺少的年份。",
      "Open the chart series, add the five values and identify missing years."
    ],
    "expected": [
      "五个年份合计 9,840 台，缺 2020、2021 年。",
      "9,840 in five recorded years. 2020 and 2021 are absent."
    ],
    "command": "node tools/issue.mjs series manufacturing wenzhou_robots",
    "url": "https://github.com/yuxuan6426/threshold-cockpit/blob/main/data/cockpit-view.json#L196",
    "lookup": "node tools/reuse.mjs show robots"
  },
  {
    "id": "prices",
    "title": "柯桥面料怎么比价？",
    "en": "Compare fabric prices in Keqiao",
    "path": "data/cockpit-view.json",
    "anchor": "\"fabric_price_bands\": {",
    "tags": [
      "柯桥",
      "面料",
      "公斤",
      "价格",
      "price",
      "Keqiao"
    ],
    "evidence": [
      "报价分按长度、按重量两组。",
      "Lengths and weights use different prices."
    ],
    "request": [
      "给出两组报价的单位、记录数和均价，分开列出。",
      "Separate the two quotation units and give their counts and means."
    ],
    "expected": [
      "21 条按米，均价 20.44 元/米。9 条按公斤，均价 25.60 元/公斤。",
      "21 per-metre quotes average 20.44 yuan/m. Nine per-kilogram quotes average 25.60 yuan/kg."
    ],
    "command": "node tools/issue.mjs series trade fabric_price_bands",
    "url": "https://github.com/yuxuan6426/threshold-cockpit/blob/main/data/cockpit-view.json#L898",
    "lookup": "node tools/reuse.mjs show prices"
  },
  {
    "id": "parks",
    "title": "园区的星级和绩效档次",
    "en": "Park ratings and performance grades",
    "path": "data/cockpit-view.json",
    "anchor": "\"park_samples\": [",
    "tags": [
      "园区",
      "星级",
      "绩效",
      "parks",
      "rating"
    ],
    "evidence": [
      "样本同时包含星级认定与年度绩效。",
      "The sample covers both star ratings and annual performance grades."
    ],
    "request": [
      "分别查有星级的样本与 A 档记录，保留城市和年份，解释重叠。",
      "Identify starred and grade A records separately. Keep place and year and explain the overlap."
    ],
    "expected": [
      "14 个样本中 5 个带星级，5 个有 A 档，4 个同时标注。",
      "Of 14 records, five have stars, five have grade A and four have both."
    ],
    "command": "node tools/issue.mjs series innovation park_samples",
    "url": "https://github.com/yuxuan6426/threshold-cockpit/blob/main/data/cockpit-view.json#L470",
    "lookup": "node tools/reuse.mjs show parks"
  },
  {
    "id": "region",
    "title": "源表和抽检表怎么区分？",
    "en": "Read a regional profile",
    "path": "data/cockpit-view.json",
    "anchor": "\"headline\": \"前三季亩均增加值 160.3",
    "tags": [
      "温州",
      "城市",
      "地区",
      "抽检",
      "city",
      "regional"
    ],
    "evidence": [
      "温州档案中可以同时看到目录和抽检数字。",
      "Wenzhou’s record includes both the catalogue and inspection."
    ],
    "request": [
      "列出温州有效开放、企业主题、单次完整和抽检表数，说明能否用抽检替代普查。",
      "List open, business, complete and inspected counts for Wenzhou. Can the sample stand for all sources?"
    ],
    "expected": [
      "1,985 张有效表，244 张企业主题表，39 张单次完整表。抽检 35 张，其中 34 张通过基本筛查。",
      "1,985 open, 244 business and 39 complete tables. Of 35 inspected, 34 passed baseline checks."
    ],
    "command": "node tools/issue.mjs city 温州市",
    "url": "https://github.com/yuxuan6426/threshold-cockpit/blob/main/data/cockpit-view.json#L2235",
    "lookup": "node tools/reuse.mjs show region"
  }
];
