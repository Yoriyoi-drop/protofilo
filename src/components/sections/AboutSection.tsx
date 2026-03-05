'use client';

import { motion } from 'framer-motion';
import { Brain, Cpu, Database, Zap, Bot, Eye, Sprout, Rocket } from 'lucide-react';

export default function AboutSection() {
  const highlights = [
    { icon: Brain, text: 'Pengembang AI/ML', color: 'text-[#00ffff]' },
    { icon: Cpu, text: 'Computer Vision', color: 'text-[#ff00ff]' },
    { icon: Database, text: 'Teknologi Pertanian', color: 'text-[#00ff41]' },
    { icon: Zap, text: 'Deployment Model', color: 'text-[#ffff00]' },
  ];

  return (
    <section className="container mx-auto px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto"
      >
        <div className="text-center mb-12">
          <motion.h1
            className="pixel-text text-[#00ff41] text-4xl md:text-6xl mb-6"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
          >
            AI.DEV
          </motion.h1>
          
          <motion.div
            className="pixel-card p-8 border-4 border-[#00ff41]"
            whileHover={{ scale: 1.02 }}
          >
            <h2 className="pixel-text text-[#00ffff] text-2xl mb-4">
              TENTANG SAYA
            </h2>
            <p className="text-lg mb-6 leading-relaxed">
              Pengembang AI yang fokus pada pertanian dan computer vision. 
              Membangun model machine learning untuk analisis tanaman dan deteksi penyakit.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Bersemangat memanfaatkan kecerdasan buatan untuk mengatasi tantangan pertanian dunia nyata. 
              Spesialis dalam mengembangkan sistem computer vision, model klasifikasi, dan mesin rekomendasi 
              yang membantu petani membuat keputusan berbasis data. Sedang mengerjakan 24+ model AI untuk berbagai 
              aplikasi pertanian.
            </p>
          </motion.div>
        </div>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, staggerChildren: 0.1 }}
        >
          {highlights.map((item, index) => (
            <motion.div
              key={index}
              className="pixel-card p-6 text-center pixel-border"
              whileHover={{ y: -5, scale: 1.05 }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
                className={`mb-4 ${item.color}`}
              >
                <item.icon size={32} />
              </motion.div>
              <div className="pixel-text text-xs">
                {item.text}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-12 pixel-card p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <h3 className="pixel-text text-[#00ff41] text-xl mb-4">
            FOKUS SAAT INI
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start space-x-3">
              <Sprout className="text-[#00ff41] mt-1" size={20} />
              <div>
                <h4 className="text-[#00ffff] font-bold mb-2">Deteksi Penyakit Tanaman</h4>
                <p className="text-sm text-gray-300">Model CNN untuk identifikasi penyakit dini pada tanaman</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Database className="text-[#00ffff] mt-1" size={20} />
              <div>
                <h4 className="text-[#00ffff] font-bold mb-2">Sistem Rekomendasi Tanaman</h4>
                <p className="text-sm text-gray-300">Algoritma ML untuk seleksi tanaman optimal berdasarkan data tanah</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Eye className="text-[#ff00ff] mt-1" size={20} />
              <div>
                <h4 className="text-[#00ffff] font-bold mb-2">Klasifikasi Citra</h4>
                <p className="text-sm text-gray-300">Computer vision untuk analisis citra pertanian</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Rocket className="text-[#ffff00] mt-1" size={20} />
              <div>
                <h4 className="text-[#00ffff] font-bold mb-2">Deployment Model</h4>
                <p className="text-sm text-gray-300">Sistem AI siap produksi untuk aplikasi dunia nyata</p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
