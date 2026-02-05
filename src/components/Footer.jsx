import React from 'react';
import { SOCIAL_LINKS, HUNTER_NAME } from '../utils/constants';
import { Github } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-navy to-accentDark text-slate-300 py-12">
      <div className="container mx-auto px-4 text-center">
        <div className="flex justify-center mb-6">
          <a 
            href={SOCIAL_LINKS.github} 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-cyanAccent/20 text-slate-100 hover:text-white font-semibold rounded-lg transition-all duration-300 backdrop-blur-sm"
          >
            <Github size={20} />
            GitHub
          </a>
        </div>
        <p className="text-sm text-slate-400">&copy; {new Date().getFullYear()} {HUNTER_NAME}. Crafted with passion.</p>
      </div>
    </footer>
  );
};

export default Footer;