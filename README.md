[English](README.en.md) · [产品与用法](https://yuxuan6426.github.io/threshold-cockpit/guide/) · [检索与复用](docs/agent.md) · [Agent](AGENTS.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/reuse/cover-zh-dark.svg">
  <img src="docs/reuse/cover-zh-light.svg" width="100%" alt="浙江读数指南 · 103.0 → 160.3   +55.6%">
</picture>

# 阈值 · 浙江公共数据读数指南

温州规上工业亩均增加值增长 55.6%，用哪两期数据算出来的？换成年份不同的两座城市，试试哪些话还能写进报告。

[数字报](https://yuxuan6426.github.io/threshold-cockpit/) · [纸面阅读](https://yuxuan6426.github.io/threshold-cockpit/?theme=paper&layout=editorial) · [大屏回放](https://yuxuan6426.github.io/threshold-cockpit/?screen=1) · [两数对照](https://yuxuan6426.github.io/threshold-cockpit/guide/) · [生产工具](https://github.com/yuxuan6426/threshold-intel-suite)

## 哪两期可以比较

温州 2018 年前三季度为 103.0 万元/亩，2023 年同期为 160.3 万元/亩。两数相差 57.3 万元/亩，除以起点得到 55.6%。这是两个时点的累计变化。把其中一个换成[湖州全年](https://yuxuan6426.github.io/threshold-cockpit/guide/?example=cities#compare)，年份和累计月份都变了，无法据此排名。换成[嘉兴](https://yuxuan6426.github.io/threshold-cockpit/guide/?example=jiaxing#compare)，被遮盖的数字保留为空。

## 选一件事试试

- [算亩均](https://yuxuan6426.github.io/threshold-cockpit/reports/manufacturing/#sec-workbench)　输入同一年用地面积、增加值和实缴税金。
- [查园区](https://yuxuan6426.github.io/threshold-cockpit/reports/innovation/#sec-workbench)　看 14 个样本的星级和年度绩效，分别筛选。
- [核对报价](https://yuxuan6426.github.io/threshold-cockpit/reports/trade/#sec-workbench)　柯桥 30 条样本按米、按公斤分别比较。
- [看抽检分母](https://yuxuan6426.github.io/threshold-cockpit/guide/#scope)　457 张和 74 张各自从哪里来？
- [选地区和问题](https://yuxuan6426.github.io/threshold-cockpit/guide/#map)　从省本级和 11 个城市进入 25 张问答卡。

网页使用 2026 年 12 月 7 日的目录快照。问答、报道和各专题保留当期口径，页面输入只在本机处理。需要单独引用时，可用 Node.js 22.13 及以上版本在根目录运行，无需安装依赖。

```sh
node tools/issue.mjs compare wenzhou
node tools/issue.mjs find 亩均
node tools/issue.mjs ask q-mujun
node tools/issue.mjs series trade fabric_price_bands
```

用 `find` 看问题与位置，`ask` 只取一张卡，`series` 取一组数字。详见[读数与维护手册](docs/edition.md)。

## 交给 AI 助手

> 使用 https://github.com/yuxuan6426/threshold-cockpit 的本地副本。先读 AGENTS.md，保留已有改动。在仓库根目录运行 `node tools/reuse.mjs show wenzhou`。用原始两个读数复算变化率。解释为何不能把它当作同比或年均增速。附上命令、源文件和行号，标明未核实项。区分目录和抽检，列出年份、单位与样本范围。保留缺失值，不推测被掩码的数字。

本地检索仅需 Node.js 22.13+，无需联网。

```sh
node tools/reuse.mjs list
node tools/reuse.mjs show wenzhou
node tools/issue.mjs compare wenzhou
```

103.0 到 160.3 万元/亩，变化为 +55.6%。 [查看源文件](https://github.com/yuxuan6426/threshold-cockpit/blob/main/data/cockpit-view.json#L129)

[agent.json](agent.json) · [llms.txt](llms.txt) · [llms-full.txt](llms-full.txt) · [任务与验证](docs/agent.md)

## 构建与许可

目录快照为 2026 年 12 月 7 日，编排日期为 12 月 10 日。代码分支保留原有报纸源码和公开视图。只读 CI 检查五份页面内嵌数据、问答库与 20 个阅读器文件。独立的 [gh-pages 分支](https://github.com/yuxuan6426/threshold-cockpit/tree/gh-pages) 发布阅读器、导览与检索文件。维护步骤见[手册](docs/edition.md)。

作者为 yuxuan6426（缪雨轩）。代码采用 [Apache-2.0](LICENSE)。数据来自赛事指定接口和浙江省数据开放平台，补充资料及提供单位列在各专题中，仅用于说明本期观察。数据、报道和字体遵循各自的许可或使用条件。参阅 [Noto Serif SC](fonts/notoserifsc-OFL.txt) 和 [Tinos](fonts/tinos-OFL.txt) 字体许可。
