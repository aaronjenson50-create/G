import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ZoomIn, ZoomOut, Maximize, ChevronLeft, ChevronRight, Download, Share2, MoreVertical, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Import Templates
import MinimalTemplate from '../templates/MinimalTemplate';
import FloralTemplate from '../templates/FloralTemplate';
import CorporateTemplate from '../templates/CorporateTemplate';
import ModernTemplate from '../templates/ModernTemplate';

export default function LivePreview() {
  const { userData, selectedTemplate } = useApp();
  const [zoom, setZoom] = useState(0.8);
  const containerRef = useRef(null);

  // Map template IDs to components
  const renderTemplate = () => {
    switch (selectedTemplate) {
      case 'minimal':
        return <MinimalTemplate data={userData} />;
      case 'corporate':
        return <CorporateTemplate data={userData} />;
      case 'modern':
        return <ModernTemplate data={userData} />;
      case 'floral-1':
        return <FloralTemplate data={userData} variant="floral-1" />;
      case 'floral-2':
        return <FloralTemplate data={userData} variant="floral-2" />;
      case 'floral-3':
        return <FloralTemplate data={userData} variant="floral-3" />;
      case 'floral-4':
        return <FloralTemplate data={userData} variant="floral-4" />; // Reuses floral logic
      case 'floral-5':
        return <FloralTemplate data={userData} variant="floral-5" />;
      default:
        return <MinimalTemplate data={userData} />;
    }
  };

  const handleZoom = (delta) => {
    setZoom(Math.min(2, Math.max(0.4, zoom + delta)));
  };

  return (
    <div className="flex flex-col items-center w-full max-w-full">
      {/* Zoom Controls */}
      <div className="flex bg-white/90 dark:bg-slate-800/90 backdrop-blur-md px-6 py-3 rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-none mb-8 space-x-6 border border-slate-100 dark:border-slate-800">
        <button onClick={() => handleZoom(-0.1)} className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-slate-700 rounded-lg transition-all"><ZoomOut size={20} /></button>
        <span className="flex items-center text-sm font-bold text-slate-500 w-12 justify-center">{Math.round(zoom * 100)}%</span>
        <button onClick={() => handleZoom(0.1)} className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-slate-700 rounded-lg transition-all"><ZoomIn size={20} /></button>
        <div className="w-px h-6 bg-slate-200 dark:bg-slate-700 my-auto"></div>
        <button onClick={() => setZoom(0.8)} className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-slate-700 rounded-lg transition-all"><Maximize size={20} /></button>
      </div>

      {/* PDF Container Wrap */}
      <div className="w-full flex justify-center perspective-[1000px] overflow-visible">
        <div 
          className="pdf-preview-container bg-white shadow-2xl transition-all duration-500 ease-out flex origin-top"
          style={{ transform: `scale(${zoom})`, width: '210mm', minHeight: '297mm' }}
          ref={containerRef}
        >
          <AnimatePresence mode="wait">
            <motion.div 
              key={selectedTemplate + JSON.stringify(userData)}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.4 }}
              className="w-full flex-1"
            >
              {renderTemplate()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Spacing for zoom */}
      <div style={{ height: `${(zoom - 1) * 800 + 400}px`, minHeight: '200px' }}></div>
    </div>
  );
}
