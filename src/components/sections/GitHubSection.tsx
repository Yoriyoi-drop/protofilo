'use client';

import { motion } from 'framer-motion';
import { Github, ExternalLink, Code, GitBranch, Star, Users, Brain, Sprout, Image, BarChart, Database, Zap } from 'lucide-react';

export default function GitHubSection() {
  const repositories = [
    {
      name: 'ai-agriculture-models',
      description: 'Complete collection of agricultural AI models including disease detection, crop classification, and yield prediction',
      language: 'Python',
      stars: 234,
      forks: 45,
      url: 'https://github.com/username/ai-agriculture-models',
      icon: Brain,
      color: 'text-[#00ff41]',
      featured: true
    },
    {
      name: 'plant-disease-detection',
      description: 'CNN-based plant disease detection using ResNet50 with PlantVillage dataset',
      language: 'Python',
      stars: 156,
      forks: 28,
      url: 'https://github.com/username/plant-disease-detection',
      icon: Sprout,
      color: 'text-[#00ffff]'
    },
    {
      name: 'crop-classification-vit',
      description: 'Vision Transformer implementation for crop classification from satellite imagery',
      language: 'Python',
      stars: 89,
      forks: 12,
      url: 'https://github.com/username/crop-classification-vit',
      icon: Image,
      color: 'text-[#ff00ff]'
    },
    {
      name: 'yield-prediction-ml',
      description: 'Machine learning models for crop yield prediction using historical and weather data',
      language: 'Python',
      stars: 67,
      forks: 15,
      url: 'https://github.com/username/yield-prediction-ml',
      icon: BarChart,
      color: 'text-[#ffff00]'
    },
    {
      name: 'soil-analysis-ai',
      description: 'Soil nutrient analysis and recommendation system using gradient boosting',
      language: 'Python',
      stars: 45,
      forks: 8,
      url: 'https://github.com/username/soil-analysis-ai',
      icon: Database,
      color: 'text-[#00ff41]'
    },
    {
      name: 'pest-detection-yolo',
      description: 'YOLO v8 implementation for real-time pest detection in agricultural settings',
      language: 'Python',
      stars: 112,
      forks: 19,
      url: 'https://github.com/username/pest-detection-yolo',
      icon: Zap,
      color: 'text-[#00ffff]'
    }
  ];

  const stats = [
    { label: 'Total Repositories', value: '6+', icon: GitBranch, color: 'text-[#00ff41]' },
    { label: 'Total Stars', value: '700+', icon: Star, color: 'text-[#00ffff]' },
    { label: 'Total Forks', value: '125+', icon: Code, color: 'text-[#ff00ff]' },
    { label: 'Contributors', value: '30+', icon: Users, color: 'text-[#ffff00]' }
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
            GITHUB PROJECTS
          </motion.h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Open source agricultural AI models and tools for the community
          </p>
        </div>

        <motion.div
          className="grid md:grid-cols-4 gap-4 mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 + 0.1 * index }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="pixel-card p-4 text-center">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className={`${stat.color} flex justify-center mb-2`}
                >
                  <stat.icon size={24} />
                </motion.div>
                <div className="pixel-text text-xl mb-1">
                  {stat.value}
                </div>
                <div className="text-gray-400 text-xs">
                  {stat.label}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {repositories.map((repo, index) => (
            <motion.div
              key={repo.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              whileHover={{ y: -5, scale: 1.02 }}
            >
              <div className="pixel-card p-6 h-full flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                      className={repo.color}
                    >
                      <repo.icon size={20} />
                    </motion.div>
                    <div>
                      {repo.featured && (
                        <span className="pixel-text text-[#ffff00] text-xs">
                          FEATURED
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="text-xs text-gray-400">
                    {repo.language}
                  </div>
                </div>

                <h3 className={`pixel-text text-sm mb-2 ${repo.color}`}>
                  {repo.name}
                </h3>
                
                <p className="text-gray-300 text-xs mb-4 flex-grow">
                  {repo.description}
                </p>

                <div className="flex items-center justify-between text-xs text-gray-400 mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Star size={12} />
                      <span>{repo.stars}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <GitBranch size={12} />
                      <span>{repo.forks}</span>
                    </div>
                  </div>
                </div>

                <motion.a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 bg-[#1a1a2e] border border-[#333366] text-[#00ff41] hover:text-[#00ffff] hover:border-[#00ffff] py-2 px-4 text-xs"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Github size={14} />
                  <span>View Repository</span>
                  <ExternalLink size={12} />
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="pixel-card p-8 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <h3 className="pixel-text text-[#ffff00] text-xl mb-4">
            OPEN SOURCE PHILOSOPHY
          </h3>
          <p className="text-gray-300 mb-6 max-w-3xl mx-auto">
            All agricultural AI models are open source to accelerate research, enable collaboration, 
            and ensure farmers worldwide have access to cutting-edge technology. 
            We believe in democratizing AI for sustainable agriculture.
          </p>
          <div className="grid md:grid-cols-3 gap-6 text-sm">
            <div className="space-y-2">
              <div className="text-[#00ff41] font-bold">Collaborative Development</div>
              <p className="text-gray-400">Community contributions and peer review improve model quality</p>
            </div>
            <div className="space-y-2">
              <div className="text-[#00ffff] font-bold">Transparent Research</div>
              <p className="text-gray-400">Open code enables reproducibility and scientific validation</p>
            </div>
            <div className="space-y-2">
              <div className="text-[#ff00ff] font-bold">Global Accessibility</div>
              <p className="text-gray-400">Free access for researchers and farmers in developing regions</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="mt-8 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          <motion.a
            href="https://github.com/username"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 bg-[#00ff41] bg-opacity-10 border-2 border-[#00ff41] text-[#00ff41] hover:bg-[#00ff41] hover:text-[#0f0f23] py-3 px-6 pixel-text"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Github size={20} />
            <span>VIEW ALL REPOSITORIES</span>
            <ExternalLink size={16} />
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
}
