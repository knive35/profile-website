import { profile } from "@/data/profile";
import { games } from "@/data/games";

const COLUMNS = [
  ["driftlands", "ninegrid", "lastgrain", "queens"],
  ["fangflock", "hexrecall", "veiledpeak", "jugs"],
  ["omendice", "cornerstone", "nightheist", "pancakes"],
];
const OFFSETS = ["lg:-mt-10", "lg:-mt-28", "lg:-mt-16"];

export function Hero() {
  return (
    <section id="top" className="overflow-hidden bg-cobalt text-white">
      <div className="mx-auto grid max-w-[1240px] lg:h-[620px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-14">
        <div className="flex flex-col justify-center px-5 pb-12 pt-10 sm:px-8 lg:py-16">
          <h1 className="text-[clamp(44px,7vw,76px)] font-extrabold leading-[0.98] tracking-tight">
            {profile.name}
          </h1>
          <p className="mt-5 text-2xl font-semibold text-sun">{profile.title}</p>
          <p className="mt-4 max-w-[52ch] text-lg leading-relaxed">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="flex min-h-12 items-center rounded-md bg-sun px-5 font-bold text-night hover:bg-white"
            >
              See my projects
            </a>
            <a
              href={profile.resumeUrl}
              className="flex min-h-12 items-center rounded-md border-2 border-white px-5 font-bold hover:bg-white hover:text-cobalt"
            >
              Résumé (PDF)
            </a>
          </div>
          <p className="mt-6">
            {profile.location}. {profile.availability}.
          </p>
        </div>

        <a
          href="#projects"
          aria-label={`Artwork from my Game Gallery project, a collection of ${games.length} browser games and puzzles`}
          className="-mr-6 grid h-[300px] grid-cols-3 gap-2 overflow-hidden sm:h-[380px] sm:gap-3 lg:-mr-[max(24px,calc((100vw-1240px)/2))] lg:h-full"
        >
          {COLUMNS.map((column, i) => (
            <div key={column[0]} className={`flex flex-col gap-2 sm:gap-3 ${OFFSETS[i]}`}>
              {column.map((id) => (
                <img
                  key={id}
                  src={`/games/${id}.svg`}
                  alt=""
                  className="aspect-[4/3] w-full flex-none rounded-md object-cover lg:aspect-square"
                />
              ))}
            </div>
          ))}
        </a>
      </div>
    </section>
  );
}
