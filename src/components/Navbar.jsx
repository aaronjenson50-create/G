import React from 'react';
import { useApp } from '../context/AppContext';
import { Menu, X, FileText, Download, Layout, Settings, Sun, Moon, Home } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Navbar({ setView, currentView }) {
  const { isDarkMode, setIsDarkMode } = useApp();

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  return (
    <nav className="sticky top-0 z-50 glass border-b border-slate-200/50 dark:border-slate-800/50">
      <div className="container mx-auto px-6 py-5 flex justify-between items-center">
        <motion.div 
          onClick={() => setView('landing')}
          className="flex items-center space-x-3 cursor-pointer group"
          whileHover={{ scale: 1.02 }}
        >
          <div className="bg-indigo-600 p-2.5 rounded-xl text-white shadow-xl shadow-indigo-500/30 group-hover:rotate-12 transition-transform duration-500">
            <FileText size={22} />
          </div>
          <span className="text-2xl font-black font-serif tracking-tight text-slate-800 dark:text-white">PDF Craft</span>
        </motion.div>

        <div className="hidden md:flex items-center space-x-10">
          <button 
            onClick={() => setView('landing')}
            className={`text-xs font-black uppercase tracking-widest transition-all ${currentView === 'landing' ? 'text-indigo-600' : 'text-slate-400 hover:text-indigo-500'}`}
          >
            Home
          </button>
          <button 
            onClick={() => setView('creator')}
            className={`text-xs font-black uppercase tracking-widest transition-all ${currentView === 'creator' ? 'text-indigo-600' : 'text-slate-400 hover:text-indigo-500'}`}
          >
            Create PDF
          </button>
          <button 
            onClick={() => setView('admin')}
            className={`text-xs font-black uppercase tracking-widest transition-all ${currentView === 'admin' ? 'text-indigo-600' : 'text-slate-400 hover:text-indigo-500'}`}
          >
            Dashboard
          </button>
        </div>

        <div className="flex items-center space-x-4">
          <motion.button 
            onClick={toggleDarkMode}
            className="p-2 rounded-full text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            whileTap={{ scale: 0.9 }}
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </motion.button>
          
          <button 
            onClick={() => setView('creator')}
            className="hidden md:flex btn-primary !py-2 !px-4 text-sm"
          >
            Get Started
          </button>
        </div>
      </div>
    </nav>
  );
}
