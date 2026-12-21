import { memberSummary } from "./membership.mjs";
import { mkdirSync, writeFileSync } from "node:fs";
import data from "../data/guide.json" with { type: "json" };
import { ids, catalog, sections, date, asOf } from "./model.mjs";
import { adoption, timeline, depth, complexMap } from "./art.mjs";

const { commercial, chapters } = data;
const original = sections.flatMap((s) => s.rows);
export const all = chapters.flatMap((s) => s.rows);
const names = {
  ...Object.fromEntries(ids.map((k) => [k, catalog[k].name])),
  ...commercial,
};
const vendors = Object.keys(commercial).sort((a, b) =>
  names[a].localeCompare(names[b], "en"),
);
const titles = {
  core: "Core",
  extension: "Add-on",
  commercial: "Paid",
  preview: "Lab",
};
export function cell(r, k) {
  const c = original[r.base]?.cells[k];
  return c
    ? [
        (c.value || titles[c.status]) +
          (c.experimental ? "†" : "") +
          (c.limited ? "‡" : ""),
        c.source,
        c.note,
      ]
    : r.links[k];
}
const render = ([label, u, note] = []) =>
  u
    ? "[" +
      label.replaceAll("|", "&#124;") +
      "](" +
      u.replaceAll("(", "%28").replaceAll(")", "%29") +
      (note
        ? ' "' +
          note
            .replaceAll('"', "&quot;")
            .replaceAll("|", "&#124;")
            .replaceAll("\n", " ") +
          '"'
        : "") +
      ")"
    : "—";
const table = (headers, rows) =>
  [headers, headers.map(() => "---"), ...rows]
    .map((a) => "| " + a.join(" | ") + " |")
    .join("\n");
const count = (rows, keys) =>
  rows.reduce((n, r) => n + keys.filter((k) => cell(r, k)).length, 0);
const scope =
  "**—** means evidence is missing or the question does not apply. It never means no. **File** links to relevant source or implementation material. **Docs** links to vendor documentation. Neither guarantees inclusion in a particular plan. **Core**, **Add-on**, **Paid** and **Lab** follow the [scorecard definitions](../README.md#method). † marks a preview and ‡ a limitation.";
const integrations =
  "**Listing** identifies a catalog entry. **Shared** marks Adobe’s joint marketplace, where edition compatibility needs checking. **Partner** identifies a business relationship only. **Recipe** is a guide to building a solution. Check the linked publisher, supported version, read and write operations, credentials and fees. A product feed alone cannot demonstrate order sync.";
const ecosystem = `[Shopware’s network page](https://www.shopware.com/en/break-barriers-with-the-shopware-ecosystem/) reports 1,200+ partner agencies worldwide. Its [2025 review](https://www.shopware.com/en/news/recap-2025/) reports 1,600 agency and technology partners combined. The [agency finder](https://www.shopware.com/en/partner/agencies/) returned 234 public listings on 21 Dec 2026. These are overlapping populations.

See the [community table](../README.md#community) for reported membership, recent participation and growth. Participation counts unique issue and pull request authors in consecutive 90-day windows.

See [gross merchandise volume](../README.md#gmv) for source scope, reporting periods and exclusions.

### How to reproduce the counts

- Shopware 6 uses the Extensions result total, the separate version filter and the manufacturer filter options. Sylius uses Plugin and version facets. Version tags describe declared compatibility.
- For WooCommerce, combine the [first](https://woocommerce.com/product-sitemap.xml) and [second](https://woocommerce.com/product-sitemap2.xml) product maps. Keep distinct paths starting with /products/ to exclude localized copies. Count vendor URLs separately.
- Bagisto excludes the extension index. Count its partner website links across all types, including repeated links. Medusa and Saleor use distinct first-level integration or app paths. Medusa expert cards exclude the filter. Veyndo counts bundled extensions/apps/*/manifest.json files, including examples.
- Adobe counts distinct .html paths, including non-product pages. Shopify counts English app URLs. commercetools separates service and technology paths. SCAYLE uses /partner/ paths. These counts describe the catalogs and can include inactive entries.
- Store Leads estimates live stores on the date shown. BuiltWith reports live technology detections retrieved for this review. A storefront may hide its backend, one merchant can operate multiple sites and edition detection can overlap. Never add the two columns.

### Extension maintenance

A release in the previous 90 days is a useful check for an individual dependency. The catalogs do not expose a common release history for every listing. No catalog-wide active total is inferred.

| Sample dependency | Release | Published |
| --- | --- | --- |
| Shopware PayPal | [10.10.1](https://github.com/shopware/SwagPayPal/releases/tag/10.10.1) | 2026-12-15 |
| Sylius PayPal | [3.0.0](https://github.com/Sylius/PayPalPlugin/releases/tag/v3.0.0) | 2026-12-15 |
| WooCommerce Stripe | [11.3.0](https://github.com/woocommerce/woocommerce-gateway-stripe/releases/tag/11.3.0) | 2026-12-08 |`;
const snapshot = "Review " + data.reviewed + " · GitHub " + date(asOf) + " UTC";
function grid(s, keys) {
  const note = {
    integrations,
    ecosystem,
    agents:
      "Read UCP rows together with the [implementation notes](../README.md#agentic). A cart handoff, a signed mandate and a completed payment are separate outcomes.",
    company:
      "Ownership and employee statements refer to the linked publication. Check the date before relying on them. A repository can predate or follow the launch of the product.",
    complex:
      "A manufacturer field documents brand data. Running independent branded storefronts also requires separate catalogs, pricing and access controls.",
    b2b: "Check the license for each feature. In particular, Adobe Commerce B2B requires a separate entitlement from Magento Open Source.",
    engineering:
      "Repository activity is specific to the tracked public repositories. Closed development activity has no equivalent here.",
  }[s.id];
  return [
    s.question,
    note && s.id !== "ecosystem" ? note : "",
    ...keys.map((ks) =>
      table(
        ["Criterion", ...ks.map((k) => names[k])],
        s.rows.map((r) => [r.name, ...ks.map((k) => render(cell(r, k)))]),
      ),
    ),
    s.id === "ecosystem" ? note : "",
  ]
    .filter(Boolean)
    .join("\n\n");
}
export function generate() {
  mkdirSync("guide", { recursive: true });
  const save = (file, ...parts) =>
    writeFileSync("guide/" + file + ".md", parts.join("\n\n") + "\n");
  const index =
    "[All chapters](../README.md#comparison) · [Commercial platforms](commercial.md)";
  const commercialIntro =
    "Adobe Commerce, BigCommerce, commercetools, Salesforce Commerce Cloud, SCAYLE and Shopify have separate product lines and plans. Salesforce links span B2B, B2C and Order Management. Adobe marketplace entries can cover several editions. Verify entitlements for the exact offer.";
  const groups = [ids.slice(0, 4), ids.slice(4, 8), ids.slice(8)];
  for (const s of chapters) {
    const mark = {
      complex: "complex",
      company: "timeline",
      ecosystem: "adoption",
    }[s.id];
    save(
      s.id,
      "# " + s.title,
      index,
      snapshot +
        " · " +
        count(s.rows, ids) +
        " of " +
        s.rows.length * ids.length +
        " fields have links.",
      scope,
      ...(mark ? ["![" + s.title + "](../assets/" + mark + ".svg)"] : []),
      grid(s, groups),
      "[Suggest a correction](../CONTRIBUTING.md)",
    );
  }
  save(
    "commercial",
    "# Commercial platforms",
    "[Back to the comparison](../README.md#comparison)",
    snapshot,
    commercialIntro,
    scope,
    "This is a partial reference. " +
      count(all, vendors) +
      " of " +
      (all.length * vendors.length).toLocaleString("en-US") +
      " fields have evidence. Public repository metrics are generally inapplicable.",
    chapters.map((s) => "[" + s.title + "](#" + s.id + ")").join(" · "),
    ...chapters.flatMap((s) => [
      '<a id="' + s.id + '"></a>',
      "## " + s.title,
      ...(count(s.rows, vendors)
        ? [grid(s, [vendors.slice(0, 3), vendors.slice(3)])]
        : ["No comparable public measurements collected."]),
    ]),
  );
  const eco = chapters.find((s) => s.id === "ecosystem").rows;
  const gmv = eco.find((r) => r.name === "Gross merchandise volume");
  const groupsByVolume = [ids, vendors].map((keys) =>
    keys.filter((k) => gmv.links[k]),
  );
  const missing = [...ids, ...vendors]
    .filter((k) => !gmv.links[k])
    .map((k) => names[k]);
  const figures = {
    adoption: adoption(eco[10].links),
    timeline: timeline(chapters.find((s) => s.id === "company").rows[4].links),
    depth: depth(eco),
    complex: complexMap(chapters, cell),
  };
  for (const [k, v] of Object.entries(figures))
    writeFileSync("assets/" + k + ".svg", v);
  return [
    '<a id="comparison"></a>',
    "## Compare complex commerce platforms",
    "**" +
      all.length +
      " criteria across " +
      ids.length +
      " platforms** · " +
      count(all, ids).toLocaleString("en-US") +
      " of " +
      (all.length * ids.length).toLocaleString("en-US") +
      " fields link to evidence. The 50 quick checks are included. Missing evidence is shown as a dash. [Six commercial alternatives](guide/commercial.md) have a separate comparison.",
    table(
      ["Chapter", "Checks", "What to test"],
      chapters.map((s) => [
        "[" + s.title + "](guide/" + s.id + ".md)",
        s.rows.length,
        s.question.match(/^[^?.]+[?.]/)[0],
      ]),
    ),
    "![Selected capabilities for complex commerce](assets/complex.svg)",
    "### Ecosystem and adoption",
    "Community counts refer to individual channels. Hub growth compares the [2025 recap](https://www.shopware.com/en/news/recap-2025/) with December 2026. [Membership history and active authors](#community) · Network totals and public listings have different scopes. [Counting methods and release examples](guide/ecosystem.md) · Reviewed " +
      data.reviewed +
      ".",
    table(
      [
        "Project",
        "Catalog",
        "Version filter",
        "Partners",
        "Community channel",
        "Live stores · Store Leads",
      ],
      ids.map((k) => [
        names[k],
        ...[6, 7, 9].map((i) => render(cell(eco[i], k))),
        memberSummary(k),
        render(cell(eco[10], k)),
      ]),
    ),
    '<a id="gmv"></a>',
    "### Gross merchandise volume",
    "GMV measures the value of orders flowing through a platform. Currency, reporting periods, tax treatment and coverage differ. Figures below retain the original basis. Reviewed " +
      data.reviewed +
      ".",
    table(
      ["Platform or group", "Reported GMV", "Scope"],
      groupsByVolume
        .flat()
        .map((k) => [names[k], render(gmv.links[k]), gmv.notes[k]]),
    ),
    "**No separate platform total verified** · " +
      missing.join(", ") +
      ". Missing data does not imply zero sales.",
    "Adobe cites [over US$101bn annually for Magento Commerce](https://business.adobe.com/content/dam/dx/us/en/resources/merchants-quick-guide-upgrading-adobe-commerce-2/merchants-quick-guide-upgrading-adobe-commerce-2.pdf#page=9) in a historical guide. It does not separate Magento Open Source or establish current Adobe Commerce GMV. OroCommerce disclosed [over US$3bn in customer revenue in 2023](https://www.prnewswire.com/news-releases/orocommerce-unveils-unified-brand-aligned-with-vision-for-the-future-of-b2b-ecommerce-302134923.html). SCAYLE reports [€2.5bn for ABOUT YOU in FY 2025](https://www.scayle.com/case-studies/about-you/), one customer. These measures are excluded from the GMV column.",
    "### Compatibility and adoption",
    "![Declared extension compatibility](assets/depth.svg)",
    "![Active issue and pull request authors and detected live stores](assets/adoption.svg)",
    "The chart uses the four projects with Store Leads reports for the same December date. Headless systems can be hard to detect. [Other reports, publishers and BuiltWith estimates](guide/ecosystem.md) · [Repository timeline](guide/company.md).",
  ].join("\n\n");
}
