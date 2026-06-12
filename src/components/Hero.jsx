import React from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { Link } from 'react-scroll';
import { personalInfo } from '../data/portfolioData';
import { FiDownload } from 'react-icons/fi';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20 pb-32 bg-light-bg dark:bg-dark-bg bg-grid-pattern">
      {/* Subtle Immersive Background Elements */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary-500/10 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[120px] pointer-events-none"></div>
      <div className="absolute -bottom-1/4 left-1/4 w-[500px] h-[500px] bg-secondary-500/10 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="flex flex-col items-center text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-8 px-5 py-2 rounded-full border border-slate-200 dark:border-slate-700/50 bg-white dark:bg-dark-card shadow-sm"
          >
            <span className="text-sm font-semibold tracking-wide text-slate-700 dark:text-slate-300">
              AVAILABLE FOR NEW OPPORTUNITIES
            </span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl md:text-2xl font-medium text-slate-500 dark:text-slate-400 mb-3"
          >
            Hello, I'm
          </motion.h2>
          
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-6 text-slate-900 dark:text-white font-display"
          >
            {personalInfo.name}
          </motion.h1>
          
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-2xl md:text-4xl font-bold text-primary-600 dark:text-primary-400 mb-8 h-12"
          >
            <TypeAnimation
              sequence={[
                personalInfo.roles[0] || "Software Engineer",
                2500,
                personalInfo.roles[1] || "Web Developer",
                2500,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="max-w-3xl text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-10 leading-relaxed font-light"
          >
            {personalInfo.summary}
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-wrap justify-center gap-5"
          >
            <a 
              href="/resume.pdf" 
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-8 py-4 rounded-xl bg-primary-600 text-white font-semibold hover:bg-primary-700 transition-colors duration-300 shadow-md hover:shadow-lg"
            >
              <FiDownload size={18} />
              Download Resume
            </a>
            
            <Link 
              to="projects" 
              smooth={true} 
              duration={500} 
              className="cursor-pointer flex items-center justify-center px-8 py-4 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-dark-card text-slate-800 dark:text-white font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors duration-300 shadow-sm hover:shadow-md"
            >
              View Projects
            </Link>
          </motion.div>
        </div>
      </div>
      
      {/* Subtle Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 hidden md:flex flex-col items-center cursor-pointer"
      >
        <Link to="about" smooth={true} duration={500} className="flex flex-col items-center">
          <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-slate-400 mb-3">Scroll</span>
          <div className="w-5 h-8 border-2 border-slate-300 dark:border-slate-600 rounded-full flex justify-center p-1">
            <motion.div 
              animate={{ y: [0, 10, 0], opacity: [0.5, 1, 0.5] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              className="w-1 h-2 bg-slate-400 dark:bg-slate-500 rounded-full"
            />
          </div>
        </Link>
      </motion.div>
    </section>
  );
};

export default Hero;
