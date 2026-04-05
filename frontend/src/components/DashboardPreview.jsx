import React from 'react';
import { motion } from 'framer-motion';
import { Activity, LayoutDashboard, Database, Share2, Eye } from './Icons';

const DashboardPreview = ({ darkMode }) => {
  return (
    <section id="dashboard" className={`py-24 transition-colors duration-300 ${darkMode ? 'bg-slate-900' : 'bg-slate-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <div className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-semibold ${darkMode ? 'bg-medical-500/10 border border-medical-500/20 text-medical-500' : 'bg-medical-500/10 border border-medical-500/20 text-medical-600'}`}>
            <LayoutDashboard size={14} />
            <span>Analytics Dashboard</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-sans font-extrabold">
            Real-Time Health <span className="text-transparent bg-clip-text bg-gradient-to-r from-medical-500 to-healing-500">Analytics</span>
          </h2>
          <p className={`max-w-2xl mx-auto text-lg ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Monitor vitals, AI risk scores, and patient trends all from a single intuitive dashboard.
          </p>
        </div>

        {/* Dashboard Mockup */}
        <motion.div
           initial={{ opacity: 0, y: 50 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 1 }}
           className={`relative max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-2xl border-4 transition-colors duration-300 ${darkMode ? 'border-slate-800' : 'border-white'}`}
        >
            <div className="absolute inset-0 bg-gradient-to-tr from-medical-500/10 to-healing-500/10 opacity-30 pointer-events-none"></div>
            <img
               src="/dashboard_mockup.png"
               alt="Real-Time Health Dashboard Preview"
               className="w-full h-full object-cover"
            />
            <div className={`absolute top-4 right-4 px-4 py-2 rounded-full text-xs font-bold flex items-center space-x-2 backdrop-blur-sm ${darkMode ? 'bg-slate-900/80 text-healing-400 border border-slate-700' : 'bg-white/80 text-healing-600 border border-slate-200'}`}>
               <span className="w-2 h-2 rounded-full bg-healing-500 animate-ping"></span>
               <Eye size={12} />
               <span>Live Data Stream</span>
            </div>
        </motion.div>
        
        {/* Call to Action for Dashboard */}
        <div className="mt-12 flex justify-center space-x-6">
          <button className="px-8 py-4 bg-medical-500 hover:bg-medical-600 text-white font-bold rounded-2xl shadow-xl shadow-medical-500/25 transition-all hover:scale-105 flex items-center space-x-2">
            <Activity size={20} />
            <span>View Live Dashboard</span>
          </button>
          <button className={`px-8 py-4 font-bold rounded-2xl border transition-all flex items-center space-x-2 ${darkMode ? 'border-slate-700 bg-slate-800 hover:bg-slate-700 text-white' : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'}`}>
            <Database size={20} />
            <span>Explore Data</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default DashboardPreview;
