import { ChevronUp, Mail } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/10 bg-dark-bg/80 py-12 overflow-hidden">
      {/* Background grids */}
      <div className="absolute inset-0 ece-grid opacity-10 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Side: Copyright */}
        <div className="text-center md:text-left">
          <p className="text-sm font-semibold tracking-wide text-white">
            FATHIMATH SHIRIN ABDULLA
          </p>
          <p className="text-xs text-gray-500 mt-1">
            © {new Date().getFullYear()} All Rights Reserved. Built with React + Tailwind CSS.
          </p>
        </div>

        {/* Middle: Social Handles */}
        <div className="flex gap-4">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-lg bg-white/3 border border-white/8 hover:border-ece-blue/30 text-gray-400 hover:text-white transition-colors"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-lg bg-white/3 border border-white/8 hover:border-ece-blue/30 text-gray-400 hover:text-white transition-colors"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href="mailto:fathimathshirin64@gmail.com"
            className="p-2 rounded-lg bg-white/3 border border-white/8 hover:border-ece-blue/30 text-gray-400 hover:text-white transition-colors"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

        {/* Right Side: Back to Top Button */}
        <div>
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg glass-panel hover:bg-white/5 border border-white/10 hover:border-ece-blue/40 text-gray-300 hover:text-white text-xs font-semibold cursor-pointer active:scale-95 transition-all shadow-md group"
          >
            Back To Top{' '}
            <ChevronUp className="w-4 h-4 text-ece-blue group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

      </div>
    </footer>
  );
}
