import { motion } from 'framer-motion';
import { Mail, ArrowRight, Download } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';

export default function Hero() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden ece-grid">
      {/* Background Gradients */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-72 sm:w-96 h-72 sm:h-96 rounded-full bg-ece-blue/10 blur-3xl pointer-events-none z-0" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-72 sm:w-96 h-72 sm:h-96 rounded-full bg-ece-purple/10 blur-3xl pointer-events-none z-0" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel text-xs sm:text-sm font-semibold tracking-wider text-ece-blue"
            >
              <span className="w-2 h-2 rounded-full bg-ece-blue animate-ping" />
              ELECTRONICS & COMMUNICATION ENGINEERING STUDENT
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight text-white"
            >
              Fathimath Shirin <br />
              <span className="bg-linear-to-r from-ece-blue to-ece-purple bg-clip-text text-transparent glow-blue">
                Abdulla
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg sm:text-xl text-gray-300 font-medium max-w-xl"
            >
              ECE Student | Embedded Systems | IoT | VLSI Enthusiast
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-gray-400 max-w-lg leading-relaxed text-sm sm:text-base"
            >
              Aspiring engineer with a passion for designing smart systems, prototyping microcontroller applications, and exploring the frontiers of integrated circuits. Combining hardware-software synergy to solve real-world problems.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            >
              <button
                onClick={scrollToContact}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-linear-to-r from-ece-blue to-ece-purple text-white font-medium hover:brightness-110 cursor-pointer shadow-lg hover:shadow-ece-blue/20 transition-all active:scale-98"
              >
                Contact Me <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="/cv(2).pdf" download="cv(2).pdf"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg glass-panel hover:bg-white/5 text-white font-medium transition-all active:scale-98 border border-white/10 hover:border-ece-blue/40"
              >
                Download Resume <Download className="w-4 h-4 text-ece-blue" />
              </a>
            </motion.div>

            {/* Quick Socials */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex gap-4 pt-4 text-gray-400"
            >
              <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-ece-blue transition-colors p-2 glass-panel rounded-lg">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-ece-blue transition-colors p-2 glass-panel rounded-lg">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="mailto:fathimathshirin64@gmail.com" className="hover:text-ece-blue transition-colors p-2 glass-panel rounded-lg">
                <Mail className="w-5 h-5" />
              </a>
            </motion.div>
          </div>

          {/* Right Column: ECE Styled Avatar Visualizer */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="relative w-72 sm:w-80 md:w-96 h-72 sm:h-80 md:h-96"
            >
              {/* Outer decorative glowing ring */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-ece-blue/20 animate-spin" style={{ animationDuration: '30s' }} />
              <div className="absolute inset-4 rounded-full border border-ece-purple/30 animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }} />
              
              {/* Inner glowing sphere / chip */}
              <div className="absolute inset-12 rounded-full glass-panel border border-white/10 flex items-center justify-center box-glow-blue">
                {/* SVG Circuit Illustration */}
                <svg
                  viewBox="0 0 200 200"
                  className="w-full h-full p-4 relative z-10"
                >
                  <defs>
                    <linearGradient id="bluePurple" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#0ea5e9" />
                      <stop offset="100%" stopColor="#a855f7" />
                    </linearGradient>
                  </defs>
                  
                  {/* Outer Circuit Nodes & Traces */}
                  <g stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" fill="none">
                    <circle cx="100" cy="100" r="70" />
                    <line x1="100" y1="30" x2="100" y2="70" />
                    <line x1="100" y1="170" x2="100" y2="130" />
                    <line x1="30" y1="100" x2="70" y2="100" />
                    <line x1="170" y1="100" x2="130" y2="100" />
                  </g>

                  {/* Pulsing ECE Paths */}
                  <g stroke="url(#bluePurple)" strokeWidth="2" fill="none">
                    {/* Top Path */}
                    <path d="M 100,20 L 100,50 L 80,70 L 80,90" />
                    {/* Bottom-Right Path */}
                    <path d="M 160,160 L 130,130 L 120,110" />
                    {/* Left Path */}
                    <path d="M 20,100 L 50,100 L 70,120 L 90,120" />
                  </g>

                  {/* Animated glowing nodes */}
                  <circle cx="100" cy="20" r="4" fill="#0ea5e9" className="animate-pulse" />
                  <circle cx="160" cy="160" r="4" fill="#a855f7" className="animate-pulse" />
                  <circle cx="20" cy="100" r="4" fill="#0ea5e9" className="animate-pulse" />
                  
                  {/* Central Integrated Circuit (Chip) */}
                  <rect
                    x="75"
                    y="75"
                    width="50"
                    height="50"
                    rx="8"
                    fill="#101222"
                    stroke="url(#bluePurple)"
                    strokeWidth="2"
                    className="box-glow-purple"
                  />
                  
                  {/* Chip Pins */}
                  <g fill="#0ea5e9">
                    {/* Top pins */}
                    <rect x="83" y="70" width="4" height="6" rx="1" />
                    <rect x="93" y="70" width="4" height="6" rx="1" />
                    <rect x="103" y="70" width="4" height="6" rx="1" />
                    <rect x="113" y="70" width="4" height="6" rx="1" />
                    {/* Bottom pins */}
                    <rect x="83" y="124" width="4" height="6" rx="1" />
                    <rect x="93" y="124" width="4" height="6" rx="1" />
                    <rect x="103" y="124" width="4" height="6" rx="1" />
                    <rect x="113" y="124" width="4" height="6" rx="1" />
                    {/* Left pins */}
                    <rect x="70" y="83" width="6" height="4" rx="1" />
                    <rect x="70" y="93" width="6" height="4" rx="1" />
                    <rect x="70" y="103" width="6" height="4" rx="1" />
                    <rect x="70" y="113" width="6" height="4" rx="1" />
                    {/* Right pins */}
                    <rect x="124" y="83" width="6" height="4" rx="1" />
                    <rect x="124" y="93" width="6" height="4" rx="1" />
                    <rect x="124" y="103" width="6" height="4" rx="1" />
                    <rect x="124" y="113" width="6" height="4" rx="1" />
                  </g>

                  {/* Central Text Initials */}
                  <text
                    x="100"
                    y="105"
                    fill="white"
                    fontSize="16"
                    fontWeight="bold"
                    textAnchor="middle"
                    fontFamily="monospace"
                  >
                    ECE
                  </text>
                </svg>

                {/* Circuit Grid Pulse Effect inside avatar */}
                <div className="absolute w-full h-full bg-linear-to-tr from-ece-blue/5 to-ece-purple/5 animate-pulse rounded-full pointer-events-none" />
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
