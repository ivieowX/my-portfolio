import React from 'react';
import { Languages } from 'lucide-react';

const LanguageSwitcher = ({ lang, toggleLang }) => {
  return (
    <div className="absolute top-6 right-6 md:top-12 md:right-12 z-50">
      <button 
        onClick={toggleLang}
        className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-neutral-900/50 border border-neutral-800 hover:bg-neutral-800 transition-all text-xs font-medium text-neutral-400 hover:text-white"
      >
        <Languages size={14} />
        <span className={lang === 'th' ? 'text-white' : ''}>TH</span>
        <span className="text-neutral-600">/</span>
        <span className={lang === 'en' ? 'text-white' : ''}>EN</span>
      </button>
    </div>
  );
};

export default LanguageSwitcher;
