import React from 'react';
import { Briefcase, ExternalLink } from 'lucide-react';
import Card3D from './Card3D';

const ProjectsCard = ({ projects, translations, lang }) => {
  const t = translations[lang];

  return (
    <Card3D className="col-span-1 md:col-span-2">
      <div className="p-6 rounded-2xl bg-neutral-900/40 border border-neutral-800 hover:border-purple-500/50 transition-all backdrop-blur-xl shadow-2xl hover:shadow-purple-500/20">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 bg-neutral-800/50 rounded-lg text-purple-400">
          <Briefcase size={20} />
        </div>
        <div>
          <h2 className="text-neutral-200 font-medium">{t.projectsTitle}</h2>
          <p className="text-xs text-neutral-500">{t.projectsDesc}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {projects.map((project, idx) => (
              <div key={idx} className="group relative rounded-xl overflow-hidden bg-neutral-800/30 border border-neutral-800 hover:border-purple-500/50 transition-all transform hover:scale-105 hover:shadow-lg hover:shadow-purple-500/20 duration-300">
            {/* Image Container with lazy loading */}
            <div className="aspect-video w-full overflow-hidden bg-neutral-800">
              <img 
                src={project.image} 
                alt={project.title} 
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
              />
            </div>
            
            {/* Content */}
            <div className="p-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-neutral-200 font-medium group-hover:text-purple-400 transition-colors">{project.title}</h3>
                <a 
                  href={project.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-1.5 rounded-full bg-neutral-800 text-neutral-400 hover:text-white hover:bg-purple-500 transition-all"
                >
                  <ExternalLink size={14} />
                </a>
              </div>
              <p className="text-sm text-neutral-500 mb-4 line-clamp-2 h-10">
                {lang === 'th' ? project.desc.th : project.desc.en}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, i) => (
                  <span key={i} className="text-xs px-2 py-1 rounded-md bg-neutral-800/50 text-neutral-400 border border-neutral-800">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      </div>
    </Card3D>
  );
};

export default React.memo(ProjectsCard);
