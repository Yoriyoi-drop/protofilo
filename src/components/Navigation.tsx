'use client';

import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ExternalLink } from 'lucide-react';

interface NavigationProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export default function Navigation({ activeSection, setActiveSection }: NavigationProps) {
  const navItems = [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'agriculture', label: 'AI Agriculture' },
    { id: 'datasets', label: 'Datasets' },
    { id: 'roadmap', label: 'Roadmap' },
    { id: 'github', label: 'GitHub' },
    { id: 'research', label: 'Research' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-40 bg-[#0f0f23]/90 backdrop-blur-sm border-b-2 border-[#00ff41]"
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <motion.div
            className="pixel-text text-[#00ff41] text-lg"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            AI.DEV
          </motion.div>
          
          <div className="hidden lg:flex space-x-6">
            {navItems.map((item) => (
              <motion.button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`pixel-text text-xs transition-colors ${
                  activeSection === item.id ? 'text-[#00ffff]' : 'text-[#00ff41]'
                }`}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.label}
              </motion.button>
            ))}
          </div>

          <div className="hidden md:flex lg:hidden space-x-4">
            {navItems.slice(0, 5).map((item) => (
              <motion.button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`pixel-text text-xs transition-colors ${
                  activeSection === item.id ? 'text-[#00ffff]' : 'text-[#00ff41]'
                }`}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.label}
              </motion.button>
            ))}
          </div>

          <div className="flex md:hidden space-x-3">
            {navItems.slice(0, 3).map((item) => (
              <motion.button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`pixel-text text-xs transition-colors ${
                  activeSection === item.id ? 'text-[#00ffff]' : 'text-[#00ff41]'
                }`}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.label}
              </motion.button>
            ))}
          </div>

          <div className="flex space-x-4">
            <motion.a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#00ff41] hover:text-[#00ffff]"
              whileHover={{ scale: 1.2, rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              <Github size={20} />
            </motion.a>
            <motion.a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#00ff41] hover:text-[#00ffff]"
              whileHover={{ scale: 1.2, rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              <Linkedin size={20} />
            </motion.a>
            <motion.a
              href="mailto:contact@example.com"
              className="text-[#00ff41] hover:text-[#00ffff]"
              whileHover={{ scale: 1.2, rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              <Mail size={20} />
            </motion.a>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
