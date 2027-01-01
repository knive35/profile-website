import { profileData } from "@/data/profile";
import { getGitHubContributions, getMergedPullRequests } from "@/lib/github";
import { timeAgo } from "@/lib/time-ago";
import { ActivityGrid } from "./activity-grid";

export async function GitHubActivity() {
  const { username, url } = profileData.github;
  const [contributions, pullRequests] = await Promise.all([
    getGitHubContributions(username),
    getMergedPullRequests(username, 6),
  ]);

  return (
    <>
      <div className={pullRequests.length > 0 ? "card" : "card card-wide"}>
        <h3>GitHub</h3>
        {contributions ? (
          <>
            <p>{contributions.total} contributions in the last year</p>
            <ActivityGrid calendar={contributions.calendar} unit="contribution" />
          </>
        ) : (
          <p>Live GitHub numbers aren’t available right now.</p>
        )}
        <a href={url} target="_blank" rel="noreferrer">
          View GitHub profile
        </a>
      </div>
      {pullRequests.length > 0 && (
        <div className="card">
          <h3>Latest merged pull requests</h3>
          <ul className="recent">
            {pullRequests.map((pr) => (
              <li key={pr.url}>
                <a href={pr.url} title={`${pr.repo}: ${pr.title}`} target="_blank" rel="noreferrer">
                  {pr.title}
                </a>
                <span>{timeAgo(pr.timestamp)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
