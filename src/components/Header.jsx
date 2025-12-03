import React from 'react';
import { MapPin, Mail, Download } from 'lucide-react';

const Header = ({ translations, lang, resumeLink = '#' }) => {
  const t = translations[lang];

  return (
    <header className="mb-16 animate-fade-in-up">
      <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative group">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>
            <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-neutral-800 to-neutral-900 border-2 border-purple-500/30 flex items-center justify-center overflow-hidden transform group-hover:scale-110 transition-all duration-500 group-hover:border-purple-500 shadow-2xl group-hover:shadow-purple-500/50">
              <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-purple-400 to-pink-400 group-hover:scale-125 transition-transform duration-500">J.</span>
            </div>
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full border-4 border-[#050505] animate-pulse shadow-lg shadow-purple-500/50" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-200 to-pink-200 tracking-tight hover:scale-105 transition-transform duration-300 inline-block">{t.name}</h1>
            <p className="text-neutral-500 flex items-center gap-2 text-sm mt-1 group-hover:text-purple-400 transition-colors">
              <MapPin size={14} className="animate-pulse" /> {t.location}
            </p>
          </div>
        </div>
        
        <div className="flex gap-3">
          <a 
            href={resumeLink}
            download="Resume-Jakraphong-Jantarupan.pdf"
            className="px-4 py-2 rounded-full bg-neutral-900/50 hover:bg-gradient-to-r hover:from-purple-500/20 hover:to-pink-500/20 border border-neutral-800 hover:border-purple-500/50 text-sm text-neutral-300 hover:text-white transition-all hover:scale-105 active:scale-95 backdrop-blur-xl flex items-center gap-2 shadow-lg hover:shadow-purple-500/30 group"
          >
            <Download size={14} className="group-hover:animate-bounce" />
            {t.resumeBtn}
          </a>
          <a 
            href="mailto:jantarupan@gmail.com" 
            className="px-4 py-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white text-sm transition-all hover:scale-110 active:scale-95 font-medium flex items-center gap-2 shadow-lg shadow-purple-500/50 hover:shadow-purple-500/70 group"
          >
            <Mail size={14} className="group-hover:rotate-12 transition-transform" />
            {t.contactBtn}
          </a>
        </div>

      </div>

      <div className="mt-8 space-y-4">
        <p className="text-lg text-neutral-300 leading-relaxed max-w-xl">
          {t.about}
        </p>
      </div>
    </header>
  );
};

export default Header;
