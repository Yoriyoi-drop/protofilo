'use client';

import { motion } from 'framer-motion';
import { Calendar, Target, Rocket, CheckCircle, TrendingUp, Globe, Database } from 'lucide-react';

export default function RoadmapSection() {
  const phases = [
    {
      year: '2026',
      title: 'Foundation Phase',
      status: 'active',
      items: [
        {
          title: 'Dataset Collection',
          description: 'Gather comprehensive agricultural datasets across multiple crops and conditions',
          completed: true,
          icon: Database
        },
        {
          title: 'First Model Training',
          description: 'Develop and train initial plant disease detection models',
          completed: false,
          icon: Target
        },
        {
          title: 'Research Infrastructure',
          description: 'Build experimental framework and evaluation metrics',
          completed: false,
          icon: Rocket
        }
      ],
      color: 'text-[#00ff41]'
    },
    {
      year: '2027',
      title: 'Development Phase',
      status: 'upcoming',
      items: [
        {
          title: 'Deploy Agriculture AI API',
          description: 'Launch production API for plant disease and crop classification',
          completed: false,
          icon: Globe
        },
        {
          title: 'Model Optimization',
          description: 'Improve accuracy and reduce inference time for edge deployment',
          completed: false,
          icon: TrendingUp
        },
        {
          title: 'Field Testing',
          description: 'Partner with farms for real-world validation and feedback',
          completed: false,
          icon: CheckCircle
        }
      ],
      color: 'text-[#00ffff]'
    },
    {
      year: '2028',
      title: 'Platform Phase',
      status: 'future',
      items: [
        {
          title: 'AI Agriculture Platform',
          description: 'Complete integrated platform with multiple AI tools for farmers',
          completed: false,
          icon: Rocket
        },
        {
          title: 'Mobile Applications',
          description: 'Launch mobile apps for on-field disease detection and analysis',
          completed: false,
          icon: Target
        },
        {
          title: 'Global Expansion',
          description: 'Scale to support multiple regions and crop types worldwide',
          completed: false,
          icon: Globe
        }
      ],
      color: 'text-[#ff00ff]'
    }
  ];

  const milestones = [
    {
      quarter: 'Q1 2026',
      title: 'PlantVillage Integration',
      description: 'Complete integration of PlantVillage dataset with preprocessing pipeline',
      achieved: true
    },
    {
      quarter: 'Q2 2026',
      title: 'First CNN Model',
      description: 'Deploy initial ResNet-based plant disease detection model',
      achieved: false
    },
    {
      quarter: 'Q3 2026',
      title: 'Pest Detection Beta',
      description: 'Release beta version of pest detection system',
      achieved: false
    },
    {
      quarter: 'Q4 2026',
      title: 'Yield Prediction MVP',
      description: 'Minimum viable product for crop yield forecasting',
      achieved: false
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
            AI AGRICULTURE ROADMAP
          </motion.h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Strategic timeline for building comprehensive agricultural AI solutions
          </p>
        </div>

        <div className="space-y-8 mb-12">
          {phases.map((phase, phaseIndex) => (
            <motion.div
              key={phase.year}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 * phaseIndex }}
            >
              <div className="pixel-card p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                      className={phase.color}
                    >
                      <Calendar size={32} />
                    </motion.div>
                    <div>
                      <h2 className={`pixel-text text-2xl ${phase.color}`}>
                        {phase.year}
                      </h2>
                      <p className="text-gray-400 text-sm">{phase.title}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {phase.status === 'active' && (
                      <span className="px-3 py-1 bg-[#00ff41] bg-opacity-20 border border-[#00ff41] text-[#00ff41] pixel-text text-xs">
                        ACTIVE
                      </span>
                    )}
                    {phase.status === 'upcoming' && (
                      <span className="px-3 py-1 bg-[#00ffff] bg-opacity-20 border border-[#00ffff] text-[#00ffff] pixel-text text-xs">
                        UPCOMING
                      </span>
                    )}
                    {phase.status === 'future' && (
                      <span className="px-3 py-1 bg-[#ff00ff] bg-opacity-20 border border-[#ff00ff] text-[#ff00ff] pixel-text text-xs">
                        FUTURE
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  {phase.items.map((item, itemIndex) => (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 * itemIndex }}
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="p-4 border border-gray-700 rounded-lg">
                        <div className="flex items-start space-x-3">
                          <div className="flex-shrink-0 mt-1">
                            {item.completed ? (
                              <CheckCircle size={16} className="text-[#00ff41]" />
                            ) : (
                              <div className="w-4 h-4 border-2 border-gray-500 rounded-full" />
                            )}
                          </div>
                          <div className="flex-1">
                            <h3 className="pixel-text text-sm text-gray-200 mb-2">
                              {item.title}
                            </h3>
                            <p className="text-xs text-gray-400">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="pixel-card p-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <h3 className="pixel-text text-[#ffff00] text-xl mb-6 text-center">
            2026 MILESTONES
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.quarter}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9 + 0.1 * index }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-center space-y-3">
                  <div className="pixel-text text-xs text-gray-400">
                    {milestone.quarter}
                  </div>
                  <div className="flex justify-center">
                    {milestone.achieved ? (
                      <CheckCircle size={24} className="text-[#00ff41]" />
                    ) : (
                      <div className="w-6 h-6 border-2 border-gray-500 rounded-full" />
                    )}
                  </div>
                  <h4 className="pixel-text text-sm text-gray-200">
                    {milestone.title}
                  </h4>
                  <p className="text-xs text-gray-400">
                    {milestone.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="mt-12 pixel-card p-8 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0 }}
        >
          <h3 className="pixel-text text-[#00ff41] text-xl mb-4">
            VISION 2028
          </h3>
          <p className="text-gray-300 mb-6 max-w-3xl mx-auto">
            By 2028, we aim to have deployed a comprehensive AI agriculture platform 
            serving over 1 million farmers worldwide, with 24 specialized AI models 
            covering the complete agricultural lifecycle from planting to harvest.
          </p>
          <div className="grid md:grid-cols-3 gap-6 text-sm">
            <div className="space-y-2">
              <div className="text-[#00ffff] font-bold text-2xl">24</div>
              <p className="text-gray-400">Production AI Models</p>
            </div>
            <div className="space-y-2">
              <div className="text-[#ff00ff] font-bold text-2xl">1M+</div>
              <p className="text-gray-400">Farmers Impacted</p>
            </div>
            <div className="space-y-2">
              <div className="text-[#ffff00] font-bold text-2xl">50+</div>
              <p className="text-gray-400">Countries Reached</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
