'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Github, Brain, Image, BarChart, Zap, Sprout, Cpu, Terminal, Database, Globe, Shield, Layers, Code, Server, Activity } from 'lucide-react';

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Projects', icon: Layers },
    { id: 'ai-systems', label: 'AI Systems', icon: Brain },
    { id: 'operating-systems', label: 'Operating Systems', icon: Cpu },
    { id: 'web-applications', label: 'Web Applications', icon: Globe },
    { id: 'tools', label: 'Development Tools', icon: Code },
    { id: 'agriculture', label: 'AI Agriculture', icon: Sprout }
  ];

  const projects = [
    // AI Systems
    {
      title: 'AIEIS - Earthquake Detection',
      description: 'Advanced Independent Earthquake Intelligence System - Sistem deteksi gempa mandiri tingkat lanjut dengan real-time detection dan prediction engine',
      category: 'ai-systems',
      tech: ['Go', 'React', 'Rust', 'Python', 'AI/ML'],
      status: 'Development Phase',
      github: 'https://github.com/whale-d/ai-systems/AIEIS',
      icon: Activity,
      color: 'text-[#00ff41]',
      featured: true,
      details: 'Real-time earthquake detection, prediction engine, monitoring dashboard'
    },
    {
      title: 'NEX-AI - Multi-Layer Architecture',
      description: 'Multi-Layer AI Architecture System dengan 20 layer distribusi bahasa strategis untuk core engine, security, orchestration, dan API gateway',
      category: 'ai-systems',
      tech: ['C++', 'Rust', 'Go', 'TypeScript'],
      status: 'Development Phase',
      github: 'https://github.com/whale-d/ai-systems/nex-ai',
      icon: Layers,
      color: 'text-[#00ffff]',
      details: '20-layer AI architecture, core engine, security layer, orchestration'
    },
    {
      title: 'AegisCore - AI Security Core',
      description: 'Global AI Security System dengan 15-tier planetary security intelligence, quantum-safe encryption, dan multi-jurisdiction compliance',
      category: 'ai-systems',
      tech: ['Rust', 'YAML Config', 'Multi-ledger'],
      status: 'Development Phase',
      github: 'https://github.com/whale-d/ai-systems/AegisCore',
      icon: Shield,
      color: 'text-[#ff00ff]',
      details: '15-tier security, quantum-safe, planetary defense mesh, trust fabric'
    },
    
    // Operating Systems
    {
      title: 'NexOS - Web3 Native OS',
      description: 'Production-grade operating system kernel untuk Web3/Web4 dengan complete TCP/IP stack, 9 network protocols, dan cryptographic foundation',
      category: 'operating-systems',
      tech: ['Rust', 'Assembly', 'x86_64', 'TCP/IP'],
      status: 'Development Phase',
      github: 'https://github.com/whale-d/operating-systems/nexos',
      icon: Cpu,
      color: 'text-[#00ff41]',
      featured: true,
      details: '9 protocols (HTTP, DNS, DHCP, TCP, UDP, ICMP, IPv4, ARP, Ethernet), SHA-256 crypto, custom bootloader'
    },
    {
      title: 'NexBoots - Experimental OS',
      description: 'Sistem operasi eksperimental dari nol menggunakan C/C++ untuk AI & gaming dengan 2-stage bootloader dan kernel 32-bit',
      category: 'operating-systems',
      tech: ['C/C++', 'Assembly', 'x86'],
      status: 'Development Phase',
      github: 'https://github.com/whale-d/operating-systems/nexboots',
      icon: Terminal,
      color: 'text-[#ffff00]',
      details: '2-stage bootloader, 32-bit kernel, VGA driver, AI framework (planned)'
    },
    
    // Web Applications
    {
      title: 'AgroNex - Smart Farm Control',
      description: 'Platform manajemen pertanian modern berbasis software dengan rule-based engine, dashboard monitoring, dan analisis hasil panen',
      category: 'web-applications',
      tech: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'Bootstrap'],
      status: 'Development Phase',
      github: 'https://github.com/whale-d/web-applications/AgroNex',
      icon: Sprout,
      color: 'text-[#00ff41]',
      featured: true,
      details: 'Smart farm dashboard, rule engine, crop analysis, IoT-ready, multi-user system'
    },
    
    // Development Tools
    {
      title: 'Kompres Lossless',
      description: 'Alat kompresi gambar lossless dengan optimasi PNG/JPEG dan archive creation untuk backup dengan ukuran minimal',
      category: 'tools',
      tech: ['Python', 'Pillow', 'tar.xz'],
      status: 'Development Phase',
      github: 'https://github.com/whale-d/development-tools/k',
      icon: Image,
      color: 'text-[#00ffff]',
      details: 'PNG/JPEG optimization, lossless compression, archive creation'
    },
    {
      title: 'Encrypt Utility',
      description: 'Tool enkripsi/dekripsi data untuk keamanan file dan komunikasi',
      category: 'tools',
      tech: ['TBD'],
      status: 'Development Phase',
      github: 'https://github.com/whale-d/development-tools/encrypt',
      icon: Shield,
      color: 'text-[#ff00ff]',
      details: 'Data encryption/decryption utility'
    },
    
    // System Orchestration
    {
      title: 'Project-4 Orchestrator',
      description: 'System Control & Orchestration Core dengan multi-language orchestration (6 layer): Nim, Rust, Zig, Lua, Elixir, WASM',
      category: 'ai-systems',
      tech: ['Nim', 'Rust', 'Zig', 'Lua', 'Elixir', 'WASM'],
      status: 'Development Phase',
      github: 'https://github.com/whale-d/system-orchestrator/project-4',
      icon: Server,
      color: 'text-[#00ff41]',
      featured: true,
      details: '6-layer orchestration, stateless control, resource scheduling, hardware probing (<5ms latency)'
    },
    
    // AI Agriculture (Original Projects)
    {
      title: 'Plant Disease Detection',
      description: 'CNN-based system untuk identifikasi penyakit tanaman early-stage menggunakan 12,000 leaf images',
      category: 'agriculture',
      tech: ['PyTorch', 'ResNet50', 'Computer Vision'],
      status: 'Development Phase',
      github: 'https://github.com/whale-d/plant-disease',
      icon: Sprout,
      color: 'text-[#00ff41]',
      accuracy: '94%',
      details: '12K leaf images from PlantVillage, CNN ResNet50 architecture'
    },
    {
      title: 'Crop Classification System',
      description: 'Vision Transformer untuk identifikasi tanaman akurat menggunakan 25,000 satellite images',
      category: 'agriculture',
      tech: ['TensorFlow', 'ViT', 'Satellite Imagery'],
      status: 'Development Phase',
      github: 'https://github.com/whale-d/crop-classification',
      icon: Image,
      color: 'text-[#00ffff]',
      accuracy: '91%',
      details: '25K satellite images, Vision Transformer architecture'
    },
    {
      title: 'Yield Prediction Model',
      description: 'Random Forest + LSTM untuk prediksi hasil panen menggunakan 10 years historical data dengan weather patterns',
      category: 'agriculture',
      tech: ['Random Forest', 'LSTM', 'Time Series'],
      status: 'Development Phase',
      github: 'https://github.com/whale-d/yield-prediction',
      icon: BarChart,
      color: 'text-[#ff00ff]',
      accuracy: '87%',
      details: '10 years yield data + weather patterns, hybrid RF+LSTM model'
    },
    {
      title: 'Soil Analysis AI',
      description: 'Gradient Boosting untuk analisis tanah cepat menggunakan 8,500 soil samples dengan chemical analysis',
      category: 'agriculture',
      tech: ['Scikit-learn', 'XGBoost', 'Soil Science'],
      status: 'Development Phase',
      github: 'https://github.com/whale-d/soil-analysis',
      icon: Database,
      color: 'text-[#ffff00]',
      accuracy: '89%',
      details: '8.5K soil samples, XGBoost for nutrient prediction'
    },
    {
      title: 'Pest Detection System',
      description: 'YOLO v8 object detection untuk deteksi pest early-stage menggunakan 15,000 pest images',
      category: 'agriculture',
      tech: ['YOLO v8', 'Object Detection', 'PyTorch'],
      status: 'Development Phase',
      github: 'https://github.com/whale-d/pest-detection',
      icon: Brain,
      color: 'text-[#00ff41]',
      accuracy: '92%',
      details: '15K pest images, real-time YOLO v8 detection'
    },
    {
      title: 'Irrigation Optimization',
      description: 'Reinforcement Learning untuk optimasi irigasi menggunakan 5 years sensor data dari smart farms',
      category: 'agriculture',
      tech: ['Reinforcement Learning', 'IoT Sensors', 'Optimization'],
      status: 'Development Phase',
      github: 'https://github.com/whale-d/irrigation-ai',
      icon: Zap,
      color: 'text-[#00ffff]',
      accuracy: '85%',
      details: '5 years IoT sensor data, RL-based water optimization'
    }
  ];

  const filteredProjects = activeCategory === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <section className="container mx-auto px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto"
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
          <p className="text-gray-300 text-lg max-w-3xl mx-auto mb-8">
            {projects.length} AI/ML projects across {categories.length - 1} domains - From operating systems to agricultural AI
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat, index) => (
            <motion.button
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setActiveCategory(cat.id)}
              className={`pixel-card px-4 py-3 flex items-center gap-2 cursor-pointer transition-all ${
                activeCategory === cat.id 
                  ? 'bg-[#00ff41] text-[#0f0f23]' 
                  : 'bg-[#1a1a2e] text-[#00ff41] hover:bg-[#2a2a4e]'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <cat.icon size={18} />
              <span className="pixel-text text-xs md:text-sm">{cat.label}</span>
              {activeCategory === cat.id && (
                <span className="ml-2 px-2 py-0.5 bg-[#0f0f23] text-[#00ff41] text-xs rounded">
                  {cat.id === 'all' ? projects.length : projects.filter(p => p.category === cat.id).length}
                </span>
              )}
            </motion.button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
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
                  <div className="flex flex-col items-end gap-1">
                    {project.featured && (
                      <span className="pixel-text text-[#ffff00] text-xs">
                        FEATURED
                      </span>
                    )}
                    {project.accuracy && (
                      <div className="pixel-text text-[#00ff41] text-xs">
                        {project.accuracy}
                      </div>
                    )}
                  </div>
                </div>

                <h3 className="pixel-text text-[#00ffff] text-sm mb-2">
                  {project.title}
                </h3>

                <p className="text-gray-300 text-xs mb-4 flex-grow">
                  {project.description}
                </p>

                <div className="space-y-3">
                  <div className="text-xs">
                    <div className="text-gray-400 mb-1">Details:</div>
                    <div className="text-gray-300">{project.details}</div>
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

                  <div className="flex items-center justify-between pt-2">
                    <span className="pixel-text text-[#ff00ff] text-xs">
                      {project.status}
                    </span>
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
            PROJECT STATISTICS
          </h3>
          <p className="text-gray-300 mb-6">
            Comprehensive AI/ML portfolio spanning multiple domains and technologies.
          </p>
          <div className="grid md:grid-cols-4 gap-4 text-sm">
            <div>
              <div className="text-[#00ff41] font-bold mb-1">{projects.length} Projects</div>
              <div className="text-gray-400">Across {categories.length - 1} domains</div>
            </div>
            <div>
              <div className="text-[#00ffff] font-bold mb-1">
                {projects.filter(p => p.category === 'ai-systems').length + projects.filter(p => p.category === 'agriculture').length} AI Models
              </div>
              <div className="text-gray-400">AI systems & agriculture</div>
            </div>
            <div>
              <div className="text-[#ff00ff] font-bold mb-1">
                {projects.filter(p => p.featured).length} Featured
              </div>
              <div className="text-gray-400">Production-ready projects</div>
            </div>
            <div>
              <div className="text-[#ffff00] font-bold mb-1">63,793+ LOC</div>
              <div className="text-gray-400">Total codebase size</div>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-[#333366]">
            <div className="text-gray-400 text-xs mb-3">Active Domains</div>
            <div className="flex flex-wrap justify-center gap-2">
              {categories.filter(c => c.id !== 'all').map(cat => (
                <span key={cat.id} className="px-3 py-1 bg-[#1a1a2e] border border-[#333366] text-xs text-[#00ff41]">
                  {cat.label}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
