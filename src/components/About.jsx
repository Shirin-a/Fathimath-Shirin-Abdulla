import { motion } from 'framer-motion';
import { Cpu, Server, Layers, Cpu as AiIcon, Activity, Heart, Shield, Terminal } from 'lucide-react';

export default function About() {
  const coreInterests = [
    {
      title: 'Embedded Systems Development',
      description: 'Firmware design, microcontroller programming (ESP32, Arduino, 8051), and hardware prototyping.',
      icon: Cpu,
      color: 'text-ece-blue',
      glow: 'shadow-ece-blue/10',
    },
    {
      title: 'IoT Solutions',
      description: 'Sensor interfacing, wireless data transmission (Wi-Fi, Bluetooth), and IoT cloud integrations.',
      icon: Server,
      color: 'text-ece-purple',
      glow: 'shadow-ece-purple/10',
    },
    {
      title: 'VLSI Design Exploration',
      description: 'Designing and simulating integrated circuits, studying digital logic, and explore chip design principles.',
      icon: Layers,
      color: 'text-ece-blue',
      glow: 'shadow-ece-blue/10',
    },
    {
      title: 'AI-Assisted Engineering Applications',
      description: 'Integrating artificial intelligence into hardware systems and smart diagnostic sensors.',
      icon: AiIcon,
      color: 'text-ece-purple',
      glow: 'shadow-ece-purple/10',
    },
    {
      title: 'Signal Processing',
      description: 'Analyzing, filtering, and amplifying analog/digital signals (e.g., FFT-based vibration, EMG signals).',
      icon: Activity,
      color: 'text-ece-blue',
      glow: 'shadow-ece-blue/10',
    },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-dark-bg">
      {/* Glow effect */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-ece-purple/5 blur-3xl pointer-events-none" />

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
            About <span className="bg-linear-to-r from-ece-blue to-ece-purple bg-clip-text text-transparent">Me</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-linear-to-r from-ece-blue to-ece-purple mx-auto rounded-full"
          />
        </div>

        {/* Contents Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* About Text Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-wide">
              Who I Am
            </h3>
            
            <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
              I am a passionate <strong className="text-ece-blue font-semibold">Electronics and Communication Engineering</strong> student who loves exploring the interface between hardware and software. I find excitement in transforming mathematical abstractions and circuitry diagrams into tangible, interactive, and smart physical devices.
            </p>

            <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
              My engineering journey is defined by my curiosity in <strong className="text-ece-purple font-semibold">Embedded Systems</strong>, <strong className="text-ece-purple font-semibold">IoT Solutions</strong>, and <strong className="text-ece-purple font-semibold">VLSI Design</strong>. I am highly motivated to explore AI-integrated technologies and digital designs that push the boundary of smart hardware diagnostics.
            </p>

            {/* Micro Highlights */}
            <div className="space-y-4 pt-4 border-t border-white/10">
              <div className="flex gap-4 items-start">
                <div className="p-2 rounded-lg bg-ece-blue/10 text-ece-blue flex-shrink-0">
                  <Terminal className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-sm sm:text-base">Strong HW-SW Integration</h4>
                  <p className="text-gray-400 text-xs sm:text-sm">Bridges the gap between hardware registers and high-level software application layers.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="p-2 rounded-lg bg-ece-purple/10 text-ece-purple flex-shrink-0">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-sm sm:text-base">Strong Problem-Solving</h4>
                  <p className="text-gray-400 text-xs sm:text-sm">Enjoys analyzing complex signals, debugging physical circuits, and running simulations.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Interests & Domains Show */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-wide">
              Experience & Focus Areas
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {coreInterests.map((interest, index) => {
                const Icon = interest.icon;
                return (
                  <motion.div
                    key={interest.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    whileHover={{ y: -4, transition: { duration: 0.2 } }}
                    className={`glass-panel p-5 rounded-xl flex flex-col justify-between cursor-pointer border border-white/8 hover:border-ece-blue/30 shadow-md ${interest.glow} group transition-all`}
                  >
                    <div>
                      <div className={`p-3 rounded-lg bg-white/5 w-fit ${interest.color} mb-4 transition-colors group-hover:bg-white/10`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <h4 className="text-white font-semibold text-sm sm:text-base mb-2 group-hover:text-ece-blue transition-colors">
                        {interest.title}
                      </h4>
                      <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                        {interest.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
