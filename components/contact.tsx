import { profile } from "@/data/profile";

export function Contact() {
  const links = [
    { label: "GitHub", href: profile.githubUrl },
    { label: "LinkedIn", href: profile.linkedinUrl },
    { label: "LeetCode", href: profile.leetcodeUrl },
    { label: "Résumé (PDF)", href: profile.resumeUrl },
  ];

  return (
    <footer id="contact" className="bg-sun text-night">
      <div className="section">
        <h2 className="heading">Have a role or a project in mind?</h2>
        <a
          href={`mailto:${profile.email}`}
          className="mt-6 inline-block break-words text-[clamp(20px,3.5vw,36px)] font-bold underline decoration-2 underline-offset-8 hover:no-underline focus-visible:outline-night"
        >
          {profile.email}
        </a>
        <ul className="mt-10 flex flex-wrap gap-x-8">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="flex min-h-11 items-center font-semibold underline underline-offset-4 hover:no-underline focus-visible:outline-night"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
