"use client";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { AboutSection } from "@/components/sections/AboutSection";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ResumeModal } from "@/components/ui/ResumeModal";
import { portfolioData } from "@/data/portfolio";
import { useCallback, useState } from "react";

export function PortfolioShell() {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  const handleDownloadResume = useCallback(async () => {
    const { resumeFilePath, resumeFileName } = portfolioData.personal;

    try {
      const response = await fetch(resumeFilePath, { method: "HEAD" });
      if (response.ok) {
        const link = document.createElement("a");
        link.href = resumeFilePath;
        link.download = resumeFileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        return;
      }
    } catch {
      // Fall back to printable resume modal if PDF is not yet uploaded
    }

    setIsResumeModalOpen(true);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#FFFDFD]">
      {/* Ambient soft-pink background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-32 -top-32 h-[32rem] w-[32rem] rounded-full bg-pink-100/55 blur-3xl" />
        <div className="absolute -right-32 top-1/4 h-[28rem] w-[28rem] rounded-full bg-rose-100/45 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-[24rem] w-[24rem] rounded-full bg-pink-50/80 blur-3xl" />
      </div>

      <Navbar onDownloadResume={handleDownloadResume} />

      <main id="main-content">
        <HeroSection onDownloadResume={handleDownloadResume} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />
        <ExperienceSection />
        <CertificationsSection />
        <ContactSection />
      </main>

      <Footer />

      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
      />
    </div>
  );
}
