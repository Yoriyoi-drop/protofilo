'use client';

import { motion } from 'framer-motion';
import { Github, ExternalLink, Brain, Image, BarChart, Zap, Sprout, Cpu, Terminal, Database } from 'lucide-react';

export default function ProjectsSection() {
  const projects = [
    {
      title: 'NexOS - Web3 Native Operating System',
      description: 'Complete OS from scratch dengan 5,023 LOC, 9 network protocols, Web3 foundation, dan built-in ML runtime. TCP/IP stack lengkap dengan BGP, OSPF, EIGRP implementations.',
      tech: ['Rust', 'Assembly', 'Network Stack', 'Web3', 'ML Runtime'],
      accuracy: '100%',
      dataset: '5,023 LOC production code, 9 protocols, Web3 primitives',
      github: 'https://github.com/username/nexos',
      demo: 'https://nexos.io',
      icon: Cpu,
      color: 'text-[#00ffff]',
      featured: true
    },
    {
      title: 'AgroNex - Smart Farm Control System',
      description: 'Complete agricultural platform dengan 15+ microservices, ML harvest prediction, real-time analytics, dan multi-user role system. 95% accuracy untuk prediksi panen.',
      tech: ['FastAPI', 'React', 'PostgreSQL', 'RandomForest', 'Docker'],
      accuracy: '95%',
      dataset: '15+ microservices, ML models, 15,000+ data points',
      github: 'https://github.com/username/agronex',
      demo: 'https://agronex-demo.com',
      icon: Sprout,
      color: 'text-[#00ff41]'
    },
    {
      title: 'AegisCore Ω - Multi-Tier AI System',
      description: '15-tier AI architecture dengan sovereign security, quantum-safe encryption, policy enforcement, dan multi-language integration. Complete data residency dan compliance systems.',
      tech: ['Rust', 'Go', 'Multi-Language', 'Security', 'Compliance'],
      accuracy: '99%',
      dataset: '15 tiers, 62K+ lines security code, quantum encryption',
      github: 'https://github.com/username/aegiscore',
      demo: 'https://aegiscore.ai',
      icon: Brain,
      color: 'text-[#ff00ff]'
    },
    {
      title: 'NEX2426 - Quantum Encryption Engine',
      description: 'Quantum-resistant chaos encryption dengan multiple security layers, audit trails, compression, dan advanced cryptography. Protection against classical & quantum attacks.',
      tech: ['Rust', 'Quantum Crypto', 'Chaos Theory', 'Security'],
      accuracy: '99.9%',
      dataset: 'Quantum-resistant algorithms, multi-layer encryption',
      github: 'https://github.com/username/nex2426',
      demo: 'https://nex2426.crypto',
      icon: Zap,
      color: 'text-[#ffff00]'
    },
    {
      title: 'AgriAI - Advanced Neural Network Framework',
      description: 'Complete AI framework dengan 24+ pre-trained models, GPU acceleration, mixed precision training, dan ONNX export. Plant disease classification dengan 94% accuracy.',
      tech: ['Rust', 'CUDA', 'Neural Networks', 'ML Framework', 'ONNX'],
      accuracy: '94%',
      dataset: '24+ pre-trained models, PlantVillage dataset, 82K+ LOC',
      github: 'https://github.com/username/agri-ai',
      demo: 'https://agri-ai.dev',
      icon: Brain,
      color: 'text-[#00ff41]'
    },
    {
      title: 'Whale - AI/Systems Programming Language',
      description: 'Modern programming language dengan Web3 native support, AI integration, systems programming capabilities, dan complete toolchain. Multi-backend compilation system.',
      tech: ['Rust', 'Language Design', 'Compiler', 'Web3', 'AI Integration'],
      accuracy: '100%',
      dataset: 'Complete toolchain, multi-backend, type system',
      github: 'https://github.com/username/whale-lang',
      demo: 'https://whale-lang.dev',
      icon: Terminal,
      color: 'text-[#00ffff]'
    },
    {
      title: 'Shark - Full-Stack Web Language',
      description: 'Production-ready web language dengan HTTP server, database support, authentication, WebSocket, dan modern frontend. 272/272 tests pass dengan 0 errors.',
      tech: ['Rust', 'Web Server', 'Database', 'Frontend', 'Type System'],
      accuracy: '100%',
      dataset: '272/272 tests pass, production ready, full-stack features',
      github: 'https://github.com/username/shark-lang',
      demo: 'https://shark-lang.dev',
      icon: Database,
      color: 'text-[#ff00ff]'
    },
    {
      title: 'Complete Network Stack Implementation',
      description: 'Full TCP/IP stack dengan 9 protocols: BGP (26K LOC), OSPF (21K LOC), EIGRP (19K LOC), plus TLS, QUIC, IPSec implementations.',
      tech: ['Rust', 'Network Programming', 'TCP/IP', 'BGP', 'OSPF'],
      accuracy: '100%',
      dataset: '9 protocols, 80K+ lines network code',
      github: 'https://github.com/username/network-stack',
      demo: 'https://network-stack.dev',
      icon: Terminal,
      color: 'text-[#00ff41]'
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
            PROJECTS
          </motion.h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            AI/ML projects focused on agricultural technology and computer vision
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              whileHover={{ y: -5, scale: 1.02 }}
            >
              <div className="pixel-card p-6 h-full flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className={project.color}
                  >
                    <project.icon size={32} />
                  </motion.div>
                  <div className="flex items-center space-x-2">
                    {project.featured && (
                      <span className="pixel-text text-[#ffff00] text-xs">
                        FEATURED
                      </span>
                    )}
                    <div className="pixel-text text-[#00ff41] text-xs">
                      {project.accuracy}
                    </div>
                  </div>
                </div>

                <h3 className="pixel-text text-[#00ffff] text-sm mb-3">
                  {project.title}
                </h3>
                
                <p className="text-gray-300 text-sm mb-4 flex-grow">
                  {project.description}
                </p>

                <div className="space-y-3">
                  <div>
                    <div className="text-xs text-gray-400 mb-1">Dataset:</div>
                    <div className="text-xs text-gray-300">{project.dataset}</div>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {project.tech.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-2 py-1 bg-[#1a1a2e] border border-[#333366] text-xs text-[#00ff41]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex space-x-4 pt-2">
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1 text-[#00ff41] hover:text-[#00ffff] text-xs"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Github size={14} />
                      <span>Code</span>
                    </motion.a>
                    <motion.a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1 text-[#00ff41] hover:text-[#00ffff] text-xs"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <ExternalLink size={14} />
                      <span>Demo</span>
                    </motion.a>
                  </div>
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
            STATISTIK PROJECT PRODUCTION
          </h3>
          <p className="text-gray-300 mb-6">
            8 major project production-grade dengan kompleksitas enterprise level.
          </p>
          <div className="grid md:grid-cols-4 gap-4 text-sm">
            <div>
              <div className="text-[#00ff41] font-bold mb-1">8 Major Projects</div>
              <div className="text-gray-400">Production ready systems</div>
            </div>
            <div>
              <div className="text-[#00ffff] font-bold mb-1">300K+ LOC</div>
              <div className="text-gray-400">Production quality code</div>
            </div>
            <div>
              <div className="text-[#ff00ff] font-bold mb-1">3 Languages</div>
              <div className="text-gray-400">Custom programming languages</div>
            </div>
            <div>
              <div className="text-[#ffff00] font-bold mb-1">99% Success</div>
              <div className="text-gray-400">System reliability & accuracy</div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
