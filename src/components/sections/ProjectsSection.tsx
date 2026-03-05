'use client';

import { motion } from 'framer-motion';
import { Github, ExternalLink, Brain, Image, BarChart, Zap, Sprout, Cpu, Terminal, Database } from 'lucide-react';

export default function ProjectsSection() {
  const projects = [
    {
      title: 'Plant Disease Detection',
      problem: 'Farmers struggle to identify plant diseases early, leading to crop loss and reduced yields.',
      dataset: '12,000 leaf images from PlantVillage dataset',
      model: 'CNN (ResNet50)',
      framework: 'PyTorch',
      tech: ['PyTorch', 'ResNet', 'Computer Vision', 'PlantVillage'],
      accuracy: '94%',
      status: 'Model Training',
      github: 'https://github.com/username/plant-disease',
      icon: Sprout,
      color: 'text-[#00ff41]',
      featured: true
    },
    {
      title: 'Crop Classification System',
      problem: 'Accurate crop identification is essential for precision agriculture and resource management.',
      dataset: '25,000 satellite images of agricultural fields',
      model: 'Vision Transformer',
      framework: 'TensorFlow',
      tech: ['TensorFlow', 'ViT', 'Satellite Imagery', 'Deep Learning'],
      accuracy: '91%',
      status: 'Dataset Collection',
      github: 'https://github.com/username/crop-classification',
      icon: Image,
      color: 'text-[#00ffff]'
    },
    {
      title: 'Yield Prediction Model',
      problem: 'Farmers need accurate yield predictions to optimize harvest planning and market timing.',
      dataset: '10 years of historical yield data with weather patterns',
      model: 'Random Forest + LSTM',
      framework: 'Python + TensorFlow',
      tech: ['Random Forest', 'LSTM', 'Time Series', 'Weather Data'],
      accuracy: '87%',
      status: 'Research Phase',
      github: 'https://github.com/username/yield-prediction',
      icon: BarChart,
      color: 'text-[#ff00ff]'
    },
    {
      title: 'Soil Analysis AI',
      problem: 'Traditional soil testing is slow and expensive, delaying nutrient management decisions.',
      dataset: '8,500 soil samples with chemical analysis',
      model: 'Gradient Boosting',
      framework: 'Scikit-learn',
      tech: ['Scikit-learn', 'XGBoost', 'Soil Science', 'Chemistry'],
      accuracy: '89%',
      status: 'Coming 2026',
      github: 'https://github.com/username/soil-analysis',
      icon: Database,
      color: 'text-[#ffff00]'
    },
    {
      title: 'Pest Detection System',
      problem: 'Early pest detection can prevent widespread crop damage and reduce pesticide use.',
      dataset: '15,000 images of common agricultural pests',
      model: 'YOLO v8',
      framework: 'PyTorch',
      tech: ['YOLO', 'Object Detection', 'PyTorch', 'Computer Vision'],
      accuracy: '92%',
      status: 'Dataset Collection',
      github: 'https://github.com/username/pest-detection',
      icon: Brain,
      color: 'text-[#00ff41]'
    },
    {
      title: 'Irrigation Optimization',
      problem: 'Over-irrigation wastes water and energy, while under-irrigation reduces crop yields.',
      dataset: '5 years of sensor data from smart farms',
      model: 'Reinforcement Learning',
      framework: 'Python + OpenAI Gym',
      tech: ['Reinforcement Learning', 'IoT Sensors', 'Water Management', 'Optimization'],
      accuracy: '85%',
      status: 'Research Phase',
      github: 'https://github.com/username/irrigation-ai',
      icon: Zap,
      color: 'text-[#00ffff]'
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
            AI/ML projects for sustainable agriculture and food security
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
                  <div className="pixel-text text-[#ff00ff] text-xs">
                    Status: {project.status}
                  </div>
                </div>

                <h3 className="pixel-text text-[#00ffff] text-sm mb-3">
                  {project.title}
                </h3>
                
                <div className="space-y-2 mb-4">
                  <div className="text-xs">
                    <span className="text-gray-400">Problem:</span>
                    <span className="text-gray-300 ml-1">{project.problem}</span>
                  </div>
                  <div className="text-xs">
                    <span className="text-gray-400">Dataset:</span>
                    <span className="text-gray-300 ml-1">{project.dataset}</span>
                  </div>
                  <div className="text-xs">
                    <span className="text-gray-400">Model:</span>
                    <span className="text-gray-300 ml-1">{project.model}</span>
                  </div>
                  <div className="text-xs">
                    <span className="text-gray-400">Framework:</span>
                    <span className="text-gray-300 ml-1">{project.framework}</span>
                  </div>
                </div>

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
            AI AGRICULTURE STATISTICS
          </h3>
          <p className="text-gray-300 mb-6">
            Building comprehensive AI solutions for modern agriculture challenges.
          </p>
          <div className="grid md:grid-cols-4 gap-4 text-sm">
            <div>
              <div className="text-[#00ff41] font-bold mb-1">6 AI Models</div>
              <div className="text-gray-400">Agriculture focused systems</div>
            </div>
            <div>
              <div className="text-[#00ffff] font-bold mb-1">75K+ Images</div>
              <div className="text-gray-400">Plant disease & pest datasets</div>
            </div>
            <div>
              <div className="text-[#ff00ff] font-bold mb-1">90%+ Accuracy</div>
              <div className="text-gray-400">Average model performance</div>
            </div>
            <div>
              <div className="text-[#ffff00] font-bold mb-1">24 Models Target</div>
              <div className="text-gray-400">Complete agriculture AI suite</div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
