import { education, experience, skillGroups } from "@/data/profile";

export function Experience() {
  return (
    <section id="experience" className="section grid gap-x-20 gap-y-16 lg:grid-cols-2">
      <div>
        <h2 className="heading">Experience</h2>
        <h3 className="mt-8 text-2xl font-bold">
          {experience.role}, {experience.company}
        </h3>
        <p className="mt-1 text-muted">{experience.period}</p>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed marker:text-link">
          {experience.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <h3 className="mt-10 text-2xl font-bold">{education.school}</h3>
        <p className="mt-1">{education.degree}</p>
        <p className="mt-1 text-muted">{education.period}</p>
      </div>

      <div>
        <h2 className="heading">Skills</h2>
        <dl className="mt-8">
          {skillGroups.map((group) => (
            <div key={group.name} className="grid gap-x-6 gap-y-1 border-t border-line py-4 sm:grid-cols-[150px_minmax(0,1fr)]">
              <dt className="font-bold">{group.name}</dt>
              <dd className="leading-relaxed">{group.skills.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
