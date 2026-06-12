import React from 'react';
import { motion } from 'framer-motion';
import { aboutMe } from '../data/portfolioData';
import { FiCheckCircle, FiBriefcase, FiCode, FiAward } from 'react-icons/fi';

const About = () => {
  return (
    <section id="about" className="py-24 bg-light-bg dark:bg-dark-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-slate-900 dark:text-white font-display">
            About <span className="text-primary-600 dark:text-primary-400">Me</span>
          </h2>
          <div className="w-24 h-1.5 bg-primary-500 mx-auto rounded-full"></div>
        </motion.div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(180px,auto)]">
          
          {/* Main Photo Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:col-span-1 md:row-span-2 glass-panel p-2 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-slate-900/10 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <img
              src="/profile.jpg"
              alt="Profile"
              className="w-full h-full object-cover rounded-[1.25rem] transition-transform duration-700 group-hover:scale-[1.02]"
            />
          </motion.div>

          {/* Intro Card */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="md:col-span-2 glass-panel p-8 md:p-10 flex flex-col justify-center relative overflow-hidden group"
          >
            <h3 className="text-3xl font-bold mb-4 text-slate-800 dark:text-slate-100 font-display">
              Software Engineer & Frontend Specialist
            </h3>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-light">
              I am a results-driven professional dedicated to architecting scalable, maintainable, and highly performant web applications.
              My expertise lies in modern JavaScript frameworks, component-driven design, and seamlessly bridging the gap between complex backend architectures and intuitive user interfaces.
              I thrive in collaborative environments where engineering excellence is a core value.
            </p>
          </motion.div>

          {/* Stats / Highlights Cards */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass-panel p-6 flex flex-col justify-center items-center text-center group hover:border-primary-400 transition-colors duration-300"
          >
            <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4 text-slate-700 dark:text-slate-300">
              <FiBriefcase className="text-xl" />
            </div>
            <h4 className="text-2xl font-bold text-slate-900 dark:text-white mb-1 font-display">7 Months</h4>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Professional Experience</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="glass-panel p-6 flex flex-col justify-center items-center text-center group hover:border-primary-400 transition-colors duration-300"
          >
            <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4 text-slate-700 dark:text-slate-300">
              <FiCode className="text-xl" />
            </div>
            <h4 className="text-2xl font-bold text-slate-900 dark:text-white mb-1 font-display">React.js</h4>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Core Specialization</p>
          </motion.div>

          {/* Key Bullet Points */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="md:col-span-3 lg:col-span-1 glass-panel p-8 group hover:border-primary-400 transition-colors duration-300"
          >
            <h4 className="text-xl font-bold text-slate-800 dark:text-white mb-6 font-display flex items-center gap-2">
              <FiAward className="text-primary-500" /> Key Strengths
            </h4>
            <div className="space-y-4">
              {aboutMe.slice(0, 3).map((item, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <FiCheckCircle className="text-primary-500 mt-1 flex-shrink-0" size={18} />
                  <span className="text-slate-700 dark:text-slate-300 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};

export default About;
