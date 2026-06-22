import { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, Cpu } from 'lucide-react';
import { Github } from './BrandIcons';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const projectsData = [
    {
      id: 1,
      title: 'IoT Based Motor Health Monitor with Stroboscopic Analysis',
      shortDescription: 'Developed an intelligent motor monitoring system using ESP32, MPU6050, IR sensor, and synchronized stroboscopic LEDs. Implemented FFT-based vibration analysis and RPM monitoring with LCD display. Planned IoT dashboard integration.',
      longDescription: 'This project targets preemptive diagnostics for industrial electric motors. By coupling vibration metrics from an accelerometer with stroboscopic illumination, operators can inspect rotating machinery under simulated stationary states, exposing micro-cracks or rotor faults before catastrophic failures occur.',
      tags: ['ESP32', 'MPU6050 Accelerometer', 'IR Sensor', 'FFT Algorithm', 'Stroboscopic LEDs', 'LCD Display'],
      github: 'https://github.com',
      hardwareSpecs: [
        'Controller: ESP32 Dual-Core microcontroller executing vibration calculations.',
        'Sensors: MPU6050 6-DOF IMU for high-speed vibration data capture.',
        'Actuators: Precision high-brightness LED arrays for strobe triggering.',
        'Software: FFT library executing fast-Fourier vibration frequency transforms in firmware.',
        'Display: 16x2 I2C Character LCD providing instantaneous RPM and vibration amplitude reports.'
      ],
      accomplishments: [
        'Calculated real-time motor rotational speeds matching mechanical benchmarks.',
        'Implemented fast-Fourier transform (FFT) in C++ to extract frequency components from sensor data.',
        'Developed non-blocking timing loop for synchronized microsecond strobe lighting.'
      ],
      svgType: 'motor'
    },
    {
      id: 2,
      title: 'Non-Invasive EMG Signal Monitor',
      shortDescription: 'Designed a biomedical signal acquisition system using operational amplifiers, filtering circuits, and precision rectification to monitor muscle activity signals.',
      longDescription: 'A custom analog frontend circuit designed to detect and condition microvolt-range electromyography (EMG) signals from the skin surface. The system filters out powerline interference and high-frequency noise, outputting a cleaned envelope of muscle activity suitable for microcontrollers or oscilloscope mapping.',
      tags: ['Instrumentation Amplifiers', 'Active Filters', 'Precision Rectifiers', 'Analog Design', 'Biomedical ECE'],
      github: 'https://github.com',
      hardwareSpecs: [
        'Preamplifier: AD620 instrumentation amplifier with adjustable gain (approx. 1000x).',
        'Filtering: Active Bandpass filter (20Hz - 500Hz) and Notch filter (50Hz) to reject mains noise.',
        'Rectification: Full-wave precision rectifier circuit utilizing op-amps to calculate signal envelope.',
        'Safety: Optical isolation barriers to guarantee patient galvanic decoupling.'
      ],
      accomplishments: [
        'Successfully amplified microvolt-level muscle firing pulses to readable 0-5V signals.',
        'Suppressed 50Hz electromagnetic noise using a narrow-band twin-T notch filter.',
        'Visualized real-time muscle contraction spikes on laboratory oscilloscopes.'
      ],
      svgType: 'emg'
    },
    {
      id: 3,
      title: 'Automatic Kitchen Ingredient Dispenser',
      shortDescription: 'Built an automated ingredient dispensing system using ESP32, load cell, HX711, servo motors, keypad, and LCD for precise ingredient measurement.',
      longDescription: 'An automated IoT smart home appliance that dispenses user-requested quantities of dry kitchen ingredients. By utilizing load cell feedback and a closed-loop servo mechanism, the device achieves high precision and prevents overflow or manual errors.',
      tags: ['ESP32', 'Load Cell', 'HX711 Amplifier', 'Servo Motors', '4x4 Keypad', 'I2C LCD'],
      github: 'https://github.com',
      hardwareSpecs: [
        'Controller: ESP32 managing keypad inputs, servo angles, and weight feedback.',
        'Measurement: Weight scale utilizing a 1kg load cell paired with an HX711 24-bit ADC.',
        'Actuators: High-torque SG90 servo motor driving a rotatable dispenser nozzle.',
        'User Interface: 4x4 matrix keyboard for entering weight targets and a 16x2 character display.'
      ],
      accomplishments: [
        'Calibrated the load cell firmware to achieve an accuracy margin under ±1 gram.',
        'Programmed a servo control algorithm to throttle and close the nozzle as weight target nears.',
        'Designed an intuitive menu system for parameter configurations and automated tare adjustments.'
      ],
      svgType: 'dispenser'
    }
  ];

  const openDetails = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  // Styled SVG illustrations representing each ECE project
  const renderProjectIllustration = (type) => {
    if (type === 'motor') {
      return (
        <svg viewBox="0 0 200 120" className="w-full h-full text-ece-blue">
          {/* Grid lines background */}
          <g stroke="rgba(255,255,255,0.03)" strokeWidth="1">
            <line x1="0" y1="30" x2="200" y2="30" />
            <line x1="0" y1="60" x2="200" y2="60" />
            <line x1="0" y1="90" x2="200" y2="90" />
            <line x1="50" y1="0" x2="50" y2="120" />
            <line x1="100" y1="0" x2="100" y2="120" />
            <line x1="150" y1="0" x2="150" y2="120" />
          </g>

          {/* Motor Body */}
          <rect x="70" y="35" width="60" height="50" rx="6" fill="#101222" stroke="#0ea5e9" strokeWidth="2" />

          {/* Motor Shaft */}
          <rect x="130" y="55" width="25" height="10" rx="1" fill="#a855f7" />
          {/* Motor fan backing */}
          <rect x="55" y="45" width="15" height="30" rx="2" fill="#1e1b4b" stroke="#0ea5e9" strokeWidth="1.5" />

          {/* Vibration Wave lines (Stroboscopic FFT representation) */}
          <path d="M 10,80 Q 25,60 40,80 T 70,80" fill="none" stroke="#a855f7" strokeWidth="1.5" strokeDasharray="3 3" />
          <path d="M 130,80 Q 145,50 160,80 T 190,80" fill="none" stroke="#0ea5e9" strokeWidth="1.5" />

          {/* Glowing LEDs flashing */}
          <circle cx="160" cy="30" r="4" fill="#facc15" className="animate-ping" />
          <circle cx="160" cy="30" r="3" fill="#facc15" />
          <line x1="145" y1="30" x2="152" y2="30" stroke="#facc15" strokeWidth="1" />
          <line x1="168" y1="30" x2="175" y2="30" stroke="#facc15" strokeWidth="1" />

          {/* Microcontroller details pins */}
          <line x1="90" y1="85" x2="90" y2="95" stroke="#a855f7" strokeWidth="2" />
          <line x1="100" y1="85" x2="100" y2="95" stroke="#a855f7" strokeWidth="2" />
          <line x1="110" y1="85" x2="110" y2="95" stroke="#a855f7" strokeWidth="2" />
        </svg>
      );
    }

    if (type === 'emg') {
      return (
        <svg viewBox="0 0 200 120" className="w-full h-full text-ece-purple">
          {/* Grid lines background */}
          <g stroke="rgba(255,255,255,0.03)" strokeWidth="1">
            <line x1="0" y1="20" x2="200" y2="20" />
            <line x1="0" y1="40" x2="200" y2="40" />
            <line x1="0" y1="60" x2="200" y2="60" />
            <line x1="0" y1="80" x2="200" y2="80" />
            <line x1="0" y1="100" x2="200" y2="100" />
            <line x1="40" y1="0" x2="40" y2="120" />
            <line x1="80" y1="0" x2="80" y2="120" />
            <line x1="120" y1="0" x2="120" y2="120" />
            <line x1="160" y1="0" x2="160" y2="120" />
          </g>

          {/* Op Amp Circuit Schematic (Triangle) */}
          <polygon points="50,30 50,90 100,60" fill="#101222" stroke="#a855f7" strokeWidth="2" />

          {/* Op Amp Terminals */}
          <line x1="30" y1="45" x2="50" y2="45" stroke="#a855f7" strokeWidth="1.5" />
          <line x1="30" y1="75" x2="50" y2="75" stroke="#a855f7" strokeWidth="1.5" />
          <line x1="100" y1="60" x2="120" y2="60" stroke="#a855f7" strokeWidth="1.5" />

          {/* Plus and minus indicators */}
          <text x="55" y="50" fill="white" fontSize="12" fontWeight="bold">-</text>
          <text x="55" y="80" fill="white" fontSize="12" fontWeight="bold">+</text>

          {/* Spiky output EMG Waveform */}
          <path
            d="M 120,60 L 130,60 L 135,35 L 140,85 L 145,15 L 150,95 L 155,50 L 160,70 L 165,60 L 190,60"
            fill="none"
            stroke="#0ea5e9"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    }

    if (type === 'dispenser') {
      return (
        <svg viewBox="0 0 200 120" className="w-full h-full text-ece-blue">
          {/* Grid lines background */}
          <g stroke="rgba(255,255,255,0.03)" strokeWidth="1">
            <line x1="0" y1="30" x2="200" y2="30" />
            <line x1="0" y1="60" x2="200" y2="60" />
            <line x1="0" y1="90" x2="200" y2="90" />
            <line x1="50" y1="0" x2="50" y2="120" />
            <line x1="100" y1="0" x2="100" y2="120" />
            <line x1="150" y1="0" x2="150" y2="120" />
          </g>

          {/* Ingredient Cylinder */}
          <rect x="75" y="15" width="50" height="50" rx="3" fill="#101222" stroke="#0ea5e9" strokeWidth="2" />

          {/* Dispenser Funnel nozzle */}
          <polygon points="80,65 120,65 107,80 93,80" fill="#1e1b4b" stroke="#0ea5e9" strokeWidth="1.5" />

          {/* Servo Motor linkage */}
          <rect x="125" y="40" width="15" height="15" rx="2" fill="#101222" stroke="#a855f7" strokeWidth="1.5" />
          <line x1="120" y1="48" x2="128" y2="48" stroke="#a855f7" strokeWidth="2" />

          {/* Falling items/grains */}
          <circle cx="98" cy="88" r="1.5" fill="#facc15" />
          <circle cx="102" cy="92" r="1.5" fill="#facc15" />
          <circle cx="99" cy="97" r="1.5" fill="#facc15" />

          {/* Load Cell platform / scale base */}
          <line x1="70" y1="105" x2="130" y2="105" stroke="#0ea5e9" strokeWidth="3" />
          <rect x="90" y="105" width="20" height="8" fill="#a855f7" />
        </svg>
      );
    }
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-dark-bg">
      <div className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full bg-ece-blue/5 blur-3xl pointer-events-none" />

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
            Engineering <span className="bg-linear-to-r from-ece-blue to-ece-purple bg-clip-text text-transparent">Projects</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-linear-to-r from-ece-blue to-ece-purple mx-auto rounded-full"
          />
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="glass-panel rounded-2xl overflow-hidden flex flex-col justify-between border border-white/5 hover:border-ece-blue/20 hover:shadow-ece-blue/10 shadow-lg cursor-pointer group transition-all"
            >
              <div>
                {/* SVG Illustration Container (acting as premium image placeholder) */}
                <div className="h-44 bg-white/2 border-b border-white/5 flex items-center justify-center p-4 relative group-hover:bg-white/4 transition-colors">
                  {renderProjectIllustration(project.svgType)}
                </div>

                {/* Content Details */}
                <div className="p-6">
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-3 line-clamp-2 leading-snug group-hover:text-ece-blue transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 text-xs sm:text-sm line-clamp-4 leading-relaxed mb-6">
                    {project.shortDescription}
                  </p>

                  {/* Badges */}
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] sm:text-xs px-2 py-0.5 rounded-md bg-white/5 border border-white/8 text-gray-300 font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 3 && (
                      <span className="text-[10px] sm:text-xs px-2 py-0.5 rounded bg-ece-blue/10 text-ece-blue font-semibold">
                        +{project.tags.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Bar */}
              <div className="px-6 pb-6 pt-2 flex items-center gap-3">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-white text-xs sm:text-sm font-semibold border border-white/10 transition-all cursor-pointer"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Github className="w-4 h-4 text-gray-300" /> Source
                </a>

                <button
                  onClick={() => openDetails(project)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-linear-to-r from-ece-blue to-ece-purple text-white text-xs sm:text-sm font-bold shadow-md hover:brightness-110 cursor-pointer active:scale-98 transition-all"
                >
                  <Eye className="w-4 h-4" /> Details
                </button>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Full Spec Project Details Modal */}
        <ProjectModal
          project={selectedProject}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />

      </div>
    </section>
  );
}
