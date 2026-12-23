import { Github } from "lucide-react";
import { navLinks, profile } from "@/data/profile";

export function Nav() {
  return (
    <header className="sticky top-0 z-40 bg-cobalt text-white">
      <nav aria-label="Main" className="wrap flex h-16 items-center gap-7">
        <a href="#top" className="mr-auto text-lg font-extrabold tracking-tight">
          {profile.name}
        </a>
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} className="hidden font-medium hover:text-sun md:block">
            {link.label}
          </a>
        ))}
        <a
          href={profile.githubUrl}
          className="flex min-h-11 items-center gap-2 font-semibold hover:text-sun"
        >
          <Github size={20} aria-hidden />
          {profile.githubUsername}
        </a>
      </nav>
    </header>
  );
}
