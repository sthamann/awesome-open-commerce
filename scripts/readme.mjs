import { membershipRows } from "./membership.mjs";
import { generate, all } from "./guide.mjs";
import { writeFileSync } from "node:fs";
import shots from "../data/screenshots.json" with { type: "json" };
import {
  ids,
  windows,
  change,
  activityStatus,
  catalog,
  directory,
  pathsFor,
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
import { cover, matrix, activityChart, communityChart } from "./art.mjs";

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
  const label = v.value || mark[v.status];
  return link(
    label + (v.experimental ? "†" : "") + (v.limited ? "‡" : ""),
    v.source,
    v.note,
  );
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
  const editorial = rows.filter((r) => !r.metric);
  if (!editorial.length) return;
  emit("<details><summary>Implementation notes and sources</summary>");
  for (const id of ids) {
    const notes = editorial
      .filter((r) => r.cells[id])
      .map((r) => {
        const c = r.cells[id];
        const kind = c.status === "value" ? "" : " · " + mark[c.status];
        return (
          "- " +
          link(
            r.name +
              kind +
              (c.experimental ? "†" : "") +
              (c.limited ? "‡" : ""),
            c.source,
          ) +
          " — " +
          clean(c.note)
        );
      });
    if (notes.length) emit("**" + catalog[id].name + "**", "", ...notes);
  }
  emit("</details>");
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
    " commerce projects · " +
    ids.length +
    " detailed platform comparisons · " +
    all.length +
    " criteria",
);
const populated = sections
  .flatMap((s) => s.rows)
  .reduce((n, r) => n + Object.keys(r.cells).length, 0);
emit("# Awesome Open Commerce");
emit(
  "**[Full comparison](#comparison)** &nbsp; / &nbsp; **[GMV](#gmv)** &nbsp; / &nbsp; **[Use cases](#use-cases)** &nbsp; / &nbsp; **[Scorecards](#agentic)** &nbsp; / &nbsp; **[Screenshots](#screenshots)** &nbsp; / &nbsp; **[Activity](#maintenance)** &nbsp; / &nbsp; **[Directory](#directory)** &nbsp; / &nbsp; [Methodology](#method) &nbsp; / &nbsp; [Contribute](CONTRIBUTING.md)",
);
emit(
  "Which platforms let an AI agent start checkout? Where can a buyer negotiate a quote? How active is the project? Compare open-source commerce platforms and extensions, with [source-available projects](#source-available) labeled separately.",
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
  "**50 quick checks** · Click a value for its source. " +
    populated +
    " of " +
    ids.length * count +
    " cells link to evidence. A dash (—) in a scorecard means no verified entry. Expand the notes below each editorial table for scope and setup.",
);
emit(
  "**Core** · public platform or default starter &nbsp; **Add-on** · separate integration, possibly paid &nbsp; **Paid** · commercial edition or plan &nbsp; **Lab** · example or custom build &nbsp; **†** · experimental or beta &nbsp; **‡** · partial evidence or limited scope",
);
emit(
  "Maintained by [Stefan Hamann](https://github.com/sthamann), co-founder of Shopware and creator of Veyndo. Scorecards list platforms alphabetically. The activity chart sorts by 90-day commits.",
);
emit(generate());
emit('<a id="use-cases"></a>', "", "## Find a platform by use case");
emit(
  "Each row requires every listed capability. A commercial plan takes precedence over an add-on, which can also cost money. Missing evidence and examples alone do not qualify. Follow the row link to check versions and dependencies.",
);
const scenarios = [
  ["Admin and storefront MCP", "agentic", [agents[0], agents[1]]],
  ["Product feeds and UCP", "agentic", [agents[3], agents[4]]],
  [
    "Multiple channels and stock locations",
    "features",
    [features[2], features[4]],
  ],
  ["Company accounts, quotes and purchase approvals", "b2b", b2b.slice(0, 3)],
  ["Background jobs, caching and external search", "scale", scale.slice(0, 3)],
  [
    "Stripe, PayPal and outbound webhooks",
    "integrations",
    integrations.slice(1),
  ],
];
table(
  [
    "Requirements",
    "All in core",
    "Includes an add-on",
    "Requires a commercial plan",
  ],
  scenarios.map(([label, anchor, rows]) => {
    const paths = pathsFor(rows);
    return [
      link(label, "#" + anchor),
      ...["core", "extension", "commercial"].map(
        (kind) =>
          paths[kind]
            .map(
              ({ id, experimental, limited }) =>
                catalog[id].name +
                (experimental ? "†" : "") +
                (limited ? "‡" : ""),
            )
            .join(", ") || "—",
      ),
    ];
  }),
);
emit(
  "† Experimental or beta · ‡ Limited scope. [Veyndo](#source-available) is source available under VSUL 1.0. Its [release checks](https://github.com/veyndo/veyndo/blob/main/docs/status.md) are still open. Core describes where the code ships, independent of production readiness.",
);
section("agentic", "01 · Agentic commerce");
emit(
  "Admin MCP lets an assistant work for a merchant. Storefront MCP serves shoppers. WebMCP exposes tools inside a browser session. An agent that starts checkout may still need the shopper to finish payment.",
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
  ["Admin MCP", "Storefront MCP", "Coding", "Feeds", "Assistant"],
  select(agents, [0, 1, 2, 3, 9]),
);
emit("### Protocols and checkout");
grid(
  ["UCP", "ACP", "WebMCP", "MCP Apps", "Start checkout"],
  agents.slice(4, 9),
);
emit("### UCP coverage");
emit(
  "The published integrations differ in scope. Each entry describes the linked implementation. Payment availability depends on the shop, provider and connecting service.",
);
table(
  ["UCP platform", "Integration", "Documented scope"],
  ids
    .filter((id) => agents[4].cells[id])
    .map((id) => {
      const cell = agents[4].cells[id];
      return [project(id), render(agents[4], id), clean(cell.note)];
    }),
);
emit(
  "Shopware’s [Agentic Commerce 1.6.0](https://github.com/shopware/agentic-commerce/tree/1.6.0) publishes a sales-channel profile at `/.well-known/ucp`. It supports REST, A2A, embedded checkout and [MCP on compatible versions](https://github.com/shopware/agentic-commerce/blob/1.6.0/docs/shopware-version-differences.md). The [protocol version](https://github.com/shopware/agentic-commerce/blob/1.6.0/src/Ucp/UcpProtocol.php) is fixed per release. The profile states what a particular store enables. [Identity linking and tokenization](https://github.com/shopware/agentic-commerce/blob/1.6.0/src/Ucp/Capability/UcpExtensionAvailability.php) depend on registered adapters. The [bundled offline handler](https://github.com/shopware/agentic-commerce/blob/1.6.0/src/Ucp/Payment/ShopwareOfflinePaymentHandler.php) does not tokenize payment instruments.",
);
emit("### MCP access and checkout limits");

emit(
  "- [Saleor MCP](https://github.com/saleor/saleor-mcp) exposes read-only data. [Vendure MCP](https://docs.vendure.io/current/framework/mcp-server/quick-start) separates admin permissions from shopper actions, including orders.",
  "- **Shopware** ships [Admin MCP](https://github.com/shopware/shopware/blob/v6.7.11.0/src/Core/Framework/Mcp/Controller/McpServerController.php) at `/api/_mcp` and [Store API MCP](https://github.com/shopware/shopware/blob/v6.7.12.0/src/Core/Framework/Mcp/Controller/StoreApiMcpServerController.php) at `/store-api/_mcp`. Both are experimental in 6.7. [Merchant Tools](https://github.com/shopware/SwagMcpMerchantTools) adds workflows such as bestseller reports.",
  "- **WebMCP** for Shopware includes a [research plugin](https://github.com/agentic-commerce-lab/webmcp-plugin) for catalog and cart operations and an [independent plugin](https://github.com/R4ven/shopware-webmcp) that generates browser tools from the Store API schema. The [ACP integration](https://github.com/sthamann/ACP-shopware) is an independent plugin by this directory’s maintainer targeting the September 2025 API.",
  "- **WooCommerce** registers admin abilities. The [MCP Adapter or WordPress.com](https://github.com/woocommerce/woocommerce/blob/trunk/docs/features/mcp/README.md) connects them to a client. Its [AI shopping flow](https://woocommerce.com/document/woocommerce-ai/agentic-commerce/) lets the shopper finish checkout in the store.",
  "- The xpay integrations for Magento, PrestaShop and Saleor hand payment to the storefront. A checkout URL alone is insufficient evidence that an agent can settle payment.",
  "- [Saleor’s ACP beta](https://saleor.io/blog/instant-checkout) documents a feed separately from the third-party ACP integration above. [Sylius MCP](https://github.com/Sylius/McpServerPlugin) hands the shopper a checkout URL. Neither fact proves autonomous payment.",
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
        "Queue work for a worker",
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
  "Approvals require review by someone at the buying company. [WooCommerce merchant approval](https://woocommerce.com/products/order-approval-for-woocommerce/) covers the seller’s review. [Saleor’s B2B overview](https://saleor.io/solutions/b2b-commerce) outlines possible workflows without specifying an implementation for these four criteria.",
);
emit(
  "Group pricing is marked separately from negotiated account prices. Shopware core can match a [customer group](https://github.com/shopware/shopware/blob/v6.7.17.1/src/Core/Checkout/Customer/Rule/CustomerGroupRule.php). Its dedicated [customer-specific pricing](https://docs.shopware.com/en/shopware-6/features/shopware-beyond/customer-specific-pricing/) requires Beyond.",
);
section("scale", "04 · Scalability");
grid(["Async jobs", "Cache", "External search", "Job infrastructure"], scale);
emit(
  "PrestaShop [retired its webcron service](https://cron.prestashop.com/) in December 2025. Host cron schedules tasks at intervals. A separate worker can process a backlog while the shop serves requests. External search can move queries off the transactional database. Each introduces its own operating cost.",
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
  "The GitHub refresh is scheduled for Mondays. The selected branch includes merges and automation. Repositories that squash changes, mirror other systems or publish in batches can look less busy. “GitHub release” means the release GitHub marks as latest, which may be older than a tag or include preview code.",
);
section("company", "06 · Company and analyst coverage");
grid(["Steward", "Core license", "Gartner 2026", "Commercial offer"], company);
emit(
  "¹ **Scope matters.** The [Gartner® Magic Quadrant™ for Digital Commerce Platforms](https://www.gartner.com/en/documents/8518677) dated October 19, 2026 covers vendors. The [public position summary](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026) describes Adobe as a Leader. Magento Open Source has no separate placement. “Not listed” means absent from the 14 placements in that summary. It is not a negative assessment or a statement about honorable mentions.",
);
emit(
  "The steward column names the project team or sponsor. License labels describe the public core. Check [Medusa’s enterprise exclusions](https://github.com/medusajs/medusa/blob/HEAD/LICENSE), [Vendure’s dual license](https://github.com/vendurehq/vendure/blob/HEAD/LICENSE.md) and [PrestaShop’s module terms](https://github.com/PrestaShop/PrestaShop/blob/HEAD/LICENSE.md) when evaluating an edition.",
);
section("community", "07 · Community");
emit(
  "**Public participation** · Unique accounts that opened an issue or pull request in each 90-day period. Previous " +
    windows.previous.join(" to ") +
    ". Current " +
    windows.current.join(" to ") +
    " UTC. Change compares the number of active authors. Click through for the underlying GitHub searches.",
);
grid(
  ["Previous 90d", "Current 90d · change", "PR authors · 90d", "Community"],
  community,
);
graphic(
  "community",
  communityChart(),
  "Current issue and pull request authors split by participation in the previous 90 days",
);
emit(
  "We page through both histories, deduplicate user IDs within each period and exclude GitHub Bot actors and unavailable authors. Staff and automation using regular user accounts can appear. Reviewers, commenters and contributors outside the tracked repository are outside this measure. A zero baseline has no percentage growth.",
);
emit(
  "### Community membership",
  "Public accounts can overlap across channels. A registration does not establish recent activity. Discord provides approximate server counts. Each row uses its own baseline.",
);
table(
  ["Project · channel", "Earlier count", "Latest observation", "Change"],
  membershipRows(),
);
emit(
  "The [weekly channel history](data/channels.json) keeps dated totals. Once a channel has two snapshots, its change uses the nearest available observation at least 90 days earlier, or the earliest snapshot for a shorter series. Historical vendor milestones are labeled separately. A missing channel count means no reliable total was available. A dash means no comparable baseline.",
);
section("ecosystem", "08 · Ecosystem");
grid(["Language", "Framework", "Catalog", "Extension model"], ecosystem);
emit(
  "The catalog link opens the relevant extension directory. The last column links to the mechanism developers use to extend the store. A catalog may include commercial modules or hosted services.",
);
section("partners", "09 · Partner agencies");
grid(["Partner directory", "Example agency"], partners);
emit(
  "Shopware reports [1,200+ certified partner agencies](https://www.shopware.com/en/migration/to-shopware/). Its [2025 review](https://www.shopware.com/en/news/recap-2025/) counts 1,600 agency and technology partners together. The public finder shows a subset. These examples illustrate where to find implementation help. Directory inclusion does not establish project fit. Adobe’s network covers commercial products too. For Spree the linked network announcement is historical.",
);
section("integrations", "10 · Integrations");
grid(["API example", "Stripe", "PayPal", "Webhooks"], integrations);
emit(
  "Each API cell shows one integration surface. The webhook column requires outbound delivery to an external URL. A connector limited to its own service or one event is marked ‡. In-process events alone do not qualify. Payment providers still require merchant accounts, region checks and credentials. Saleor [deprecated its built-in Stripe plugin](https://docs.saleor.io/developer/app-store/legacy-plugins/stripe) in favor of its app.",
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
const orderedShots = [...shots].sort(
  (a, b) =>
    Number(ids.includes(b.id)) - Number(ids.includes(a.id)) ||
    catalog[a.id].name.localeCompare(catalog[b.id].name, "en"),
);
for (let j = 0; j < orderedShots.length; j += 2) {
  const pair = orderedShots.slice(j, j + 2);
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
section("directory", "12 · Project directory");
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
    .join(" &nbsp; · &nbsp; ") +
    " &nbsp; · &nbsp; [Source available](#source-available)",
);
emit(
  "Dates show GitHub repository creation and the latest default-branch commit in UTC. The label describes this repository only. It can miss work in other branches or successor projects and includes automated commits.",
);
emit(
  "**Active** · last commit within 30 days and at least 12 commits in 90 days. **Dead** · archived or no commit for 365 days. **Slow** · all other repositories. These editorial thresholds measure recent public activity. A stable release can still be supported elsewhere.",
);
for (const lang of langs) {
  emit('<a id="lang-' + slug(lang) + '"></a>', "", "### " + lang);
  directoryTable(directory.filter((p) => p.lang === lang));
}
function directoryTable(projects) {
  table(
    [
      "Project",
      "What it provides",
      "License",
      "Created",
      "Last commit",
      "90d commits",
      "Status",
    ],
    [...projects]
      .sort((a, b) => a.name.localeCompare(b.name, "en"))
      .map((p) => [
        '<img src="' +
          p.stats.avatar.replaceAll("&", "&amp;") +
          '" width="18" height="18" alt=""> ' +
          project(p.id),
        "**" + p.type + "** · " + p.framework + " · " + p.description,
        link(p.license, licenseUrl(p), p.note) +
          (p.sourceAvailable
            ? " · **[Source available](#source-available)**"
            : ""),
        link(
          p.stats.createdAt.slice(0, 10),
          "https://api.github.com/repos/" + p.repo,
        ),
        link(
          p.stats.lastCommit.slice(0, 10),
          p.url + "/commit/" + p.stats.revision,
        ),
        link(
          p.stats.quarter,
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
            " in 30 days",
        ),
        "**" + activityStatus(p.stats) + "**",
      ]),
  );
}
emit('<a id="source-available"></a>', "", "### Source-available licenses");

emit(
  "[Veyndo](#lang-rust) is listed under Rust. Its [license guide](https://github.com/veyndo/veyndo/blob/main/docs/licensing.md) allows running your own store. Offering a hosted commerce platform to other merchants requires a separate license. The [project status](https://github.com/veyndo/veyndo/blob/main/docs/status.md) lists outstanding release checks. The scorecards describe the public code.",
);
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
  "Each result records one documented implementation path. A separate storefront counts as an add-on. A limited checkout entry may only hand the buyer a URL. An unmarked entry carries no stability guarantee. A link can point to source code, a vendor document, a module listing or a working example. No independent production certification is implied. Project repositories may contain multiple editions. An unverified cell never counts as a rejection.",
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
