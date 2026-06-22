import { motion, AnimatePresence } from 'framer-motion';
import { X, Cpu, ExternalLink, ShieldCheck } from 'lucide-react';
import { Github } from './BrandIcons';

export default function ProjectModal({ project, isOpen, onClose }) {
  if (!isOpen || !project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', duration: 0.5 }}
          className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 shadow-2xl z-10 text-left"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Icon Header */}
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 rounded-xl bg-ece-blue/10 text-ece-blue">
              <Cpu className="w-6 h-6" />
            </div>
            <span className="text-xs sm:text-sm font-semibold tracking-widest text-ece-blue uppercase">
              Project Specification
            </span>
          </div>

          {/* Title */}
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-4 pr-8">
            {project.title}
          </h3>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-gray-300 font-medium"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Description details */}
          <div className="space-y-6 text-gray-300 text-sm sm:text-base leading-relaxed">
            <div>
              <h4 className="text-white font-semibold mb-2">Overview</h4>
              <p>{project.longDescription}</p>
            </div>

            {/* ECE Architecture / Block Diagram section */}
            <div className="p-4 rounded-xl bg-white/3 border border-white/5">
              <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-ece-purple" /> System Architecture & Hardware Specs
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-gray-400">
                {project.hardwareSpecs.map((spec, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-ece-purple font-bold mt-0.5">•</span>
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-2">Key Accomplishments</h4>
              <ul className="space-y-2 text-xs sm:text-sm text-gray-300">
                {project.accomplishments.map((item, index) => (
                  <li key={index} className="flex items-start gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-ece-blue flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Action Links */}
          <div className="flex gap-4 mt-8 pt-6 border-t border-white/10">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-linear-to-r from-ece-blue to-ece-purple hover:brightness-110 text-white text-sm font-semibold transition-all shadow-md cursor-pointer"
            >
              <Github className="w-4 h-4" /> View Source
            </a>
            <button
              onClick={onClose}
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-white text-sm font-semibold border border-white/10 hover:border-ece-blue/30 transition-all cursor-pointer"
            >
              Close Details
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
