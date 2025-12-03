import React from 'react';
import { Github, ArrowUpRight } from 'lucide-react';
import Card3D from './Card3D';

const GitHubCard = ({ translations, lang }) => {
  const t = translations[lang];

  return (
    <Card3D>
      <a href="https://github.com/ivieowX" target="_blank" rel="noreferrer" className="block p-6 rounded-2xl bg-neutral-900/40 border border-neutral-800 hover:border-purple-500/50 transition-all backdrop-blur-xl shadow-2xl hover:shadow-purple-500/20 relative overflow-hidden group">
      <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <ArrowUpRight size={20} className="text-purple-400" />
      </div>
      <div className="flex items-center gap-2 mb-2 text-purple-400">
        <Github size={20} />
      </div>
      <h3 className="text-neutral-200 font-medium text-lg">{t.githubTitle}</h3>
      <p className="text-sm text-neutral-500 mt-2">{t.githubDesc}</p>
      <div className="mt-4 flex gap-1">
        {[...Array(7)].map((_, i) => (
          <div key={i} className={`h-2 w-full rounded-full ${[1,3,4,6].includes(i) ? 'bg-purple-500/40' : 'bg-neutral-800'}`} />
        ))}
      </div>
      </a>
    </Card3D>
  );
};

export default GitHubCard;
