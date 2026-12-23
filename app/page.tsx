import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { Projects } from "@/components/projects";
import { ClientWork } from "@/components/client-work";
import { Experience } from "@/components/experience";
import { LeetCode } from "@/components/leetcode";
import { Contact } from "@/components/contact";

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Projects />
        <ClientWork />
        <Experience />
        <LeetCode />
      </main>
      <Contact />
    </>
  );
}
