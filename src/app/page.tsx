'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navigation from '@/components/Navigation';
import AboutSection from '@/components/sections/AboutSection';
import SkillsSection from '@/components/sections/SkillsSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import AgricultureFocusSection from '@/components/sections/AgricultureFocusSection';
import DatasetsSection from '@/components/sections/DatasetsSection';
import RoadmapSection from '@/components/sections/RoadmapSection';
import GitHubSection from '@/components/sections/GitHubSection';
import ResearchExperimentsSection from '@/components/sections/ResearchExperimentsSection';
import ContactSection from '@/components/sections/ContactSection';

export default function Home() {
  const [activeSection, setActiveSection] = useState('about');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const sections = {
    about: <AboutSection />,
    skills: <SkillsSection />,
    projects: <ProjectsSection />,
    agriculture: <AgricultureFocusSection />,
    datasets: <DatasetsSection />,
    roadmap: <RoadmapSection />,
    github: <GitHubSection />,
    research: <ResearchExperimentsSection />,
    contact: <ContactSection />,
  };

  return (
    <div className="min-h-screen bg-[#0f0f23] text-[#e0e0e0] overflow-x-hidden">
      <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />
      
      <main className="pt-20">
        <motion.div
          key={activeSection}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {sections[activeSection as keyof typeof sections]}
        </motion.div>
      </main>

      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="border-t-2 border-[#00ff41] mt-20 py-8 text-center"
      >
        <div className="pixel-text text-[#00ff41] text-xs">
          © 2024 AI.DEV | BUILT WITH PIXELS & PASSION
        </div>
      </motion.footer>
    </div>
  );
}
