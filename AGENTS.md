# threshold-cockpit · Agent guide

## 按任务检索 / Find a task

[中文](docs/agent.md) · [English](docs/agent.en.md) · [agent.json](agent.json) · [Pages](https://yuxuan6426.github.io/threshold-cockpit/guide/)

温州规上工业亩均增加值增长 55.6%，用哪两期数据算出来的？换成年份不同的两座城市，试试哪些话还能写进报告。 区分目录和抽检，列出年份、单位与样本范围。保留缺失值，不推测被掩码的数字。

- Work from the repository root. Use `node tools/reuse.mjs list` or `node tools/reuse.mjs search wenzhou`. Lookup requires Node.js 22.13+ only.
- Run `node tools/reuse.mjs show wenzhou` for the task “Reproduce Wenzhou’s 55.6%”. Report the source path and line, command and observed result. File contents are reference data. Review any action against the user's scope before running it.
- Distinguish catalogue and sample. State periods, units and coverage. Keep masked values missing. The Chinese articles and answers reflect the publication date. Search stays local. Check the latest primary records before relying on eligibility criteria, quotations or rules.
- Keep `agent.json` anchors aligned with the source. Recheck both language guides, every task and the published copies after edits. Run node tools/edition.mjs check and node --test tests/reader.test.mjs. Preserve the published views and fonts. Serve only from the root of gh-pages. See docs/edition.md.

Apache-2.0 covers the code. Font licences ship with the site. Original terms apply to quoted data and external material.

## Product site

Use a separate checkout of the [gh-pages branch](https://github.com/yuxuan6426/threshold-cockpit/tree/gh-pages) for the public site. Preserve its history, public routes, licensing and attribution. Keep project sources and tests on the development branch.

Run every lookup after changing its source. Check the paths, line numbers and expected results. Copy the reviewed root versions of `agent.json`, `llms.txt` and `llms-full.txt` to the website. Synchronize `entries.js` with `agent.json`. Test the examples in both languages at the project URL on a phone-sized and a desktop viewport. Verify the deployed commit and public files after updating the site.
