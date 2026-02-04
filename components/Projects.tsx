
import React, { useState } from 'react';
import { PROJECTS } from '../constants';

const Projects: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Web', 'IT Support', 'Data'];

  const filteredProjects = filter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === filter);

  const getIcon = (category: string) => {
    switch(category) {
      case 'Web': return '🌐';
      case 'Data': return '📊';
      case 'IT Support': return '🛠️';
      default: return '📁';
    }
  };

  const getGradient = (category: string) => {
    switch(category) {
      case 'Web': return 'from-purple-300 to-indigo-300';
      case 'Data': return 'from-orange-500 to-yellow-400';
      case 'IT Support': return 'from-purple-500 to-pink-500';
      default: return 'from-slate-500 to-slate-400';
    }
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <h2 className="text-3xl font-bold">Featured Projects</h2>
        
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                filter === cat 
                  ? 'bg-slate-900 text-white shadow-lg' 
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project, idx) => (
          <a
            key={idx}
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 transition-all hover:-translate-y-2 hover:shadow-xl"
          >
            <div className={`h-32 bg-gradient-to-br ${getGradient(project.category)} flex items-center justify-center relative overflow-hidden`}>
              <div className="absolute inset-0 opacity-10 flex items-center justify-center text-9xl">
                {getIcon(project.category)}
              </div>
              <span className="text-5xl transform group-hover:scale-125 transition-transform duration-300 relative z-10">
                {getIcon(project.category)}
              </span>
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full text-[10px] font-bold text-white shadow-sm bg-black/20 backdrop-blur-sm uppercase tracking-wider">
                  {project.category}
                </span>
              </div>
            </div>
            
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2 text-slate-900 group-hover:text-purple-600 transition-colors">
                {project.title}
              </h3>
              <p className="text-slate-600 text-sm mb-4 line-clamp-2">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map(tag => (
                  <span key={tag} className="text-[10px] font-bold uppercase tracking-wider text-slate-400 border border-slate-200 px-2 py-1 rounded-md">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default Projects;
