import React from 'react';
import { Code2, Zap, Database } from 'lucide-react';

const skills = [
  { name: 'Flutter', level: 'w-6/12', percentage: 50, icon: Code2, description: 'Mobile app development' },
  { name: 'Dart', level: 'w-7/12', percentage: 60, icon: Code2, description: 'Primary programming language' },
  { name: 'Riverpod', level: 'w-5/12', percentage: 40, icon: Zap, description: 'State management' },
  { name: 'Firebase', level: 'w-4/12', percentage: 35, icon: Database, description: 'Backend & real-time DB' }
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-gradient-to-b from-slate-50 to-white overflow-hidden">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <h3 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-accentDark to-cyanAccent mb-4">Technical Arsenal</h3>
          <p className="text-slate-600 text-lg">Tools and frameworks I master</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((skill) => {
            const Icon = skill.icon;
            return (
              <div 
                key={skill.name} 
                className="group relative bg-gradient-to-br from-white to-slate-50 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-200 hover:border-cyanAccent overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-cyanAccent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-gradient-to-br from-cyanAccent to-blue-600 rounded-lg text-white">
                        <Icon size={24} />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-navy">{skill.name}</h4>
                        <p className="text-xs text-slate-500">{skill.description}</p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-semibold text-slate-600">Proficiency</span>
                      <span className="text-sm font-bold text-cyanAccent">{skill.percentage}%</span>
                    </div>
                    <div className="h-3 bg-slate-200 rounded-full overflow-hidden shadow-inner">
                      <div 
                        className={`h-3 bg-gradient-to-r from-cyanAccent via-blue-500 to-blue-600 rounded-full transition-all duration-700 ${skill.level}`} 
                        role="progressbar" 
                        aria-label={`Proficiency in ${skill.name}: ${skill.percentage}%`}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;