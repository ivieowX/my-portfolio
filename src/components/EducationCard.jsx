import React from 'react';
import { GraduationCap } from 'lucide-react';
import Card3D from './Card3D';

const EducationCard = ({ translations, lang }) => {
  const t = translations[lang];

  return (
    <Card3D className="col-span-1 md:col-span-2">
      <div className="group p-6 rounded-2xl bg-neutral-900/40 border border-neutral-800 hover:border-purple-500/50 transition-all backdrop-blur-xl shadow-2xl hover:shadow-purple-500/20">
      <div className="flex items-start justify-between mb-4">
        <div className="p-2 bg-neutral-800/50 rounded-lg text-purple-400">
          <GraduationCap size={20} />
        </div>
        <span className="text-xs font-mono text-neutral-600 bg-neutral-900 px-2 py-1 rounded">{t.educationStatus}</span>
      </div>
      <h3 className="text-neutral-200 font-medium">{t.educationSchool}</h3>
      <p className="text-sm text-neutral-500 mt-1">{t.educationDept}</p>
      <p className="text-xs text-purple-400 mt-2 font-mono">{t.educationYear}</p>
      </div>
    </Card3D>
  );
};

export default EducationCard;
