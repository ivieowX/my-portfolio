import React from 'react';
import Card3D from './Card3D';

const ConnectCard = ({ socials, translations, lang }) => {
  const t = translations[lang];

  return (
    <Card3D>
      <div className="p-6 rounded-2xl bg-neutral-900/40 border border-neutral-800 hover:border-purple-500/50 transition-all backdrop-blur-xl shadow-2xl hover:shadow-purple-500/20">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-neutral-200 font-medium">{t.connectTitle}</h3>
        <div className="flex gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
        </div>
      </div>
      <div className="flex justify-between items-center">
        {socials.map((item, idx) => (
          <a 
            key={idx}
            href={item.link}
            target="_blank"
            rel="noreferrer"
             className={`p-2 rounded-lg bg-neutral-800/50 text-neutral-400 transition-all hover:scale-125 hover:bg-purple-500/30 hover:shadow-lg hover:shadow-purple-500/30 ${item.color}`}
            title={item.name}
          >
            {item.icon}
          </a>
        ))}
      </div>
      </div>
    </Card3D>
  );
};

export default ConnectCard;
