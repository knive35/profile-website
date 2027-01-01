import { profileData } from "@/data/profile";
import { Nav } from "@/components/command-center/nav";
import { SmoothScroll } from "@/components/command-center/smooth-scroll";
import { Hero } from "@/components/command-center/hero";
import { About } from "@/components/command-center/about";
import { Skills } from "@/components/command-center/skills";
import { Career } from "@/components/command-center/career";
import { Awards } from "@/components/command-center/awards";
import { Resume } from "@/components/command-center/resume";
import { Projects } from "@/components/command-center/projects";
import { GitHubProjects } from "@/components/command-center/github-projects";
import { YouTube } from "@/components/command-center/youtube";
import { Architecture } from "@/components/command-center/architecture";
import { Activity } from "@/components/command-center/activity";
import { Contact } from "@/components/command-center/contact";

export default function Page() {
  return (
    <>
      <SmoothScroll />
      <Nav />
      <Hero />
      <main>
        <About />
        <Skills />
        <Career />
        <Awards />
        <Resume />
        <Projects />
        <GitHubProjects />
        <YouTube />
        <Architecture />
        <Activity />
        <Contact />
      </main>
      <footer>{profileData.name}</footer>
    </>
  );
}
