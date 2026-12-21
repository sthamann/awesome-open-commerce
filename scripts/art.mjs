import guide from "../data/guide.json" with { type: "json" };
import {
  ids,
  sections,
  directory,
  catalog,
  asOf,
  reviewed,
  labels,
  date,
} from "./model.mjs";
const ink = "#152038",
  sub = "#56647b",
  muted = "#e7eaf1",
  paper = "#ffffff",
  violet = "#5a4cd9";
const esc = (v) =>
  String(v)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
const t = (
  x,
  y,
  s,
  size = 16,
  weight = 400,
  color = ink,
  anchor = "start",
  extra = "",
) =>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${color}" text-anchor="${anchor}" ${extra}>${esc(s)}</text>`;
const rect = (x, y, w, h, c, r = 0) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const svg = (
  name,
  h,
  body,
) => `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="${h}" viewBox="0 0 1200 ${h}" font-family="Arial, Helvetica, sans-serif" role="img">
<title>${esc(name)}</title>
${body}
</svg>\n`;
function shape(k, x, y) {
  const start = `<g transform="translate(${x} ${y})">`;
  const symbols = {
    core: '<circle r="10.5" fill="#087f68"/>',
    extension:
      '<circle r="9.5" stroke="#584eda" stroke-width="2.2" fill="#fff"/><path d="M0 -10a10 10 0 0 0 0 20z" fill="#584eda"/>',
    commercial: '<path d="M0 -11 11 0 0 11 -11 0Z" fill="#d88412"/>',
    preview:
      '<circle r="9.2" stroke="#697991" fill="none" stroke-width="2.6" stroke-dasharray="4.25 3"/>',
    unknown:
      '<path d="M-6 0H6" stroke="#b3bdcc" stroke-linecap="round" stroke-width="3"/>',
  };
  return start + symbols[k] + "</g>";
}
const tile = (y, c1, c2, c3) =>
  `<g transform="translate(0 ${y})" stroke="#121730" stroke-width="2.5" stroke-linejoin="round"><path fill="${c3}" d="M-166 0v19L0 106V87Z"/><path fill="${c2}" d="M166 0v19L0 106V87Z"/><path fill="${c1}" d="M-166 0 0-87 166 0 0 87Z"/></g>`;
export function cover() {
  const white = "#fbfbff",
    lilac = "#b5afff",
    mint = "#59e2bc";
  let art = `<defs><pattern id="grid" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.3" fill="#474865"/></pattern><linearGradient id="bg"><stop stop-color="#131731"/><stop offset="1" stop-color="#26244d"/></linearGradient></defs>
 ${rect(0, 0, 1200, 330, "url(#bg)", 22)}
 ${rect(615, 0, 585, 330, "url(#grid)", 22)}
 <g transform="translate(54 47)"><path fill="${mint}" d="M0 9 18 0 36 9 18 18Z M0 14 18 23 36 14v7L18 30 0 21Z"/></g>
 ${t(108, 70, "THE COMMERCE DIRECTORY", 17, 700, lilac, "start", 'letter-spacing="3.3"')}
 ${t(50, 153, "Open Commerce", 77, 700, white, "start", 'letter-spacing="-3.7"')}
 ${t(54, 201, "E-commerce platforms, side by side.", 27, 400, "#d7dcf3")}
 ${rect(55, 238, 551, 1, "#434768")}
 ${t(55, 282, directory.length + " projects", 22, 700, white)}${t(198, 282, "/", 22, 400, "#7c80a7")}${t(231, 282, ids.length + " platforms", 22, 700, white)}${t(407, 282, "/", 22, 400, "#7c80a7")}${t(440, 282, guide.chapters.flatMap((s) => s.rows).length + " criteria", 22, 700, white)}
 <g transform="translate(920 164)">
 <path d="M-267 30 -202-4 -253-32 -184-68 M195 52 260 19 200-13 258-43 M-190 100 -143 75 M130-87 192-119" stroke="#837ae1" stroke-width="2" stroke-dasharray="5 6" fill="none"/>
 ${tile(42, "#6655e8", "#4635a0", "#8272ff")}${tile(8, "#a69bfc", "#685bd6", "#c3bcff")}${tile(-26, "#eeeefe", "#b5b4dd", "#fefeff")}
 <g stroke="#191d39" stroke-width="2.7" stroke-linejoin="round">
 <path d="M-89 -38 12-91 98-46 -3 8Z" fill="#22264b"/>
 <path d="M-87-25 12 27V-49L-87-101Z" fill="#f3f5ff"/>
 <path d="M12 27 93-15V-91L12-49Z" fill="#908aea"/>
 <path d="M-87-101 -6-143 93-91 12-49Z" fill="#c6c2ff"/>
 <path d="M-76-28 -49-14V-55L-76-69Z" fill="#323667"/>
 <path d="M-36-17 1 2V-32L-36-51Z" fill="#92d7ed"/>
 <path d="M31-46 76-69V-34L31-11Z" fill="#333561"/>
 <path d="M-87-101 -109-81 -10-29 12-49Z" fill="#69e1bd"/>
 <path d="M-109-81v10q10 16 20 10 10 16 20 10 10 16 20 11 10 16 20 10 10 16 19 10v-9Z" fill="#4fcba6"/>
 ${[1, 3].map((i) => `<path d="M${-87 + i * 19.8} ${-101 + i * 10.4}l-22 20v10q10 16 20 10v-10l22-20Z" fill="#fcfffa"/>`).join("")}
 <path d="M-45-100 -6-120 51-90 12-70Z" fill="#f8f9ff"/>
 <path d="M-152-70v-28l-28-15-28 15v28l28 15Z" fill="${mint}"/><path d="M-152-98 -180-83 -208-98M-180-83v28" fill="none"/>
 <path d="M156-63 203-88v48l-47 25Z" fill="#ffd18c"/><path d="m168-48 9 5 15-27" fill="none" stroke-width="4"/>
 <path d="M-188 29l-34-18v38l34 18 34-18V11Z" fill="#aa9bff"/><path d="M-222 11l34-18 34 18-34 18Z" fill="#ddd9ff"/><path d="M-188 29v38" fill="none"/>
 </g></g>`;
  return svg("Open Commerce · A commerce platform directory", 330, art);
}
export function matrix(title, parts) {
  const x0 = 365,
    w = 785 / ids.length;
  let y = 220;
  let a =
    t(31, 49, title, 31, 700, ink, "start", 'letter-spacing="-0.8"') +
    t(1166, 47, date(reviewed), 17, 500, sub, "end");
  a += rect(24, 73, 1152, 131, "#f3f5fc", 12);
  a += t(
    46,
    111,
    "IMPLEMENTATION",
    14,
    700,
    sub,
    "start",
    'letter-spacing="2"',
  );
  ["core", "extension", "commercial", "preview", "unknown"].forEach((k, i) => {
    const x = [55, 151, 255, 55, 255][i],
      cy = i < 3 ? 140 : 175;
    a += shape(k, x, cy) + t(x + 18, cy + 6, labels[k], 16, 500);
  });
  const experimental = parts.some(([, rows]) =>
    rows.some((r) => ids.some((id) => r.cells[id]?.experimental)),
  );
  const limited = parts.some(([, rows]) =>
    rows.some((r) => ids.some((id) => r.cells[id]?.limited)),
  );
  if (experimental) a += t(210, 111, "† Preview", 14, 600, sub);
  if (limited) a += t(288, 111, "‡ Limited", 14, 600, sub);
  ids.forEach((id, i) => {
    const x = x0 + w * (i + 0.5);
    a += t(
      0,
      0,
      catalog[id].name,
      17,
      600,
      ink,
      "start",
      `transform="translate(${x - 12} 187) rotate(-60)"`,
    );
  });
  for (const [name, rows] of parts) {
    a +=
      t(
        33,
        y + 25,
        name.toUpperCase(),
        15,
        700,
        violet,
        "start",
        'letter-spacing="2"',
      ) + rect(30, y + 39, 1140, 1.8, "#abb1ce");
    y += 41;
    for (const [n, r] of rows.entries()) {
      if (n % 2 === 1) a += rect(30, y, 1140, 59, "#f7f8fc");
      a +=
        t(42, y + 25, r.name, 18, 700) +
        t(42, y + 46, r.caption || r.description, 14, 400, sub);
      ids.forEach((id, i) => {
        a += shape(
          r.cells[id]?.status || "unknown",
          x0 + w * (i + 0.5),
          y + 29,
        );
        const cell = r.cells[id];
        const flags =
          (cell?.experimental ? "†" : "") + (cell?.limited ? "‡" : "");
        if (flags) a += t(x0 + w * (i + 0.5) + 13, y + 23, flags, 16, 700, ink);
      });
      y += 59;
    }
    y += 6;
  }
  return svg(title, y + 18, rect(0, 0, 1200, y + 18, paper, 20) + a);
}
export function activityChart() {
  const projects = ids
    .map((k) => catalog[k])
    .sort((a, b) => b.stats.quarter - a.stats.quarter);
  const max = Math.max(1, ...projects.map((p) => p.stats.quarter));
  const h = 161 + projects.length * 42;
  let a =
    rect(0, 0, 1200, h, "#f4f6fb", 18) +
    t(34, 50, "Public development activity", 30, 700, ink) +
    t(1162, 49, date(asOf) + "  ·  UTC", 17, 500, sub, "end");
  a +=
    rect(35, 78, 15, 15, violet, 3) +
    t(60, 91, "Most recent 30 days", 17, 500) +
    rect(270, 78, 15, 15, "#bebaea", 3) +
    t(294, 91, "Previous 60 days", 17, 500);
  a +=
    t(1020, 91, "30 DAYS", 14, 700, sub, "end") +
    t(1155, 91, "90 DAYS", 14, 700, sub, "end");
  projects.forEach((p, i) => {
    const y = 122 + i * 42,
      s = p.stats;
    a +=
      t(35, y + 19, p.name, 18, 600) +
      rect(209, y, 701, 23, "#e6e9f2", 5) +
      rect(209, y, (701 * s.quarter) / max, 23, "#bebaea", 5) +
      rect(209, y, (701 * s.month) / max, 23, violet, 5);
    a +=
      t(1020, y + 19, s.month, 19, 600, violet, "end") +
      t(1155, y + 19, s.quarter, 19, 700, ink, "end");
  });
  return svg("Commits to the default branch by time window", h, a);
}

function frame(title, subtitle, h, body) {
  return svg(
    title,
    h,
    rect(0, 0, 1200, h, paper, 18) +
      t(36, 47, title, 30, 700, ink) +
      t(36, 82, subtitle, 18, 400, sub) +
      body,
  );
}
export function adoption(reports) {
  const keys = ids.filter((k) => reports[k]?.[0].endsWith("Dec 11 2026"));
  const authors = (k) => catalog[k].stats.participants;
  const stores = (k) => parseInt(reports[k][0].replaceAll(",", ""));
  let body =
    t(280, 133, "90d authors · snapshot " + date(asOf), 19, 700, violet) +
    t(725, 133, "Live stores · 11 Dec 2026", 19, 700, "#087f68");
  for (const [i, k] of keys.entries()) {
    const y = 165 + i * 56;
    body += t(36, y + 17, catalog[k].name, 20, 600, ink);
    for (const [x, measure, color] of [
      [280, authors, violet],
      [725, stores, "#087f68"],
    ]) {
      const w = (308 * measure(k)) / Math.max(1, ...keys.map(measure));
      body +=
        rect(x, y, 308, 20, "#eff2f8", 4) +
        rect(x, y, w, 20, color, Math.min(w / 2, 4)) +
        t(
          x + 425,
          y + 17,
          measure(k).toLocaleString("en-US"),
          18,
          600,
          ink,
          "end",
        );
    }
  }
  return frame(
    "Community participation and storefront adoption",
    "Each column has its own linear scale. Store Leads estimates can include multiple stores per merchant.",
    165 + 56 * keys.length,
    body,
  );
}
export function depth(eco) {
  let body = "";
  const keys = ids.filter((k) => eco[7].links[k]);
  for (const [i, k] of keys.entries()) {
    const a = eco[6].links[k][0],
      b = eco[7].links[k][0],
      parse = (s) => parseInt(s.replaceAll(",", ""));
    const y = 118 + i * 73;
    body +=
      t(36, y + 19, catalog[k].name, 20, 600, ink) +
      rect(221, y, 570, 25, muted, 6) +
      rect(221, y, (570 * parse(b)) / parse(a), 25, "#087f68", 6) +
      t(819, y + 18, b + " of " + a, 17, 600, ink);
  }
  return frame(
    "Declared version compatibility",
    "Share of each catalog tagged for the indicated version on 21 Dec 2026. Check release history separately.",
    120 + keys.length * 73,
    body,
  );
}
export function timeline(links) {
  let body = "";
  const sorted = [...ids].sort((a, b) =>
    links[a][0].localeCompare(links[b][0]),
  );
  const x = (year) => 226 + 43 * (year - 2008);
  for (let yr = 2008; yr <= 2026; yr += 3)
    body +=
      rect(x(yr), 127, 1, 411, muted) +
      t(x(yr), 116, yr, 15, 500, sub, "middle");
  sorted.forEach((k, i) => {
    const y = 145 + 34 * i,
      d = links[k][0],
      xx = x(+d.slice(0, 4) + (+d.slice(5, 7) - 1) / 12);
    body +=
      t(36, y + 6, catalog[k].name, 18, 600, ink) +
      rect(226, y - 2, xx - 226, 4, "#dbd6ff", 2) +
      '<circle cx="' +
      xx +
      '" cy="' +
      y +
      '" r="7" fill="' +
      violet +
      '"/>' +
      t(1160, y + 6, d, 17, 500, ink, "end");
  });
  return frame(
    "When each GitHub repository was created",
    "Dates refer to the current repository. Product history and previous generations may go back further.",
    556,
    body,
  );
}
export function complexMap(chapters, cell) {
  const rows = chapters.flatMap((s) => s.rows);
  const cols = [
    "Multiple channels",
    "Multiple stock locations",
    "Company accounts",
    "Negotiated quotes",
    "Order approvals",
    "Buyer-specific pricing",
    "Workflow orchestration",
    "Inventory reservations",
  ].map((n) => rows.find((r) => r.name === n));
  const captions = [
    "Channels",
    "Locations",
    "Accounts",
    "Quotes",
    "Approvals",
    "Pricing",
    "Workflows",
    "Reserves",
  ];
  let body = "";
  cols.forEach((r, j) => {
    const x = 251 + 120 * j;
    body += t(x, 125, captions[j], 17, 600, ink, "middle");
    ids.forEach((k, i) => {
      const y = 158 + 35 * i,
        c = cell(r, k);
      if (!j)
        body +=
          rect(22, y - 20, 1156, 34, i % 2 ? "#f4f6fb" : paper) +
          t(36, y + 5, catalog[k].name, 17, 600, ink);
      const kind = sections.flatMap((s) => s.rows)[r.base]?.cells[k]?.status;
      const label =
        {
          core: "Core",
          extension: "Add-on",
          commercial: "Paid",
          preview: "Lab",
        }[kind] ||
        c?.[0] ||
        "—";
      body += t(
        x,
        y + 5,
        label + (c?.[0].endsWith("‡") ? "‡" : ""),
        16,
        600,
        !c
          ? "#8891a2"
          : kind === "commercial"
            ? "#995006"
            : kind === "core"
              ? "#087f68"
              : violet,
        "middle",
      );
    });
  });
  return frame(
    "Complex commerce · selected evidence",
    "File and Docs identify implementation leads. A dash means unverified. ‡ marks limited scope. See the linked chapters for details.",
    581,
    body,
  );
}

export function communityChart() {
  const top = Math.max(1, ...ids.map((k) => catalog[k].stats.participants));
  let body =
    rect(240, 110, 16, 16, violet, 3) +
    t(267, 124, "Also active in previous 90 days", 17, 500, ink) +
    rect(590, 110, 16, 16, "#83dfca", 3) +
    t(617, 124, "Active only in current window", 17, 500, ink) +
    t(1155, 124, "Total", 17, 600, ink, "end");
  ids.forEach((k, i) => {
    const y = 151 + i * 34,
      { returning, participants } = catalog[k].stats;
    const scale = 815 / top;
    body +=
      t(35, y + 16, catalog[k].name, 18, 600, ink) +
      rect(240, y, 815, 20, muted, 3) +
      rect(240, y, returning * scale, 20, violet) +
      rect(
        240 + returning * scale,
        y,
        (participants - returning) * scale,
        20,
        "#83dfca",
      ) +
      t(1155, y + 16, participants, 17, 600, ink, "end");
  });
  return frame(
    "Who contributed in the last 90 days?",
    "Distinct issue and pull request authors through " +
      date(new Date(Date.parse(asOf) - 86400000)) +
      " UTC. Returning authors appear in both 90-day windows.",
    576,
    body,
  );
}
