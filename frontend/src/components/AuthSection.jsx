import React from 'react';
import { motion } from 'framer-motion';
import { User, LogIn, Github, Mail, ShieldCheck, Stethoscope } from './Icons';

const AuthSection = ({ darkMode }) => {
  return (
    <section id="auth" className={`py-24 transition-colors duration-300 ${darkMode ? 'bg-slate-950' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <div className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-semibold ${darkMode ? 'bg-medical-500/10 border border-medical-500/20 text-medical-500' : 'bg-medical-500/10 border border-medical-500/20 text-medical-600'}`}>
            <ShieldCheck size={14} />
            <span>Authenticated Access</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-sans font-extrabold">
            Secure <span className="text-transparent bg-clip-text bg-gradient-to-r from-medical-500 to-healing-500">Patient Portal</span>
          </h2>
          <p className={`max-w-xl mx-auto text-lg ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Role-based access ensures doctors, nurses, and patients see exactly what they need.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

          {/* Left: Role-based login cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col space-y-6"
          >
            {[
              { icon: Stethoscope, role: 'Doctor / Clinician', desc: 'Access patient dashboards, AI diagnostics, real-time alerts and clinical records.', color: 'medical' },
              { icon: User, role: 'Patient', desc: 'View your own vitals, health history, risk scores, and communicate with your care team.', color: 'healing' },
            ].map(({ icon: Icon, role, desc, color }) => (
              <div key={role} className={`p-8 rounded-3xl border cursor-pointer group transition-all duration-300 hover:-translate-y-1 ${darkMode ? `bg-slate-900 border-slate-800 hover:border-${color}-500/50` : `bg-slate-50 border-slate-200 hover:border-${color}-400 hover:shadow-xl`}`}>
                <div className="flex items-start space-x-4">
                  <div className={`p-3 rounded-2xl ${color === 'medical' ? 'bg-medical-500/10 text-medical-500' : 'bg-healing-500/10 text-healing-500'}`}>
                    <Icon size={26} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-1">{role}</h3>
                    <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{desc}</p>
                  </div>
                </div>
                <button className={`mt-4 w-full py-3 rounded-2xl font-bold text-sm flex items-center justify-center space-x-2 transition-all ${color === 'medical' ? 'bg-medical-500 hover:bg-medical-600 text-white shadow-lg shadow-medical-500/20' : 'bg-healing-500 hover:bg-healing-600 text-white shadow-lg shadow-healing-500/20'}`}>
                  <LogIn size={16} />
                  <span>Login as {role.split('/')[0].trim()}</span>
                </button>
              </div>
            ))}
          </motion.div>

          {/* Right: Signup Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className={`p-10 rounded-[2.5rem] shadow-2xl transition-all duration-300 ${darkMode ? 'bg-slate-950 border border-slate-700 shadow-blue-500/5' : 'bg-white border border-slate-100'}`}
          >
             <h3 className="text-3xl font-extrabold mb-6">Create Account</h3>
             <div className="space-y-4">
                <div className="space-y-1">
                  <label className={`block text-sm font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Full Name</label>
                  <input type="text" placeholder="Dr. Jane Smith" className={`w-full px-4 py-3 rounded-xl text-sm border outline-none focus:ring-2 focus:ring-medical-500/40 transition-all ${darkMode ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500' : 'bg-slate-50 border-slate-200 text-slate-900'}`} />
                </div>
                <div className="space-y-1">
                  <label className={`block text-sm font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Email</label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input type="email" placeholder="you@hospital.org" className={`w-full pl-9 pr-4 py-3 rounded-xl text-sm border outline-none focus:ring-2 focus:ring-medical-500/40 transition-all ${darkMode ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500' : 'bg-slate-50 border-slate-200 text-slate-900'}`} />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className={`block text-sm font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Password</label>
                  <input type="password" placeholder="••••••••" className={`w-full px-4 py-3 rounded-xl text-sm border outline-none focus:ring-2 focus:ring-medical-500/40 transition-all ${darkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'}`} />
                </div>
                <button className="w-full py-3 bg-gradient-to-r from-medical-500 to-healing-500 hover:from-medical-600 hover:to-healing-600 text-white font-bold rounded-xl shadow-lg transition-all hover:scale-[1.02]">
                  Create Free Account
                </button>
                <div className="relative flex items-center space-x-3">
                  <div className={`flex-1 h-px ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`}></div>
                  <span className={`text-xs font-semibold ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>OR</span>
                  <div className={`flex-1 h-px ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`}></div>
                </div>
                <button className={`w-full py-3 font-bold rounded-xl border flex items-center justify-center space-x-2 transition-all ${darkMode ? 'border-slate-700 bg-slate-800 hover:bg-slate-700 text-white' : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'}`}>
                  <Github size={18} />
                  <span>Continue with GitHub</span>
                </button>
                <p className={`text-center text-sm font-medium ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Already have an account? <span className="text-medical-500 hover:underline cursor-pointer">Log in</span></p>
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AuthSection;
