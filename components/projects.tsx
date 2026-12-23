import { ArrowUpRight, Github } from "lucide-react";
import { featuredProject, personalProjects, profile } from "@/data/profile";
import { games } from "@/data/games";
import { getPublicRepos } from "@/lib/github";

const puzzleCount = games.filter((g) => g.players === "Solo puzzle").length;

export async function Projects() {
  const repos = await getPublicRepos(profile.githubUsername);
  const featured = new Set([featuredProject.repo, ...personalProjects.map((p) => p.repo)]);
  const otherRepos = repos.filter((r) => !featured.has(r.name) && r.name !== profile.githubUsername);

  return (
    <section id="projects" className="section">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
        <h2 className="heading">Projects on my GitHub</h2>
        <a href={profile.githubUrl} className="arrow-link">
          <Github size={20} aria-hidden />
          github.com/{profile.githubUsername}
        </a>
      </div>

      <article className="mt-12">
        <div className="grid gap-x-14 gap-y-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <div>
            <h3 className="text-3xl font-extrabold tracking-tight">{featuredProject.title}</h3>
            <p className="mt-3 max-w-[62ch] text-lg leading-relaxed">{featuredProject.description}</p>
            <p className="mt-3 text-muted">{featuredProject.tech.join(", ")}</p>
            <div className="mt-2 flex flex-wrap gap-x-6">
              {featuredProject.liveUrl && (
                <a href={featuredProject.liveUrl} className="arrow-link">
                  Play the games <ArrowUpRight size={18} aria-hidden />
                </a>
              )}
              <a href={`${profile.githubUrl}/${featuredProject.repo}`} className="arrow-link">
                View the code <ArrowUpRight size={18} aria-hidden />
              </a>
            </div>
          </div>
          <dl className="flex gap-10 lg:justify-end">
            {[
              { label: "multiplayer games", value: games.length - puzzleCount },
              { label: "solo puzzles", value: puzzleCount },
            ].map((s) => (
              <div key={s.label} className="flex flex-col-reverse justify-end">
                <dt className="text-muted">{s.label}</dt>
                <dd className="text-7xl font-extrabold leading-none tracking-tight text-link">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <ul
          tabIndex={0}
          aria-label="Games in the gallery"
          className="mt-8 grid snap-x auto-cols-[200px] grid-flow-col grid-rows-2 gap-x-4 gap-y-6 overflow-x-auto pb-4"
        >
          {games.map((g) => (
            <li key={g.id} className="snap-start">
              <img
                src={`/games/${g.id}.svg`}
                alt=""
                loading="lazy"
                className="aspect-[16/10] w-full rounded-md object-cover"
              />
              <p className="mt-2 font-bold">{g.title}</p>
              <p className="text-sm leading-snug text-muted">{g.tagline}</p>
              <p className="mt-1 text-sm text-muted">{g.players}</p>
            </li>
          ))}
        </ul>
      </article>

      <div className="mt-14 grid gap-x-10 md:grid-cols-3">
        {personalProjects.map((p) => (
          <article key={p.repo} className="flex flex-col border-t-2 border-ink py-6">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-xl font-bold">{p.title}</h3>
              <span className="text-muted">{p.year}</span>
            </div>
            <p className="mt-2 leading-relaxed">{p.description}</p>
            <p className="mt-2 text-muted">{p.tech.join(", ")}</p>
            <a
              href={`${profile.githubUrl}/${p.repo}`}
              aria-label={`View the code for ${p.title}`}
              className="arrow-link mt-auto self-start pt-2"
            >
              View the code <ArrowUpRight size={18} aria-hidden />
            </a>
          </article>
        ))}
      </div>

      {otherRepos.length > 0 && (
        <div className="mt-8">
          <h3 className="text-xl font-bold">More repositories</h3>
          <ul className="mt-3">
            {otherRepos.map((r) => (
              <li key={r.name} className="border-t border-line py-3">
                <a href={r.url} className="font-semibold text-link underline underline-offset-4 hover:no-underline">
                  {r.name}
                </a>
                <span className="ml-3 text-muted">{[r.description, r.language].filter(Boolean).join(" · ")}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
