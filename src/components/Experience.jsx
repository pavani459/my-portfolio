import React from 'react';
import { motion } from 'framer-motion';
import { experience } from '../data/portfolioData';
import { FiBriefcase } from 'react-icons/fi';

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Professional Experience</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="relative border-l-2 border-primary-200 dark:border-primary-900 ml-3 md:ml-0 md:pl-0">
          {experience.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-12 relative pl-8 md:pl-0"
            >
              {/* Timeline dot */}
              <div className="absolute left-[-9px] md:left-[-9px] top-0 w-4 h-4 rounded-full bg-primary-500 border-4 border-white dark:border-slate-900 shadow"></div>
              
              <div className="glass p-8 rounded-2xl md:ml-8 hover:shadow-xl transition-shadow border border-slate-200 dark:border-slate-700 bg-white/60 dark:bg-slate-800/60">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center">
                      <FiBriefcase className="mr-3 text-primary-500" />
                      {exp.role}
                    </h3>
                    <h4 className="text-lg font-medium text-secondary-600 dark:text-secondary-400 mt-1">
                      {exp.company}
                    </h4>
                  </div>
                  <span className="inline-block mt-2 md:mt-0 px-4 py-1 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-semibold">
                    {exp.duration}
                  </span>
                </div>
                
                <ul className="list-none space-y-2 mt-6">
                  {exp.responsibilities.map((task, i) => (
                    <li key={i} className="flex items-start text-slate-600 dark:text-slate-300">
                      <span className="text-primary-500 mr-2 mt-1.5 text-xs">●</span>
                      {task}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
