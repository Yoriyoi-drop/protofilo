'use client';

import { motion } from 'framer-motion';
import { 
  Code, 
  Github, 
  Container, 
  Database,
  Brain,
  Image,
  BarChart3,
  Terminal
} from 'lucide-react';

export default function SkillsSection() {
  const skillCategories = [
    {
      title: 'SYSTEM PROGRAMMING',
      color: 'text-[#00ff41]',
      skills: [
        { name: 'Rust', level: 98, icon: Code },
        { name: 'Assembly', level: 95, icon: Terminal },
        { name: 'C/C++', level: 92, icon: Terminal },
        { name: 'Go', level: 90, icon: Code },
      ]
    },
    {
      title: 'AI & MACHINE LEARNING',
      color: 'text-[#00ffff]',
      skills: [
        { name: 'Python', level: 98, icon: Brain },
        { name: 'TensorFlow', level: 95, icon: Brain },
        { name: 'FastAPI', level: 93, icon: Code },
        { name: 'Data Processing', level: 95, icon: Database },
        { name: 'ML Models', level: 97, icon: Brain },
        { name: 'Computer Vision', level: 94, icon: Image },
      ]
    },
    {
      title: 'PROGRAMMING LANGUAGES',
      color: 'text-[#ff00ff]',
      skills: [
        { name: 'Language Design', level: 95, icon: Code },
        { name: 'Compiler Development', level: 93, icon: Terminal },
        { name: 'Runtime Systems', level: 90, icon: Database },
        { name: 'Parser Implementation', level: 92, icon: Code },
        { name: 'Type Systems', level: 88, icon: Code },
        { name: 'JIT Compilation', level: 85, icon: Terminal },
      ]
    },
    {
      title: 'WEB & FULL STACK',
      color: 'text-[#ffff00]',
      skills: [
        { name: 'React', level: 94, icon: Code },
        { name: 'TypeScript', level: 91, icon: Code },
        { name: 'PostgreSQL', level: 90, icon: Database },
        { name: 'Docker', level: 92, icon: Container },
        { name: 'API Design', level: 95, icon: Code },
        { name: 'WebSocket', level: 88, icon: Database },
      ]
    },
    {
      title: 'SYSTEMS & NETWORKS',
      color: 'text-[#00ff41]',
      skills: [
        { name: 'Linux/Unix', level: 97, icon: Terminal },
        { name: 'Network Protocols', level: 95, icon: Database },
        { name: 'OS Development', level: 96, icon: Terminal },
        { name: 'QEMU', level: 88, icon: Terminal },
        { name: 'Git', level: 95, icon: Github },
        { name: 'Web3/Blockchain', level: 90, icon: Database },
      ]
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
            KEAHLIAN
          </motion.h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Teknologi dan tools yang saya gunakan untuk membangun solusi AI
          </p>
        </div>

        <div className="space-y-12">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 * categoryIndex }}
            >
              <div className="pixel-card p-8">
                <h2 className={`pixel-text text-2xl mb-8 ${category.color}`}>
                  {category.title}
                </h2>
                
                <div className="grid md:grid-cols-2 gap-6">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      className="space-y-3"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 * skillIndex }}
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <motion.div
                            whileHover={{ rotate: 360 }}
                            transition={{ duration: 0.5 }}
                            className={category.color}
                          >
                            <skill.icon size={20} />
                          </motion.div>
                          <span className="font-semibold">{skill.name}</span>
                        </div>
                        <span className="text-sm text-gray-400">{skill.level}%</span>
                      </div>
                      
                      <div className="w-full bg-gray-700 h-4 rounded-sm overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-[#00ff41] to-[#00ffff]"
                          initial={{ width: 0 }}
                          animate={{ width: `${skill.level}%` }}
                          transition={{ 
                            delay: 0.5 + 0.1 * skillIndex,
                            duration: 1,
                            ease: 'easeOut'
                          }}
                          whileHover={{ opacity: 0.8 }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-12 pixel-card p-8 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <h3 className="pixel-text text-[#ffff00] text-xl mb-4">
            KEAHLIAN INTI
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="text-[#00ff41] font-bold">Programming Languages</div>
              <p className="text-sm text-gray-300">Language design, compilers, runtime systems, type checkers</p>
            </div>
            <div className="space-y-2">
              <div className="text-[#00ffff] font-bold">AI Systems Architecture</div>
              <p className="text-sm text-gray-300">Multi-layer AI, neural networks, ML frameworks, training systems</p>
            </div>
            <div className="space-y-2">
              <div className="text-[#ff00ff] font-bold">Operating Systems</div>
              <p className="text-sm text-gray-300">From-scratch OS, TCP/IP stack, kernel programming, Web3 integration</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
