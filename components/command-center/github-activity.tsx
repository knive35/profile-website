import { profileData } from "@/data/profile";
import { getGitHubContributions, getMergedPullRequests } from "@/lib/github";
import { timeAgo } from "@/lib/time-ago";
import { ActivityGrid } from "./activity-grid";
import { CornerMarks } from "./corner-marks";

export async function GitHubActivity() {
  const { username, url } = profileData.github;
  const [contributions, pullRequests] = await Promise.all([
    getGitHubContributions(username),
    getMergedPullRequests(username, 6),
  ]);

  return (
    <div className={`mt-5 grid grid-cols-1 gap-5 ${pullRequests.length > 0 ? "lg:grid-cols-[1.5fr_1fr]" : ""}`}>
      {contributions ? (
        <div className="blueprint border border-divider p-[22px] min-w-0">
          <CornerMarks />
          <div className="flex justify-between items-baseline mb-3.5 flex-wrap gap-1">
            <div className="font-heading text-[11px] tracking-widest uppercase text-ink/55">GitHub activity</div>
            <div className="font-heading text-[10.5px] text-ink/40">
              {contributions.total} contributions in the last year
            </div>
          </div>
          <ActivityGrid calendar={contributions.calendar} unit="contribution" />
          <div className="mt-4 text-[11px] text-ink/55 font-heading">
            <a href={url} target="_blank" rel="noreferrer">
              View full GitHub profile ↗
            </a>
          </div>
        </div>
      ) : (
        <div className="border border-divider p-[22px] text-sm text-ink/60">
          Live GitHub sync is unavailable right now.{" "}
          <a href={url} target="_blank" rel="noreferrer">
            View profile directly ↗
          </a>
        </div>
      )}

      {pullRequests.length > 0 && (
        <div className="border border-divider p-[22px] min-w-0">
          <div className="font-heading text-[11px] tracking-widest uppercase text-ink/55 mb-3.5">
            Latest on GitHub
          </div>
          <div className="flex flex-col gap-2.5">
            {pullRequests.map((pr) => (
              <a
                key={pr.url}
                href={pr.url}
                title={`${pr.repo}: ${pr.title}`}
                target="_blank"
                rel="noreferrer"
                className="flex justify-between gap-3 text-[13px] no-underline text-ink hover:text-accent"
              >
                <span className="truncate">{pr.title}</span>
                <span className="flex-none text-ink/45 text-[11px] font-heading">{timeAgo(pr.timestamp)}</span>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
