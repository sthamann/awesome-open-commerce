import { readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import github from "../data/github.json" with { type: "json" };
const path = "data/channels.json";
const channels = JSON.parse(readFileSync(path, "utf8"));
const day = github.asOf.slice(0, 10);
for (const channel of channels) {
  try {
    const result = JSON.parse(
      execFileSync("curl", ["-fsSL", "--max-time", "15", channel.url], {
        encoding: "utf8",
        maxBuffer: 3000000,
      }),
    );
    const stats = result.about?.stats;
    if (channel.guild && channel.guild !== result.guild?.name)
      throw Error("Unexpected Discord server");
    const data = channel.guild
      ? { members: result.approximate_member_count }
      : {
          members: stats.users_count,
          active: stats.active_users_30_days,
          signups: stats.users_30_days,
        };
    if (
      !Object.values(data).every((v) => Number.isSafeInteger(v) && v >= 0) ||
      !data.members
    )
      throw Error("Invalid counts");
    channel.samples[day] = data;
    console.log(channel.id, day, data);
  } catch (e) {
    console.warn(
      "Keeping dated figures for " + channel.id,
      e.message.slice(0, 160),
    );
  }
}
writeFileSync(path, JSON.stringify(channels, null, 2) + "\n");
