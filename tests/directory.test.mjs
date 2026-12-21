import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import {
  directory,
  activityStatus,
  change,
  windows,
  pathsFor,
  ids,
  sections,
  count,
  licenseUrl,
  asOf,
  reviewed,
  catalog,
} from "../scripts/model.mjs";
import stats from "../data/github.json" with { type: "json" };
import shots from "../data/screenshots.json" with { type: "json" };

const read = (file) => readFileSync(file, "utf8");
const doc = read("README.md");
const unique = (xs) => assert.equal(xs.length, new Set(xs).size);
const utc = (s) => assert.ok(Number.isFinite(Date.parse(s)), String(s));
function https(url) {
  assert.equal(new URL(url).protocol, "https:");
  assert.doesNotMatch(url, /[\s"<>|]/);
}

test("directory entries match a complete GitHub snapshot", () => {
  utc(asOf);
  utc(reviewed);
  unique(directory.map((p) => p.repo.toLowerCase()));
  unique(directory.map((p) => p.id));
  assert.deepEqual(
    directory.map((p) => p.id).sort(),
    Object.keys(stats.repos).sort(),
  );
  for (const p of directory) {
    assert.match(p.repo, /^[a-z0-9._-]+\/[a-z0-9._-]+$/i);
    assert.ok(
      p.licenseFile && p.license && p.description && p.lang && p.name,
      p.id,
    );
    assert.ok(doc.includes(licenseUrl(p)), p.name);
    const s = p.stats;
    assert.match(s.revision, /^[a-f0-9]{40}$/);
    utc(s.lastCommit);
    if (s.release) {
      utc(s.release.publishedAt);
      https(s.release.url);
    }
    https(s.avatar);
    for (const key of ["forks", "month", "quarter"])
      assert.ok(Number.isInteger(s[key]) && s[key] >= 0, p.id + " " + key);
    utc(s.createdAt);
    assert.ok(s.month <= s.quarter);
    if (ids.includes(p.id)) {
      for (const field of [
        "previous",
        "participants",
        "returning",
        "prAuthors",
      ])
        assert.ok(Number.isInteger(s[field]) && s[field] >= 0);
      assert.ok(
        s.prAuthors <= s.participants &&
          s.returning <= Math.min(s.participants, s.previous),
      );
    }
  }
});

test("every result has a source and note, unknowns stay empty", () => {
  unique(ids);
  unique(sections.map((s) => s.id));
  for (const id of ids) assert.ok(catalog[id], id);
  let populated = 0;
  for (const section of sections) {
    unique(section.rows.map((r) => r.name));
    for (const r of section.rows) {
      if (r.metric) assert.deepEqual(Object.keys(r.cells), ids);
      for (const [id, c] of Object.entries(r.cells)) {
        assert.ok(ids.includes(id), id);
        assert.ok(
          ["core", "commercial", "extension", "preview", "value"].includes(
            c.status,
          ),
          r.name,
        );
        if (c.status === "value")
          assert.ok(String(c.value ?? "").length > 0, r.name);
        assert.ok(c.note?.trim(), r.name);
        https(c.source);
        const source = c.source.replaceAll("(", "%28").replaceAll(")", "%29");
        assert.ok(
          doc.includes("](" + source + ' "'),
          r.name + " " + id + " " + source,
        );
        populated++;
      }
    }
  }
  assert.ok(doc.includes(populated + " of " + ids.length * count + " cells"));
  const tables = doc.split("\n\n").filter((t) => t.startsWith("| Platform |"));
  assert.equal(tables.length, sections.length + 1);
  const cells = tables.flatMap((t) =>
    t
      .split("\n")
      .slice(2)
      .flatMap((row) =>
        row
          .split(" | ")
          .slice(1)
          .map((c) => c.replace(/ \|$/, "")),
      ),
  );
  assert.equal(cells.length, count * ids.length);
  assert.equal(cells.filter((c) => c === "—").length, cells.length - populated);
});

test("each compared platform has a linked, captioned screenshot", () => {
  unique(shots.map((s) => s.id));
  for (const id of ids)
    assert.ok(
      shots.some((s) => s.id === id),
      id,
    );
  for (const s of shots) {
    https(s.image);
    assert.ok(catalog[s.id] && s.caption);
    assert.ok(doc.includes('src="' + s.image + '"'));
    assert.ok(doc.includes('href="' + s.image + '"'));
    assert.ok(doc.includes(s.caption));
  }
});

test("navigation and local links resolve", () => {
  const anchors = Array.from(doc.matchAll(/<a id="([^"]+)">/g), (m) => m[1]);
  unique(anchors);
  for (const [, url] of doc.matchAll(/\]\(([^ )]+)[ )]/g)) {
    if (url.startsWith("#")) assert.ok(anchors.includes(url.slice(1)), url);
    else if (url.startsWith("https://")) https(url);
    else assert.ok(existsSync(url), url);
  }
});

test("graphics are self-contained and use the same platform labels as the tables", () => {
  for (const name of ["cover", "agentic", "capabilities", "activity"]) {
    const file = "assets/" + name + ".svg";
    const svg = read(file);
    assert.ok(doc.includes("](" + file + ")"));
    assert.doesNotMatch(
      svg,
      /undefined|NaN|Infinity|<script|<foreignObject|href=|onload=/i,
    );
    assert.match(svg, /<title>.+<\/title>/);
    if (name === "cover") continue;
    for (const id of ids) {
      const p = catalog[id];
      assert.ok(svg.includes(">" + p.name + "</text>"), p.name);
      if (name === "activity")
        for (const v of [p.stats.month, p.stats.quarter])
          assert.ok(svg.includes(">" + v + "</text>"));
    }
  }
});

test("delivery, maturity and limited scope survive generation", () => {
  const agents = sections.find((s) => s.id === "agents").rows;
  const row = (name) => agents.find((r) => r.name === name).cells;
  for (const name of ["Merchant MCP server", "Storefront MCP"]) {
    assert.equal(row(name).shopware.status, "core");
    assert.equal(row(name).shopware.experimental, true);
  }
  assert.equal(row("WebMCP").shopware.status, "extension");
  assert.equal(row("UCP").shopware.status, "extension");
  assert.equal(row("Agent checkout").presta.limited, true);
  assert.match(row("UCP").presta.source, /xpaysh/);
  assert.equal(row("Merchant MCP server").woo.status, "extension");
  const svg = read("assets/agentic.svg");
  for (const flag of ["†", "‡"]) {
    const key = flag === "†" ? "experimental" : "limited";
    const flagged = agents
      .flatMap((r) => Object.values(r.cells))
      .filter((c) => c[key]);
    assert.equal(svg.split(flag).length - 1, flagged.length + 1);
    for (const c of flagged) {
      assert.equal(c[key], true);
      const suffix = (c.experimental ? "†" : "") + (c.limited ? "‡" : "");
      assert.ok(
        doc
          .split("\n")
          .some(
            (line) =>
              line.startsWith("- [") &&
              line.includes(suffix + "](" + c.source + ")"),
          ),
      );
    }
  }
});

test("UCP detail table covers exactly the sourced implementations", () => {
  const ucp = sections
    .find((s) => s.id === "agents")
    .rows.find((r) => r.name === "UCP");
  const table = doc.split("\n\n").find((t) => t.startsWith("| UCP platform |"));
  assert.equal(table.split("\n").length, Object.keys(ucp.cells).length + 2);
  for (const [id, c] of Object.entries(ucp.cells))
    assert.ok(
      table
        .split("\n")
        .some(
          (line) =>
            line.includes(projectName(id)) &&
            line.includes(c.source) &&
            line.endsWith(c.note + " |"),
        ),
    );
  function projectName(id) {
    return "[**" + catalog[id].name + "**]";
  }
});

test("every locale count matches the distinct resources named in its note", () => {
  const locales = sections.find((s) => s.id === "translations").rows.at(-1);
  assert.equal(locales.name, "Locale files");
  for (const [id, c] of Object.entries(locales.cells)) {
    const names = c.note.split(". ").at(-1).split(", ");
    unique(names);
    assert.equal(parseInt(c.value, 10), names.length, id);
    for (const name of names) assert.match(name, /^[a-zA-Z]+([-_][a-zA-Z]+)*$/);
  }
});

test("retired services and seller reviews stay outside the active comparisons", () => {
  const row = (name) =>
    sections.flatMap((s) => s.rows).find((r) => r.name === name).cells;
  assert.equal(row("Stripe").saleor.status, "extension");
  assert.match(row("PayPal").presta.source, /PrestaShopCorp\/ps_checkout\//);
  assert.doesNotMatch(
    doc,
    /PrestaShopCorp\/(?:cronjobs|paypal)\b|Module-Meili-Search-for-Prestashop/,
  );
  assert.notEqual(row("Background jobs").presta?.status, "core");
  assert.doesNotMatch(
    row("Order approvals").woo?.source ?? "",
    /order-approval-for-woocommerce/,
  );
});

test("the public directory displays creation, latest commit and status for each repo", () => {
  const listing = doc.split('<a id="directory"></a>')[1];
  for (const p of directory) {
    const row = listing
      .split("\n")
      .find(
        (l) =>
          l.includes("/commit/" + p.stats.revision) &&
          l.includes("repos/" + p.repo + ")"),
      );
    assert.ok(
      row?.includes(p.stats.createdAt.slice(0, 10)) &&
        row.includes(p.stats.lastCommit.slice(0, 10)) &&
        row.endsWith("**" + activityStatus(p.stats) + "** |"),
      p.id,
    );
  }
  const status = (days, quarter, archived = false) =>
    activityStatus({
      archived,
      quarter,
      lastCommit: new Date(Date.parse(asOf) - days * 86400000).toISOString(),
    });
  assert.deepEqual(
    [
      status(30, 12),
      status(31, 12),
      status(1, 11),
      status(364, 0),
      status(365, 0),
      status(1, 99, true),
    ],
    ["Active", "Slow", "Slow", "Slow", "Dead", "Dead"],
  );
});
test("community comparison covers adjacent full windows with no fictitious zero-base growth", () => {
  assert.equal(
    Date.parse(windows.current[0]) - Date.parse(windows.previous[0]),
    90 * 86400000,
  );
  assert.equal(
    Date.parse(windows.current[0]) - Date.parse(windows.previous[1]),
    86400000,
  );
  assert.equal(change(303, 277), "+9.4%");
  assert.equal(change(2, 0), "no baseline");
  assert.doesNotMatch(doc, /stargazers|github stars/i);
  for (const id of ids) {
    const s = catalog[id].stats;
    assert.ok(
      doc.includes(
        s.participants.toLocaleString("en-US") +
          " (" +
          change(s.participants, s.previous) +
          ")",
      ),
    );
  }
});

test("each project appears once under its language with license restrictions visible", () => {
  const listing = doc
    .split('<a id="directory"></a>')[1]
    .split('<a id="source-available"></a>')[0];
  for (const p of directory) {
    const block = listing
      .split("### " + p.lang + "\n")[1]
      ?.split('<a id="lang-')[0];
    const rows = listing
      .split("\n")
      .filter((l) => l.includes("repos/" + p.repo + ")"));
    assert.equal(rows.length, 1, p.name);
    assert.ok(block?.includes(rows[0]), p.name);
    assert.ok(rows[0].includes(licenseUrl(p)));
    assert.equal(rows[0].includes("**[Source available]"), !!p.sourceAvailable);
  }
  assert.ok(doc.includes("[Rust · 1](#lang-rust)"));
  assert.equal(catalog.veyndo.sourceAvailable, true);
  assert.ok(ids.includes("veyndo"));
  assert.match(doc, /VSUL 1\.0/);
  assert.deepEqual(
    ids,
    [...ids].sort((a, b) =>
      catalog[a].name.localeCompare(catalog[b].name, "en"),
    ),
  );
});

test("use cases combine delivery requirements and preserve caveats", () => {
  const row = (cells) => ({ cells });
  const allCore = row(
    Object.fromEntries(ids.map((id) => [id, { status: "core" }])),
  );
  const result = pathsFor([
    allCore,
    row({
      woo: { status: "preview" },
      shopware: { status: "core", experimental: true },
      magento: { status: "extension", limited: true },
      presta: { status: "commercial" },
    }),
    row({
      woo: { status: "commercial" },
      shopware: { status: "core" },
      magento: { status: "core" },
      presta: { status: "extension" },
    }),
  ]);
  assert.deepEqual(result.core, [
    { id: "shopware", experimental: true, limited: false },
  ]);
  assert.deepEqual(result.extension, [
    { id: "magento", experimental: false, limited: true },
  ]);
  assert.deepEqual(result.commercial, [
    { id: "presta", experimental: false, limited: false },
  ]);
  const summary = doc
    .split("## Find a platform by use case")[1]
    .split('<a id="agentic">')[0];
  assert.ok(summary.includes("Shopware†"));
  assert.ok(summary.includes("Veyndo"));
});
