import channels from "../data/channels.json" with { type: "json" };
import { catalog, change, counted } from "./model.mjs";

const recap = "https://www.shopware.com/en/news/recap-2025/";
const baselines = {
  shopware: [1610, recap, "2025 recap"],
  vendure: [2400, "https://vendure.io/blog/year-in-review-2025", "Dec 2025"],
};
const cite = (label, url) => "[" + label + "](" + url + ")";
export function membershipRows() {
  const rows = [
    [
      "Oro · ecosystem",
      "—",
      cite(
        "40,000+ community developers · vendor estimate",
        "https://oroinc.com/b2b-ecommerce/open-source/",
      ),
      "—",
    ],
    [
      "PrestaShop · ecosystem",
      "—",
      cite(
        "1,000,000 members · vendor estimate",
        "https://prestashop.com/prestashop-vs-opencart/",
      ),
      "—",
    ],
    [
      "Shopware · Community Hub",
      cite("3,850 · 2025 recap", recap),
      cite(
        "6,600+ members · 700+ contributors · Dec 2026",
        "https://hub.shopware.com/",
      ),
      "At least +71% since recap",
    ],
    [
      "Sylius · Slack",
      cite(
        "7,000 · Mar 2025",
        "https://sylius.com/blog/month-of-sylius-march-2025/",
      ),
      cite("7,500+ · Dec 2026", "https://sylius.com/slack/"),
      "≈ +7% between milestones",
    ],
    [
      "WooCommerce · Slack",
      "—",
      cite(
        "Thousands · Jan 2025, no exact total",
        "https://developer.woocommerce.com/2025/01/24/reorganizing-slack/",
      ),
      "—",
    ],
  ];
  for (const { id, url, guild, samples } of channels) {
    const dates = Object.keys(samples).sort();
    if (!dates.length) continue;
    const latest = dates.at(-1),
      now = samples[latest];
    const prior =
      dates.findLast(
        (d) => Date.parse(latest) - Date.parse(d) >= 90 * 86400000,
      ) ?? (dates.length > 1 ? dates[0] : null);
    const baseline = prior
      ? [samples[prior].members, "data/channels.json", prior]
      : guild && baselines[id];
    const note = guild
      ? ""
      : " · " + now.active + " active and " + now.signups + " signups in 30d";
    rows.push([
      catalog[id].name + (guild ? " · Discord" : " · forum"),
      baseline
        ? cite(counted.format(baseline[0]) + " · " + baseline[2], baseline[1])
        : "—",
      cite(counted.format(now.members) + " · " + latest, url) + note,
      baseline ? "≈ " + change(now.members, baseline[0]) : "—",
    ]);
  }
  return rows.sort((a, b) => a[0].localeCompare(b[0], "en"));
}

export function memberSummary(k) {
  const measured = channels.find((c) => c.id === k && c.guild);
  if (k === "shopware")
    return cite("6,600+ Hub · ≥71% growth", "https://hub.shopware.com/");
  if (k === "sylius") return cite("7,500+ Slack", "https://sylius.com/slack/");
  if (!measured) return "—";
  const day = Object.keys(measured.samples).sort().at(-1);
  return day
    ? cite(
        "≈" + counted.format(measured.samples[day].members) + " Discord",
        measured.url,
      )
    : "—";
}
