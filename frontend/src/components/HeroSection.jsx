import React from 'react';
import { motion } from 'framer-motion';
import { Activity, ArrowRight, Play, Shield, Zap } from './Icons';

const HeroSection = ({ darkMode }) => {
  return (
    <section id="home" className={`relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden transition-colors duration-300 ${darkMode ? 'bg-slate-950 text-white' : 'bg-slate-50 text-slate-900'}`}>
      {/* Background Orbs */}
      <div className={`absolute top-0 left-1/4 w-96 h-96 blur-[120px] rounded-full opacity-20 pointer-events-none transition-colors duration-500 ${darkMode ? 'bg-medical-900' : 'bg-medical-400'}`}></div>
      <div className={`absolute bottom-0 right-1/4 w-80 h-80 blur-[100px] rounded-full opacity-20 pointer-events-none transition-colors duration-500 ${darkMode ? 'bg-healing-900' : 'bg-healing-400'}`}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col space-y-8"
          >
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-medical-500/10 border border-medical-500/20 text-medical-500 text-sm font-semibold tracking-wide w-fit">
              <Activity size={16} />
              <span>Future of Predictive Healthcare</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-sans font-extrabold leading-tight tracking-tight">
              AI-Powered <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-medical-500 to-healing-500">Real-Time</span> <br />
              Health Monitoring
            </h1>
            
            <p className={`text-lg md:text-xl font-medium leading-relaxed max-w-xl transition-colors duration-300 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              Seamlessly monitor vital signs using advanced IoT sensors and AI analytics. Predict risks early and provide personalized preventive healthcare from anywhere.
            </p>

            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
              <button className="w-full sm:w-auto px-8 py-4 bg-medical-500 hover:bg-medical-600 text-white font-bold rounded-2xl shadow-xl shadow-medical-500/25 transition-all hover:scale-105 active:scale-95 flex items-center justify-center space-x-2">
                <span>Get Started Now</span>
                <ArrowRight size={20} />
              </button>
              
              <button className={`w-full sm:w-auto px-8 py-4 font-bold rounded-2xl border transition-all flex items-center justify-center space-x-2 group ${darkMode ? 'border-slate-800 bg-slate-900/50 hover:bg-slate-800 text-white' : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center group-hover:bg-medical-500 group-hover:text-white transition-colors duration-300 ${darkMode ? 'bg-slate-800' : 'bg-slate-100'}`}>
                  <Play size={14} className="ml-0.5" />
                </div>
                <span>View Live Demo</span>
              </button>
            </div>

            {/* Trusted badges */}
            <div className={`pt-8 border-t flex flex-col space-y-4 ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
              <p className={`text-sm font-semibold uppercase tracking-widest ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Cutting-Edge Security</p>
              <div className="flex space-x-8 opacity-60">
                <div className="flex items-center space-x-2">
                  <Shield size={18} />
                  <span className="text-sm font-medium">HIPAA Compliant</span>
                </div>
                <div className="flex items-center space-x-2">
                   <Zap size={18} />
                  <span className="text-sm font-medium">Ultra Low Latency</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Image/Illustration Area */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="hidden lg:flex relative justify-center items-center"
          >
            <div className="absolute inset-0 bg-medical-500/10 rounded-full blur-[100px] transform scale-150 animate-pulse pointer-events-none"></div>
            <div className="relative z-10 w-full max-w-lg">
                <div className={`aspect-square rounded-[3rem] overflow-hidden border-4 ${darkMode ? 'border-slate-800 shadow-2xl shadow-blue-500/10' : 'border-white shadow-xl shadow-medical-500/5'}`}>
                  <img
                    id="hero-illustration"
                    src="/hero_placeholder.png"
                    alt="AI-IoT Medical Monitoring Illustration"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Floating Card - Bottom Left */}
                <div className={`absolute -bottom-6 -left-6 p-6 rounded-3xl shadow-2xl transition-colors duration-300 transform hover:-translate-y-2 cursor-default ${darkMode ? 'bg-slate-900 border border-slate-700' : 'bg-white border border-slate-100'}`}>
                    <div className="flex items-center space-x-4">
                        <div className={`p-3 rounded-2xl ${darkMode ? 'bg-healing-900/30 text-healing-400' : 'bg-healing-100 text-healing-600'}`}>
                           <Activity size={24} />
                        </div>
                        <div>
                            <p className={`text-xs font-bold uppercase tracking-wider ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Patient Health</p>
                            <p className="text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-healing-500 to-medical-500">Normal Stable</p>
                        </div>
                    </div>
                </div>
                {/* Floating Card - Top Right */}
                <div className={`absolute -top-6 -right-6 p-6 rounded-3xl shadow-2xl transition-colors duration-300 transform hover:-translate-y-2 cursor-default ${darkMode ? 'bg-slate-900 border border-slate-700' : 'bg-white border border-slate-100'}`}>
                    <div className="flex items-center space-x-4">
                        <div className={`p-3 rounded-2xl ${darkMode ? 'bg-medical-900/30 text-medical-400' : 'bg-medical-100 text-medical-600'}`}>
                           <Zap size={24} />
                        </div>
                        <div>
                            <p className={`text-xs font-bold uppercase tracking-wider ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>AI Risk Prediction</p>
                            <p className="text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-medical-500 to-blue-600">0.05% Cardiac Risk</p>
                        </div>
                    </div>
                </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
