import { motion } from 'framer-motion';
import { Terminal, Cpu, PenTool, Globe, ChevronRight } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Programming',
      icon: Terminal,
      skills: ['C', 'Python', 'JavaScript'],
      color: 'from-ece-blue to-cyan-500',
      glow: 'shadow-ece-blue/10',
    },
    {
      title: 'Embedded Systems',
      icon: Cpu,
      skills: ['ESP32', 'Arduino', '8051 Microcontroller', 'Sensor Interfacing'],
      color: 'from-ece-purple to-pink-500',
      glow: 'shadow-ece-purple/10',
    },
    {
      title: 'Tools',
      icon: PenTool,
      skills: ['Proteus', 'Arduino IDE', 'GitHub', 'Overleaf'],
      color: 'from-ece-blue to-indigo-500',
      glow: 'shadow-ece-blue/10',
    },
    {
      title: 'Domains',
      icon: Globe,
      skills: ['IoT', 'Embedded Systems', 'VLSI', 'Signal Processing'],
      color: 'from-ece-purple to-purple-500',
      glow: 'shadow-ece-purple/10',
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-dark-bg/50">
      {/* Background decoration */}
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-ece-blue/5 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4"
          >
            Technical <span className="bg-linear-to-r from-ece-blue to-ece-purple bg-clip-text text-transparent">Skills</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-linear-to-r from-ece-blue to-ece-purple mx-auto rounded-full"
          />
        </div>

        {/* Skill Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {skillCategories.map((category) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                variants={cardVariants}
                whileHover={{ y: -6 }}
                className={`glass-panel p-8 rounded-2xl relative overflow-hidden group shadow-lg ${category.glow} border border-white/5 hover:border-ece-blue/20 transition-all`}
              >
                {/* Visual gradient top bar */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-linear-to-r ${category.color}`} />
                
                {/* Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className={`p-3.5 rounded-xl bg-white/5 text-white group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6 text-ece-blue" />
                  </div>
                  <h3 className="text-xl font-bold text-white tracking-wide">
                    {category.title}
                  </h3>
                </div>

                {/* Skills Nodes List */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {category.skills.map((skill, sIdx) => (
                    <motion.div
                      key={skill}
                      whileHover={{ x: 6 }}
                      className="flex items-center gap-2.5 p-3 rounded-lg bg-white/3 border border-white/5 hover:border-ece-blue/10 hover:bg-ece-blue/5 transition-all cursor-pointer group/item"
                    >
                      {/* ECE styled micro-node pin */}
                      <span className="w-1.5 h-1.5 rounded-full bg-ece-blue group-hover/item:bg-ece-purple transition-colors" />
                      <span className="text-gray-300 group-hover/item:text-white font-medium text-sm sm:text-base">
                        {skill}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
