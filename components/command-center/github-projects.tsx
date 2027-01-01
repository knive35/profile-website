import { profileData } from "@/data/profile";
import { ProjectPreview } from "./project-preview";

export function GitHubProjects() {
  return (
    <section id="github" className="band">
      <h2>Everything on my GitHub</h2>
      <p className="lead">All my public projects, with a look inside each one.</p>
      <div className="repos">
        {profileData.github.projects.map((project) => (
          <article key={project.repoUrl} className="repo">
            <ProjectPreview kind={project.preview} />
            <div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <p className="tech">{project.techLine.split(" · ").join(", ")}</p>
              <div className="row">
                {project.liveUrl && (
                  <a className="btn solid" href={project.liveUrl} target="_blank" rel="noreferrer">
                    {project.liveLabel ?? "Open site"}
                  </a>
                )}
                <a
                  className={project.liveUrl ? "btn" : "btn solid"}
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {project.repoLabel ?? "View code"}
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
