import { readFileSync, writeFileSync, renameSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";
const projects = JSON.parse(readFileSync("data/projects.json", "utf8"));
const asOf = new Date().toISOString();
const since = (days) =>
  new Date(Date.parse(asOf) - days * 86400000).toISOString();
const repos = {};
const selection = `nameWithOwner isArchived createdAt forkCount
owner{avatarUrl(size:96)}
latestRelease{tagName url publishedAt}
defaultBranchRef{name target{ ... on Commit {
 oid committedDate month:history(since:"${since(30)}",until:"${asOf}"){totalCount}
 quarter:history(since:"${since(90)}",until:"${asOf}"){totalCount}
}}}
`;
async function query(q) {
  for (let attempt = 1; ; attempt++) {
    try {
      const result = JSON.parse(
        execFileSync("gh", ["api", "graphql", "--input", "-"], {
          input: JSON.stringify({ query: q }),
          encoding: "utf8",
          maxBuffer: 10e6,
        }),
      );
      if (result.errors) throw Error(JSON.stringify(result.errors));
      return result.data;
    } catch (e) {
      if (attempt >= 3) throw e;
      await delay(attempt * 2200);
    }
  }
}
for (let i = 0; i < projects.length; i += 6) {
  const group = projects.slice(i, i + 6);
  const fields = group.map(({ repo }, i) => {
    if (!/^[a-z0-9._-]+\/[a-z0-9._-]+$/i.test(repo)) throw Error(repo);
    const [owner, name] = repo.split("/");
    return `p${i}:repository(owner:"${owner}",name:"${name}"){${selection}}`;
  });
  const data = await query("{" + fields.join("\n") + "}");
  for (const [j, { id, repo }] of group.entries()) {
    const entry = data["p" + j];
    if (entry.nameWithOwner.toLowerCase() !== repo.toLowerCase())
      throw Error("Review renamed repository: " + repo);
    const branch = entry.defaultBranchRef;
    const head = branch.target;
    repos[id] = {
      createdAt: entry.createdAt,
      forks: entry.forkCount,
      avatar: entry.owner.avatarUrl,
      archived: entry.isArchived,
      branch: branch.name,
      revision: head.oid,
      lastCommit: head.committedDate,
      month: head.month.totalCount,
      quarter: head.quarter.totalCount,
      release: entry.latestRelease,
    };
    console.log(id, head.month.totalCount, head.quarter.totalCount);
  }
}
const platforms = JSON.parse(
  readFileSync("data/scorecard.json", "utf8"),
).platforms;
const end = Date.parse(asOf.slice(0, 10) + "T00:00:00Z");
const day = 86400000;
for (const id of platforms) {
  const [owner, name] = projects.find((p) => p.id === id).repo.split("/");
  const periods = [new Set(), new Set()];
  const prAuthors = new Set();
  for (const kind of ["issues", "pullRequests"]) {
    let cursor = null;
    for (;;) {
      const { repository } = await query(
        `{repository(owner:"${owner}",name:"${name}"){${kind}(first:100,after:${JSON.stringify(cursor)},orderBy:{field:CREATED_AT,direction:DESC}){nodes{createdAt author{... on User{id}}} pageInfo{endCursor hasNextPage}}}}`,
      );
      const page = repository[kind];
      for (const item of page.nodes) {
        const age = end - Date.parse(item.createdAt);
        if (age <= 0 || age > 180 * day || !item.author?.id) continue;
        const period = age <= 90 * day ? 0 : 1;
        periods[period].add(item.author.id);
        if (!period && kind === "pullRequests") prAuthors.add(item.author.id);
      }
      if (
        !page.pageInfo.hasNextPage ||
        Date.parse(page.nodes.at(-1).createdAt) < end - 180 * day
      )
        break;
      if (!page.pageInfo.endCursor || cursor === page.pageInfo.endCursor)
        throw Error("Pagination stalled for " + id);
      cursor = page.pageInfo.endCursor;
    }
  }
  const [current, previous] = periods;
  Object.assign(repos[id], {
    participants: current.size,
    previous: previous.size,
    returning: [...current].filter((a) => previous.has(a)).length,
    prAuthors: prAuthors.size,
  });
  console.log(id, previous.size, "->", current.size);
}
writeFileSync(
  "data/github.tmp",
  JSON.stringify({ asOf, repos }, null, 2) + "\n",
);
renameSync("data/github.tmp", "data/github.json");
