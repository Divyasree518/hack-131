import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, FlaskConical, Users, Globe } from './Icons';

const AboutSection = ({ darkMode }) => {
  return (
    <section id="about" className={`py-24 transition-colors duration-300 ${darkMode ? 'bg-slate-950' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Illustration or Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-tr from-medical-500/20 to-healing-500/20 rounded-3xl blur-2xl transform rotate-3"></div>
            <div className={`relative z-10 aspect-video rounded-3xl overflow-hidden shadow-2xl border-2 transition-colors duration-300 ${darkMode ? 'border-slate-700 bg-slate-950' : 'border-white bg-white'}`}>
                <img
                  src="/about_illustration.png"
                  alt="About our AI-IoT Health Monitoring System"
                  className="w-full h-full object-cover"
                />
            </div>
            {/* Stats overlay */}
            <div className="absolute -bottom-6 -right-6 grid grid-cols-2 gap-4 z-10">
              {[
                { icon: Users, value: '10K+', label: 'Patients Monitored' },
                { icon: Globe, value: '99.9%', label: 'System Uptime' },
              ].map(({ icon: Icon, value, label }) => (
                <div key={label} className={`p-4 rounded-2xl shadow-xl text-center transition-colors duration-300 ${darkMode ? 'bg-slate-900 border border-slate-800' : 'bg-white border border-slate-100'}`}>
                  <Icon size={18} className="mx-auto mb-1 text-medical-500" />
                  <p className="text-lg font-extrabold text-medical-500">{value}</p>
                  <p className={`text-xs font-medium ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Side: Content */}
          <div className="flex flex-col space-y-8">
            <div className="space-y-4">
              <div className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-semibold w-fit ${darkMode ? 'bg-medical-500/10 border border-medical-500/20 text-medical-400' : 'bg-medical-500/10 border border-medical-500/20 text-medical-600'}`}>
                <FlaskConical size={14} />
                <span>Our Mission</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-sans font-extrabold leading-tight">
                Bridging <span className="text-transparent bg-clip-text bg-gradient-to-r from-medical-500 to-healing-500">IoT & AI</span><br />for Smarter Care
              </h2>
              <p className={`text-lg leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                We combine cutting-edge IoT sensor networks with deep learning models to give clinicians real-time patient intelligence — enabling earlier intervention and dramatically better health outcomes.
              </p>
            </div>

            <ul className="space-y-4">
              {[
                'Real-time patient monitoring across distributed IoT networks',
                'AI-driven risk stratification with explainable predictions',
                'Seamless EHR integration and cross-platform support',
                'Role-based access for doctors, nurses, and patients',
                'HIPAA-compliant, end-to-end encrypted data storage',
              ].map((point) => (
                <li key={point} className="flex items-start space-x-3">
                  <CheckCircle2 size={20} className="text-healing-500 mt-0.5 shrink-0" />
                  <span className={`text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>{point}</span>
                </li>
              ))}
            </ul>

            <button className="w-fit px-8 py-4 bg-gradient-to-r from-medical-500 to-healing-500 hover:from-medical-600 hover:to-healing-600 text-white font-bold rounded-2xl shadow-xl shadow-medical-500/20 transition-all hover:scale-105">
              Learn More About Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
