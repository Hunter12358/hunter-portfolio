import React from 'react';
import { HUNTER_NAME } from '../utils/constants';
import { Code2 } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-xl shadow-sm z-50 border-b border-slate-200/50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <a 
          href="#" 
          className="flex items-center gap-2 text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-accentDark to-cyanAccent tracking-tight hover:opacity-80 transition-opacity"
          aria-label="Back to top"
        >
          <div className="p-2 bg-gradient-to-br from-cyanAccent to-blue-600 rounded-lg">
            <Code2 size={24} className="text-white" />
          </div>
          {HUNTER_NAME}
        </a>
        <div className="flex space-x-1 md:space-x-2">
          {['Skills', 'Projects', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm md:text-base font-medium text-navy px-4 py-2 rounded-lg hover:bg-cyanAccent/10 hover:text-cyanAccent transition-all duration-300"
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;