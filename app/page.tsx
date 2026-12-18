import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { TechMarquee } from "@/components/sections/TechMarquee";
import { StatsStrip } from "@/components/sections/StatsStrip";
import { AboutSection } from "@/components/sections/AboutSection";
import { UiPlayground } from "@/components/sections/UiPlayground";
import { ProjectsBento } from "@/components/sections/ProjectsBento";
import { SkillsMatrix } from "@/components/sections/SkillsMatrix";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { EducationAward } from "@/components/sections/EducationAward";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/sections/Footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <TechMarquee />
        <StatsStrip />
        <AboutSection />
        <UiPlayground />
        <ProjectsBento />
        <SkillsMatrix />
        <ExperienceTimeline />
        <EducationAward />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
