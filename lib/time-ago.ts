export function timeAgo(unixSeconds: number) {
  const diffSeconds = Date.now() / 1000 - unixSeconds;
  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  const units: [number, Intl.RelativeTimeFormatUnit][] = [
    [60, "second"],
    [60, "minute"],
    [24, "hour"],
    [7, "day"],
    [4.345, "week"],
    [12, "month"],
    [Infinity, "year"],
  ];
  let value = diffSeconds;
  for (const [amount, unit] of units) {
    if (Math.abs(value) < amount) return rtf.format(-Math.round(value), unit);
    value /= amount;
  }
  return rtf.format(-Math.round(value), "year");
}
