import { Hero } from "@/components/hero/Hero";
import { AccomplishmentsSection } from "@/components/sections/AccomplishmentsSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { MapsSection } from "@/components/sections/MapsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";

export default function Home() {
  return (
    <>
      <Hero />
      <ProjectsSection />
      <MapsSection />
      <SkillsSection />
      <ExperienceSection />
      <EducationSection />
      <AccomplishmentsSection />
    </>
  );
}
