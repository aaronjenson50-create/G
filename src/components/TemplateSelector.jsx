import React from 'react';
import { useApp } from '../context/AppContext';
import { motion } from 'framer-motion';
import { Check, Info, Layout, Flower, Briefcase, Zap, Shield, Sparkles } from 'lucide-react';

const templates = [
  // Professional / Business
  { id: 'minimal', name: 'Minimal Clean', category: 'Professional', icon: Layout, color: 'bg-blue-500' },
  { id: 'corporate', name: 'Corporate Pro', category: 'Professional', icon: Briefcase, color: 'bg-slate-800' },
  { id: 'executive', name: 'Executive CV', category: 'Professional', icon: Shield, color: 'bg-indigo-600' },
  
  // Creative / Modern
  { id: 'modern', name: 'Modern Sidebar', category: 'Creative', icon: Layout, color: 'bg-purple-500' },
  { id: 'creative', name: 'Creative Designer', category: 'Creative', icon: Zap, color: 'bg-pink-500' },
  { id: 'dark', name: 'Dark Theme', category: 'Creative', icon: Sparkles, color: 'bg-slate-900' },
  { id: 'timeline', name: 'Timeline Resume', category: 'Creative', icon: Layout, color: 'bg-orange-500' },
  
  // Floral / Borders (New)
  { id: 'floral-1', name: 'Elegant Floral', category: 'Floral Border', icon: Flower, color: 'bg-emerald-500' },
  { id: 'floral-2', name: 'Botanical Line', category: 'Floral Border', icon: Flower, color: 'bg-teal-600' },
  { id: 'floral-3', name: 'Garden Frame', category: 'Floral Border', icon: Flower, color: 'bg-rose-400' },
  { id: 'floral-4', name: 'Minimal Vine', category: 'Floral Border', icon: Flower, color: 'bg-lime-600' },
  { id: 'floral-5', name: 'Vintage Rose', category: 'Floral Border', icon: Flower, color: 'bg-amber-600' },

  // Others
  { id: 'report', name: 'Simple Report', category: 'Documents', icon: Layout, color: 'bg-sky-600' },
  { id: 'certificate', name: 'Certificate', category: 'Documents', icon: Layout, color: 'bg-yellow-600' },
  { id: 'compact', name: 'Compact Summary', category: 'Professional', icon: Layout, color: 'bg-indigo-500' },
];

export default function TemplateSelector() {
  const { selectedTemplate, setSelectedTemplate } = useApp();

  const categories = [...new Set(templates.map(t => t.category))];

  return (
    <div className="space-y-8 h-full flex flex-col">
      <div className="space-y-2">
        <h3 className="text-2xl font-serif font-bold dark:text-white">Choose Template</h3>
        <p className="text-sm text-slate-500">Pick a design that fits your personal style.</p>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 space-y-10 scrollbar-hide">
        {categories.map(category => (
          <div key={category} className="space-y-4">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center">
              {category} 
              <span className="ml-2 h-px flex-1 bg-slate-100 dark:bg-slate-800"></span>
            </h4>
            <div className="grid grid-cols-2 gap-4">
              {templates.filter(t => t.category === category).map(template => (
                <motion.div 
                  key={template.id}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedTemplate(template.id)}
                  className={`relative p-4 rounded-2xl border-2 transition-all cursor-pointer group flex flex-col items-center text-center space-y-3 ${selectedTemplate === template.id ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/30' : 'border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50'}`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-lg ${template.color} group-hover:rotate-6 transition-transform`}>
                    <template.icon size={24} />
                  </div>
                  <span className={`text-sm font-bold ${selectedTemplate === template.id ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-600 dark:text-slate-400'}`}>{template.name}</span>
                  {selectedTemplate === template.id && (
                    <div className="absolute top-2 right-2 bg-indigo-600 text-white p-1 rounded-full">
                      <Check size={12} />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
