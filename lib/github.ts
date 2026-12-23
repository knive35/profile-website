export interface GitHubContributions {
  total: number;
  /** Contributions per day, keyed by the day's UTC start in Unix seconds (same shape as LeetCode's calendar). */
  calendar: Record<string, number>;
}

export interface GitHubPullRequest {
  title: string;
  url: string;
  repo: string;
  timestamp: number;
}

function attr(tag: string, name: string) {
  return tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
}

/** Reads the contribution calendar from the HTML fragment GitHub shows on public profiles. */
export function parseContributions(html: string): GitHubContributions | null {
  const counts: Record<string, number> = {};
  for (const [, tag, text] of html.matchAll(/<tool-tip([^>]*)>([^<]*)<\/tool-tip>/g)) {
    const cell = attr(tag, "for");
    const count = text.trim().match(/^([\d,]+) contribution/)?.[1];
    if (cell && count) counts[cell] = Number(count.replace(/,/g, ""));
  }

  const calendar: Record<string, number> = {};
  let total = 0;
  for (const [, tag] of html.matchAll(/<td([^>]*)>/g)) {
    const date = attr(tag, "data-date");
    if (!date) continue;
    const count = counts[attr(tag, "id") ?? ""] ?? 0;
    calendar[String(Date.parse(date) / 1000)] = count;
    total += count;
  }

  return Object.keys(calendar).length > 0 ? { total, calendar } : null;
}

export async function getGitHubContributions(username: string): Promise<GitHubContributions | null> {
  try {
    const res = await fetch(`https://github.com/users/${username}/contributions`, {
      next: { revalidate: 3600 },
    });
    return res.ok ? parseContributions(await res.text()) : null;
  } catch {
    return null;
  }
}

/** The user's most recently merged public pull requests, newest first. Empty if GitHub can't be reached. */
export async function getMergedPullRequests(username: string, limit: number): Promise<GitHubPullRequest[]> {
  try {
    const query = encodeURIComponent(`author:${username} type:pr is:merged is:public`);
    const res = await fetch(`https://api.github.com/search/issues?q=${query}&sort=updated&order=desc&per_page=30`, {
      headers: { Accept: "application/vnd.github+json", "User-Agent": "profile-website" },
      next: { revalidate: 3600 },
    });
    if (!res.ok) return [];

    const json = await res.json();
    return json.items
      .map((pr: { title: string; html_url: string; repository_url: string; closed_at: string }) => ({
        title: pr.title,
        url: pr.html_url,
        repo: pr.repository_url.split("/").pop() ?? "",
        timestamp: Date.parse(pr.closed_at) / 1000,
      }))
      .sort((a: GitHubPullRequest, b: GitHubPullRequest) => b.timestamp - a.timestamp)
      .slice(0, limit);
  } catch {
    return [];
  }
}
