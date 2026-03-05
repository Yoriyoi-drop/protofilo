'use client';

import { motion } from 'framer-motion';
import { Trophy, Target, Users, Zap, TrendingUp, Award } from 'lucide-react';

export default function AchievementsSection() {
  const achievements = [
    {
      icon: Trophy,
      title: 'NexOS Development Complete',
      description: 'Berhasil mengembangkan OS dari scratch dengan 5,023 LOC dan 9 network protocols',
      date: 'Maret 2024',
      category: 'Operating Systems',
      color: 'text-[#00ff41]'
    },
    {
      icon: Award,
      title: 'AgroNex Platform Launch',
      description: 'Platform smart farm dengan 95% accuracy dan 15,000+ data points processing',
      date: 'Februari 2024',
      category: 'Full Stack',
      color: 'text-[#00ffff]'
    },
    {
      icon: Target,
      title: 'Multi-Project Architecture',
      description: 'Berhasil mengelola 10+ project dengan 63,793 files dan 6 different domains',
      date: 'Januari 2024',
      category: 'Project Management',
      color: 'text-[#ff00ff]'
    },
    {
      icon: Users,
      title: 'AI Systems Integration',
      description: 'Multi-stack AI systems dengan Go, Rust, Python, dan real-time processing',
      date: 'Desember 2023',
      category: 'AI Systems',
      color: 'text-[#ffff00]'
    },
    {
      icon: Zap,
      title: 'Network Stack Implementation',
      description: 'Complete TCP/IP stack dengan RFC compliant implementations',
      date: 'November 2023',
      category: 'Network Programming',
      color: 'text-[#00ff41]'
    },
    {
      icon: TrendingUp,
      title: 'System Orchestration',
      description: 'Multi-language orchestration system dengan toolchain management',
      date: 'Oktober 2023',
      category: 'System Architecture',
      color: 'text-[#00ffff]'
    }
  ];

  const stats = [
    { number: '10+', label: 'Active Projects', color: 'text-[#00ff41]' },
    { number: '63K', label: 'Total Files', color: 'text-[#00ffff]' },
    { number: '5K', label: 'LOC (NexOS)', color: 'text-[#ff00ff]' },
    { number: '9', label: 'Network Protocols', color: 'text-[#ffff00]' },
    { number: '6', label: 'Project Domains', color: 'text-[#00ff41]' },
    { number: '95%', label: 'Success Rate', color: 'text-[#00ffff]' }
  ];

  const milestones = [
    {
      year: '2021',
      title: 'Foundation Development',
      description: 'Memulai perjalanan development dengan basic programming dan system concepts',
      achievement: 'Setup development environment dan basic tools'
    },
    {
      year: '2022',
      title: 'AI Systems Exploration',
      description: 'Mulai mengembangkan AI systems dan machine learning projects',
      achievement: 'First AI models dan basic ML implementations'
    },
    {
      year: '2023',
      title: 'Major Breakthrough',
      description: 'NexOS development dan TCP/IP stack implementation dari scratch',
      achievement: '5,023 LOC OS dengan 9 network protocols'
    },
    {
      year: '2024',
      title: 'Multi-Domain Mastery',
      description: 'Complete 10+ projects across 6 domains dengan 63,793 files',
      achievement: 'Full stack systems dari OS ke AI applications'
    }
  ];

  return (
    <section className="container mx-auto px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto"
      >
        <div className="text-center mb-12">
          <motion.h1
            className="pixel-text text-[#00ff41] text-4xl md:text-5xl mb-6"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
          >
            PRESTASI & PENCAPAIAN
          </motion.h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Perjalanan dan pencapaian dalam pengembangan AI untuk pertanian
          </p>
        </div>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, staggerChildren: 0.1 }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.05 * index }}
              whileHover={{ scale: 1.1, y: -5 }}
              className="pixel-card p-4 text-center"
            >
              <div className={`pixel-text text-2xl mb-2 ${stat.color}`}>
                {stat.number}
              </div>
              <div className="text-xs text-gray-300">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className="pixel-card p-6 h-full">
                <div className="flex items-start justify-between mb-4">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className={achievement.color}
                  >
                    <achievement.icon size={24} />
                  </motion.div>
                  <span className="text-xs text-gray-400">{achievement.date}</span>
                </div>
                
                <h3 className="pixel-text text-[#00ffff] text-sm mb-2">
                  {achievement.title}
                </h3>
                
                <p className="text-gray-300 text-sm mb-3">
                  {achievement.description}
                </p>
                
                <div className="flex justify-between items-center">
                  <span className="text-xs px-2 py-1 bg-[#1a1a2e] border border-[#333366] text-[#00ff41]">
                    {achievement.category}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="pixel-card p-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h2 className="pixel-text text-[#00ff41] text-2xl mb-8 text-center">
            PERJALANAN SUKSES
          </h2>
          
          <div className="grid md:grid-cols-4 gap-6">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ scale: 1.05 }}
                className="text-center"
              >
                <div className="pixel-text text-[#00ffff] text-lg mb-3">
                  {milestone.year}
                </div>
                <div className="bg-[#1a1a2e] border-2 border-[#333366] p-4 rounded-lg">
                  <h4 className="font-bold text-[#00ff41] text-sm mb-2">
                    {milestone.title}
                  </h4>
                  <p className="text-xs text-gray-300 mb-3">
                    {milestone.description}
                  </p>
                  <div className="text-xs text-[#ffff00]">
                    ✨ {milestone.achievement}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <div className="pixel-text text-[#ffff00] text-lg mb-4">
            TERUS BERKEMBANG 🚀
          </div>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Perjalanan ini masih berlanjut. Setiap hari adalah kesempatan baru untuk belajar, 
            berinovasi, dan memberikan dampak positif melalui teknologi AI.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
