import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Shield, LayoutDashboard, Bell, Heart, Database, Share2, Eye } from './Icons';

const features = [
  {
    icon: Activity,
    title: 'Real-Time IoT Monitoring',
    description: 'Continuous vital sign tracking via wearable IoT sensors — heart rate, SpO₂, blood pressure, temperature, and more, all in real time.',
  },
  {
    icon: Shield,
    title: 'AI-Based Risk Prediction',
    description: 'Deep learning models analyze sensor patterns to predict cardiac, respiratory, and diabetic risks before symptoms even appear.',
  },
  {
    icon: LayoutDashboard,
    title: 'Clinical Dashboard',
    description: 'An intuitive, data-rich dashboard gives clinicians instant access to live patient charts, trends, and AI-generated health scores.',
  },
  {
    icon: Bell,
    title: 'Smart Alert System',
    description: 'Instant multi-channel notifications for doctors and family when critical thresholds are crossed or anomalies are detected.',
  },
  {
    icon: Heart,
    title: 'Patient Wellness Tracking',
    description: 'Personalized health recommendations driven by historical data and AI-powered lifestyle analysis for long-term wellness.',
  },
  {
    icon: Database,
    title: 'Secure Cloud Storage',
    description: 'HIPAA-compliant encrypted cloud infrastructure protects patient data while ensuring fast, reliable access from anywhere.',
  },
];

const Card = ({ icon: Icon, title, description, darkMode }) => {
  return (
    <motion.div
      whileHover={{ y: -10, scale: 1.02 }}
      className={`p-10 rounded-3xl transition-all duration-300 flex flex-col items-start space-y-6 group ${darkMode ? 'bg-slate-900 border border-slate-700 hover:border-medical-500' : 'bg-white border border-slate-100 hover:border-healing-500 shadow-xl shadow-slate-100 hover:shadow-2xl hover:shadow-healing-500/10'}`}
    >
      <div className={`p-4 rounded-2xl transition-colors duration-300 ${darkMode ? 'bg-slate-800 text-medical-400 group-hover:bg-medical-500 group-hover:text-white' : 'bg-slate-50 text-healing-600 group-hover:bg-healing-500 group-hover:text-white'}`}>
        <Icon size={28} />
      </div>
      <div className="space-y-3">
        <h3 className="text-xl font-bold">{title}</h3>
        <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{description}</p>
      </div>
      <div className={`flex items-center space-x-2 text-sm font-semibold cursor-pointer group-hover:text-medical-500 transition-colors ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
          <span>Explore Feature</span>
          <Share2 size={16} />
      </div>
    </motion.div>
  );
};

const FeaturesSection = ({ darkMode }) => {
  return (
    <section id="features" className={`py-24 transition-colors duration-300 ${darkMode ? 'bg-slate-900' : 'bg-slate-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20 space-y-4">
          <div className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-semibold ${darkMode ? 'bg-medical-500/10 border border-medical-500/20 text-medical-400' : 'bg-medical-500/10 border border-medical-500/20 text-medical-600'}`}>
            <Eye size={14} />
            <span>Platform Capabilities</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-sans font-extrabold">
            Everything You Need to <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-medical-500 to-healing-500">Save Lives</span>
          </h2>
          <p className={`max-w-2xl mx-auto text-lg ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            A comprehensive health intelligence platform connecting IoT devices, AI models, and medical professionals in one seamless ecosystem.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <Card key={feature.title} {...feature} darkMode={darkMode} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
