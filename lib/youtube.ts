import type { YouTubeChannel } from "@/data/profile";

export interface YouTubeVideo {
  id: string;
  title: string;
  /** Unix seconds. */
  timestamp: number;
}

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'", apos: "'" };
const decode = (text: string) => text.replace(/&(#39|\w+);/g, (match, name) => ENTITIES[name] ?? match);

/** Reads the public feed YouTube publishes for each channel and playlist. */
export function parseVideos(xml: string): YouTubeVideo[] {
  return xml
    .split("<entry>")
    .slice(1)
    .flatMap((entry) => {
      const id = entry.match(/<yt:videoId>([\w-]+)</)?.[1];
      const title = entry.match(/<title>([^<]*)</)?.[1];
      const published = entry.match(/<published>([^<]*)</)?.[1];
      return id && title && published ? [{ id, title: decode(title), timestamp: Date.parse(published) / 1000 }] : [];
    });
}

/** The first videos in a channel or playlist feed. Empty if YouTube can't be reached. */
export async function getVideos(feed: YouTubeChannel["feed"], limit: number): Promise<YouTubeVideo[]> {
  const source = "playlistId" in feed ? `playlist_id=${feed.playlistId}` : `channel_id=${feed.channelId}`;
  try {
    const res = await fetch(`https://www.youtube.com/feeds/videos.xml?${source}`, {
      next: { revalidate: 3600 },
    });
    return res.ok ? parseVideos(await res.text()).slice(0, limit) : [];
  } catch {
    return [];
  }
}
