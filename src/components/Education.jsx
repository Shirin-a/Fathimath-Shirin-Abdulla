import { motion } from 'framer-motion';
import { GraduationCap, Calendar, Award, CheckCircle } from 'lucide-react';

export default function Education() {
  const courses = [
    'Microprocessors & Microcontrollers',
    'Analog & Digital Communication',
    'VLSI Design',
    'Signals & Systems',
    'Digital Signal Processing',
    'Embedded Systems & IoT'
  ];

  return (
    <section id="education" className="py-24 relative overflow-hidden bg-dark-bg/50">
      {/* Background Gradients */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 w-80 h-80 rounded-full bg-ece-purple/5 blur-3xl pointer-events-none" />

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
            My <span className="bg-linear-to-r from-ece-blue to-ece-purple bg-clip-text text-transparent">Education</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-linear-to-r from-ece-blue to-ece-purple mx-auto rounded-full"
          />
        </div>

        {/* Education Display Card */}
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-panel p-8 sm:p-10 rounded-2xl border border-white/5 hover:border-ece-blue/20 shadow-xl flex flex-col md:flex-row gap-8 items-center md:items-start relative overflow-hidden"
          >
            {/* Background electronic schema grid pattern */}
            <div className="absolute inset-0 ece-grid opacity-30 pointer-events-none" />

            {/* Left Side: ECE Icon & Degree Title */}
            <div className="flex-1 space-y-6 relative z-10 w-full">
              <div className="flex items-center gap-4">
                <div className="p-3.5 rounded-xl bg-linear-to-br from-ece-blue/20 to-ece-purple/20 text-ece-blue border border-ece-blue/20">
                  <GraduationCap className="w-8 h-8" />
                </div>
                <div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-ece-blue/10 text-ece-blue border border-ece-blue/20">
                    B.Tech Degree
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mt-2 leading-tight">
                    Electronics & Communication Engineering
                  </h3>
                </div>
              </div>

              <div className="space-y-3 text-gray-300">
                <p className="text-base sm:text-lg font-medium text-gray-200">
                  APJ Abdul Kalam Technological University (KTU)
                </p>

                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <Calendar className="w-4 h-4 text-ece-purple" />
                  <span>2023 — 2027 </span>
                </div>
              </div>

              {/* Coursework details */}
              <div className="pt-6 border-t border-white/10">
                <h4 className="text-sm font-semibold text-white tracking-widest uppercase mb-4">
                  Key Coursework & Laboratories
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {courses.map((course) => (
                    <div key={course} className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
                      <CheckCircle className="w-4 h-4 text-ece-blue flex-shrink-0" />
                      <span className="text-xs sm:text-sm font-medium">{course}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Side: Animated CGPA Radial Meter */}
            <div className="flex-shrink-0 flex flex-col items-center justify-center relative z-10 w-48 h-48 sm:w-56 sm:h-56">

              {/* Radial circle container */}
              <div className="relative w-36 h-36 sm:w-40 sm:h-40 flex items-center justify-center">

                {/* SVG Radial circle */}
                <svg className="w-full h-full transform -rotate-90">
                  {/* Track circle */}
                  <circle
                    cx="80"
                    cy="80"
                    r="68"
                    className="stroke-white/5"
                    strokeWidth="8"
                    fill="transparent"
                  />
                  {/* Glowing progress circle (7.29 out of 10 = ~72.9%) */}
                  <motion.circle
                    cx="80"
                    cy="80"
                    r="68"
                    className="stroke-ece-blue"
                    strokeWidth="8"
                    fill="transparent"
                    strokeDasharray={2 * Math.PI * 68}
                    initial={{ strokeDashoffset: 2 * Math.PI * 68 }}
                    whileInView={{ strokeDashoffset: 2 * Math.PI * 68 * (1 - 0.729) }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: 'easeOut' }}
                    strokeLinecap="round"
                    style={{ filter: 'drop-shadow(0 0 6px rgba(14, 165, 233, 0.4))' }}
                  />
                </svg>

                {/* Score text inside */}
                <div className="absolute flex flex-col items-center justify-center text-center">
                  <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                    7.29
                  </span>
                  <span className="text-[10px] sm:text-xs font-semibold text-gray-400 tracking-wider uppercase mt-1">
                    Cumulative CGPA
                  </span>
                </div>
              </div>

              {/* Award seal marker */}
              <div className="flex items-center gap-1.5 mt-4 text-xs font-semibold text-ece-blue">
                <Award className="w-4 h-4 text-ece-blue" />
                <span>First Class Academic Standing</span>
              </div>
            </div>

          </motion.div>
        </div>

      </div>
    </section>
  );
}
