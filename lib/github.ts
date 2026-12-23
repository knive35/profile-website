export interface GitHubRepo {
  name: string;
  description: string | null;
  url: string;
  language: string | null;
}

interface ApiRepo {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  fork: boolean;
  archived: boolean;
}

/** Public, non-fork repositories, most recently pushed first. Empty if GitHub can't be reached. */
export async function getPublicRepos(username: string): Promise<GitHubRepo[]> {
  try {
    const res = await fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=pushed`, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 3600 },
    });
    if (!res.ok) return [];

    const repos: ApiRepo[] = await res.json();
    return repos
      .filter((r) => !r.fork && !r.archived)
      .map((r) => ({
        name: r.name,
        description: r.description,
        url: r.html_url,
        language: r.language,
      }));
  } catch {
    return [];
  }
}
