# threshold-cockpit · 检索与复用

[English](agent.en.md) · [README](../README.md) · [Pages](https://yuxuan6426.github.io/threshold-cockpit/guide/) · [JSON](../agent.json)

创刊号采用 2026 年 12 月 7 日目录快照，12 月 10 日编排。数据来自赛事指定接口、浙江省数据开放平台和专题中列明的补充材料。引述时带上地区、期间、单位、来源和数据限制。

在仓库根目录运行以下命令。检索只读取任务元数据和选中的文件，不执行示例中的命令。 Node.js 22.13+

```sh
node tools/reuse.mjs list
node tools/reuse.mjs search wenzhou
node tools/reuse.mjs show wenzhou
```

成功时返回一行 JSON，退出码 0。空搜索结果有效。未知任务或空查询返回 2，文件缺失或来源变化返回 1。错误写入标准错误流。用 `source.path` 和 `source.line` 标注本地出处。

## wenzhou · 温州 55.6% 的来历

用原始两个读数复算变化率。解释为何不能把它当作同比或年均增速。

```sh
node tools/reuse.mjs show wenzhou
```

温州规上工业亩均增加值，2018 和 2023 年前三季度累计。 [`data/cockpit-view.json`](https://github.com/yuxuan6426/threshold-cockpit/blob/main/data/cockpit-view.json#L129)

103.0 到 160.3 万元/亩，变化为 +55.6%。

在根目录复核

```sh
node tools/issue.mjs compare wenzhou
```


## periods · 金华半年与前三季度

分别标注 58.7 和 97.1 的统计期间，判断能否用两数求第三季度同比。

```sh
node tools/reuse.mjs show periods
```

2024 年上半年与前三季度都从一月开始。 [`data/cockpit-view.json`](https://github.com/yuxuan6426/threshold-cockpit/blob/main/data/cockpit-view.json#L156)

累计月份不同，且没有上年同季的单季值。

在根目录复核

```sh
node tools/issue.mjs compare jinhua
```


## cities · 能给湖州和温州排位吗？

判断两项亩均读数是否可用于城市排名。说明还需要哪些相同条件。

```sh
node tools/reuse.mjs show cities
```

湖州 2018 全年和温州 2023 前三季度的单位相同。 [`data/cockpit-view.json`](https://github.com/yuxuan6426/threshold-cockpit/blob/main/data/cockpit-view.json#L150)

不排位。需同一年、同期累计且统计对象一致的记录。

在根目录复核

```sh
node tools/issue.mjs compare cities
```


## masked · 嘉兴的数字为什么空着？

只报告已知字段和缺失原因，指出需要取得什么材料再比较。

```sh
node tools/reuse.mjs show masked
```

能核对季度和单位，核心数字含星号。 [`data/cockpit-view.json`](https://github.com/yuxuan6426/threshold-cockpit/blob/main/data/cockpit-view.json#L1344)

嘉兴值为 null。保留线索和记录出处。

在根目录复核

```sh
node tools/issue.mjs compare jiaxing
```


## scope · 457 和 74 各数什么？

引用分子、分母和数据日期，核对抽检明细的拆分是否相加一致。

```sh
node tools/reuse.mjs show scope
```

目录统计与逐表抽检是两个范围。 [`data/cockpit-view.json`](https://github.com/yuxuan6426/threshold-cockpit/blob/main/data/cockpit-view.json#L26)

全库 457/19,956，抽检 74/578。抽检中 549 + 10 + 14 + 5 = 578。

在根目录复核

```sh
node tools/issue.mjs coverage
```


## duplicates · 重复行和重复编码

从 23,897 行和 23,476 个唯一编码求合并行数，对比出现重复的编码数。

```sh
node tools/reuse.mjs show duplicates
```

同一编码可能出现多次。 [`data/cockpit-view.json`](https://github.com/yuxuan6426/threshold-cockpit/blob/main/data/cockpit-view.json#L17)

合并了 421 行，涉及 383 个重复编码。

在根目录复核

```sh
node tools/issue.mjs coverage
```


## robots · 温州 9,840 台分布在哪几年？

按图表键查五条原值，合计新增数量，并写出中间缺少的年份。

```sh
node tools/reuse.mjs show robots
```

五条记录跨越 2018 到 2024 年。 [`data/cockpit-view.json`](https://github.com/yuxuan6426/threshold-cockpit/blob/main/data/cockpit-view.json#L196)

五个年份合计 9,840 台，缺 2020、2021 年。

在根目录复核

```sh
node tools/issue.mjs series manufacturing wenzhou_robots
```


## prices · 柯桥面料怎么比价？

给出两组报价的单位、记录数和均价，分开列出。

```sh
node tools/reuse.mjs show prices
```

报价分按长度、按重量两组。 [`data/cockpit-view.json`](https://github.com/yuxuan6426/threshold-cockpit/blob/main/data/cockpit-view.json#L898)

21 条按米，均价 20.44 元/米。9 条按公斤，均价 25.60 元/公斤。

在根目录复核

```sh
node tools/issue.mjs series trade fabric_price_bands
```


## parks · 园区的星级和绩效档次

分别查有星级的样本与 A 档记录，保留城市和年份，解释重叠。

```sh
node tools/reuse.mjs show parks
```

样本同时包含星级认定与年度绩效。 [`data/cockpit-view.json`](https://github.com/yuxuan6426/threshold-cockpit/blob/main/data/cockpit-view.json#L470)

14 个样本中 5 个带星级，5 个有 A 档，4 个同时标注。

在根目录复核

```sh
node tools/issue.mjs series innovation park_samples
```


## region · 源表和抽检表怎么区分？

列出温州有效开放、企业主题、单次完整和抽检表数，说明能否用抽检替代普查。

```sh
node tools/reuse.mjs show region
```

温州档案中可以同时看到目录和抽检数字。 [`data/cockpit-view.json`](https://github.com/yuxuan6426/threshold-cockpit/blob/main/data/cockpit-view.json#L2235)

1,985 张有效表，244 张企业主题表，39 张单次完整表。抽检 35 张，其中 34 张通过基本筛查。

在根目录复核

```sh
node tools/issue.mjs city 温州市
```

## 使用范围与维护

区分目录和抽检，列出年份、单位与样本范围。保留缺失值，不推测被掩码的数字。 问答和报道保留刊发时的中文内容。查询仅在本机执行。文中统计口径与样本只适用于该期，涉及资质、价格或规则时请另查新近原件。

先运行 node tools/edition.mjs check 与 node --test tests/reader.test.mjs。保持本期原始公开视图及字体完整。单独从 gh-pages 根目录发布，更新方法见 docs/edition.md。

代码按 Apache-2.0 许可。字体许可随站提供。引用的公共数据和外部资料按各自来源的使用条件处理。
