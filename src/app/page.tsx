'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navigation from '@/components/Navigation';
import AboutSection from '@/components/sections/AboutSection';
import SkillsSection from '@/components/sections/SkillsSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import ResearchSection from '@/components/sections/ResearchSection';
import ExperienceSection from '@/components/sections/ExperienceSection';
import BlogSection from '@/components/sections/BlogSection';
import AchievementsSection from '@/components/sections/AchievementsSection';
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
    research: <ResearchSection />,
    experience: <ExperienceSection />,
    blog: <BlogSection />,
    achievements: <AchievementsSection />,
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
