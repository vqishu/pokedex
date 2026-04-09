import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { Moon, Sun, Heart, CircleDot } from 'lucide-react';
import { cn } from '../utils/cn';

export const Navbar = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className={cn(
      "fixed top-0 w-full z-50 transition-colors duration-300",
      "bg-white/70 dark:bg-slate-900/70 backdrop-blur-md border-b border-slate-200 dark:border-slate-800"
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2 text-red-500">
            <CircleDot className="w-8 h-8" />
            <span className="font-bold text-xl text-slate-900 dark:text-white">Pokédex</span>
          </Link>
          
          <div className="flex items-center space-x-4">
            <Link to="/pokeballs" className="hidden sm:block text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white font-medium transition-colors">
              Pokéballs
            </Link>
            <Link to="/favorites" className="hidden sm:flex text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white font-medium transition-colors items-center gap-1">
              <Heart className="w-4 h-4" /> Favorites
            </Link>
            <Link to="/compare" className="hidden sm:block text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white font-medium transition-colors">
              Compare
            </Link>
            
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500"
              aria-label="Toggle Dark Mode"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
