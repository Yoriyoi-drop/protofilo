'use client';

import { motion } from 'framer-motion';
import { FileText, Download, ExternalLink, Calendar, Eye, Heart } from 'lucide-react';

export default function BlogSection() {
  const blogPosts = [
    {
      title: 'Membangun NexOS - Operating System dari Scratch',
      excerpt: 'Perjalanan lengkap mengembangkan OS native Web3 dengan 5,023 LOC, TCP/IP stack, dan 9 network protocols. Implementasi dari nol menggunakan Rust dan Assembly.',
      date: '15 Maret 2024',
      readTime: '12 menit baca',
      category: 'Operating Systems',
      image: '/api/placeholder/400/250',
      tags: ['OS Dev', 'Rust', 'TCP/IP', 'Web3'],
      featured: true
    },
    {
      title: 'AgroNex - Smart Farm dengan AI Prediction',
      excerpt: 'End-to-end development platform pertanian cerdas dengan FastAPI, React, dan ML models. 95% accuracy untuk prediksi panen dan sistem irigasi otomatis.',
      date: '10 Maret 2024',
      readTime: '10 menit baca',
      category: 'Full Stack',
      image: '/api/placeholder/400/250',
      tags: ['FastAPI', 'React', 'ML', 'Agriculture']
    },
    {
      title: 'Multi-Layer AI Architecture Design',
      excerpt: 'Desain dan implementasi arsitektur AI dengan 20 layer, distribusi bahasa strategis, dan orchestration system untuk complex AI applications.',
      date: '5 Maret 2024',
      readTime: '8 menit baca',
      category: 'AI Architecture',
      image: '/api/placeholder/400/250',
      tags: ['AI', 'Architecture', 'Multi-Language', 'Orchestration']
    },
    {
      title: 'TCP/IP Stack Implementation dari Nol',
      excerpt: 'Tutorial lengkap implementasi 9 network protocols (DNS, DHCP, HTTP, TCP, UDP, ICMP, IPv4, ARP, Ethernet) untuk custom operating system.',
      date: '1 Maret 2024',
      readTime: '15 menit baca',
      category: 'Network Programming',
      image: '/api/placeholder/400/250',
      tags: ['TCP/IP', 'Network', 'OS Dev', 'Protocols']
    },
    {
      title: 'Real-Time Earthquake Detection System',
      excerpt: 'Membangun AIEIS dengan multi-stack architecture (Go, Rust, Python), real-time processing, dan prediction engine untuk deteksi gempa mandiri.',
      date: '25 Februari 2024',
      readTime: '9 menit baca',
      category: 'AI Systems',
      image: '/api/placeholder/400/250',
      tags: ['Earthquake', 'Real-Time', 'Go', 'Rust', 'Python']
    },
    {
      title: 'Lossless Image Compression Algorithm',
      excerpt: 'Pengembangan algoritma kompresi lossless untuk mengurangi ukuran file tanpa kehilangan kualitas. Implementation dengan Python dan image processing techniques.',
      date: '20 Februari 2024',
      readTime: '7 menit baca',
      category: 'Algorithms',
      image: '/api/placeholder/400/250',
      tags: ['Compression', 'Image Processing', 'Python', 'Algorithms']
    }
  ];

  const categories = [
    { name: 'Semua', count: 6, color: 'text-[#00ff41]' },
    { name: 'Operating Systems', count: 2, color: 'text-[#00ffff]' },
    { name: 'AI Systems', count: 2, color: 'text-[#ff00ff]' },
    { name: 'Full Stack', count: 1, color: 'text-[#ffff00]' },
    { name: 'Network Programming', count: 1, color: 'text-[#00ff41]' }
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
            BLOG & TUTORIAL
          </motion.h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Berbagi pengetahuan tentang AI, machine learning, dan teknologi pertanian
          </p>
        </div>

        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {categories.map((category, index) => (
            <motion.button
              key={category.name}
              className={`pixel-button text-xs ${category.color} ${
                category.name === 'Semua' ? 'bg-[#00ff41] text-[#0f0f23]' : ''
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * index }}
            >
              {category.name} ({category.count})
            </motion.button>
          ))}
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              whileHover={{ scale: 1.02 }}
              className={`pixel-card p-6 ${
                post.featured ? 'border-4 border-[#00ffff]' : ''
              }`}
            >
              {post.featured && (
                <div className="pixel-text text-[#00ffff] text-xs mb-3">
                  FEATURED
                </div>
              )}

              <div className="mb-4">
                <div className="bg-[#1a1a2e] h-48 rounded-lg flex items-center justify-center mb-4">
                  <FileText className="text-[#333366]" size={48} />
                </div>
                
                <div className="flex items-center justify-between text-xs text-gray-400 mb-3">
                  <div className="flex items-center space-x-3">
                    <span>{post.date}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>
                  <span className="text-[#00ffff]">{post.category}</span>
                </div>

                <h3 className="pixel-text text-[#00ff41] text-sm mb-3">
                  {post.title}
                </h3>
                
                <p className="text-gray-300 text-sm mb-4 line-clamp-3">
                  {post.excerpt}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-2 py-1 bg-[#1a1a2e] border border-[#333366] text-xs text-[#00ff41]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <motion.button
                    className="flex items-center space-x-2 text-[#00ffff] text-xs hover:text-[#00ff41]"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Eye size={14} />
                    <span>Baca Selengkapnya</span>
                  </motion.button>
                  
                  <div className="flex items-center space-x-4">
                    <motion.div
                      className="flex items-center space-x-1 text-gray-400 text-xs"
                      whileHover={{ scale: 1.1 }}
                    >
                      <Heart size={14} />
                      <span>42</span>
                    </motion.div>
                    <motion.div
                      className="flex items-center space-x-1 text-gray-400 text-xs"
                      whileHover={{ scale: 1.1 }}
                    >
                      <Eye size={14} />
                      <span>256</span>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <motion.button
            className="pixel-button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Muat Lebih Banyak
          </motion.button>
        </motion.div>

        <motion.div
          className="mt-12 pixel-card p-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <h2 className="pixel-text text-[#ffff00] text-xl mb-4 text-center">
            NEWSLETTER
          </h2>
          <p className="text-center text-gray-300 mb-6">
            Dapatkan update terbaru tentang AI, machine learning, dan tutorial teknologi pertanian
          </p>
          <div className="max-w-md mx-auto">
            <div className="flex space-x-2">
              <input
                type="email"
                placeholder="email@example.com"
                className="flex-1 bg-[#1a1a2e] border-2 border-[#333366] px-4 py-3 text-[#e0e0e0] focus:border-[#00ff41] focus:outline-none"
              />
              <motion.button
                className="pixel-button px-6"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
