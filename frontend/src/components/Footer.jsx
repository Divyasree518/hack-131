import React from 'react';
import { Activity, Instagram, Twitter, Linkedin, Github, Mail, Phone, MapPin } from './Icons';

const Footer = ({ darkMode }) => {
  return (
    <footer className={`pt-20 pb-8 transition-colors duration-300 border-t ${darkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-100'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Brand Column */}
          <div className="space-y-6 lg:col-span-1">
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-medical-500 rounded-lg text-white shadow-lg shadow-medical-500/30">
                <Activity size={20} />
              </div>
              <span className="text-xl font-extrabold tracking-tight">
                <span className="text-medical-500">Health</span>
                <span className={darkMode ? 'text-white' : 'text-slate-900'}>AI</span>
              </span>
            </div>
            <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Revolutionizing preventive healthcare through the power of Artificial Intelligence and Internet of Things. Accessible, accurate, always-on.
            </p>
            <div className="flex space-x-3">
              {[Github, Twitter, Linkedin, Instagram].map((Icon, i) => (
                <button key={i} className={`p-2.5 rounded-xl transition-all hover:scale-110 ${darkMode ? 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white' : 'bg-slate-100 text-slate-500 hover:bg-medical-500 hover:text-white'}`}>
                  <Icon size={18} />
                </button>
              ))}
            </div>
          </div>

          {/* Product Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-widest text-medical-500">Product</h4>
            <ul className="space-y-3">
              {['Features', 'Dashboard', 'AI Analytics', 'IoT Sensors', 'Mobile App', 'API Access'].map((item) => (
                <li key={item}>
                  <a href="#" className={`text-sm transition-colors hover:text-medical-500 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-widest text-medical-500">Company</h4>
            <ul className="space-y-3">
              {['About Us', 'Blog', 'Careers', 'Press Kit', 'Partners', 'Privacy Policy'].map((item) => (
                <li key={item}>
                  <a href="#" className={`text-sm transition-colors hover:text-medical-500 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-widest text-medical-500">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-center space-x-3">
                <div className="p-2 bg-medical-500/10 text-medical-500 rounded-lg">
                  <Mail size={14} />
                </div>
                <span className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>hello@healthai.io</span>
              </li>
              <li className="flex items-center space-x-3">
                <div className="p-2 bg-medical-500/10 text-medical-500 rounded-lg">
                  <Phone size={14} />
                </div>
                <span className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>+1 (555) 000-1234</span>
              </li>
              <li className="flex items-start space-x-3">
                <div className="p-2 bg-medical-500/10 text-medical-500 rounded-lg mt-0.5">
                  <MapPin size={14} />
                </div>
                <span className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>123 Health Tech Blvd,<br />San Francisco, CA 94105</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={`pt-8 border-t flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0 ${darkMode ? 'border-slate-800' : 'border-slate-100'}`}>
          <p className={`text-sm ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
            © 2026 HealthAI Systems. All rights reserved.
          </p>
          <div className="flex items-center space-x-6">
            {['Terms', 'Privacy', 'Cookies'].map((item) => (
              <a key={item} href="#" className={`text-sm transition-colors hover:text-medical-500 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
