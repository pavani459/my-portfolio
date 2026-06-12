import React from 'react';
import { motion } from 'framer-motion';
import { projects } from '../data/portfolioData';
import { FiGithub, FiExternalLink, FiCheck } from 'react-icons/fi';

const Projects = () => {
  return (
    <section id="projects" className="py-24 relative bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-slate-900 dark:text-white font-display">
            Featured <span className="text-primary-600 dark:text-primary-400">Projects</span>
          </h2>
          <div className="w-24 h-1.5 bg-primary-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative rounded-2xl overflow-hidden glass-panel flex flex-col h-full hover:border-primary-400 transition-colors duration-300"
            >
              {/* Image Container */}
              <div className="relative h-48 overflow-hidden border-b border-slate-200 dark:border-slate-800">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
                />
                <div className="absolute inset-0 bg-slate-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Floating Action Buttons */}
                <div className="absolute top-4 right-4 flex space-x-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 z-20">
                  <a href={project.github} className="w-10 h-10 flex items-center justify-center bg-white dark:bg-slate-800 text-slate-700 dark:text-white rounded-full shadow-md hover:bg-primary-50 dark:hover:bg-primary-900/30 hover:text-primary-600 transition-colors">
                    <FiGithub size={18} />
                  </a>
                  <a href={project.demo} className="w-10 h-10 flex items-center justify-center bg-primary-600 text-white rounded-full shadow-md hover:bg-primary-700 transition-colors">
                    <FiExternalLink size={18} />
                  </a>
                </div>
              </div>
              
              {/* Content Container */}
              <div className="p-8 flex flex-col flex-grow bg-white/50 dark:bg-dark-card/50">
                <h3 className="text-xl font-bold mb-4 text-slate-900 dark:text-white font-display group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
                  {project.title}
                </h3>
                
                <ul className="space-y-2 mb-8 flex-grow">
                  {project.features.slice(0, 3).map((feature, i) => (
                    <li key={i} className="text-slate-600 dark:text-slate-400 flex items-start text-sm">
                      <FiCheck className="text-primary-500 mr-2 mt-1 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                  {project.features.length > 3 && (
                    <li className="text-slate-500 dark:text-slate-500 text-xs font-medium ml-6">
                      + {project.features.length - 3} more features
                    </li>
                  )}
                </ul>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-auto pt-6 border-t border-slate-200 dark:border-slate-800">
                  {project.technologies.slice(0, 4).map((tech, i) => (
                    <span 
                      key={i} 
                      className="px-3 py-1 text-[11px] font-semibold rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 uppercase tracking-wider"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="px-3 py-1 text-[11px] font-semibold rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 uppercase tracking-wider">
                      +{project.technologies.length - 4}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
