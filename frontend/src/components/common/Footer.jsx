import React from 'react';
import { CloudSun } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-white/50 dark:bg-slate-950/50 border-t border-slate-200/50 dark:border-slate-900/50 py-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <CloudSun className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
          <span className="font-bold text-slate-805 dark:text-slate-200 font-sans">SkyFlow</span>
        </div>
        <p className="text-sm text-slate-500 dark:text-slate-450 text-center">
          © {new Date().getFullYear()} SkyFlow Weather. All rights reserved.
        </p>
        <div className="flex gap-4 text-sm text-slate-500 dark:text-slate-450">
          <a href="#privacy" className="hover:text-emerald-600 dark:hover:text-emerald-450 transition-colors">Privacy</a>
          <a href="#terms" className="hover:text-emerald-600 dark:hover:text-emerald-450 transition-colors">Terms</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
