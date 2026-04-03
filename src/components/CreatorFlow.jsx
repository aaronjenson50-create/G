import React, { useState } from 'react';
import MultiStepForm from './MultiStepForm';
import TemplateSelector from './TemplateSelector';
import LivePreview from './LivePreview';
import { Layout, FileText, Palette, Eye, Download, ChevronLeft, ChevronRight, Save, History, Settings, MoreHorizontal } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import html2pdf from 'html2pdf.js';

export default function CreatorFlow() {
  const { userData, selectedTemplate, saveToHistory } = useApp();
  const [activeTab, setActiveTab] = useState('form'); // 'form', 'template', 'preview'
  const [isGenerating, setIsGenerating] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleDownload = () => {
    setIsGenerating(true);
    const element = document.getElementById('pdf-document');
    
    // Minimal optimization for high quality
    const opt = {
      margin: 0,
      filename: `${userData.fullName.replace(/\s+/g, '_') || 'document'}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, letterRendering: true, backgroundColor: '#ffffff' },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    html2pdf().set(opt).from(element).save().then(() => {
      setIsGenerating(false);
      setShowSuccess(true);
      saveToHistory({
        name: userData.fullName || 'Untitled Document',
        date: new Date().toLocaleDateString(),
        template: selectedTemplate,
        type: 'PDF'
      });
      setTimeout(() => setShowSuccess(false), 5000);
    });
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 min-h-[calc(100vh-100px)] pt-4">
      {/* Sidebar Controls (Desktop) */}
      <div className="hidden lg:flex flex-col w-24 glass rounded-[2.5rem] p-5 space-y-8 sticky top-24 self-start shadow-xl shadow-slate-200/40 dark:shadow-none">
        <button 
          onClick={() => setActiveTab('form')}
          className={`p-4 rounded-2xl transition-all duration-300 ${activeTab === 'form' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/40' : 'text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-slate-800'}`}
          title="Information"
        >
          <FileText size={24} />
        </button>
        <button 
          onClick={() => setActiveTab('template')}
          className={`p-4 rounded-2xl transition-all duration-300 ${activeTab === 'template' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/40' : 'text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-slate-800'}`}
          title="Templates"
        >
          <Palette size={24} />
        </button>
        <div className="flex-1"></div>
        <button 
          onClick={handleDownload}
          disabled={isGenerating}
          className="p-4 rounded-2xl bg-emerald-500 text-white shadow-lg shadow-emerald-500/30 hover:bg-emerald-600 transition-all disabled:opacity-50"
          title="Download PDF"
        >
          {isGenerating ? <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}><RefreshCw size={24} /></motion.div> : <Download size={24} />}
        </button>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col lg:flex-row gap-10">
        
        {/* Left Column: Form / Template Selection */}
        <div className="w-full lg:w-[42%] flex flex-col space-y-6">
          <div className="lg:hidden flex glass p-2 rounded-2xl mb-4">
            <button 
              onClick={() => setActiveTab('form')}
              className={`flex-1 py-4 text-xs font-black uppercase tracking-widest rounded-xl transition-all ${activeTab === 'form' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/40' : 'text-slate-500'}`}
            >
              Details
            </button>
            <button 
              onClick={() => setActiveTab('template')}
              className={`flex-1 py-4 text-xs font-black uppercase tracking-widest rounded-xl transition-all ${activeTab === 'template' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/40' : 'text-slate-500'}`}
            >
              Design
            </button>
          </div>

          <div className="card-premium flex-1 flex flex-col min-h-[700px] overflow-hidden !p-0">
            <AnimatePresence mode="wait">
              {activeTab === 'form' && (
                <motion.div 
                  key="form"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  className="p-10 flex-1 overflow-y-auto"
                >
                  <MultiStepForm onComplete={() => setActiveTab('template')} />
                </motion.div>
              )}
              {activeTab === 'template' && (
                <motion.div 
                  key="template"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  className="p-10 flex-1 overflow-y-auto"
                >
                  <TemplateSelector />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right Column: Live Preview */}
        <div className={`w-full lg:w-[58%] ${activeTab === 'preview' ? 'flex' : 'hidden lg:flex'} flex-col`}>
          <div className="flex justify-between items-end mb-6 px-4">
            <div className="space-y-1">
              <h2 className="text-2xl font-serif font-black dark:text-white">Real-time Preview</h2>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">A4 Canvas Mode</p>
            </div>
            <button onClick={handleDownload} disabled={isGenerating} className="btn-primary !px-8 shadow-emerald-500/10 !bg-emerald-600 hover:!bg-emerald-700">
              {isGenerating ? "Exporting..." : <><Download size={18} className="mr-2" /> Download Document</>}
            </button>
          </div>
          
          <div className="bg-slate-200/50 dark:bg-slate-950/50 rounded-[3rem] p-10 lg:p-14 border border-slate-200/60 dark:border-slate-800/60 shadow-inner flex justify-center items-start overflow-auto max-h-[85vh] scrollbar-hide relative">
            <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-slate-200/50 to-transparent pointer-events-none z-10"></div>
            <LivePreview />
          </div>
        </div>
      </div>

      {/* Success Notification */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-emerald-600 text-white px-8 py-4 rounded-2xl shadow-2xl z-[100] flex items-center"
          >
            <div className="bg-white/20 p-2 rounded-full mr-4">
              <Save size={20} />
            </div>
            <div>
              <p className="font-bold">PDF Generated Successfully!</p>
              <p className="text-xs text-emerald-100">Saved to your local history.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
