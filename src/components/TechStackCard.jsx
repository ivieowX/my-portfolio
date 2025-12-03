import React from 'react';
import { Terminal } from 'lucide-react';
import Card3D from './Card3D';

const TechStackCard = ({ skills, translations, lang }) => {
  const t = translations[lang];

  return (
    <Card3D className="row-span-2">
      <div className="p-6 rounded-2xl bg-neutral-900/40 border border-neutral-800 hover:border-purple-500/50 transition-all backdrop-blur-xl shadow-2xl hover:shadow-purple-500/20 h-full flex flex-col justify-between group">
      <div>
        <div className="flex items-center gap-2 mb-6">
          <Terminal size={20} className="text-purple-400" />
          <h2 className="text-neutral-200 font-medium">{t.techStackTitle}</h2>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {skills.map((skill, idx) => (
              <div key={idx} className="flex items-center gap-2 p-2 rounded-lg bg-neutral-800/40 border border-neutral-800/50 text-sm hover:bg-purple-500/20 hover:border-purple-500/50 transition-all transform hover:scale-105 hover:shadow-md">
              <span className="text-neutral-400">{skill.icon}</span>
              <span>{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
      </div>
    </Card3D>
  );
};

export default TechStackCard;
