import React from 'react';
import ProjectCard from './ProjectCard';
import { GUESS_GAME_URL, IMAGES } from '../utils/constants';

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-gradient-to-b from-white to-slate-50 overflow-hidden">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <h3 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-accentDark to-cyanAccent mb-4">Featured Projects</h3>
          <p className="text-slate-600 text-lg">Showcasing my Flutter and Dart mobile development</p>
        </div>
        
        <div className="grid grid-cols-1 gap-8">
          <ProjectCard 
            title="Guess Number Game"
            description="An engaging and interactive number guessing game built with Flutter and Dart, showcasing mobile app development skills with beautiful UI and smooth gameplay."
            features={[
              "Built with Flutter & Dart",
              "Optimized for iOS and Android",
              "Smooth animations and user interactions",
              "Clean and intuitive UI/UX design"
            ]}
            image={IMAGES.projectGuess}
            link={GUESS_GAME_URL}
            isFeatured={true}
            isPortrait={true}
          />
        </div>
      </div>
    </section>
  );
};

export default Projects;