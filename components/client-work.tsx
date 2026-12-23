import { architecture, clientProjects } from "@/data/profile";

export function ClientWork() {
  return (
    <section id="work" className="bg-night text-white">
      <div className="section">
        <h2 className="heading">Client work at Infosys</h2>
        <div className="mt-10">
          {clientProjects.map((p) => (
            <article
              key={p.title}
              className="grid gap-x-14 gap-y-5 border-t border-white/25 py-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]"
            >
              <div>
                <h3 className="text-2xl font-bold leading-tight">{p.title}</h3>
                <p className="mt-3 leading-relaxed">{p.summary}</p>
                <p className="mt-3 text-white/75">{p.tech.join(", ")}</p>
              </div>
              <dl className="grid content-start gap-4 leading-relaxed sm:grid-cols-[110px_minmax(0,1fr)]">
                <dt className="font-semibold text-sun">What I did</dt>
                <dd className="-mt-3 sm:mt-0">{p.contribution}</dd>
                <dt className="font-semibold text-sun">Challenge</dt>
                <dd className="-mt-3 sm:mt-0">{p.challenge}</dd>
                <dt className="font-semibold text-sun">Result</dt>
                <dd className="-mt-3 sm:mt-0">{p.impact}</dd>
              </dl>
            </article>
          ))}
        </div>

        <h3 className="mt-10 text-2xl font-bold">A typical stack behind these platforms</h3>
        <ol className="mt-5 grid gap-1 lg:grid-cols-5">
          {architecture.map((layer) => (
            <li key={layer.name} className="bg-cobalt p-5 first:rounded-t-md last:rounded-b-md lg:first:rounded-l-md lg:first:rounded-tr-none lg:last:rounded-r-md lg:last:rounded-bl-none">
              <p className="text-lg font-bold">{layer.name}</p>
              <p className="mt-1 leading-relaxed">{layer.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
