# 《阈值》读数与维护手册

[数字报](https://yuxuan6426.github.io/threshold-cockpit/) · [读数指南](https://yuxuan6426.github.io/threshold-cockpit/guide/) · [English](../README.en.md) · [生产工具](https://github.com/yuxuan6426/threshold-intel-suite)

## 取一个可以复核的结论

目录日期为 2026 年 12 月 7 日。12 月 10 日编排得到公开视图 `def69c0d21ed`。查询返回的是这个版本，指标的统计期间另外标在读数上。

在项目根目录使用 Node.js 22.13 或更新版本。无需安装依赖、配置模型、访问接口或挂载工作区。

```sh
node tools/issue.mjs list
node tools/issue.mjs compare wenzhou
node tools/issue.mjs compare jiaxing
node tools/issue.mjs city 温州市
node tools/issue.mjs coverage
node tools/issue.mjs study trade
node tools/issue.mjs series trade fabric_price_bands
node tools/issue.mjs find 亩均
node tools/issue.mjs ask q-mujun
```

- `list` 列专题、可用图表键、地区和问题。`find` 匹配题目、别名、编号与关键词。未命中返回空列表。`ask` 按编号取一张原刊问答卡。
- `study` 给出专题范围、来源和图表键。`series` 只取一组已公开的图表数据。`city` 使用带行政后缀的原名，省本级写作“浙江省”。`coverage` 区分目录和抽检。
- `compare` 支持 `wenzhou`、`cities`、`jinhua` 和 `jiaxing`。只有温州例子给出两个时期之间的变化率。命令行遇到无效参数返回退出码 2。
- `source` 由文件名与 JSON Pointer 组成。例如在 [公开视图](../data/cockpit-view.json) 中沿 `studies → 0 → charts → mujun_comparison → 0 → sub` 找到 2018 年同期数。数组从 0 起算。[检索任务](agent.md)另给出对应源码行号。

写进报告时，可引用“据《阈值》创刊号，温州规上工业亩均增加值由 2018 年前三季度的 103.0 万元/亩升至 2023 年同期的 160.3 万元/亩，两期相差 55.6%”。附[原图与来源](https://yuxuan6426.github.io/threshold-cockpit/reports/manufacturing/#sec-results)及目录日期。请勿据此推算中间季度或年均增速。

## 核对常见误读

- 23,897 条目录记录对应 23,476 个编码。合并后减少 421 行，涉及 383 个重复编码。不同编码的重复次数不一定相同。
- 19,956 张有效开放表里有 457 张能一次取完。另抽检 578 张，74 张为完整表。按基本筛查结果，可分为 549 张数值明文、10 张数值遮盖、14 张空表与 5 张因个人信息排除的表。完整性是另一项检查。
- 温州机器人新增量来自五个有记录的年份。2020 和 2021 年没有观测值。嘉兴亩均数据含星号，不能补零。
- 14 条园区样本中有 5 条记录星级、5 条记录 A 档，两者有 4 条重合。计算器里的研发费用占比仅描述输入的两个数。
- 原刊摘要把符号与时间问题合写成一类。页面按明细分为五项。原刊柯桥卡的图表引用指向出口市场，阅读器改用面料摘要，分别展示元/米和元/公斤。原始 JSON 与各页内嵌副本均保留，便于复核。

## 验证与发布

```sh
node --test tests/reader.test.mjs
node tools/edition.mjs check
node tools/edition.mjs build reader-preview
node tools/edition.mjs check-pages ../reviewed-pages
```

第三条只向新目录写入 20 个阅读器文件。最后一条检查一份已经组装好的独立 `gh-pages` 工作副本，上例假设该副本位于 `../reviewed-pages`。它必须另含 `LICENSE`、`agent.json`、两份 `llms*.txt` 及 `guide/` 下的五个导览文件。单独运行阅读器时，通过本地静态服务器访问。完整导览随发布分支提供。

1. `main` 保存阅读器源文件、公开视图、测试和文档。工作流只读。数据目录的三个 JSON、两个字体许可和三个字体文件按摘要核对。禁止把原始目录、个人记录、缓存、密钥或生产脚本带入公开站点。
2. 使用已有 `gh-pages` 历史，在独立工作副本中更新经审核的阅读器与许可文件。保留 `guide/` 和三个检索入口。`node tools/edition.mjs guide` 输出导览使用的数据，应与 `guide/course.js` 里的 `window.PRODUCT_DATA` 一致。`guide/entries.js` 的 `window.ENTRIES` 必须对应 `agent.json` 的 `tasks`。
3. 新刊需要重新核对快照、来源、统计区间、清单摘要和示例。先验证新目录，再检查完整站点。核对分支版本后快进发布，保留其他更新。GitHub Pages 只从本仓 `gh-pages` 根目录读取。
4. 在站点项目路径下实测桌面和手机的首页、四个报告、纸面打印、大屏、问答切换和导览跳转。检查已部署提交、各地址和数据版本。第三方报道、赛事来源、字体与代码分别遵守原使用条款。
