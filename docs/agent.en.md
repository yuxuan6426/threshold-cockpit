# threshold-cockpit · Lookup and reuse

[简体中文](agent.md) · [README](../README.en.md) · [Pages](https://yuxuan6426.github.io/threshold-cockpit/guide/?lang=en) · [JSON](../agent.json)

Catalogue snapshot of 7 Dec 2026, assembled on 10 Dec. The issue draws on the competition feed, Zhejiang’s public data platform and the materials cited by each report. Include the region, period, unit, source and limits.

Run these from the repository root. Lookup reads task metadata and the selected file. It does not run the example commands. Node.js 22.13+

```sh
node tools/reuse.mjs list
node tools/reuse.mjs search wenzhou
node tools/reuse.mjs show wenzhou
```

Read one JSON object on success (exit 0). Empty search results are valid. Invalid input or unknown IDs return 2. Missing or stale sources return 1. Errors go to stderr. Cite `source.path` and `source.line` from your checkout.

## wenzhou · Reproduce Wenzhou’s 55.6%

Recompute the percentage change from both points. Explain why it is neither a one-year nor an annualized rate.

```sh
node tools/reuse.mjs show wenzhou
```

Industrial value added per mu among above-scale firms, Jan–Sep 2018 and 2023. [`data/cockpit-view.json`](https://github.com/yuxuan6426/threshold-cockpit/blob/main/data/cockpit-view.json#L129)

From 103.0 to 160.3 in 10,000 yuan per mu, up 55.6%.

Verify at the root

```sh
node tools/issue.mjs compare wenzhou
```


## periods · Two cumulative periods in Jinhua

Label the periods for 58.7 and 97.1. Can they establish year-on-year growth for Q3?

```sh
node tools/reuse.mjs show periods
```

Both 2024 figures start in January. [`data/cockpit-view.json`](https://github.com/yuxuan6426/threshold-cockpit/blob/main/data/cockpit-view.json#L156)

The reporting windows overlap and the year-ago quarter is missing.

Verify at the root

```sh
node tools/issue.mjs compare jinhua
```


## cities · Can Huzhou and Wenzhou be ranked?

Examine whether these points support a ranking and say what else has to match.

```sh
node tools/reuse.mjs show cities
```

The unit matches, while dates and accumulation periods differ. [`data/cockpit-view.json`](https://github.com/yuxuan6426/threshold-cockpit/blob/main/data/cockpit-view.json#L150)

Do not rank them. Require the same year, reporting period and population.

Verify at the root

```sh
node tools/issue.mjs compare cities
```


## masked · Why is Jiaxing missing?

List verified fields, why a value is missing and what would make a comparison possible.

```sh
node tools/reuse.mjs show masked
```

Periods and units survive, but asterisks obscure the figures. [`data/cockpit-view.json`](https://github.com/yuxuan6426/threshold-cockpit/blob/main/data/cockpit-view.json#L1344)

Jiaxing stays null. Keep its citation and the lead.

Verify at the root

```sh
node tools/issue.mjs compare jiaxing
```


## scope · What do 457 and 74 count?

Report the numerators, denominators and date. Reconcile the sample breakdown.

```sh
node tools/reuse.mjs show scope
```

Catalogue and inspection have different bases. [`data/cockpit-view.json`](https://github.com/yuxuan6426/threshold-cockpit/blob/main/data/cockpit-view.json#L26)

Catalogue 457/19,956. Sample 74/578. Its groups sum to 549 + 10 + 14 + 5 = 578.

Verify at the root

```sh
node tools/issue.mjs coverage
```


## duplicates · Duplicate rows and identifiers

Use 23,897 rows and 23,476 IDs to count excess rows. Compare with the repeated ID count.

```sh
node tools/reuse.mjs show duplicates
```

A resource ID may occur more than twice. [`data/cockpit-view.json`](https://github.com/yuxuan6426/threshold-cockpit/blob/main/data/cockpit-view.json#L17)

421 excess rows across 383 repeated IDs.

Verify at the root

```sh
node tools/issue.mjs coverage
```


## robots · Find the five years behind 9,840 robots

Open the chart series, add the five values and identify missing years.

```sh
node tools/reuse.mjs show robots
```

Five yearly entries span 2018 through 2024. [`data/cockpit-view.json`](https://github.com/yuxuan6426/threshold-cockpit/blob/main/data/cockpit-view.json#L196)

9,840 in five recorded years. 2020 and 2021 are absent.

Verify at the root

```sh
node tools/issue.mjs series manufacturing wenzhou_robots
```


## prices · Compare fabric prices in Keqiao

Separate the two quotation units and give their counts and means.

```sh
node tools/reuse.mjs show prices
```

Lengths and weights use different prices. [`data/cockpit-view.json`](https://github.com/yuxuan6426/threshold-cockpit/blob/main/data/cockpit-view.json#L898)

21 per-metre quotes average 20.44 yuan/m. Nine per-kilogram quotes average 25.60 yuan/kg.

Verify at the root

```sh
node tools/issue.mjs series trade fabric_price_bands
```


## parks · Park ratings and performance grades

Identify starred and grade A records separately. Keep place and year and explain the overlap.

```sh
node tools/reuse.mjs show parks
```

The sample covers both star ratings and annual performance grades. [`data/cockpit-view.json`](https://github.com/yuxuan6426/threshold-cockpit/blob/main/data/cockpit-view.json#L470)

Of 14 records, five have stars, five have grade A and four have both.

Verify at the root

```sh
node tools/issue.mjs series innovation park_samples
```


## region · Read a regional profile

List open, business, complete and inspected counts for Wenzhou. Can the sample stand for all sources?

```sh
node tools/reuse.mjs show region
```

Wenzhou’s record includes both the catalogue and inspection. [`data/cockpit-view.json`](https://github.com/yuxuan6426/threshold-cockpit/blob/main/data/cockpit-view.json#L2235)

1,985 open, 244 business and 39 complete tables. Of 35 inspected, 34 passed baseline checks.

Verify at the root

```sh
node tools/issue.mjs city 温州市
```

## Scope and maintenance

Distinguish catalogue and sample. State periods, units and coverage. Keep masked values missing. The Chinese articles and answers reflect the publication date. Search stays local. Check the latest primary records before relying on eligibility criteria, quotations or rules.

Run node tools/edition.mjs check and node --test tests/reader.test.mjs. Preserve the published views and fonts. Serve only from the root of gh-pages. See docs/edition.md.

Apache-2.0 covers the code. Font licences ship with the site. Original terms apply to quoted data and external material.
