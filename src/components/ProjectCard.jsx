import React from 'react';
import { ExternalLink, Sparkles } from 'lucide-react';

const ProjectCard = ({ title, description, features, image, link, isFeatured = false, isPortrait = false }) => {
  const handleHover = () => {
    if (link && link.startsWith('http')) {
      const linkTag = document.createElement('link');
      linkTag.rel = 'prefetch';
      linkTag.href = link;
      document.head.appendChild(linkTag);
    }
  };

  return (
    <article 
      className={`group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-slate-200 hover:border-cyanAccent flex flex-col ${isFeatured && !isPortrait ? 'md:flex-row' : isPortrait ? 'md:flex-row' : ''}`}
      onMouseEnter={handleHover}
    >
      <div className={`relative overflow-hidden flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-50 ${isPortrait ? 'h-96 md:h-full md:w-64 md:min-w-max flex-shrink-0' : isFeatured ? 'md:w-1/2 h-80 md:h-auto' : 'h-64'}`}>
        <img 
          src={image} 
          alt={`${title} Screenshot`} 
          loading="lazy"
          className={`${isPortrait ? 'h-full w-auto object-contain' : 'w-full h-full object-cover'} transform group-hover:scale-110 transition-transform duration-700`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
      
      <div className={`p-8 flex flex-col justify-between ${isFeatured ? 'md:w-1/2' : ''}`}>
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Sparkles size={20} className="text-cyanAccent" />
            <span className="text-xs font-semibold text-cyanAccent uppercase tracking-wider">Featured Project</span>
          </div>
          <h4 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-accentDark to-cyanAccent mb-3">{title}</h4>
          <p className="text-slate-600 mb-6 leading-relaxed">{description}</p>
          <ul className="mb-8 space-y-2">
            {features.map((feature, i) => (
              <li key={i} className="text-sm text-slate-600 flex items-center">
                <span className="w-2 h-2 bg-gradient-to-r from-cyanAccent to-blue-500 rounded-full mr-3"></span>
                {feature}
              </li>
            ))}
          </ul>
        </div>
        
        <a 
          href={link} 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-cyanAccent to-blue-600 text-white font-semibold rounded-lg hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 focus:ring-2 focus:ring-offset-2 focus:ring-cyanAccent transform hover:-translate-y-1 shadow-md hover:shadow-lg"
          aria-label={`View source code for ${title}`}
        >
          <ExternalLink size={18} />
          View Code on GitHub
        </a>
      </div>
    </article>
  );
};

export default ProjectCard;