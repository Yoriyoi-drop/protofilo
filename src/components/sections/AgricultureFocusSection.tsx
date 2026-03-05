'use client';

import { motion } from 'framer-motion';
import { Sprout, Brain, Target, TrendingUp, Leaf, Droplets } from 'lucide-react';

export default function AgricultureFocusSection() {
  const focusAreas = [
    {
      icon: Sprout,
      title: 'Plant Disease Detection',
      description: 'Early identification of plant diseases using computer vision and deep learning',
      color: 'text-[#00ff41]'
    },
    {
      icon: Leaf,
      title: 'Crop Classification',
      description: 'Automated crop identification from satellite imagery and drone data',
      color: 'text-[#00ffff]'
    },
    {
      icon: TrendingUp,
      title: 'Yield Prediction',
      description: 'ML models for accurate crop yield forecasting using historical and environmental data',
      color: 'text-[#ff00ff]'
    },
    {
      icon: Droplets,
      title: 'Soil Analysis AI',
      description: 'Intelligent soil nutrient analysis and recommendation systems',
      color: 'text-[#ffff00]'
    }
  ];

  const goals = [
    {
      icon: Target,
      title: 'Build 24 Agriculture AI Models',
      description: 'Complete suite of AI tools covering the entire agriculture lifecycle',
      color: 'text-[#00ff41]'
    },
    {
      icon: Brain,
      title: 'Advance Agricultural AI Research',
      description: 'Push boundaries of AI applications in sustainable farming',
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
            AI AGRICULTURE INITIATIVE
          </motion.h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Transforming agriculture through artificial intelligence and machine learning
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {focusAreas.map((area, index) => (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * index }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="pixel-card p-6 h-full">
                <div className="flex items-start space-x-4">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className={`${area.color} flex-shrink-0`}
                  >
                    <area.icon size={32} />
                  </motion.div>
                  <div>
                    <h3 className={`pixel-text text-lg mb-2 ${area.color}`}>
                      {area.title}
                    </h3>
                    <p className="text-gray-300 text-sm">
                      {area.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="pixel-card p-8 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="pixel-text text-[#ffff00] text-2xl mb-8">
            GOALS & TARGETS
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {goals.map((goal, index) => (
              <motion.div
                key={goal.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + 0.1 * index }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="flex flex-col items-center space-y-3">
                  <motion.div
                    whileHover={{ rotate: 180 }}
                    transition={{ duration: 0.3 }}
                    className={goal.color}
                  >
                    <goal.icon size={40} />
                  </motion.div>
                  <h3 className={`pixel-text text-lg ${goal.color}`}>
                    {goal.title}
                  </h3>
                  <p className="text-gray-300 text-sm max-w-xs">
                    {goal.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="mt-12 pixel-card p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <h3 className="pixel-text text-[#00ff41] text-xl mb-4 text-center">
            IMPACT VISION
          </h3>
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div className="space-y-2">
              <div className="text-[#00ffff] font-bold text-2xl">50%</div>
              <p className="text-sm text-gray-300">Reduction in crop loss through early disease detection</p>
            </div>
            <div className="space-y-2">
              <div className="text-[#ff00ff] font-bold text-2xl">30%</div>
              <p className="text-sm text-gray-300">Increase in yield accuracy with AI predictions</p>
            </div>
            <div className="space-y-2">
              <div className="text-[#ffff00] font-bold text-2xl">1M+</div>
              <p className="text-sm text-gray-300">Farmers impacted by accessible AI tools</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
