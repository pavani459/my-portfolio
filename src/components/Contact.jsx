import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';
import { FiPhone, FiMail, FiLinkedin, FiSend } from 'react-icons/fi';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      return;
    }
    // Simulate API call
    setStatus('sending');
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus(''), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-light-bg dark:bg-dark-bg relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-500/10 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] transform translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary-500/10 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] transform -translate-x-1/2 translate-y-1/2 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-slate-900 dark:text-white font-display">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto rounded-full"></div>
          <p className="mt-6 text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Ready to collaborate or have a question? I'd love to hear from you.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-5/12 space-y-6"
          >
            <div className="glass-panel p-6 flex items-center group hover:-translate-y-1 transition-transform duration-300">
              <div className="w-14 h-14 rounded-2xl bg-primary-50 dark:bg-primary-900/20 flex items-center justify-center text-primary-600 dark:text-primary-400 mr-6 group-hover:scale-110 transition-transform duration-300 shadow-inner">
                <FiPhone size={24} />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Phone</h4>
                <a href={`tel:${personalInfo.phone}`} className="text-lg font-bold text-slate-800 dark:text-slate-200 hover:text-primary-500 transition-colors">
                  {personalInfo.phone}
                </a>
              </div>
            </div>

            <div className="glass-panel p-6 flex items-center group hover:-translate-y-1 transition-transform duration-300">
              <div className="w-14 h-14 rounded-2xl bg-secondary-50 dark:bg-secondary-900/20 flex items-center justify-center text-secondary-600 dark:text-secondary-400 mr-6 group-hover:scale-110 transition-transform duration-300 shadow-inner">
                <FiMail size={24} />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Email</h4>
                <a href={`mailto:${personalInfo.email}`} className="text-lg font-bold text-slate-800 dark:text-slate-200 hover:text-secondary-500 transition-colors break-all">
                  {personalInfo.email}
                </a>
              </div>
            </div>

            <div className="glass-panel p-6 flex items-center group hover:-translate-y-1 transition-transform duration-300">
              <div className="w-14 h-14 rounded-2xl bg-accent-50 dark:bg-accent-900/20 flex items-center justify-center text-accent-600 dark:text-accent-400 mr-6 group-hover:scale-110 transition-transform duration-300 shadow-inner">
                <FiLinkedin size={24} />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">LinkedIn</h4>
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="text-lg font-bold text-slate-800 dark:text-slate-200 hover:text-accent-500 transition-colors">
                  Connect with me
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full lg:w-7/12"
          >
            <div className="glass-panel p-8 md:p-12 relative overflow-hidden">
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary-500/20 rounded-full blur-3xl pointer-events-none"></div>
              
              <h3 className="text-2xl font-bold mb-8 text-slate-800 dark:text-white font-display">
                Send a Message
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="relative group">
                    <input 
                      type="text" 
                      id="name" 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="peer w-full px-4 py-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-[#0b1120]/50 focus:bg-white dark:focus:bg-[#0b1120] focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all placeholder-transparent"
                      placeholder="John Doe"
                    />
                    <label htmlFor="name" className="absolute left-4 top-4 text-sm font-medium text-slate-500 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:-top-2 peer-focus:text-xs peer-focus:text-primary-500 peer-focus:bg-white dark:peer-focus:bg-[#0b1120] peer-focus:px-1 -translate-y-6 peer-placeholder-shown:translate-y-0 peer-valid:-translate-y-6 peer-valid:-top-2 peer-valid:text-xs peer-valid:bg-white dark:peer-valid:bg-[#0b1120] peer-valid:px-1">
                      Your Name
                    </label>
                  </div>
                  
                  <div className="relative group">
                    <input 
                      type="email" 
                      id="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="peer w-full px-4 py-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-[#0b1120]/50 focus:bg-white dark:focus:bg-[#0b1120] focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all placeholder-transparent"
                      placeholder="john@example.com"
                    />
                    <label htmlFor="email" className="absolute left-4 top-4 text-sm font-medium text-slate-500 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:-top-2 peer-focus:text-xs peer-focus:text-primary-500 peer-focus:bg-white dark:peer-focus:bg-[#0b1120] peer-focus:px-1 -translate-y-6 peer-placeholder-shown:translate-y-0 peer-valid:-translate-y-6 peer-valid:-top-2 peer-valid:text-xs peer-valid:bg-white dark:peer-valid:bg-[#0b1120] peer-valid:px-1">
                      Your Email
                    </label>
                  </div>
                </div>
                
                <div className="relative group">
                  <textarea 
                    id="message" 
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    className="peer w-full px-4 py-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-[#0b1120]/50 focus:bg-white dark:focus:bg-[#0b1120] focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all resize-none placeholder-transparent"
                    placeholder="Tell me about your project..."
                  ></textarea>
                  <label htmlFor="message" className="absolute left-4 top-4 text-sm font-medium text-slate-500 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:-top-2 peer-focus:text-xs peer-focus:text-primary-500 peer-focus:bg-white dark:peer-focus:bg-[#0b1120] peer-focus:px-1 -translate-y-6 peer-placeholder-shown:translate-y-0 peer-valid:-translate-y-6 peer-valid:-top-2 peer-valid:text-xs peer-valid:bg-white dark:peer-valid:bg-[#0b1120] peer-valid:px-1">
                    Message
                  </label>
                </div>
                
                {status === 'error' && (
                  <p className="text-red-500 text-sm font-medium px-2">Please fill out all fields.</p>
                )}
                {status === 'success' && (
                  <p className="text-accent-500 text-sm font-medium px-2">Message sent successfully!</p>
                )}
                
                <button 
                  type="submit" 
                  disabled={status === 'sending'}
                  className="w-full sm:w-auto px-10 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-xl hover:shadow-[0_0_30px_rgba(56,189,248,0.3)] hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-70 disabled:hover:translate-y-0 group"
                >
                  {status === 'sending' ? 'Sending...' : (
                    <>
                      Send Message 
                      <FiSend className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
