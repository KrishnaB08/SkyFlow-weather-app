import React, { useContext } from 'react';
import { Sun, Moon } from 'lucide-react';
import { ThemeContext } from '../../context/ThemeContext.jsx';

export const ThemeToggle = () => {
  const { darkMode, toggleTheme } = useContext(ThemeContext);

  return (
    <button
      onClick={toggleTheme}
      className="p-2.5 rounded-xl bg-white/55 hover:bg-white dark:bg-slate-900/40 dark:hover:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-emerald-650 dark:hover:text-emerald-450 backdrop-blur-sm shadow-sm transition-all duration-200 active:scale-95"
      aria-label="Toggle theme"
    >
      {darkMode ? (
        <Sun className="w-5 h-5 text-amber-400 fill-amber-400/20" />
      ) : (
        <Moon className="w-5 h-5 text-indigo-400 fill-indigo-400/20" />
      )}
    </button>
  );
};

export default ThemeToggle;
