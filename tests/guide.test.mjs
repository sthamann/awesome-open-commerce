import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { ids, sections } from "../scripts/model.mjs";
import { all, cell } from "../scripts/guide.mjs";
import guide from "../data/guide.json" with { type: "json" };
const read = (path) => readFileSync(path, "utf8");
const vendors = Object.keys(guide.commercial);
test("every quick check appears once in the extended comparison", () => {
  const original = sections.flatMap((s) => s.rows);
  assert.equal(new Set(all.map((r) => r.name)).size, 172);
  assert.equal(all.length * ids.length, 2064);
  assert.equal(vendors.length, 6);
  assert.deepEqual(
    guide.chapters.map((g) => g.rows.length),
    [22, 15, 18, 15, 14, 15, 13, 30, 12, 10, 8],
  );
  assert.deepEqual(
    all
      .filter((r) => r.base !== undefined)
      .sort((a, b) => a.base - b.base)
      .map((r) => r.name),
    original.map((r) => r.name),
  );
});
test("chapter and commercial links resolve to the right scope", () => {
  const commercial = read("guide/commercial.md");
  for (const g of guide.chapters) {
    const doc = read("guide/" + g.id + ".md");
    assert.ok(read("README.md").includes("(guide/" + g.id + ".md)"));
    assert.ok(commercial.includes('id="' + g.id + '"'));
    for (const r of g.rows) {
      assert.ok(doc.includes("| " + r.name + " |"));
      for (const [k, [label, source]] of Object.entries(r.links)) {
        assert.ok(ids.includes(k) || vendors.includes(k), k);
        assert.equal(
          sections.flatMap((s) => s.rows)[r.base]?.cells[k],
          undefined,
        );
        assert.ok(label && new URL(source).protocol === "https:", source);
        assert.ok(
          (ids.includes(k) ? doc : commercial).includes(
            source.replaceAll("(", "%28").replaceAll(")", "%29"),
          ),
          source,
        );
      }
    }
  }
  const total = all.reduce(
    (a, r) => a + ids.filter((k) => cell(r, k)).length,
    0,
  );
  assert.ok(
    read("README.md").includes(total.toLocaleString("en-US") + " of 2,064"),
  );
});
test("catalog scope stays distinct from release evidence and repository metrics", () => {
  const rows = Object.fromEntries(all.map((r) => [r.name, r]));
  for (const k of ids) {
    const version = cell(rows["Version compatibility"], k);
    if (version)
      assert.ok(
        parseInt(version[0].replaceAll(",", "")) <=
          parseInt(cell(rows["Catalog scope"], k)[0].replaceAll(",", "")),
      );
  }
  for (const name of ["depth", "adoption", "timeline", "complex"]) {
    const svg = read("assets/" + name + ".svg");
    assert.doesNotMatch(
      svg,
      /undefined|NaN|Infinity|<script|<foreignObject|href=|onload=/i,
    );
    for (const [, value] of svg.matchAll(/(?:width|height)="([^"]+)"/g))
      assert.ok(Number.isFinite(Number(value)), value);
    assert.ok(svg.includes("<title>"));
  }
});

test("community membership, agency totals and directory counts remain distinct", () => {
  const doc = read("README.md");
  const summary = doc.split("\n").find((l) => l.startsWith("| Shopware |"));
  assert.match(summary, /1,200\+ certified agencies/);
  assert.match(summary, /6,600\+ Hub/);
  assert.ok(
    doc.includes("3,850 · 2025 recap") &&
      doc.includes("At least +71% since recap"),
  );
  assert.ok(read("guide/ecosystem.md").includes("234 public listings"));
});

test("GMV keeps estimates, group figures and unsupported editions apart", () => {
  const row = all.find((r) => r.name === "Gross merchandise volume");
  const doc = read("README.md")
    .split('<a id="gmv"></a>')[1]
    .split("### Compatibility")[0];
  for (const [id, [value, url]] of Object.entries(row.links)) {
    assert.ok(row.notes[id] && doc.includes(row.notes[id]));
    assert.ok(doc.includes("[" + value + "](" + url + ")"));
  }
  assert.match(row.links.woo[0], /estimate/);
  assert.match(row.links.bc[0], /group/);
  assert.match(row.links.ct[0], /annualized/);
  assert.equal(row.links.magento, undefined);
  assert.equal(row.links.vendure, undefined);
});
