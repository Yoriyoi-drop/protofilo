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
  Terminal,
  Zap,
  Sprout
} from 'lucide-react';

export default function SkillsSection() {
  const skillCategories = [
    {
      title: 'AI / DATA',
      color: 'text-[#00ff41]',
      skills: [
        { name: 'Python', level: 98, icon: Brain },
        { name: 'PyTorch', level: 95, icon: Brain },
        { name: 'TensorFlow', level: 92, icon: Brain },
        { name: 'OpenCV', level: 90, icon: Image },
        { name: 'Pandas', level: 94, icon: Database },
        { name: 'Scikit-learn', level: 93, icon: Brain },
      ]
    },
    {
      title: 'SYSTEMS',
      color: 'text-[#00ffff]',
      skills: [
        { name: 'Linux', level: 97, icon: Terminal },
        { name: 'Git', level: 95, icon: Github },
        { name: 'Docker', level: 88, icon: Container },
        { name: 'Kubernetes', level: 82, icon: Container },
        { name: 'CI/CD', level: 85, icon: Code },
        { name: 'Cloud Platforms', level: 87, icon: Database },
      ]
    },
    {
      title: 'LOW LEVEL',
      color: 'text-[#ff00ff]',
      skills: [
        { name: 'Rust', level: 93, icon: Code },
        { name: 'C/C++', level: 88, icon: Terminal },
        { name: 'Assembly', level: 75, icon: Terminal },
        { name: 'System Programming', level: 85, icon: Terminal },
        { name: 'Memory Management', level: 82, icon: Database },
        { name: 'Performance Optimization', level: 90, icon: Zap },
      ]
    },
    {
      title: 'ML SPECIALIZATIONS',
      color: 'text-[#ffff00]',
      skills: [
        { name: 'Computer Vision', level: 94, icon: Image },
        { name: 'Deep Learning', level: 92, icon: Brain },
        { name: 'Transformers', level: 85, icon: Brain },
        { name: 'YOLO / Object Detection', level: 88, icon: Image },
        { name: 'Time Series Analysis', level: 83, icon: BarChart3 },
        { name: 'Transfer Learning', level: 89, icon: Brain },
      ]
    },
    {
      title: 'AGRICULTURE AI',
      color: 'text-[#00ff41]',
      skills: [
        { name: 'Plant Pathology', level: 78, icon: Sprout },
        { name: 'Satellite Imagery', level: 82, icon: Image },
        { name: 'Sensor Data Analysis', level: 85, icon: Database },
        { name: 'Precision Agriculture', level: 80, icon: Sprout },
        { name: 'Crop Modeling', level: 76, icon: BarChart3 },
        { name: 'Environmental Data', level: 81, icon: Database },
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
            Core AI and systems skills for agricultural technology development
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
            CORE COMPETENCIES
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="text-[#00ff41] font-bold">AI/ML Engineering</div>
              <p className="text-sm text-gray-300">Deep learning, computer vision, agricultural AI models</p>
            </div>
            <div className="space-y-2">
              <div className="text-[#00ffff] font-bold">Systems Development</div>
              <p className="text-sm text-gray-300">High-performance computing, edge AI, optimization</p>
            </div>
            <div className="space-y-2">
              <div className="text-[#ff00ff] font-bold">Agriculture Domain</div>
              <p className="text-sm text-gray-300">Plant pathology, precision farming, crop science</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
