import React from 'react';
import { Cloud } from 'lucide-react';

const Footer = () => (
  <footer className="mt-auto border-t border-white/30 dark:border-slate-800/50 bg-white/30 dark:bg-slate-950/30 backdrop-blur-glass">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-2">
        <Cloud className="w-5 h-5 text-sky-500" />
        <span className="font-semibold text-text-primary">SkyFlow</span>
      </div>
      <p className="text-sm text-text-muted">
        © {new Date().getFullYear()} SkyFlow. Calm weather, beautifully crafted.
      </p>
      <div className="flex gap-6 text-sm text-text-muted">
        <a href="#privacy" className="hover:text-sky-500 transition-colors">Privacy</a>
        <a href="#terms" className="hover:text-sky-500 transition-colors">Terms</a>
      </div>
    </div>
  </footer>
);

export default Footer;
