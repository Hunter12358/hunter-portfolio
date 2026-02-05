import React from 'react';
import { IMAGES } from '../utils/constants';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section 
      id="home" 
      className="relative pt-24 pb-12 md:pt-32 md:pb-20 flex flex-col items-center justify-center min-h-[90vh] bg-cover bg-center bg-no-repeat overflow-hidden"
      style={{ backgroundImage: `url(${IMAGES.heroBg})` }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/75 via-slate-800/70 to-slate-900/75"></div>
      
      <div className="container mx-auto px-4 text-center max-w-4xl animate-fade-in-up relative z-10">
        <div className="mb-8 inline-block">
          <span className="text-base md:text-lg font-semibold text-white bg-gradient-to-r from-cyan-500/40 to-blue-500/40 border border-cyan-300/60 px-6 py-3 rounded-full backdrop-blur-md shadow-lg">✨ Welcome to my portfolio</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight drop-shadow-lg">
          I'm Hunter
        </h1>
        
        <h2 className="text-2xl md:text-3xl text-cyan-300 mb-8 font-semibold drop-shadow-md">
          Mobile Developer | Flutter & Dart Specialist
        </h2>
        
        <p className="text-lg md:text-xl text-gray-100 mb-10 max-w-3xl mx-auto leading-relaxed font-light drop-shadow-md">
          3rd-year Software Engineering student crafting beautiful, high-performance mobile applications with Flutter and Dart. Powered by Firebase backends and Riverpod state management.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a 
            href="#projects"
            className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-cyanAccent to-blue-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-2xl hover:from-cyan-600 hover:to-blue-700 transform hover:-translate-y-1 transition-all duration-300 focus:ring-4 focus:ring-cyan-300 flex items-center justify-center gap-2"
          >
            View My Projects
            <ArrowRight size={20} />
          </a>
          <a 
            href="#contact"
            className="w-full sm:w-auto px-8 py-4 border-2 border-cyan-300 text-white font-semibold rounded-xl bg-white/10 backdrop-blur-sm hover:bg-cyanAccent hover:text-slate-900 hover:border-cyanAccent transition-all duration-300 focus:ring-4 focus:ring-cyan-400 shadow-md hover:shadow-xl"
          >
            Get In Touch
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;