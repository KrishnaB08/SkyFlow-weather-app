import React, { useContext } from 'react';
import { Moon, Sun } from 'lucide-react';
import { ThemeContext } from '../../context/ThemeContext.jsx';
import { cn } from '../../utils/cn.js';

const ThemeToggle = ({ className }) => {
  const { darkMode, toggleTheme } = useContext(ThemeContext);

  return (
    <button
      onClick={toggleTheme}
      aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
      className={cn(
        'p-2.5 rounded-xl bg-white/50 dark:bg-slate-900/40 border border-cloud-200/60 dark:border-slate-700/50',
        'text-text-secondary hover:text-text-primary transition-all duration-300 hover:-translate-y-0.5',
        className
      )}
    >
      {darkMode ? <Sun className="w-4 h-4 text-sunny-500" /> : <Moon className="w-4 h-4" />}
    </button>
  );
};

export default ThemeToggle;
