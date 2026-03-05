'use client';

import { motion } from 'framer-motion';
import { Database, Download, FileText, BarChart, TestTube, Code } from 'lucide-react';

export default function ResearchSection() {
  const datasets = [
    {
      name: 'PlantVillage Dataset',
      size: '54,000+ images',
      source: 'Open Source',
      preprocessing: 'Resizing, normalization, augmentation',
      usage: 'Disease detection models',
      accuracy: '94%'
    },
    {
      name: 'Custom Agricultural Dataset',
      size: '10,000+ samples',
      source: 'Field Collection',
      preprocessing: 'Feature engineering, outlier removal',
      usage: 'Crop recommendation system',
      accuracy: '87%'
    },
    {
      name: 'DeepWeeds Dataset',
      size: '17,000+ images',
      source: 'University Research',
      preprocessing: 'Color correction, segmentation',
      usage: 'Weed classification',
      accuracy: '91%'
    },
    {
      name: 'USDA Crop Production Data',
      size: '20+ years',
      source: 'Government Database',
      preprocessing: 'Time series cleaning, normalization',
      usage: 'Yield prediction',
      accuracy: '82%'
    }
  ];

  const researchMethods = [
    {
      title: 'Data Collection',
      description: 'Systematic gathering of agricultural data from multiple sources',
      icon: Database,
      color: 'text-[#00ff41]'
    },
    {
      title: 'Preprocessing Pipeline',
      description: 'Advanced data cleaning, normalization, and augmentation techniques',
      icon: Code,
      color: 'text-[#00ffff]'
    },
    {
      title: 'Model Training',
      description: 'State-of-the-art training procedures with hyperparameter optimization',
      icon: BarChart,
      color: 'text-[#ff00ff]'
    },
    {
      title: 'Evaluation Methods',
      description: 'Comprehensive testing using cross-validation and real-world validation',
      icon: TestTube,
      color: 'text-[#ffff00]'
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
            RESEARCH & DATASETS
          </motion.h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Comprehensive research methodology and dataset management for AI models
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {researchMethods.map((method, index) => (
            <motion.div
              key={method.title}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * index }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="pixel-card p-6 h-full">
                <div className="flex items-center space-x-4 mb-4">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className={method.color}
                  >
                    <method.icon size={28} />
                  </motion.div>
                  <h3 className="pixel-text text-[#00ffff] text-sm">
                    {method.title}
                  </h3>
                </div>
                <p className="text-gray-300 text-sm">
                  {method.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="pixel-card p-8 mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="pixel-text text-[#00ff41] text-2xl mb-6">
            DATASET COLLECTION
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {datasets.map((dataset, index) => (
              <motion.div
                key={dataset.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="bg-[#1a1a2e] border-2 border-[#333366] p-4">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-[#00ffff] font-bold text-sm">
                      {dataset.name}
                    </h3>
                    <span className="pixel-text text-[#00ff41] text-xs">
                      {dataset.accuracy}
                    </span>
                  </div>
                  
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Size:</span>
                      <span className="text-gray-300">{dataset.size}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Source:</span>
                      <span className="text-gray-300">{dataset.source}</span>
                    </div>
                    <div>
                      <span className="text-gray-400">Preprocessing:</span>
                      <div className="text-gray-300 mt-1">{dataset.preprocessing}</div>
                    </div>
                    <div>
                      <span className="text-gray-400">Usage:</span>
                      <div className="text-gray-300 mt-1">{dataset.usage}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-3 gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <div className="pixel-card p-6 text-center">
            <FileText className="text-[#00ff41] mx-auto mb-4" size={32} />
            <h3 className="pixel-text text-[#00ffff] text-sm mb-2">
              DOCUMENTATION
            </h3>
            <p className="text-gray-300 text-xs mb-4">
              Detailed documentation for all models and datasets
            </p>
            <motion.button
              className="pixel-button text-xs"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Docs
            </motion.button>
          </div>

          <div className="pixel-card p-6 text-center">
            <Download className="text-[#00ffff] mx-auto mb-4" size={32} />
            <h3 className="pixel-text text-[#ff00ff] text-sm mb-2">
              DATASET ACCESS
            </h3>
            <p className="text-gray-300 text-xs mb-4">
              Download processed datasets for research purposes
            </p>
            <motion.button
              className="pixel-button text-xs"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Download
            </motion.button>
          </div>

          <div className="pixel-card p-6 text-center">
            <Code className="text-[#ffff00] mx-auto mb-4" size={32} />
            <h3 className="pixel-text text-[#00ff41] text-sm mb-2">
              TRAINING PIPELINES
            </h3>
            <p className="text-gray-300 text-xs mb-4">
              Reproducible training code and configurations
            </p>
            <motion.button
              className="pixel-button text-xs"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Code
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
