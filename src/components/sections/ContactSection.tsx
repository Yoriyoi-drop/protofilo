'use client';

import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Twitter, Send } from 'lucide-react';

export default function ContactSection() {
  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: 'contact@aidev.com',
      href: 'mailto:contact@aidev.com',
      color: 'text-[#00ff41]'
    },
    {
      icon: Github,
      label: 'GitHub',
      value: '@aidev',
      href: 'https://github.com/aidev',
      color: 'text-[#00ffff]'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: '/in/aidev',
      href: 'https://linkedin.com/in/aidev',
      color: 'text-[#ff00ff]'
    },
    {
      icon: Twitter,
      label: 'Twitter',
      value: '@aidev_ai',
      href: 'https://twitter.com/aidev_ai',
      color: 'text-[#ffff00]'
    }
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
            className="pixel-text text-[#00ff41] text-4xl md:text-5xl mb-6"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
          >
            CONTACT
          </motion.h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Let's collaborate on AI projects and agricultural technology solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {contactMethods.map((method, index) => (
            <motion.div
              key={method.label}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              whileHover={{ scale: 1.05 }}
            >
              <motion.a
                href={method.href}
                target="_blank"
                rel="noopener noreferrer"
                className="pixel-card p-6 block h-full"
              >
                <div className="flex items-center space-x-4">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className={method.color}
                  >
                    <method.icon size={24} />
                  </motion.div>
                  <div>
                    <div className="text-gray-400 text-xs mb-1">{method.label}</div>
                    <div className="text-[#00ffff] font-semibold">{method.value}</div>
                  </div>
                </div>
              </motion.a>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="pixel-card p-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="pixel-text text-[#00ff41] text-xl mb-6 text-center">
            GET IN TOUCH
          </h2>
          
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-400 text-sm mb-2">Name</label>
                <input
                  type="text"
                  className="w-full bg-[#1a1a2e] border-2 border-[#333366] px-4 py-3 text-[#e0e0e0] focus:border-[#00ff41] focus:outline-none"
                  placeholder="Your Name"
                />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-2">Email</label>
                <input
                  type="email"
                  className="w-full bg-[#1a1a2e] border-2 border-[#333366] px-4 py-3 text-[#e0e0e0] focus:border-[#00ff41] focus:outline-none"
                  placeholder="your@email.com"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-gray-400 text-sm mb-2">Subject</label>
              <input
                type="text"
                className="w-full bg-[#1a1a2e] border-2 border-[#333366] px-4 py-3 text-[#e0e0e0] focus:border-[#00ff41] focus:outline-none"
                placeholder="Project Collaboration"
              />
            </div>
            
            <div>
              <label className="block text-gray-400 text-sm mb-2">Message</label>
              <textarea
                rows={6}
                className="w-full bg-[#1a1a2e] border-2 border-[#333366] px-4 py-3 text-[#e0e0e0] focus:border-[#00ff41] focus:outline-none resize-none"
                placeholder="Tell me about your AI project idea..."
              />
            </div>
            
            <div className="text-center">
              <motion.button
                type="submit"
                className="pixel-button flex items-center space-x-2 mx-auto"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Send size={16} />
                <span>Send Message</span>
              </motion.button>
            </div>
          </form>
        </motion.div>

        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <div className="pixel-text text-[#00ffff] text-sm mb-4">
            OPEN FOR COLLABORATION
          </div>
          <p className="text-gray-300 mb-6">
            I'm always interested in working on challenging AI/ML projects, especially in:
          </p>
          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div className="bg-[#1a1a2e] border border-[#333366] p-4">
              <div className="text-[#00ff41] font-bold mb-2">Research Projects</div>
              <div className="text-gray-400">Academic collaborations and publications</div>
            </div>
            <div className="bg-[#1a1a2e] border border-[#333366] p-4">
              <div className="text-[#00ffff] font-bold mb-2">Industry Partnerships</div>
              <div className="text-gray-400">Real-world AI implementation</div>
            </div>
            <div className="bg-[#1a1a2e] border border-[#333366] p-4">
              <div className="text-[#ff00ff] font-bold mb-2">Open Source</div>
              <div className="text-gray-400">Contributing to AI tools and libraries</div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
