'use client';

import { motion } from 'framer-motion';
import { FlaskConical, Brain, GitBranch, Lightbulb, TrendingUp, Zap } from 'lucide-react';

export default function ResearchSection() {
  const experiments = [
    {
      title: 'CNN vs Vision Transformer for Crop Classification',
      description: 'Comparative analysis of convolutional neural networks and vision transformers for multi-crop classification using satellite imagery',
      status: 'In Progress',
      findings: 'ViT shows 3% better accuracy but requires 4x more computational resources',
      dataset: '25K satellite images',
      framework: 'PyTorch + TensorFlow',
      icon: Brain,
      color: 'text-[#00ff41]',
      progress: 65
    },
    {
      title: 'Dataset Augmentation Methods for Plant Disease',
      description: 'Systematic evaluation of augmentation techniques including rotation, scaling, color jittering, and GAN-based synthetic data generation',
      status: 'Completed',
      findings: 'Combined augmentation improved model robustness by 18% on unseen disease samples',
      dataset: 'PlantVillage + custom collection',
      framework: 'Albumentations + StyleGAN2',
      icon: FlaskConical,
      color: 'text-[#00ffff]',
      progress: 100
    },
    {
      title: 'Rust-based AI Inference Optimization',
      description: 'Implementation of plant disease detection models in Rust for edge deployment with focus on memory efficiency and inference speed',
      status: 'In Progress',
      findings: 'Rust implementation shows 40% faster inference and 60% lower memory usage compared to Python',
      dataset: 'ResNet50 models',
      framework: 'Rust + tch-rs + ONNX',
      icon: Zap,
      color: 'text-[#ff00ff]',
      progress: 45
    },
    {
      title: 'Transfer Learning for Rare Crop Diseases',
      description: 'Investigation of transfer learning techniques for detecting rare plant diseases with limited training data',
      status: 'Planning',
      findings: 'Preliminary results show promise with few-shot learning approaches',
      dataset: 'Rare disease samples (< 100 per class)',
      framework: 'PyTorch + Meta-Learning',
      icon: Lightbulb,
      color: 'text-[#ffff00]',
      progress: 15
    },
    {
      title: 'Multi-Modal Fusion for Yield Prediction',
      description: 'Integration of satellite imagery, weather data, and soil sensors using attention-based fusion networks',
      status: 'In Progress',
      findings: 'Multi-modal approach improves yield prediction accuracy by 12% over single-modality models',
      dataset: '5 years of farm sensor data',
      framework: 'PyTorch + Transformers',
      icon: TrendingUp,
      color: 'text-[#00ff41]',
      progress: 70
    },
    {
      title: 'Active Learning for Data Annotation',
      description: 'Development of active learning strategies to minimize manual annotation requirements for agricultural datasets',
      status: 'Completed',
      findings: 'Reduced annotation effort by 75% while maintaining 95% of model performance',
      dataset: 'Unlabeled field images',
      framework: 'Python + scikit-learn',
      icon: GitBranch,
      color: 'text-[#00ffff]',
      progress: 100
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed': return 'text-[#00ff41]';
      case 'In Progress': return 'text-[#00ffff]';
      case 'Planning': return 'text-[#ffff00]';
      default: return 'text-gray-400';
    }
  };

  const getProgressColor = (progress: number) => {
    if (progress === 100) return 'bg-[#00ff41]';
    if (progress >= 50) return 'bg-[#00ffff]';
    return 'bg-[#ffff00]';
  };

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
            RESEARCH & EXPERIMENTS
          </motion.h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Ongoing research experiments to advance agricultural AI capabilities
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {experiments.map((experiment, index) => (
            <motion.div
              key={experiment.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="pixel-card p-6 h-full">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                      className={experiment.color}
                    >
                      <experiment.icon size={20} />
                    </motion.div>
                    <div>
                      <h3 className={`pixel-text text-sm ${experiment.color} mb-1`}>
                        {experiment.title}
                      </h3>
                      <div className={`text-xs ${getStatusColor(experiment.status)}`}>
                        {experiment.status}
                      </div>
                    </div>
                  </div>
                  <div className="text-xs text-gray-400">
                    {experiment.progress}%
                  </div>
                </div>

                <p className="text-gray-300 text-xs mb-4">
                  {experiment.description}
                </p>

                <div className="space-y-3">
                  <div className="text-xs">
                    <span className="text-gray-400">Key Findings:</span>
                    <p className="text-gray-300 mt-1">{experiment.findings}</p>
                  </div>
                  
                  <div className="text-xs">
                    <span className="text-gray-400">Dataset:</span>
                    <span className="text-gray-300 ml-1">{experiment.dataset}</span>
                  </div>
                  
                  <div className="text-xs">
                    <span className="text-gray-400">Framework:</span>
                    <span className="text-gray-300 ml-1">{experiment.framework}</span>
                  </div>

                  <div className="w-full bg-gray-700 h-2 rounded-sm overflow-hidden">
                    <motion.div
                      className={`h-full ${getProgressColor(experiment.progress)}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${experiment.progress}%` }}
                      transition={{ 
                        delay: 0.5 + 0.1 * index,
                        duration: 1,
                        ease: 'easeOut'
                      }}
                    />
                  </div>
                </div>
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
            RESEARCH METHODOLOGY
          </h3>
          <p className="text-gray-300 mb-6 max-w-3xl mx-auto">
            Our research follows rigorous scientific methodology with emphasis on reproducibility, 
            statistical significance, and real-world applicability in agricultural settings.
          </p>
          <div className="grid md:grid-cols-4 gap-6 text-sm">
            <div className="space-y-2">
              <div className="text-[#00ff41] font-bold">Hypothesis</div>
              <p className="text-gray-400">Clear research questions with measurable outcomes</p>
            </div>
            <div className="space-y-2">
              <div className="text-[#00ffff] font-bold">Experimentation</div>
              <p className="text-gray-400">Controlled experiments with proper baselines</p>
            </div>
            <div className="space-y-2">
              <div className="text-[#ff00ff] font-bold">Validation</div>
              <p className="text-gray-400">Cross-validation and independent testing</p>
            </div>
            <div className="space-y-2">
              <div className="text-[#ffff00] font-bold">Publication</div>
              <p className="text-gray-400">Open source code and detailed documentation</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="mt-12 pixel-card p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          <h3 className="pixel-text text-[#00ff41] text-xl mb-6 text-center">
            UPCOMING RESEARCH DIRECTIONS
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center space-y-3">
              <motion.div
                whileHover={{ rotate: 180 }}
                transition={{ duration: 0.3 }}
                className="text-[#00ffff] flex justify-center"
              >
                <Brain size={32} />
              </motion.div>
              <h4 className="pixel-text text-sm text-[#00ffff]">
                Federated Learning
              </h4>
              <p className="text-xs text-gray-400">
                Privacy-preserving collaborative learning across multiple farms
              </p>
            </div>
            <div className="text-center space-y-3">
              <motion.div
                whileHover={{ rotate: 180 }}
                transition={{ duration: 0.3 }}
                className="text-[#ff00ff] flex justify-center"
              >
                <Zap size={32} />
              </motion.div>
              <h4 className="pixel-text text-sm text-[#ff00ff]">
                Edge AI Optimization
              </h4>
              <p className="text-xs text-gray-400">
                Efficient models for deployment on low-power agricultural devices
              </p>
            </div>
            <div className="text-center space-y-3">
              <motion.div
                whileHover={{ rotate: 180 }}
                transition={{ duration: 0.3 }}
                className="text-[#ffff00] flex justify-center"
              >
                <Lightbulb size={32} />
              </motion.div>
              <h4 className="pixel-text text-sm text-[#ffff00]">
                Explainable AI
              </h4>
              <p className="text-xs text-gray-400">
                Interpretable models for farmer trust and decision support
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
