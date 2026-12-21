# Contributing to Open Commerce

The [README](README.md) is the comparison. You can propose a [new project](https://github.com/sthamann/awesome-open-commerce/issues/new?template=project.yml) or [correct a cell](https://github.com/sthamann/awesome-open-commerce/issues/new?template=correction.yml) without running any code.

## Evidence for a comparison

Identify the platform, edition and version where possible. Link to the exact source file, official documentation or extension listing. Describe what a merchant or developer can do and any required setup. Mention your relationship to the product. A reproducible example is especially helpful for agent checkout, order approvals and scaling claims.

Each cell in [data/scorecard.json](data/scorecard.json) describes one route a team can take.

| Status | When to use it |
| --- | --- |
| `core` | The public project contains the implementation. Name any external infrastructure it needs. |
| `extension` | A separate module or connector provides it. Mention the publisher and known fees. |
| `commercial` | The documented implementation requires a paid edition, plan or service. |
| `preview` | A guide, prototype or custom build illustrates the approach. Explain the limitation. |
| `value` | A short factual label, such as a framework or partner name. Include the `value` field. |

Keep delivery and maturity separate. Mark a shipped beta with `experimental: true` alongside its delivery status. Use `limited: true` when only part of the criterion is evidenced, such as a feed without transactions. Explain the scope in the note.

All populated cells require a concise `note` and an HTTPS `source`. Leave the platform key absent if evidence is missing. Cite analyst coverage by year and vendor, and keep it separate from open-source edition features. Leave copyrighted report graphics with their publisher.

## Edit the project

- To correct a result, edit [data/scorecard.json](data/scorecard.json). Keep the order of the criteria consistent with the headers and groupings in [scripts/readme.mjs](scripts/readme.mjs).
- To add a directory entry, edit [data/projects.json](data/projects.json). Use a stable ID, an upstream GitHub repository, the path to its license, a category and a short description of the implementation. Identify dependencies on hosted services. Then refresh the GitHub snapshot.
- To add a screenshot, use an official image in [data/screenshots.json](data/screenshots.json). Prefer a versioned URL, describe the task shown and check the full-size view. Only link images the publisher makes public. Remove customer or private data before proposing any new screenshot.
- Use a pull request to explain the change and include the regenerated README and diagrams. Keep the editorial review date separate from routine GitHub refreshes.

With Node.js 24 and npm, run the following from the repository root. No package installation is needed.

```sh
npm run build
npm test
```

The check workflow rebuilds everything and fails on an unexpected difference. It checks structure and consistency. A reviewer still needs to read each source.

## Repository activity

The [weekly workflow](.github/workflows/refresh.yml) runs on Mondays at 06:17 UTC. It updates repository facts and selected public membership counts. To refresh them locally, authenticate the GitHub CLI with `gh auth login`, then run `npm run refresh` and `npm test`.

The snapshot includes repository creation dates, default branch commits, 30 and 90 days of history and GitHub releases. For the compared projects, [the sync](scripts/sync.mjs) pages through all issues and pull requests opened during the previous 180 complete UTC days. It counts distinct GitHub User IDs in two adjacent 90-day windows and publishes aggregates only. The percentage uses the older period as its denominator. Accounts seen only in the later period may have participated before the study.

[Channel snapshots](data/channels.json) record public Discord estimates and forum statistics separately. If a channel is unavailable, the previous reading retains its date. Keep vendor milestones tied to a specific source and channel. Avoid totals that double count memberships.

If a repository moves or data is unavailable, the job stops before publishing. Check the upstream project and its license before updating the repository name. Editorial findings, screenshots and analyst positions require manual review.

## Comparison scope

Set `sourceAvailable: true` on projects with use restrictions. Link their license and explain their release status. Use cases combine existing criteria for all platforms. A missing cell or a lab example excludes the project from that use case. A commercial requirement takes precedence over an add-on. Keep preview and limited-scope markers visible.

## Detailed comparisons

Edit [data/guide.json](data/guide.json) for the extended chapters. The 50 quick checks inherit their values from the scorecards. Each additional link pairs a short label with a specific HTTPS source. Use the commercial project keys for paid platforms covered separately. Preserve the distinction between a partner, a catalog entry, a code reference and an implemented workflow.

Give the observation date, counting unit, region, version filter and inclusion rules when changing a catalog count. Check older platform generations and translated listings. A vendor network estimate can differ from public directory results. Keep both definitions visible. Update the text and chart labels if the scope changes.

Run `npm run build` and `npm test`. Include the generated files in `guide/`, `assets/` and the README.

For GMV, include currency, reporting period or an explicit indication that the period is unknown, and the scope in the row’s `notes` object. Distinguish annualized figures, vendor estimates and full-year results. A single merchant, a parent company or a commercial edition cannot establish volume for an open-source repository. Keep missing totals blank.

The directory groups every project by language. Mark use-restricted licenses with `sourceAvailable` so they remain visible beside the project name and in the license notes.
