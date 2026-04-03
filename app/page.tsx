import { ContactSection } from "./components/portfolio/ContactSection";
import { HeaderSection } from "./components/portfolio/HeaderSection";
import { HeroSection } from "./components/portfolio/HeroSection";
import { PhilosophySection } from "./components/portfolio/PhilosophySection";
import { SiteFooter } from "./components/portfolio/SiteFooter";
import { SkillsSection } from "./components/portfolio/SkillsSection";
import { WorksSection } from "./components/portfolio/WorksSection";

export default function Page() {
  return (
    <main className="min-h-screen bg-[#f6fafe] text-[#2a343a]">
      <HeaderSection />
      <HeroSection />
      <PhilosophySection />
      <WorksSection />
      <SkillsSection />
      <ContactSection />
      <SiteFooter />
    </main>
  );
}
