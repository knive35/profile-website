import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { getLeetCodeStats } from "@/lib/leetcode";

const DAY = 86400;
const WEEKS = 26;
const LEVELS = ["bg-line", "bg-cobalt/40", "bg-cobalt/70 dark:bg-[#7d8ffb]", "bg-cobalt dark:bg-[#c3ccff]"];

function levelFor(count: number) {
  if (count <= 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  return 3;
}

/** Days from the start of the first week shown up to today, oldest first. */
function recentDays(calendar: Record<string, number>) {
  const today = Math.floor(Date.now() / 1000 / DAY) * DAY;
  const weekday = new Date(today * 1000).getUTCDay();
  const start = today - (weekday + (WEEKS - 1) * 7) * DAY;

  const days: { date: string; count: number }[] = [];
  for (let t = start; t <= today; t += DAY) {
    days.push({ date: new Date(t * 1000).toISOString().slice(0, 10), count: calendar[String(t)] ?? 0 });
  }
  return days;
}

export async function LeetCode() {
  const stats = await getLeetCodeStats(profile.leetcodeUsername);

  return (
    <section id="leetcode" className="border-t border-line">
      <div className="section">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <h2 className="heading">{stats ? `${stats.totalSolved} LeetCode problems solved` : "Problem solving"}</h2>
          <a href={profile.leetcodeUrl} className="arrow-link">
            {stats ? "LeetCode profile" : "See my solved problems on LeetCode"} <ArrowUpRight size={18} aria-hidden />
          </a>
        </div>

        {stats && (
          <div className="mt-8 grid gap-x-20 gap-y-10 lg:grid-cols-2">
            <div>
              <dl className="flex gap-10">
                {[
                  ["Easy", stats.easySolved],
                  ["Medium", stats.mediumSolved],
                  ["Hard", stats.hardSolved],
                ].map(([label, count]) => (
                  <div key={label} className="flex flex-col-reverse">
                    <dt className="text-muted">{label}</dt>
                    <dd className="text-4xl font-extrabold tracking-tight">{count}</dd>
                  </div>
                ))}
              </dl>
              <div
                role="img"
                aria-label={`LeetCode submissions over the last ${WEEKS} weeks`}
                className="mt-6 grid max-w-[560px] grid-flow-col grid-rows-7 gap-[3px]"
                style={{ gridTemplateColumns: `repeat(${WEEKS}, minmax(0, 1fr))` }}
              >
                {recentDays(stats.calendar).map((day) => (
                  <div
                    key={day.date}
                    title={`${day.date}: ${day.count} submission${day.count === 1 ? "" : "s"}`}
                    className={`aspect-square rounded-[2px] ${LEVELS[levelFor(day.count)]}`}
                  />
                ))}
              </div>
              <p className="mt-3 text-sm text-muted">Submissions over the last {WEEKS} weeks</p>
            </div>

            {stats.recent.length > 0 && (
              <div>
                <h3 className="text-xl font-bold">Recently solved</h3>
                <ul className="mt-3">
                  {stats.recent.slice(0, 5).map((r) => (
                    <li key={r.slug + r.timestamp} className="flex justify-between gap-4 border-t border-line py-3">
                      <a
                        href={`https://leetcode.com/problems/${r.slug}/`}
                        className="min-w-0 underline-offset-4 hover:underline"
                      >
                        {r.title}
                      </a>
                      <span className="flex-none text-muted">
                        {new Date(r.timestamp * 1000).toLocaleDateString("en-GB", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                          timeZone: "Asia/Kolkata",
                        })}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
