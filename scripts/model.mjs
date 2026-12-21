import data from "../data/scorecard.json" with { type: "json" };
import stats from "../data/github.json" with { type: "json" };
import projects from "../data/projects.json" with { type: "json" };
export const root = "https://github.com/sthamann/awesome-open-commerce";
export const asOf = stats.asOf;
export const reviewed = data.reviewed;
export const ids = [...data.platforms];
export const counted = new Intl.NumberFormat("en-US");
export const date = (v) =>
  new Date(v).toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
export const directory = projects.map((p) => ({
  ...p,
  stats: stats.repos[p.id],
  url: "https://github.com/" + p.repo,
}));
export const catalog = Object.fromEntries(directory.map((p) => [p.id, p]));
ids.sort((a, b) => catalog[a].name.localeCompare(catalog[b].name, "en"));
export const openProjects = directory.filter((p) => !p.sourceAvailable);
export const restrictedProjects = directory.filter((p) => p.sourceAvailable);
export const labels = {
  core: "Built-in",
  extension: "Add-on",
  commercial: "Commercial",
  preview: "Example / custom",
  unknown: "Unverified",
  value: "Details",
};
export const definitions = {
  core: "Included in the public platform or its default starter. Some capabilities still need configuration, infrastructure or an external account.",
  extension:
    "A separately installed module, app or connector. It may be third-party or paid. Check the linked project for compatibility.",
  commercial:
    "The documented route uses a commercial edition, hosted service or plan outside the public core.",
  preview:
    "A prototype, guide or custom implementation. A separately documented beta can also ship in core or as an add-on.",
  unknown:
    "No sufficiently specific evidence was recorded for this criterion. This does not imply the feature is missing.",
};
export const licenseUrl = (p) =>
  p.url + "/blob/" + p.stats.revision + "/" + p.licenseFile;
function metric(k, p) {
  const s = p.stats;
  const v = s[k];
  const repo = p.url;
  const commits = repo + "/commits/" + s.revision;
  const detail = (value, note, source = repo) => ({
    status: "value",
    value,
    note,
    source,
  });
  switch (k) {
    case "lastCommit":
      return detail(
        date(v),
        "The latest commit on " +
          s.branch +
          " as of the snapshot. Includes work by automation.",
        repo + "/commit/" + s.revision,
      );
    case "month":
    case "quarter": {
      const days = k === "month" ? 30 : 90;
      return detail(
        counted.format(v),
        v +
          " commits on " +
          s.branch +
          " in the " +
          days +
          " days ending " +
          date(asOf) +
          ". Includes merges, bot commits and documentation. These counts measure repository activity.",
        commits +
          "?since=" +
          new Date(Date.parse(asOf) - days * 86400000).toISOString() +
          "&until=" +
          asOf,
      );
    }
    case "previous":
    case "participants":
    case "prAuthors": {
      const prior = k === "previous";
      const dates = prior ? windows.previous : windows.current;
      const filter =
        (k === "prAuthors" ? "is:pr " : "") + "created:" + dates.join("..");
      return detail(
        counted.format(v) +
          (k === "participants" ? " (" + change(v, s.previous) + ")" : ""),
        (k === "prAuthors" ? "Pull request" : "Issue or pull request") +
          " authors, " +
          dates.join(" to ") +
          " UTC. Accounts counted once. " +
          (k === "participants"
            ? s.returning + " also participated in the preceding period."
            : ""),
        repo + "/issues?q=" + encodeURIComponent(filter),
      );
    }
    case "release":
    case "published":
      return s.release
        ? detail(
            k === "release" ? s.release.tagName : date(s.release.publishedAt),
            "GitHub marked " +
              s.release.tagName +
              " as latest, published " +
              date(s.release.publishedAt) +
              ". This can differ from the latest stable package. Verify the release channel.",
            s.release.url,
          )
        : detail(
            "No GitHub release",
            "No latest GitHub release was returned. Check tags or the project package registry.",
            repo + "/releases",
          );
    case "license":
      return detail(
        p.license,
        p.note ||
          "Check the license file for the exact terms of the public code.",
        licenseUrl(p),
      );
    case "framework":
    case "lang":
      return detail(p[k], p.description);
    default:
      throw Error("Unknown metric " + k);
  }
}
const iso = (d) =>
  new Date(Date.parse(asOf.slice(0, 10)) - d * 86400000)
    .toISOString()
    .slice(0, 10);
export const windows = {
  previous: [iso(180), iso(91)],
  current: [iso(90), iso(1)],
};
export function change(now, before) {
  if (!before) return now ? "no baseline" : "0 → 0";
  const pct = (100 * (now - before)) / before;
  return (pct > 0 ? "+" : "") + pct.toFixed(1) + "%";
}
export function activityStatus(stats, at = asOf) {
  const days = (Date.parse(at) - Date.parse(stats.lastCommit)) / 86400000;
  if (stats.archived || days >= 365) return "Dead";
  return days <= 30 && stats.quarter >= 12 ? "Active" : "Slow";
}
export const sections = data.sections.map((s) => ({
  ...s,
  rows: s.rows.map((r, i) => ({
    ...r,
    key: s.id + "-" + i,
    cells: r.metric
      ? Object.fromEntries(ids.map((id) => [id, metric(r.metric, catalog[id])]))
      : r.cells,
  })),
}));
export const count = sections.reduce((n, s) => n + s.rows.length, 0);

// Classify only the route documented in every cell of a scenario.
export function pathsFor(rows) {
  const paths = { core: [], extension: [], commercial: [] };
  for (const id of ids) {
    const cells = rows.map((r) => r.cells[id]);
    if (cells.some((c) => !c || !Object.hasOwn(paths, c.status))) continue;
    const path = cells.some((c) => c.status === "commercial")
      ? "commercial"
      : cells.some((c) => c.status === "extension")
        ? "extension"
        : "core";
    paths[path].push({
      id,
      experimental: cells.some((c) => c.experimental),
      limited: cells.some((c) => c.limited),
    });
  }
  return paths;
}
