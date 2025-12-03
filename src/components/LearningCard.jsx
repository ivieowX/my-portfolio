import React from 'react';
import { BookOpen } from 'lucide-react';
import Card3D from './Card3D';

const LearningCard = ({ learning, translations, lang }) => {
  const t = translations[lang];

  return (
    <Card3D>
      <div className="p-6 rounded-2xl bg-neutral-900/40 border border-neutral-800 hover:border-purple-500/50 transition-all backdrop-blur-xl shadow-2xl hover:shadow-purple-500/20 h-full flex flex-col justify-between">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 bg-neutral-800/50 rounded-lg text-purple-400">
          <BookOpen size={20} />
        </div>
        <h2 className="text-neutral-200 font-medium">{t.learningTitle}</h2>
      </div>
      <div className="space-y-3">
        {learning.map((item, idx) => (
          <div key={idx} className="flex items-center justify-between p-2 rounded-lg bg-neutral-800/30 border border-neutral-800/50 hover:bg-purple-500/20 hover:border-purple-500/50 transition-all transform hover:scale-105">
            <div className="flex items-center gap-3">
              <span className="text-neutral-400">{item.icon}</span>
              <span className="text-sm text-neutral-300">{item.name}</span>
            </div>
            <div className="w-2 h-2 rounded-full bg-purple-500/50 animate-pulse" />
          </div>
        ))}
      </div>
      </div>
    </Card3D>
  );
};

export default LearningCard;
