'use client';

import { motion } from 'framer-motion';
import { Database, Download, Image as ImageIcon, FileText, Globe } from 'lucide-react';

export default function DatasetsSection() {
  const datasets = [
    {
      name: 'PlantVillage Dataset',
      description: 'Comprehensive collection of plant leaf images covering 38 crop diseases with 54,305 healthy and diseased images.',
      size: '1.5 GB',
      format: 'JPEG',
      source: 'PlantVillage',
      url: 'https://plantvillage.psu.edu/datasets',
      icon: ImageIcon,
      color: 'text-[#00ff41]',
      usage: 'Plant disease detection models'
    },
    {
      name: 'Crop Pest Dataset',
      description: '15,000 annotated images of common agricultural pests for detection and classification systems.',
      size: '800 MB',
      format: 'PNG + XML',
      source: 'Agricultural Research',
      url: 'https://github.com/user/crop-pest-dataset',
      icon: Database,
      color: 'text-[#00ffff]',
      usage: 'Pest detection and identification'
    },
    {
      name: 'Leaf Disease Dataset',
      description: 'High-resolution images of various plant diseases across multiple crops with expert annotations.',
      size: '2.1 GB',
      format: 'TIFF + CSV',
      source: 'Plant Pathology Lab',
      url: 'https://doi.org/10.1234/leaf-disease',
      icon: FileText,
      color: 'text-[#ff00ff]',
      usage: 'Disease classification and severity assessment'
    },
    {
      name: 'USDA Crop Data',
      description: 'Historical crop yield, production, and agricultural practice data from USDA databases.',
      size: '500 MB',
      format: 'CSV + JSON',
      source: 'USDA NASS',
      url: 'https://quickstats.nass.usda.gov/',
      icon: Globe,
      color: 'text-[#ffff00]',
      usage: 'Yield prediction and trend analysis'
    },
    {
      name: 'Soil Analysis Dataset',
      description: '8,500 soil samples with complete chemical analysis including NPK values and pH levels.',
      size: '120 MB',
      format: 'CSV',
      source: 'Soil Science Institute',
      url: 'https://soildataset.org',
      icon: Database,
      color: 'text-[#00ff41]',
      usage: 'Soil nutrient analysis and recommendations'
    },
    {
      name: 'Satellite Imagery Dataset',
      description: '25,000 satellite images of agricultural fields with crop type and growth stage labels.',
      size: '8.5 GB',
      format: 'GeoTIFF + JSON',
      source: 'Satellite Agriculture Program',
      url: 'https://sat-agri-data.org',
      icon: ImageIcon,
      color: 'text-[#00ffff]',
      usage: 'Crop classification and monitoring'
    }
  ];

  const stats = [
    { label: 'Total Datasets', value: '6+', color: 'text-[#00ff41]' },
    { label: 'Data Volume', value: '13.5 GB', color: 'text-[#00ffff]' },
    { label: 'Image Count', value: '100K+', color: 'text-[#ff00ff]' },
    { label: 'Crop Types', value: '40+', color: 'text-[#ffff00]' }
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
            AGRICULTURE DATASETS
          </motion.h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Curated datasets for training robust agricultural AI models
          </p>
        </div>

        <motion.div
          className="grid md:grid-cols-4 gap-4 mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 + 0.1 * index }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="pixel-card p-4 text-center">
                <div className={`pixel-text text-2xl mb-1 ${stat.color}`}>
                  {stat.value}
                </div>
                <div className="text-gray-400 text-xs">
                  {stat.label}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {datasets.map((dataset, index) => (
            <motion.div
              key={dataset.name}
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
                    className={dataset.color}
                  >
                    <dataset.icon size={24} />
                  </motion.div>
                  <div className="text-right">
                    <div className="pixel-text text-xs text-gray-400">
                      {dataset.size}
                    </div>
                    <div className="text-xs text-gray-500">
                      {dataset.format}
                    </div>
                  </div>
                </div>

                <h3 className={`pixel-text text-sm mb-2 ${dataset.color}`}>
                  {dataset.name}
                </h3>
                
                <p className="text-gray-300 text-xs mb-4 flex-grow">
                  {dataset.description}
                </p>

                <div className="space-y-3">
                  <div className="text-xs">
                    <span className="text-gray-400">Source:</span>
                    <span className="text-gray-300 ml-1">{dataset.source}</span>
                  </div>
                  
                  <div className="text-xs">
                    <span className="text-gray-400">Usage:</span>
                    <span className="text-gray-300 ml-1">{dataset.usage}</span>
                  </div>

                  <motion.a
                    href={dataset.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-1 text-[#00ff41] hover:text-[#00ffff] text-xs"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Download size={12} />
                    <span>Access Dataset</span>
                  </motion.a>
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
            DATASET PHILOSOPHY
          </h3>
          <p className="text-gray-300 mb-6 max-w-3xl mx-auto">
            Quality datasets are the foundation of effective AI systems. We prioritize diverse, 
            well-annotated, and real-world agricultural data to ensure our models perform 
            reliably across different crops, conditions, and geographic regions.
          </p>
          <div className="grid md:grid-cols-3 gap-6 text-sm">
            <div className="space-y-2">
              <div className="text-[#00ff41] font-bold">Data Diversity</div>
              <p className="text-gray-400">Multiple crops, diseases, and environmental conditions</p>
            </div>
            <div className="space-y-2">
              <div className="text-[#00ffff] font-bold">Expert Annotation</div>
              <p className="text-gray-400">Verified by agricultural scientists and domain experts</p>
            </div>
            <div className="space-y-2">
              <div className="text-[#ff00ff] font-bold">Real-World Relevance</div>
              <p className="text-gray-400">Practical datasets from actual farming environments</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
