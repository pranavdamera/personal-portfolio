import { ContactSection } from "@/components/contact-section";
import { DemoVideosSection } from "@/components/demo-videos-section";
import { ExperienceSection } from "@/components/experience-section";
import { FeaturedProjectsSection } from "@/components/featured-projects-section";
import { HeroSection } from "@/components/hero-section";
import { ResearchSection } from "@/components/research-section";
import { WritingSection } from "@/components/writing-section";
import { siteData } from "@/data/site";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <FeaturedProjectsSection projects={siteData.projects} />
      <ResearchSection reports={siteData.reports} />
      <ExperienceSection items={siteData.experience} />
      <DemoVideosSection videos={siteData.videos} />
      <WritingSection posts={siteData.posts} />
      <ContactSection />
    </main>
  );
}
