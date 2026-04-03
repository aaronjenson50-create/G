import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Zap, Shield, Layout, Palette, PhoneIncoming, Image, Download, ArrowRight, Grid, Award, FileSpreadsheet } from 'lucide-react';
import { useApp } from '../context/AppContext';

const FeatureCard = ({ icon: Icon, title, description, delay }) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.6 }}
    className="card-premium border-none group hover:shadow-indigo-500/10 transition-all duration-500"
  >
    <div className="w-12 h-12 bg-indigo-50 dark:bg-slate-800 rounded-xl flex items-center justify-center mb-6 text-indigo-600 group-hover:scale-110 transition-transform">
      <Icon size={24} />
    </div>
    <h3 className="text-xl font-bold mb-3 dark:text-white font-serif">{title}</h3>
    <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-sm">{description}</p>
  </motion.div>
);

const TemplateExhibit = ({ title, type, color }) => (
  <motion.div 
    whileHover={{ y: -12, scale: 1.02 }}
    className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-slate-200/50 dark:shadow-none aspect-[4/5] bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 transition-all duration-500 cursor-pointer"
  >
    <div className={`h-1/3 w-full bg-gradient-to-br ${color} relative flex items-center justify-center`}>
      <span className="text-white text-xs font-bold uppercase tracking-widest">{type}</span>
    </div>
    <div className="p-4 bg-white dark:bg-slate-900 h-2/3">
      <div className="h-2 w-3/4 bg-slate-200 dark:bg-slate-700 rounded-full mb-2"></div>
      <div className="h-2 w-1/2 bg-slate-100 dark:bg-slate-800 rounded-full mb-6"></div>
      <div className="space-y-4">
        <div className="flex space-x-2">
          <div className="h-6 w-6 rounded-full bg-slate-200 dark:bg-slate-700"></div>
          <div className="flex-1 space-y-2">
            <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full"></div>
            <div className="h-2 w-2/3 bg-slate-100 dark:bg-slate-800 rounded-full"></div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-4 left-4 right-4 text-sm font-semibold dark:text-white">{title}</div>
    </div>
  </motion.div>
);

export default function LandingPage({ onStart }) {
  const { isDarkMode } = useApp();

  return (
    <div className="space-y-32">
      {/* Hero Section */}
      <section className="relative pt-20 pb-12 overflow-hidden flex flex-col items-center text-center">
        <motion.div 
          className="absolute -top-40 -left-40 w-96 h-96 bg-indigo-400/20 rounded-full blur-[100px] -z-10 animate-float"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        />
        <motion.div 
          className="absolute -bottom-40 -right-40 w-96 h-96 bg-purple-400/20 rounded-full blur-[100px] -z-10 animate-float"
          style={{ animationDelay: '2s' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        />

        <motion.h1 
          className="text-6xl md:text-8xl font-serif font-black mb-8 leading-tight bg-gradient-to-r from-slate-900 via-indigo-600 to-slate-900 dark:from-white dark:via-indigo-400 dark:to-white bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Create Stunning <br />
          PDFs in Seconds
        </motion.h1>

        <motion.p 
          className="text-xl md:text-2xl text-slate-500 dark:text-slate-400 max-w-3xl mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          Elegant templates. Instant downloads. No signup. <br />
          Build professional resumes, reports, and certificates right from your browser.
        </motion.p>

        <motion.div 
          className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <button 
            onClick={onStart}
            className="btn-primary !px-10 !py-5 text-xl flex items-center group"
          >
            Start Creating <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" />
          </button>
          <button className="btn-secondary !px-10 !py-5 text-xl">
            View Templates
          </button>
        </motion.div>
      </section>

      {/* Why Choose Us */}
      <section className="container mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-serif font-bold dark:text-white mb-4">Why Choose PDF Craft?</h2>
          <div className="h-1.5 w-20 bg-indigo-600 mx-auto rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <FeatureCard 
            icon={Zap}
            title="Ultra-fast performance"
            description="Built with the latest technologies for lag-free real-time rendering and instant downloads."
            delay={0.1}
          />
          <FeatureCard 
            icon={Palette}
            title="Professional Layouts"
            description="Designer-crafted templates that ensure your documents look world-class every single time."
            delay={0.2}
          />
          <FeatureCard 
            icon={Grid}
            title="Beautiful Borders"
            description="Exclusive floral and botanical border templates for that extra touch of elegance."
            delay={0.3}
          />
          <FeatureCard 
            icon={Shield}
            title="Easy Customization"
            description="Customize everything from fonts and colors to margins and watermarks via a simple interface."
            delay={0.4}
          />
        </div>
      </section>

      {/* Template Showcase */}
      <section className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 px-4">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-serif font-bold dark:text-white mb-6">Designed for Every Purpose</h2>
            <p className="text-slate-500 dark:text-slate-400 text-lg">Choose from 15+ premium templates designed by experts.</p>
          </div>
          <button className="hidden md:block text-indigo-600 font-bold border-b-2 border-indigo-600 pb-1 hover:text-indigo-700">Explore Gallery</button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 px-4">
          <TemplateExhibit title="Minimal Clean" type="RESUME" color="from-blue-500 to-indigo-600" />
          <TemplateExhibit title="Corporate Pro" type="CV" color="from-slate-700 to-slate-900" />
          <TemplateExhibit title="Creative Designer" type="PORTFOLIO" color="from-pink-500 to-rose-600" />
          <TemplateExhibit title="Floral Garden" type="CERTIFICATE" color="from-emerald-400 to-teal-600" />
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="px-4">
        <div className="bg-indigo-600 rounded-[3.5rem] p-12 md:p-24 text-center text-white relative overflow-hidden shadow-3xl shadow-indigo-500/30">
          <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.2),transparent)] opacity-40"></div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative z-10 space-y-10"
          >
            <h2 className="text-4xl md:text-7xl font-serif font-black leading-tight">Ready to boost <br className="hidden md:block" /> your presence?</h2>
            <p className="text-xl md:text-2xl text-indigo-100 max-w-2xl mx-auto">Join thousands of users creating professional PDFs every day. No credit card required.</p>
            <button 
              onClick={onStart}
              className="bg-white text-indigo-600 px-14 py-6 rounded-[2rem] font-bold text-2xl shadow-2xl hover:scale-105 active:scale-95 transition-all"
            >
              Get Started for Free
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
