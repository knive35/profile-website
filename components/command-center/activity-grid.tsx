import type { CSSProperties } from "react";
import { Reveal } from "./reveal";

const DAY = 86400;
const WEEKS = 26;

function levelFor(count: number) {
  if (count <= 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  return 3;
}

function buildWeeks(calendar: Record<string, number>) {
  const todayStart = Math.floor(Date.now() / 1000 / DAY) * DAY;
  const dow = new Date(todayStart * 1000).getUTCDay();
  const gridEnd = todayStart + (6 - dow) * DAY;
  const gridStart = gridEnd - (WEEKS * 7 - 1) * DAY;

  const days: { epoch: number; count: number }[] = [];
  for (let t = gridStart; t <= gridEnd; t += DAY) {
    days.push({ epoch: t, count: calendar[String(t)] ?? 0 });
  }

  const weeks: { epoch: number; count: number }[][] = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }
  return weeks;
}

/** Heatmap of the last 26 weeks. The calendar maps each day's UTC start (Unix seconds) to a count. */
export function ActivityGrid({ calendar, unit }: { calendar: Record<string, number>; unit: string }) {
  return (
    <Reveal className="heatmap">
      {buildWeeks(calendar).flatMap((week, w) =>
        week.map((day, d) => (
          <span
            key={day.epoch}
            title={`${new Date(day.epoch * 1000).toISOString().slice(0, 10)}: ${day.count} ${unit}${day.count === 1 ? "" : "s"}`}
            data-level={levelFor(day.count)}
            style={{ "--week": w, "--day": d } as CSSProperties}
          />
        ))
      )}
    </Reveal>
  );
}
