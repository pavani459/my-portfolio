import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { Link } from 'react-scroll';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 py-12 border-t border-slate-800 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center md:items-start">
          
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold text-white mb-2">{personalInfo.name}</h2>
            <p className="text-sm max-w-xs mx-auto md:mx-0">
              Frontend Developer passionate about building beautiful and functional web applications.
            </p>
          </div>
          
          <div className="flex flex-col items-center">
            <h3 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Quick Links</h3>
            <ul className="flex space-x-6">
              <li>
                <Link to="home" smooth={true} duration={500} className="cursor-pointer hover:text-primary-400 transition-colors">Home</Link>
              </li>
              <li>
                <Link to="about" smooth={true} duration={500} className="cursor-pointer hover:text-primary-400 transition-colors">About</Link>
              </li>
              <li>
                <Link to="projects" smooth={true} duration={500} className="cursor-pointer hover:text-primary-400 transition-colors">Projects</Link>
              </li>
              <li>
                <Link to="contact" smooth={true} duration={500} className="cursor-pointer hover:text-primary-400 transition-colors">Contact</Link>
              </li>
            </ul>
          </div>
          
          <div className="flex flex-col items-center md:items-end">
            <h3 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Socials</h3>
            <div className="flex space-x-4">
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-slate-800 hover:bg-primary-600 text-white transition-all hover:scale-110">
                <FiGithub size={20} />
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-slate-800 hover:bg-primary-600 text-white transition-all hover:scale-110">
                <FiLinkedin size={20} />
              </a>
              <a href={`mailto:${personalInfo.email}`} className="p-2 rounded-full bg-slate-800 hover:bg-primary-600 text-white transition-all hover:scale-110">
                <FiMail size={20} />
              </a>
            </div>
          </div>
          
        </div>
        
        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-sm">
          <p>&copy; {currentYear} {personalInfo.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
