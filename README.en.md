[简体中文](README.md) · [Product tour](https://yuxuan6426.github.io/threshold-cockpit/guide/?lang=en) · [Source lookup](docs/agent.en.md) · [Agent](AGENTS.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/reuse/cover-en-dark.svg">
  <img src="docs/reuse/cover-en-light.svg" width="100%" alt="Reading Zhejiang’s data · 103.0 → 160.3   +55.6%">
</picture>

# The Threshold · A reader’s guide to Zhejiang data

Which two periods support the 55.6% increase in Wenzhou? Change the dates and cities to see which claims can go into your report.

[Read the Chinese edition](https://yuxuan6426.github.io/threshold-cockpit/) · [Print view](https://yuxuan6426.github.io/threshold-cockpit/?theme=paper&layout=editorial) · [Screen view](https://yuxuan6426.github.io/threshold-cockpit/?screen=1) · [English guide](https://yuxuan6426.github.io/threshold-cockpit/guide/?lang=en) · [Production suite](https://github.com/yuxuan6426/threshold-intel-suite)

## Check a claim before citing it

Wenzhou’s industrial value added per mu rose from 103.0 to 160.3 in units of 10,000 yuan per mu. Both observations cover January through September, in 2018 and 2023. The change of 57.3 divided by 103.0 gives 55.6% over the interval. Switch to [a full year in another city](https://yuxuan6426.github.io/threshold-cockpit/guide/?lang=en&example=cities#compare) or [a masked value](https://yuxuan6426.github.io/threshold-cockpit/guide/?lang=en&example=jiaxing#compare) to see where comparison stops.

- [Manufacturing](https://yuxuan6426.github.io/threshold-cockpit/reports/manufacturing/#sec-workbench) calculates annual value added and tax per mu.
- [Innovation](https://yuxuan6426.github.io/threshold-cockpit/reports/innovation/#sec-workbench) separates star ratings from annual performance grades for 14 parks.
- [Trade](https://yuxuan6426.github.io/threshold-cockpit/reports/trade/#sec-workbench) separates 30 Keqiao quotations by metre and kilogram.
- [Inspection](https://yuxuan6426.github.io/threshold-cockpit/guide/?lang=en#scope) explains the denominators behind 457 and 74 complete tables.
- [Regional records](https://yuxuan6426.github.io/threshold-cockpit/guide/?lang=en#map) connect the province-level dataset and 11 cities to 25 Chinese Q&A cards.

This is the edition based on the 7 December 2026 catalogue. Articles reflect their publication date. Inputs stay in the browser. Use Node.js 22.13 or later from the repository root to look up the published evidence offline.

```sh
node tools/issue.mjs compare wenzhou
node tools/issue.mjs find 亩均
node tools/issue.mjs ask q-mujun
node tools/issue.mjs series trade fabric_price_bands
```

`find` lists matching questions, `ask` retrieves a single answer, and `series` returns one set of figures. See the [reader and maintenance guide](docs/edition.md).

## Ask an agent

> Use a checkout of https://github.com/yuxuan6426/threshold-cockpit. Read AGENTS.md, preserve local changes and run `node tools/reuse.mjs show wenzhou` at the root. Recompute the percentage change from both points. Explain why it is neither a one-year nor an annualized rate. Cite the command and source lines. Identify anything unverified. Distinguish catalogue and sample. State periods, units and coverage. Keep masked values missing.

Local lookup requires Node.js 22.13+ and works offline.

```sh
node tools/reuse.mjs list
node tools/reuse.mjs show wenzhou
node tools/issue.mjs compare wenzhou
```

From 103.0 to 160.3 in 10,000 yuan per mu, up 55.6%. [Inspect source](https://github.com/yuxuan6426/threshold-cockpit/blob/main/data/cockpit-view.json#L129)

[agent.json](agent.json) · [llms.txt](llms.txt) · [llms-full.txt](llms-full.txt) · [Tasks and checks](docs/agent.en.md)

## Publication and attribution

The 7 December 2026 catalogue was assembled on 10 December. Read-only CI checks five embedded views, the question set and the 20-file reader. The original reader files and public data remain on main. Only the [gh-pages branch](https://github.com/yuxuan6426/threshold-cockpit/tree/gh-pages) serves the newspaper, guide and discovery files.

By yuxuan6426 (缪雨轩). The code is licensed under [Apache-2.0](LICENSE). The competition feed, Zhejiang's public data platform and the supporting materials credited in the reports retain their own terms. See the font licences for [Noto Serif SC](fonts/notoserifsc-OFL.txt) and [Tinos](fonts/tinos-OFL.txt).
