"use client";

export const dynamic = "force-dynamic";

import { PortfolioEditor } from "@/components/editor/portfolio-editor";
import {
  AboutSection,
  CertificationsSection,
  ContactSection,
  Footer,
  HeroSection,
  Navbar,
  ProjectsSection,
  SkillsSection,
} from "@/components/sections";

export default function Home() {
  return (
    <PortfolioEditor>
      <main className="min-h-screen bg-[#030014] text-white">
        <Navbar />
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <CertificationsSection />
        <ProjectsSection />
        <ContactSection />
        <Footer />
      </main>
    </PortfolioEditor>
  );
}
