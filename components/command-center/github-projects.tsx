import { profileData } from "@/data/profile";
import { CornerMarks } from "./corner-marks";

export function GitHubProjects() {
  const { username, url, blurb, projects } = profileData.github;

  return (
    <section id="github" className="py-[52px] border-t border-divider">
      <div className="flex items-baseline gap-3 mb-6">
        <span className="font-heading text-[13px] text-accent tracking-widest">05</span>
        <h2 className="m-0 font-heading text-[clamp(26px,3vw,34px)] text-ink">GitHub projects</h2>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_2.2fr] gap-5">
        <div className="blueprint border border-divider p-[22px] flex flex-col items-start">
          <CornerMarks />
          <div className="font-heading text-[11px] tracking-widest uppercase text-accent-700 mb-2.5">
            GitHub profile
          </div>
          <div className="font-heading font-bold text-[32px] leading-tight text-ink">{username}</div>
          <p className="m-0 mt-2 mb-5 text-[13.5px] leading-relaxed text-ink/75">{blurb}</p>
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            className="mt-auto font-heading font-semibold text-[13px] px-[18px] py-2 border border-accent bg-accent text-paper no-underline hover:bg-accent-600 hover:text-paper"
          >
            VIEW GITHUB PROFILE ↗
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {projects.map((p) => (
            <div key={p.repoUrl} className="blueprint border border-divider p-[22px] flex flex-col">
              <CornerMarks />
              <h3 className="m-0 mb-2 font-heading font-bold text-xl text-ink">{p.title}</h3>
              <p className="m-0 mb-3.5 text-[13.5px] leading-relaxed text-ink/75">{p.description}</p>
              <div className="text-[11px] text-ink/50 font-heading tracking-wide">{p.techLine}</div>
              <div className="mt-auto pt-3.5 flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold">
                {p.liveUrl && (
                  <a href={p.liveUrl} target="_blank" rel="noreferrer" className="no-underline text-accent-700">
                    Play the games ↗
                  </a>
                )}
                <a
                  href={p.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View code for ${p.title}`}
                  className="no-underline text-accent-700"
                >
                  View code ↗
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
