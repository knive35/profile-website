import { profileData } from "@/data/profile";
import { getLeetCodeStats } from "@/lib/leetcode";
import { timeAgo } from "@/lib/time-ago";
import { ActivityGrid } from "./activity-grid";
import { GitHubActivity } from "./github-activity";

export async function Activity() {
  const stats = await getLeetCodeStats(profileData.leetcodeUsername);

  return (
    <section id="activity" className="band">
      <h2>Coding activity</h2>
      <div className="activity">
        {stats ? (
          <>
            <div className="card">
              <h3>LeetCode</h3>
              <p>{stats.totalSolved} problems solved</p>
              <ActivityGrid calendar={stats.calendar} unit="submission" />
              <a href={profileData.leetcodeUrl} target="_blank" rel="noreferrer">
                View LeetCode profile
              </a>
            </div>
            <div className="card">
              <h3>Solved by difficulty</h3>
              {[
                { label: "Easy", count: stats.easySolved },
                { label: "Medium", count: stats.mediumSolved },
                { label: "Hard", count: stats.hardSolved },
              ].map((d) => (
                <div key={d.label} className="difficulty">
                  <span>{d.label}</span>
                  <span>{d.count}</span>
                  <i style={{ width: stats.totalSolved ? `${(d.count / stats.totalSolved) * 100}%` : 0 }} />
                </div>
              ))}
              {stats.recent.length > 0 && <h3>Recently solved</h3>}
              <ul className="recent">
                {stats.recent.slice(0, 5).map((r) => (
                  <li key={r.slug + r.timestamp}>
                    <a href={`https://leetcode.com/problems/${r.slug}/`} target="_blank" rel="noreferrer">
                      {r.title}
                    </a>
                    <span>{timeAgo(r.timestamp)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </>
        ) : (
          <div className="card card-wide">
            <h3>LeetCode</h3>
            <p>Live LeetCode numbers aren’t available right now.</p>
            <a href={profileData.leetcodeUrl} target="_blank" rel="noreferrer">
              View LeetCode profile
            </a>
          </div>
        )}
        <GitHubActivity />
      </div>
    </section>
  );
}
