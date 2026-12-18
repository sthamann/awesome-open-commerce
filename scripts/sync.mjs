import { readFileSync, writeFileSync, renameSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";
const projects = JSON.parse(readFileSync("data/projects.json", "utf8"));
const asOf = new Date().toISOString();
const since = (days) =>
  new Date(Date.parse(asOf) - days * 86400000).toISOString();
const repos = {};
const selection = `nameWithOwner isArchived stargazerCount forkCount
owner{avatarUrl(size:96)}
latestRelease{tagName url publishedAt}
defaultBranchRef{name target{ ... on Commit {
 oid committedDate month:history(since:"${since(30)}",until:"${asOf}"){totalCount}
 quarter:history(since:"${since(90)}",until:"${asOf}"){totalCount}
}}}
pullRequests(states:MERGED,first:100,orderBy:{field:UPDATED_AT,direction:DESC}){
 nodes{mergedAt author{__typename login}}
}`;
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
    const sample = entry.pullRequests.nodes;
    const authors = sample.filter(
      (p) =>
        p.author?.__typename === "User" &&
        p.mergedAt >= since(90) &&
        p.mergedAt <= asOf,
    );
    repos[id] = {
      stars: entry.stargazerCount,
      forks: entry.forkCount,
      avatar: entry.owner.avatarUrl,
      archived: entry.isArchived,
      branch: branch.name,
      revision: head.oid,
      lastCommit: head.committedDate,
      month: head.month.totalCount,
      quarter: head.quarter.totalCount,
      release: entry.latestRelease,
      prAuthors: new Set(authors.map((p) => p.author.login)).size,
      sampleSize: sample.length,
    };
    console.log(id, head.month.totalCount, head.quarter.totalCount);
  }
}
writeFileSync(
  "data/github.tmp",
  JSON.stringify({ asOf, repos }, null, 2) + "\n",
);
renameSync("data/github.tmp", "data/github.json");
