'use client';

import { motion } from 'framer-motion';
import { Award, BookOpen, Users, Calendar, MapPin, Clock } from 'lucide-react';

export default function ExperienceSection() {
  const experiences = [
    {
      title: 'AI Systems Developer',
      company: 'Independent Projects',
      period: '2022 - Sekarang',
      location: 'Remote, Indonesia',
      type: 'Full-time',
      description: 'Lead developer untuk 6+ project AI/ML systems mulai dari earthquake detection, smart farm control, hingga Web3 native OS development.',
      achievements: [
        'Mengembangkan NexOS dengan 5,023 LOC dan 9 network protocols',
        'Membangun AgroNex smart farm system dengan 95% accuracy',
        'Sistem deteksi gempa AIEIS dengan real-time processing',
        'Multi-layer AI architecture dengan 20 layer system'
      ]
    },
    {
      title: 'Operating Systems Engineer',
      company: 'NexOS Project',
      period: '2023 - Sekarang',
      location: 'Remote, Indonesia',
      type: 'Project Lead',
      description: 'From-scratch OS development dengan complete TCP/IP stack, RFC compliant implementations, dan Web3 native foundation.',
      achievements: [
        '5,023 lines production-quality OS kernel code',
        '9 network protocols (DNS, DHCP, HTTP, TCP, UDP, ICMP, IPv4, ARP)',
        'Custom bootloader dan 64-bit Long Mode implementation',
        'Memory safe implementation dengan Rust'
      ]
    },
    {
      title: 'Full Stack Developer',
      company: 'AgroNex Smart Farm',
      period: '2023 - Sekarang',
      location: 'Remote, Indonesia',
      type: 'Lead Developer',
      description: 'End-to-end development smart farm platform dengan FastAPI backend, React frontend, ML prediction models, dan multi-user system.',
      achievements: [
        'Platform lengkap dengan 15,000+ data points processing',
        'ML model untuk prediksi panen dengan 95% accuracy',
        'Multi-user role-based system (Petani, Admin, Teknisi)',
        'Docker containerization dan production deployment'
      ]
    }
  ];

  const certifications = [
    {
      title: 'OS Development Expert',
      issuer: 'NexOS Project',
      date: '2023-2024',
      icon: Award,
      color: 'text-[#00ff41]'
    },
    {
      title: 'AI Systems Architecture',
      issuer: 'Multi-Project Experience',
      date: '2022-2024',
      icon: BookOpen,
      color: 'text-[#00ffff]'
    },
    {
      title: 'Full Stack Development',
      issuer: 'AgroNex Platform',
      date: '2023-2024',
      icon: Award,
      color: 'text-[#ff00ff]'
    },
    {
      title: 'Network Programming',
      issuer: 'TCP/IP Stack Implementation',
      date: '2023-2024',
      icon: Award,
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
            PENGALAMAN
          </motion.h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Perjalanan profesional dalam pengembangan AI dan machine learning
          </p>
        </div>

        <div className="space-y-8 mb-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * index }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="pixel-card p-8">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="pixel-text text-[#00ffff] text-lg mb-2">
                      {exp.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-300">
                      <span className="text-[#00ff41] font-semibold">{exp.company}</span>
                      <div className="flex items-center space-x-1">
                        <Calendar size={14} />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin size={14} />
                        <span>{exp.location}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock size={14} />
                        <span>{exp.type}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-gray-300 mb-4">
                  {exp.description}
                </p>

                <div className="space-y-2">
                  <div className="text-[#ffff00] font-bold text-sm mb-2">Pencapaian:</div>
                  {exp.achievements.map((achievement, achIndex) => (
                    <div key={achIndex} className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-[#00ff41] rounded-full mt-2 flex-shrink-0" />
                      <span className="text-sm text-gray-300">{achievement}</span>
                    </div>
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
          transition={{ delay: 0.4 }}
        >
          <h2 className="pixel-text text-[#00ff41] text-2xl mb-6">
            SERTIFIKASI
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="text-center"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className={`${cert.color} mx-auto mb-3`}
                >
                  <cert.icon size={32} />
                </motion.div>
                <h4 className="font-semibold text-sm mb-1">{cert.title}</h4>
                <div className="text-xs text-gray-400">{cert.issuer}</div>
                <div className="text-xs text-[#00ffff] mt-1">{cert.date}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
