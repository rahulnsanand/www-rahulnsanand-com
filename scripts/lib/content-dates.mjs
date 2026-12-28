import { execFileSync } from "node:child_process";

function git(args) {
  return execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], timeout: 60_000 }).trim();
}

function isShallow() {
  return git(["rev-parse", "--is-shallow-repository"]) === "true";
}

let historyAvailable;

function hasFullHistory() {
  if (historyAvailable !== undefined) return historyAvailable;

  try {
    if (isShallow() && (process.env.WORKERS_CI || process.env.CF_PAGES || process.env.CI)) {
      git(["fetch", "--unshallow", "--quiet"]);
    }
    historyAvailable = !isShallow();
  } catch {
    historyAvailable = false;
  }

  if (!historyAvailable) {
    console.warn("Full git history is unavailable: page modification dates are omitted.");
  }

  return historyAvailable;
}

export function lastCommitDate(...files) {
  if (!hasFullHistory()) return null;

  const value = git(["log", "-1", "--format=%cI", "--", ...files]);
  return value ? new Date(value) : null;
}

export function postModifiedDate(file, publishDate) {
  const published = new Date(`${publishDate}T00:00:00.000Z`);
  const committed = lastCommitDate(file);
  return committed && committed > published ? committed : published;
}
