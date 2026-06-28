import React, { useContext, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Cloud, User, LogOut, Settings, Menu, X } from 'lucide-react';
import { AuthContext } from '../../context/AuthContext.jsx';
import { WeatherContext } from '../../context/WeatherContext.jsx';
import ThemeToggle from '../ui/ThemeToggle.jsx';
import { ROUTES } from '../../constants/routes.js';
import { cn } from '../../utils/cn.js';

const NAV_LINKS = [
  { to: ROUTES.HOME, label: 'Home' },
  { to: ROUTES.DASHBOARD, label: 'Dashboard' },
  { to: ROUTES.ABOUT, label: 'About' },
  { to: ROUTES.CONTACT, label: 'Contact' },
];

const Navbar = () => {
  const { user, logoutUser, isAuthenticated } = useContext(AuthContext);
  const { unit, toggleUnit } = useContext(WeatherContext);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logoutUser();
    navigate(ROUTES.HOME);
    setDropdownOpen(false);
    setMenuOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 glass-nav">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16">
          <Link to={ROUTES.HOME} className="flex items-center gap-2.5 group">
            <motion.div whileHover={{ rotate: 8 }} transition={{ type: 'spring', stiffness: 300 }}>
              <Cloud className="w-7 h-7 text-sky-500" strokeWidth={2.5} />
            </motion.div>
            <span className="text-xl font-bold text-text-primary tracking-tight">
              Sky<span className="text-sunny-500">Flow</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={cn(
                  'px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200',
                  isActive(to)
                    ? 'text-text-primary bg-white/60 dark:bg-slate-800/50 shadow-sm'
                    : 'text-text-secondary hover:text-text-primary hover:bg-white/40 dark:hover:bg-slate-800/30'
                )}
              >
                {label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={toggleUnit}
              aria-label={`Switch to ${unit === 'C' ? 'Fahrenheit' : 'Celsius'}`}
              className="btn-secondary px-3 py-1.5 text-xs font-bold min-w-[48px]"
            >
              °{unit}
            </button>
            <ThemeToggle />

            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="btn-secondary gap-2"
                  aria-expanded={dropdownOpen}
                  aria-haspopup="true"
                >
                  <User className="w-4 h-4 text-sky-500" />
                  <span className="max-w-[80px] truncate">{user?.username}</span>
                </button>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute right-0 mt-2 w-48 glass-card py-2 z-50"
                  >
                    <Link to={ROUTES.SETTINGS} onClick={() => setDropdownOpen(false)} className="flex items-center gap-2 px-4 py-2.5 text-sm text-text-secondary hover:bg-white/50 dark:hover:bg-slate-800/50">
                      <Settings className="w-4 h-4" /> Settings
                    </Link>
                    <button onClick={handleLogout} className="flex items-center gap-2 w-full px-4 py-2.5 text-sm text-weather-danger hover:bg-red-50 dark:hover:bg-red-950/20">
                      <LogOut className="w-4 h-4" /> Logout
                    </button>
                  </motion.div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to={ROUTES.LOGIN} className="px-4 py-2 text-sm font-medium text-text-secondary hover:text-text-primary transition-colors">
                  Log in
                </Link>
                <Link to={ROUTES.SIGNUP} className="btn-primary py-2 px-5 text-sm">
                  Sign up
                </Link>
              </div>
            )}
          </div>

          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <button onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu" className="p-2 rounded-xl text-text-secondary">
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="md:hidden pb-4 flex flex-col gap-2"
          >
            {NAV_LINKS.map(({ to, label }) => (
              <Link key={to} to={to} onClick={() => setMenuOpen(false)} className={cn('px-4 py-3 rounded-xl text-sm font-medium', isActive(to) ? 'bg-white/60 text-text-primary' : 'text-text-secondary')}>
                {label}
              </Link>
            ))}
            {!isAuthenticated && (
              <div className="flex gap-2 pt-2">
                <Link to={ROUTES.LOGIN} onClick={() => setMenuOpen(false)} className="btn-secondary flex-1 text-center">Log in</Link>
                <Link to={ROUTES.SIGNUP} onClick={() => setMenuOpen(false)} className="btn-primary flex-1 text-center">Sign up</Link>
              </div>
            )}
          </motion.div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
