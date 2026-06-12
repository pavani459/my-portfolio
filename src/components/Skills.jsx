import React from 'react';
import { motion } from 'framer-motion';
import { skills } from '../data/portfolioData';
import { FaReact, FaHtml5, FaCss3Alt, FaGithub } from 'react-icons/fa';
import { SiJavascript, SiDjango, SiPostgresql, SiPostman, SiTailwindcss } from 'react-icons/si';

// Icon map
const iconMap = {
  react:      <FaReact className="text-[#61DAFB]" />,
  javascript: <SiJavascript className="text-[#F7DF1E]" />,
  html5:      <FaHtml5 className="text-[#E34F26]" />,
  css3:       <FaCss3Alt className="text-[#1572B6]" />,
  tailwind:   <SiTailwindcss className="text-[#06B6D4]" />,
  django:     <SiDjango className="text-[#092E20]" />,
  postgresql: <SiPostgresql className="text-[#336791]" />,
  github:     <FaGithub className="text-gray-800 dark:text-white" />,
  postman:    <SiPostman className="text-[#FF6C37]" />,
};

// Flatten skills for marquee
const allSkills = [
  ...skills.frontend,
  ...skills.backend,
  ...skills.database,
  ...skills.tools,
].filter(s => s.iconName);

const SkillCard = ({ title, items, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay }}
      className="glass-panel p-8 group hover:-translate-y-2 transition-transform duration-500 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-secondary-500/10 rounded-full blur-2xl group-hover:bg-secondary-500/20 transition-all duration-500"></div>
      
      <h3 className="text-2xl font-bold mb-8 text-slate-800 dark:text-white font-display border-b border-slate-200 dark:border-slate-800 pb-4">
        {title}
      </h3>
      
      <div className="grid grid-cols-2 gap-4 relative z-10">
        {items.map((skill, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center p-4 rounded-2xl bg-white/40 dark:bg-slate-800/40 border border-slate-200/50 dark:border-slate-700/50 hover:bg-white dark:hover:bg-slate-800 hover:shadow-lg transition-all duration-300 group/item"
          >
            {skill.iconName && (
              <div className="text-4xl mb-3 group-hover/item:scale-110 transition-transform duration-300 drop-shadow-md">
                {iconMap[skill.iconName]}
              </div>
            )}
            <span className="text-sm font-semibold text-center text-slate-700 dark:text-slate-300">
              {skill.name}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-light-bg dark:bg-dark-bg relative overflow-hidden">
      
      {/* Background decorations */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-primary-500/10 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-slate-900 dark:text-white font-display">
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto rounded-full"></div>
        </motion.div>

        {/* Marquee Section */}
        <div className="relative w-full overflow-hidden flex py-10 mb-16 border-y border-slate-200 dark:border-slate-800/50 bg-white/20 dark:bg-slate-900/20 backdrop-blur-sm">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-light-bg dark:from-dark-bg to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-light-bg dark:from-dark-bg to-transparent z-10 pointer-events-none"></div>
          
          <div className="flex animate-marquee whitespace-nowrap">
            {[...allSkills, ...allSkills, ...allSkills].map((skill, index) => (
              <div key={index} className="flex items-center space-x-3 mx-8">
                <span className="text-3xl opacity-80">{iconMap[skill.iconName]}</span>
                <span className="text-xl font-display font-semibold text-slate-600 dark:text-slate-300 opacity-80">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bento Grid layout for Skills */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <SkillCard title="Frontend Development" items={skills.frontend} delay={0.1} />
          
          <div className="grid grid-rows-2 gap-8">
            <SkillCard title="Backend & Database" items={[...skills.backend, ...skills.database]} delay={0.2} />
            <SkillCard title="Tools & Ecosystem" items={skills.tools} delay={0.3} />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="lg:col-span-2 glass-panel p-8 mt-4"
          >
            <h3 className="text-2xl font-bold mb-6 text-slate-800 dark:text-white font-display text-center border-b border-slate-200 dark:border-slate-800 pb-4">
              Core Competencies
            </h3>
            <div className="flex flex-wrap justify-center gap-4">
              {skills.coreConcepts.map((concept, index) => (
                <span 
                  key={index}
                  className="px-6 py-3 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium hover:bg-primary-50 dark:hover:bg-primary-900/20 hover:text-primary-600 dark:hover:text-primary-400 hover:border-primary-200 dark:hover:border-primary-800 transition-all cursor-default"
                >
                  {concept}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
