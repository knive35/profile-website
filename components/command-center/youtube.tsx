import { profileData, type YouTubeChannel } from "@/data/profile";
import { timeAgo } from "@/lib/time-ago";
import { getLatestVideos } from "@/lib/youtube";

async function Channel({ channel }: { channel: YouTubeChannel }) {
  const videos = await getLatestVideos(channel.channelId, 3);
  const [latest] = videos;

  return (
    <article className="channel">
      <a
        className="screen"
        href={latest ? `https://www.youtube.com/watch?v=${latest.id}` : channel.url}
        target="_blank"
        rel="noreferrer"
        aria-label={latest ? `Watch ${latest.title}` : `Open ${channel.name} on YouTube`}
      >
        {latest ? (
          <img src={`https://i.ytimg.com/vi/${latest.id}/hqdefault.jpg`} alt="" loading="lazy" />
        ) : (
          <b>{channel.name}</b>
        )}
        <span className="play" />
      </a>
      <h3>{channel.name}</h3>
      <p>{channel.description}</p>
      {videos.length > 0 && (
        <ul className="recent">
          {videos.map((video) => (
            <li key={video.id}>
              <a href={`https://www.youtube.com/watch?v=${video.id}`} title={video.title} target="_blank" rel="noreferrer">
                {video.title}
              </a>
              <span>{timeAgo(video.timestamp)}</span>
            </li>
          ))}
        </ul>
      )}
      <a className="btn solid" href={channel.url} target="_blank" rel="noreferrer">
        Visit channel
      </a>
    </article>
  );
}

export function YouTube() {
  if (profileData.youtube.length === 0) return null;
  return (
    <section id="youtube" className="band">
      <h2>On YouTube</h2>
      <p className="lead">My channels, with the newest videos from each.</p>
      <div className="channels">
        {profileData.youtube.map((channel) => (
          <Channel key={channel.url} channel={channel} />
        ))}
      </div>
    </section>
  );
}
