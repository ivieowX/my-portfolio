import React from 'react';
import { Clock } from 'lucide-react';
import Card3D from './Card3D';

const ExperienceCard = ({ experiences, translations, lang }) => {
  const t = translations[lang];

  return (
    <Card3D className="col-span-1 md:col-span-2">
      <div className="p-6 rounded-2xl bg-neutral-900/40 border border-neutral-800 hover:border-purple-500/50 transition-all backdrop-blur-xl shadow-2xl hover:shadow-purple-500/20">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 bg-neutral-800/50 rounded-lg text-purple-400">
          <Clock size={20} />
        </div>
        <div>
          <h2 className="text-neutral-200 font-medium">{t.experienceTitle}</h2>
          <p className="text-xs text-neutral-500">{t.experienceDesc}</p>
        </div>
      </div>
      <div className="space-y-6">
        {experiences.map((exp, idx) => (
          <div key={idx} className="relative pl-6 border-l border-neutral-800 last:border-0">
            <div className="absolute left-[-5px] top-1.5 w-2.5 h-2.5 rounded-full bg-neutral-800 border border-neutral-700" />
            <span className="text-xs font-mono text-purple-400 mb-1 block">{exp.year}</span>
            <h3 className="text-neutral-200 font-medium">{lang === 'th' ? exp.role.th : exp.role.en}</h3>
            <p className="text-sm text-neutral-500">{exp.company}</p>
            <p className="text-sm text-neutral-600 mt-1">{lang === 'th' ? exp.desc.th : exp.desc.en}</p>
          </div>
        ))}
      </div>
      </div>
    </Card3D>
  );
};

export default ExperienceCard;
