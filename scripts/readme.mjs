import { writeFileSync } from "node:fs";
import shots from "../data/screenshots.json" with { type: "json" };
import {
  ids,
  catalog,
  directory,
  sections,
  date,
  asOf,
  reviewed,
  count,
  labels,
  definitions,
  root,
  licenseUrl,
} from "./model.mjs";
import { cover, matrix, activityChart } from "./art.mjs";

const lines = [];
const emit = (...parts) => lines.push(...parts, "");
const byId = Object.fromEntries(sections.map((s) => [s.id, s.rows]));
const clean = (s) =>
  String(s)
    .replaceAll("|", "&#124;")
    .replaceAll('"', "&quot;")
    .replaceAll("\n", " ");
const link = (text, url, note) =>
  "[" +
  clean(text) +
  "](" +
  url.replaceAll("(", "%28").replaceAll(")", "%29") +
  (note ? ' "' + clean(note) + '"' : "") +
  ")";
const project = (id) => link("**" + catalog[id].name + "**", catalog[id].url);
const mark = {
  core: "Core",
  extension: "Add-on",
  commercial: "Paid",
  preview: "Lab",
};
const render = (r, id) => {
  const v = r.cells[id];
  if (!v) return "—";
  return link(v.value || mark[v.status], v.source, v.note);
};
function table(headers, rows) {
  if (rows.some((r) => r.length !== headers.length))
    throw Error("Table columns mismatch");
  const line = (r) => "| " + r.join(" | ") + " |";
  emit(line(headers), line(headers.map(() => "---")), ...rows.map(line));
}
function grid(headers, rows) {
  table(
    ["Platform", ...headers],
    ids.map((k) => [project(k), ...rows.map((r) => render(r, k))]),
  );
}
function section(id, name) {
  emit('<a id="' + id + '"></a>', "", "## " + name);
}
function graphic(file, content, alt) {
  writeFileSync("assets/" + file + ".svg", content);
  emit("![" + alt + "](assets/" + file + ".svg)");
}
const {
  agents,
  features,
  b2b,
  scale,
  activity: maint,
  company,
  community,
  ecosystem,
  partners,
  integrations,
  translations,
} = byId;
const captions = (rows, desc) =>
  rows.map((r, i) => ({ ...r, caption: desc[i] }));
const select = (rows, indexes) => indexes.map((i) => rows[i]);
graphic(
  "cover",
  cover(),
  "Open Commerce · " +
    directory.length +
    " open-source e-commerce projects · " +
    ids.length +
    " detailed platform comparisons · " +
    count +
    " criteria",
);
const populated = sections
  .flatMap((s) => s.rows)
  .reduce((n, r) => n + Object.keys(r.cells).length, 0);
emit("# Awesome Open Source E-commerce Platforms");
emit(
  "**[Scorecards](#agentic)** &nbsp; / &nbsp; **[Screenshots](#screenshots)** &nbsp; / &nbsp; **[Activity](#maintenance)** &nbsp; / &nbsp; **[Directory](#directory)** &nbsp; / &nbsp; [Methodology](#method) &nbsp; / &nbsp; [Contribute](CONTRIBUTING.md)",
);
emit(
  "Which platforms let an AI agent start checkout? Where can a buyer negotiate a quote? How active is the project? Compare the public code, extensions and commercial editions side by side.",
);
emit(
  "**Editorial review** " +
    date(reviewed) +
    " &nbsp; · &nbsp; **GitHub snapshot** " +
    date(asOf) +
    " UTC &nbsp; · &nbsp; [Machine-readable data](data/)",
);
table(
  ["Choose a platform", "Evaluate a project", "Find an implementation"],
  [
    [
      "[01 · Agentic commerce](#agentic)",
      "[05 · Maintenance](#maintenance)",
      "[09 · Partner agencies](#partners)",
    ],
    [
      "[02 · Commerce features](#features)",
      "[06 · Company & Gartner](#company)",
      "[10 · Integrations](#integrations)",
    ],
    [
      "[03 · B2B capabilities](#b2b)",
      "[07 · Community](#community)",
      "[11 · Translations](#translations)",
    ],
    [
      "[04 · Scalability](#scale)",
      "[08 · Ecosystem](#ecosystem)",
      "[12 · Project directory](#directory)",
    ],
  ],
);
emit(
  "**Click a value for its source.** " +
    populated +
    " of " +
    ids.length * count +
    " cells have evidence. A dash (—) means we could not verify the feature.",
);
emit(
  "**Core** · public project &nbsp; **Add-on** · separate integration, possibly paid &nbsp; **Paid** · commercial edition or plan &nbsp; **Lab** · preview or custom build",
);
emit(
  "Maintained by [Stefan Hamann](https://github.com/sthamann), co-founder of Shopware. The order of columns is fixed across scorecards. There is no overall vendor ranking.",
);
section("agentic", "01 · Agentic commerce");
emit(
  "A merchant assistant can read orders while a shopper still has no way to add a product to a cart. The comparison separates the two roles and shows which protocols are documented.",
);
graphic(
  "agentic",
  matrix("Agentic commerce", [
    [
      "Foundation",
      captions(agents.slice(0, 3), [
        "Operate the store through tools",
        "Look up products or manage a cart",
        "Project instructions for coding agents",
      ]),
    ],
    [
      "Product discovery",
      captions(select(agents, [3, 9]), [
        "Export data for shopping channels",
        "Customer-facing chat on the store",
      ]),
    ],
    [
      "Protocols and interfaces",
      captions(agents.slice(4, 8), [
        "Universal Commerce Protocol",
        "Agentic Commerce Protocol",
        "Browser tools declared by the store",
        "Shopping UI inside an MCP host",
      ]),
    ],
    ["Checkout", captions([agents[8]], ["Initiate a purchase beyond search"])],
  ]),
  "Agentic commerce implementation matrix. The following tables contain the same results with source links.",
);
emit("### Tools and discovery");
grid(
  ["Admin MCP", "Shop MCP", "Coding", "Feeds", "Assistant"],
  select(agents, [0, 1, 2, 3, 9]),
);
emit("### Protocols and checkout");
grid(["UCP", "ACP", "WebMCP", "MCP Apps", "Checkout"], agents.slice(4, 9));
emit("**What the labels hide**");
emit(
  "- [Saleor MCP](https://github.com/saleor/saleor-mcp) exposes read-only data. [Vendure MCP](https://docs.vendure.io/current/framework/mcp-server/quick-start) separates admin permissions from shopper actions, including orders.",
  "- [WooCommerce UCP](https://woocommerce.com/document/woocommerce-ai/agentic-commerce/) requires activation and compatible payment onboarding. [Shopware UCP](https://github.com/shopware/agentic-commerce) ships separately. Its [ACP example](https://github.com/sthamann/ACP-shopware) is an independent prototype by this directory’s maintainer.",
  "- [Saleor’s ACP beta](https://saleor.io/blog/instant-checkout) documents a feed. [Sylius MCP](https://github.com/Sylius/McpServerPlugin) hands the shopper a checkout URL. Neither fact proves autonomous payment.",
  "- [Medusa Cloud](https://github.com/medusajs/medusa-mcp-plugin) provides read access for operators. A [third-party Medusa plugin](" +
    agents[4].cells.medusa.source +
    ") separately advertises UCP and ACP checkout endpoints.",
);
section("features", "02 · Commerce features");
graphic(
  "capabilities",
  matrix("Commerce capabilities", [
    [
      "Store operations",
      captions(features, [
        "Sellable product combinations",
        "Discounts, coupons or cart rules",
        "Distinct stores or sales contexts",
        "Track stock for sellable products",
        "Separate warehouses or sources",
      ]),
    ],
    [
      "Business customers",
      captions(b2b, [
        "Multiple buyers in one organization",
        "Request or negotiate an offer",
        "Route orders to a reviewer",
        "Prices by buyer, group or contract",
      ]),
    ],
    [
      "Infrastructure",
      captions(scale.slice(0, 3), [
        "Process work outside the request",
        "Application or page caching",
        "Connect a dedicated search engine",
      ]),
    ],
  ]),
  "Commerce features, B2B and infrastructure by platform. Source tables follow.",
);
grid(["Variants", "Promotions", "Channels", "Stock", "Locations"], features);
emit(
  "A channel can mean a store view, sales context or website. These models differ in how they share catalogs, customers and inventory. Stock tracking alone says nothing about multi-warehouse allocation.",
);
section("b2b", "03 · B2B capabilities");
grid(["Companies", "Quotes", "Approvals", "Buyer pricing"], b2b);
emit(
  "**Procurement example** · A company wants several buyers to negotiate prices and a manager to approve the order. [Spree](https://github.com/spree/spree) publishes company accounts and price lists in its public project, with approval workflows in Enterprise. [Oro](https://github.com/oroinc/orocommerce) publishes the request and quote models. [Adobe B2B](https://experienceleague.adobe.com/en/docs/commerce-admin/b2b/introduction) belongs to Adobe Commerce. Its paid features are marked separately from Magento Open Source.",
);
emit(
  "Customer registration approval, purchase limits and the ability to save a draft are insufficient evidence of order approval.",
);
section("scale", "04 · Scalability");
grid(["Async jobs", "Cache", "External search", "Job infrastructure"], scale);
emit(
  "The relevant question is where work runs when traffic grows. A separate worker can process a backlog while the shop serves requests. External search can move queries off the transactional database. Each introduces its own operating cost.",
);
emit(
  "**No throughput ranking.** Requests per second depend on product count, pricing rules, cache state, write volume, hardware and latency targets. These rows document mechanisms. No common load test was performed.",
);
section("maintenance", "05 · Maintenance");
graphic(
  "activity",
  activityChart(),
  "Default branch commits over 30 and 90 days. The darker segment is included in the 90-day total.",
);
grid(
  ["30 days", "90 days", "Last commit", "GitHub release", "Published"],
  maint,
);
emit(
  "GitHub data is refreshed on Mondays. The selected branch includes merges and automation. Repositories that squash changes, mirror other systems or publish in batches can look less busy. “GitHub release” means the release GitHub marks as latest, which may be older than a tag or include preview code.",
);
section("company", "06 · Company and analyst coverage");
grid(["Steward", "Core license", "Gartner 2026", "Commercial offer"], company);
emit(
  "¹ **Scope matters.** The [Gartner® Magic Quadrant™ for Digital Commerce Platforms](https://www.gartner.com/en/documents/8518677) dated October 19, 2026 covers vendors. The [public position summary](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026) describes Adobe as a Leader. Magento Open Source has no separate placement. “Not listed” means absent from the 14 vendor profiles in the public index. It is not a negative assessment or a statement about honorable mentions.",
);
emit(
  "The steward column names the project team or sponsor. License labels describe the public core. Check [Medusa’s enterprise exclusions](https://github.com/medusajs/medusa/blob/HEAD/LICENSE), [Vendure’s dual license](https://github.com/vendurehq/vendure/blob/HEAD/LICENSE.md) and [PrestaShop’s module terms](https://github.com/PrestaShop/PrestaShop/blob/HEAD/LICENSE.md) when evaluating an edition.",
);
section("community", "07 · Community");
grid(["Stars", "Forks", "PR authors¹", "Community"], community);
emit(
  "¹ Number of distinct GitHub user accounts on PRs merged within 90 days among each repository’s 100 most recently updated merged PRs. GitHub bot accounts are excluded. This is a sample. Stars measure interest. They reveal little about the number of active merchants.",
);
section("ecosystem", "08 · Ecosystem");
grid(["Language", "Framework", "Catalog", "Extension model"], ecosystem);
emit(
  "The catalog link opens the relevant extension directory. The last column links to the mechanism developers use to extend the store. A catalog may include commercial modules or hosted services.",
);
section("partners", "09 · Partner agencies");
grid(["Partner directory", "Example agency"], partners);
emit(
  "These examples illustrate where to find implementation help. Directory inclusion does not establish project fit. Adobe’s network covers commercial products too. For Spree the linked network announcement is historical.",
);
section("integrations", "10 · Integrations");
grid(["API example", "Stripe", "PayPal", "Webhooks"], integrations);
emit(
  "Each API cell shows one integration surface. The webhook column requires outbound delivery to an external URL. In-process events alone do not qualify. Payment providers still require merchant accounts, region checks and credentials.",
);
section("translations", "11 · Translations and currencies");
grid(
  ["Catalog", "UI localization", "Currencies", "Locale resources¹"],
  translations,
);
emit(
  "¹ Counts are a snapshot of locale files or folders in the linked component. Regional variants count individually. The components differ, so use the source link to check your target locale. File counts do not measure translation completeness. Currency handling includes a configurable store currency and does not guarantee simultaneous checkout in several currencies.",
);
section("screenshots", "Screenshots · inside the platforms");
emit(
  "Open a screenshot at full resolution or choose a project name to inspect its code. These are upstream screenshots from product documentation and project repositories. Versions and editions vary.",
);
for (let j = 0; j < shots.length; j += 2) {
  const pair = shots.slice(j, j + 2);
  const markup = pair.map(
    (s) =>
      '<a href="' +
      s.image +
      '"><img width="430" src="' +
      s.image +
      '" alt="' +
      catalog[s.id].name +
      " · " +
      s.caption +
      '"></a>',
  );
  table(
    pair.map((s) => project(s.id)),
    [markup, pair.map((s) => s.caption)],
  );
}
emit(
  "Screenshots remain with their original publishers. The Magento illustration comes from the shared Adobe Commerce admin documentation. ShopNex is shown as an additional directory project.",
);
section("directory", "12 · Open-source project directory");
const langs = [...new Set(directory.map((p) => p.lang))].sort();
const slug = (l) => (l === "C#" ? "c-sharp" : l.toLowerCase());
emit(
  langs
    .map(
      (l) =>
        "[" +
        l +
        " · " +
        directory.filter((p) => p.lang === l).length +
        "](#lang-" +
        slug(l) +
        ")",
    )
    .join(" &nbsp; · &nbsp; "),
);
emit(
  "Sorted by implementation language and name. Storefronts may require a separate or proprietary backend. Each 90-day count links to the repository history. The directory includes dormant code for reference.",
);
for (const lang of langs) {
  emit('<a id="lang-' + slug(lang) + '"></a>', "", "### " + lang);
  table(
    ["Project", "What it provides", "Stack", "License", "90d commits"],
    directory
      .filter((p) => p.lang === lang)
      .sort((a, b) => a.name.localeCompare(b.name, "en"))
      .map((p) => [
        '<img src="' +
          p.stats.avatar.replaceAll("&", "&amp;") +
          '" width="18" height="18" alt=""> ' +
          project(p.id),
        "**" + p.type + "** · " + p.description,
        p.framework,
        link(p.license, licenseUrl(p), p.note),
        link(
          p.stats.archived ? "Archived" : p.stats.quarter,
          p.url +
            "/commits/" +
            p.stats.revision +
            "?since=" +
            new Date(Date.parse(asOf) - 90 * 86400000).toISOString() +
            "&until=" +
            asOf,
          "Last commit " +
            date(p.stats.lastCommit) +
            " · " +
            p.stats.month +
            " in 30 days · " +
            p.stats.stars +
            " stars",
        ),
      ]),
  );
}
emit("### Older entries and licensing changes");
emit(
  "The [original directory](https://github.com/olivrg/Awesome-Open-Source-eCommerce-Platforms/tree/8da582ba2ba8577cd3abf7a54a87b4703b5ed1b0) inspired this project. A few projects need additional context.",
);
table(
  ["Project", "How it is handled here"],
  [
    [
      "[GrandNode 1](https://github.com/grandnode/grandnode)",
      "Archived. The directory tracks GrandNode 2.",
    ],
    [
      "[Reaction](https://github.com/reactioncommerce/reaction)",
      "The maintainers mark the project as discontinued.",
    ],
    [
      "[Vue Storefront](https://github.com/vuestorefront/vue-storefront)",
      "The former project points to Alokai. Storefront UI is listed under its own license.",
    ],
    [
      "[Sharetribe Go](https://github.com/sharetribe/sharetribe)",
      "The project describes itself as source-available and no longer actively maintained.",
    ],
    [
      "[nopCommerce](https://github.com/nopSolutions/nopCommerce)",
      "The repository uses a custom public license. Review its terms separately.",
    ],
  ],
);
section("method", "Methodology and contributions");
for (const [k, v] of Object.entries(definitions))
  emit("**" + labels[k] + "** · " + v);
emit(
  "Each result records one documented implementation path. A link can point to source code, a vendor document, a module listing or a working example. No independent production certification is implied. Project repositories may contain multiple editions. An unverified cell never counts as a rejection.",
);
emit(
  "**[Full evidence with notes](data/scorecard.json)** · [Project data](data/projects.json) · [GitHub snapshot](data/github.json) · [Suggest a project](" +
    root +
    "/issues/new?template=project.yml) · [Correct a result](" +
    root +
    "/issues/new?template=correction.yml)",
);
emit(
  "The tables and graphics are generated from the same data. To update the Markdown locally, run `npm run build` and `npm test` with Node.js 24. No package installation is required. See [Contributing](CONTRIBUTING.md) for the evidence rules.",
);
emit(
  "Inspired by [Oli Guei’s list](https://github.com/olivrg/Awesome-Open-Source-eCommerce-Platforms) and Kelly Goetsch’s *The Agentic Commerce Platform Scorecard*. Original work and adapted directory material are under the [MIT license](LICENSE). Product marks, linked screenshots and third-party research belong to their respective owners.",
);
emit("[↑ Back to the scorecards](#agentic)");
writeFileSync("README.md", lines.join("\n"));
