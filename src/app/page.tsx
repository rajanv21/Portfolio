import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Skills } from "@/components/sections/skills";
import { Certifications } from "@/components/sections/certifications";
import { Projects } from "@/components/sections/projects";
import { GitHubAnalytics } from "@/components/sections/github-analytics";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Certifications />
      <Projects />
      <GitHubAnalytics />
      <Contact />
    </>
  );
}
