import React from 'react';
import { useApp } from '../context/AppContext';
import { motion } from 'framer-motion';
import { BarChart3, Users, FileText, Download, CheckCircle, XCircle, MoreVertical, Trash2, Layout, Settings, History, Calendar, Award } from 'lucide-react';

const StatCard = ({ icon: Icon, title, value, color, delay }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    className="card-premium border-none p-8 flex items-center space-x-8 hover:scale-[1.02]"
  >
    <div className={`w-16 h-16 rounded-3xl flex items-center justify-center text-white ${color} shadow-2xl`}>
      <Icon size={28} />
    </div>
    <div>
      <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest">{title}</h4>
      <p className="text-3xl font-black text-slate-800 dark:text-white mt-1">{value}</p>
    </div>
  </motion.div>
);

const HistoryItem = ({ entry }) => (
  <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl hover:bg-white dark:hover:bg-slate-800 transition-all border border-transparent hover:border-slate-100 group">
    <div className="flex items-center space-x-4">
      <div className="bg-indigo-100 dark:bg-indigo-900/30 p-3 rounded-xl text-indigo-600">
        <FileText size={20} />
      </div>
      <div>
        <h5 className="font-bold text-slate-800 dark:text-slate-100">{entry.name}</h5>
        <p className="text-xs text-slate-400 font-medium">Generated on {entry.date} • {entry.template} template</p>
      </div>
    </div>
    <div className="flex items-center space-x-4">
      <span className="text-xs font-black text-emerald-500 bg-emerald-50 dark:bg-emerald-950/30 px-3 py-1 rounded-full uppercase">Success</span>
      <button className="p-2 text-slate-300 hover:text-slate-600 dark:hover:text-white opacity-0 group-hover:opacity-100 transition-opacity">
        <MoreVertical size={18} />
      </button>
    </div>
  </div>
);

export default function AdminDashboard() {
  const { generatedEntries, isDarkMode } = useApp();

  return (
    <div className="space-y-12 py-8">
      <section className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
        <div>
          <h2 className="text-4xl font-serif font-black dark:text-white mb-2">Admin Dashboard</h2>
          <p className="text-slate-500">Overview of your PDF generation activity.</p>
        </div>
        <div className="flex space-x-6">
          <button className="btn-secondary !py-3 !px-6 text-xs uppercase tracking-widest">
            <History size={16} className="mr-2" /> Audit Logs
          </button>
          <button className="btn-primary !py-3 !px-6 text-xs uppercase tracking-widest shadow-indigo-500/20">
            <Settings size={16} className="mr-2" /> Settings
          </button>
        </div>
      </section>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <StatCard icon={FileText} title="Total PDFs" value={generatedEntries.length + 152} color="bg-indigo-600" delay={0.1} />
        <StatCard icon={Users} title="Active Users" value="2.4k" color="bg-emerald-500" delay={0.2} />
        <StatCard icon={Download} title="Downloads" value="842" color="bg-purple-600" delay={0.3} />
        <StatCard icon={Award} title="Top Template" value="Minimal Clean" color="bg-amber-500" delay={0.4} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Activity List */}
        <section className="lg:col-span-2 card bg-white dark:bg-slate-900 border-none p-8 space-y-8 h-full">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold dark:text-white font-serif">Recent Generations</h3>
            <button className="text-sm font-bold text-indigo-600 hover:text-indigo-700">See All Activity</button>
          </div>
          <div className="space-y-4 max-h-[500px] overflow-y-auto scrollbar-hide">
            {generatedEntries.length === 0 ? (
              <div className="text-center py-20 opacity-40">
                <BarChart3 className="mx-auto mb-4" size={48} />
                <p>No real generations yet. Start creating now!</p>
              </div>
            ) : (
              generatedEntries.map((entry, idx) => (
                <HistoryItem key={idx} entry={entry} />
              ))
            )}
            {/* Mocked entries to make it look active */}
            <HistoryItem entry={{ name: 'Sarah Miller', date: 'Oct 14, 2026', template: 'Floral-1', type: 'PDF' }} />
            <HistoryItem entry={{ name: 'Alexander Thompson', date: 'Oct 12, 2026', template: 'Minimal', type: 'PDF' }} />
            <HistoryItem entry={{ name: 'Digital Agency Inc.', date: 'Oct 10, 2026', template: 'Corporate', type: 'PDF' }} />
          </div>
        </section>

        {/* Template Controls */}
        <section className="card bg-white dark:bg-slate-900 border-none p-8 space-y-8">
          <h3 className="text-xl font-bold dark:text-white font-serif">Active Templates</h3>
          <div className="space-y-6">
            <TemplateToggle name="Minimal Clean" active={true} />
            <TemplateToggle name="Corporate Professional" active={true} />
            <TemplateToggle name="Creative Designer" active={true} />
            <TemplateToggle name="Floral Garden" active={true} />
            <TemplateToggle name="Dark Theme" active={false} />
            <TemplateToggle name="Simple Report" active={true} />
          </div>
          <div className="bg-indigo-50 dark:bg-slate-800/50 p-6 rounded-2xl space-y-2 mt-auto">
            <h4 className="text-xs font-black text-indigo-600 uppercase tracking-widest">Storage Status</h4>
            <div className="h-2 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-indigo-500 w-[12%]"></div>
            </div>
            <p className="text-[10px] text-slate-400 font-bold">Using 1.2MB of 10MB LocalStorage</p>
          </div>
        </section>
      </div>
    </div>
  );
}

const TemplateToggle = ({ name, active }) => (
  <div className="flex items-center justify-between">
    <div className="flex items-center space-x-3">
      {active ? <CheckCircle className="text-emerald-500" size={18} /> : <XCircle className="text-slate-300" size={18} />}
      <span className={`text-sm font-bold ${active ? 'text-slate-700 dark:text-slate-200' : 'text-slate-400'}`}>{name}</span>
    </div>
    <div className={`w-10 h-5 rounded-full relative transition-colors ${active ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-slate-700'}`}>
      <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${active ? 'right-1' : 'left-1'}`}></div>
    </div>
  </div>
);
