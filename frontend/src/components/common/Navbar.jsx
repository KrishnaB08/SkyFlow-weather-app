import React, { useContext, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { CloudSun, User, LogOut, Settings, Menu, X, BarChart2 } from 'lucide-react';
import { AuthContext } from '../../context/AuthContext.jsx';
import { WeatherContext } from '../../context/WeatherContext.jsx';
import ThemeToggle from './ThemeToggle.jsx';

export const Navbar = () => {
  const { user, logoutUser, isAuthenticated } = useContext(AuthContext);
  const { unit, toggleUnit } = useContext(WeatherContext);
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logoutUser();
    navigate('/');
    setDropdownOpen(false);
    setIsOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-40 bg-white/70 dark:bg-slate-950/70 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-900/50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 text-emerald-600 dark:text-emerald-450 font-extrabold text-xl">
            <CloudSun className="w-8 h-8 animate-pulse text-emerald-600 dark:text-emerald-400" />
            <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">SkyFlow</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              to="/"
              className={`text-sm font-medium transition-colors ${
                isActive('/') ? 'text-emerald-650 dark:text-emerald-450 font-semibold' : 'text-slate-650 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Home
            </Link>
            <Link
              to="/dashboard"
              className={`text-sm font-medium transition-colors ${
                isActive('/dashboard') ? 'text-emerald-650 dark:text-emerald-450 font-semibold' : 'text-slate-655 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Dashboard
            </Link>
            <Link
              to="/about"
              className={`text-sm font-medium transition-colors ${
                isActive('/about') ? 'text-emerald-650 dark:text-emerald-450 font-semibold' : 'text-slate-655 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              About
            </Link>
            <Link
              to="/contact"
              className={`text-sm font-medium transition-colors ${
                isActive('/contact') ? 'text-emerald-650 dark:text-emerald-450 font-semibold' : 'text-slate-655 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Contact
            </Link>
          </div>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-4">
            {/* Unit Toggle */}
            <button
              onClick={toggleUnit}
              className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/40 font-semibold text-sm hover:bg-slate-100 dark:hover:bg-slate-800 transition-all text-slate-705 dark:text-slate-200"
            >
              °{unit}
            </button>

            {/* Theme Toggle */}
            <ThemeToggle />

            {/* Auth Dropdown */}
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/40 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
                >
                  <User className="w-4 h-4 text-emerald-500" />
                  <span className="text-sm font-medium max-w-[80px] truncate">{user?.username}</span>
                </button>

                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 rounded-2xl glass-card py-2 shadow-xl border border-slate-200/50 dark:border-slate-800/50 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                    <Link
                      to="/settings"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-colors"
                    >
                      <Settings className="w-4 h-4" />
                      Settings
                    </Link>
                    <Link
                      to="/dashboard"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-colors"
                    >
                      <BarChart2 className="w-4 h-4" />
                      Analytics
                    </Link>
                    <hr className="my-1 border-slate-200/50 dark:border-slate-800/50" />
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-2 w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="px-4 py-2 bg-emerald-650 hover:bg-emerald-700 text-white rounded-xl text-sm font-medium shadow-md shadow-emerald-600/10 active:scale-95 transition-all"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-3">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden glass-panel border-t border-slate-200/50 dark:border-slate-900/50 py-4 px-6 flex flex-col gap-4 animate-in slide-in-from-top duration-200">
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className={`text-base font-medium ${isActive('/') ? 'text-emerald-650' : 'text-slate-600 dark:text-slate-305'}`}
          >
            Home
          </Link>
          <Link
            to="/dashboard"
            onClick={() => setIsOpen(false)}
            className={`text-base font-medium ${isActive('/dashboard') ? 'text-emerald-650' : 'text-slate-600 dark:text-slate-305'}`}
          >
            Dashboard
          </Link>
          <Link
            to="/about"
            onClick={() => setIsOpen(false)}
            className={`text-base font-medium ${isActive('/about') ? 'text-emerald-650' : 'text-slate-600 dark:text-slate-305'}`}
          >
            About
          </Link>
          <Link
            to="/contact"
            onClick={() => setIsOpen(false)}
            className={`text-base font-medium ${isActive('/contact') ? 'text-emerald-650' : 'text-slate-600 dark:text-slate-305'}`}
          >
            Contact
          </Link>

          <hr className="border-slate-200 dark:border-slate-800" />

          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Temperature Unit</span>
            <button
              onClick={toggleUnit}
              className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm font-bold text-slate-850 dark:text-slate-200"
            >
              °{unit}
            </button>
          </div>

          <hr className="border-slate-200 dark:border-slate-800" />

          {isAuthenticated ? (
            <div className="flex flex-col gap-3">
              <div className="text-sm text-slate-500 dark:text-slate-400">Logged in as: <span className="font-semibold text-slate-800 dark:text-slate-200">{user?.username}</span></div>
              <Link
                to="/settings"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2 text-base text-slate-600 dark:text-slate-300"
              >
                <Settings className="w-5 h-5" /> Settings
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 text-base text-red-500 text-left"
              >
                <LogOut className="w-5 h-5" /> Logout
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="text-center py-2 border border-slate-250 dark:border-slate-800 text-slate-700 dark:text-slate-200 rounded-xl"
              >
                Login
              </Link>
              <Link
                to="/signup"
                onClick={() => setIsOpen(false)}
                className="text-center py-2 bg-emerald-650 text-white rounded-xl font-medium"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
