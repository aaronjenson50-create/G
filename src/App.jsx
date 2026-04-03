import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import CreatorFlow from './components/CreatorFlow';
import AdminDashboard from './components/AdminDashboard';
import { AnimatePresence, motion } from 'framer-motion';

function AppContent() {
  const [view, setView] = useState('landing'); // 'landing', 'creator', 'admin'
  const { isDarkMode } = useApp();

  return (
    <div className={`min-h-screen transition-colors duration-500 ${isDarkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      <Navbar setView={setView} currentView={view} />
      
      <main className="container mx-auto px-4 py-6">
        <AnimatePresence mode="wait">
          {view === 'landing' && (
            <motion.div
              key="landing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <LandingPage onStart={() => setView('creator')} />
            </motion.div>
          )}

          {view === 'creator' && (
            <motion.div
              key="creator"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.4 }}
            >
              <CreatorFlow />
            </motion.div>
          )}

          {view === 'admin' && (
            <motion.div
              key="admin"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.4 }}
            >
              <AdminDashboard />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800 py-12 mt-20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-slate-500 dark:text-slate-400">© 2026 PDF Craft. Beautifully simple PDF generation.</p>
          <div className="flex justify-center space-x-6 mt-4">
            <a href="#" className="text-slate-400 hover:text-indigo-500">Privacy Policy</a>
            <a href="#" className="text-slate-400 hover:text-indigo-500">Terms of Service</a>
            <a href="#" className="text-slate-400 hover:text-indigo-500">Contact Us</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
