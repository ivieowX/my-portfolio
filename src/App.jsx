import React, { useState, useEffect, lazy, Suspense, useMemo, useCallback } from 'react';
import { Analytics } from '@vercel/analytics/react';

// Import critical components (above the fold)
import Header from './components/Header';
import LanguageSwitcher from './components/LanguageSwitcher';
import FloatingParticles from './components/FloatingParticles';
import MouseFollower from './components/MouseFollower';

// Lazy load non-critical components
const EducationCard = lazy(() => import('./components/EducationCard'));
const ExperienceCard = lazy(() => import('./components/ExperienceCard'));
const ProjectsCard = lazy(() => import('./components/ProjectsCard'));
const TechStackCard = lazy(() => import('./components/TechStackCard'));
const GitHubCard = lazy(() => import('./components/GitHubCard'));
const ConnectCard = lazy(() => import('./components/ConnectCard'));
const Footer = lazy(() => import('./components/Footer'));
const ServicesCard = lazy(() => import('./components/ServicesCard'));
const LearningCard = lazy(() => import('./components/LearningCard'));

// Import data and translations
import { projects, socials, skills, experiences, services, learning } from './constants/data.jsx';
import { content } from './constants/translations.jsx';

// Loading component
const LoadingFallback = () => (
  <div className="p-6 rounded-2xl bg-neutral-900/40 border border-neutral-800 backdrop-blur-xl shadow-2xl animate-pulse">
    <div className="h-20 bg-neutral-800/50 rounded"></div>
  </div>
);

const Portfolio = () => {
  const [mounted, setMounted] = useState(false);
  const [lang, setLang] = useState('en'); // 'en' or 'th'

  useEffect(() => {
    // Use setTimeout to avoid cascading renders
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  // Memoize toggle function to prevent unnecessary re-renders
  const toggleLang = useCallback(() => {
    setLang(prev => prev === 'en' ? 'th' : 'en');
  }, []);

  // Memoize translations object
  const translations = useMemo(() => content, []);

  return (
    <div className={`min-h-screen bg-[#050505] text-neutral-400 font-sans selection:bg-purple-500/30 selection:text-purple-200 transition-opacity duration-700 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
      
      {/* Mouse Follower */}
      <MouseFollower />

      {/* Background Gradient Mesh */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-purple-900/20 blur-[150px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-900/20 blur-[150px] animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-[50%] left-[50%] w-[30%] h-[30%] rounded-full bg-pink-900/10 blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Floating Particles */}
      <FloatingParticles />

      <div className="max-w-3xl mx-auto px-6 py-12 md:py-20 relative z-10">
        
        {/* Language Switcher */}
        <LanguageSwitcher lang={lang} toggleLang={toggleLang} />

        {/* Header / Profile */}
        <Header translations={translations} lang={lang} resumeLink={'/Resume-Jkphng.pdf'} />

        {/* Bento Grid Layout */}
        <Suspense fallback={<div className="grid grid-cols-1 md:grid-cols-2 gap-4"><LoadingFallback /><LoadingFallback /></div>}>
          <main className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Card: Education */}
            <EducationCard translations={translations} lang={lang} />

            {/* Card: Experience */}
            <ExperienceCard experiences={experiences} translations={translations} lang={lang} />

            {/* Card: Projects */}
            <ProjectsCard projects={projects} translations={translations} lang={lang} />

            {/* Card: Tech Stack */}
            <TechStackCard skills={skills} translations={translations} lang={lang} />

            {/* Card: Services */}
            <ServicesCard services={services} translations={translations} lang={lang} />

            {/* Card: Learning */}
            <LearningCard learning={learning} translations={translations} lang={lang} />

            {/* Card: GitHub Stats */}
            <GitHubCard translations={translations} lang={lang} />

            {/* Card: Connect */}
            <ConnectCard socials={socials} translations={translations} lang={lang} />

          </main>
        </Suspense>

        {/* Footer */}
        <Suspense fallback={null}>
          <Footer translations={translations} lang={lang} />
        </Suspense>

      </div>
      
      {/* CSS for specific animations if needed, Tailwind handles most */}
      <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }
      `}</style>
      
      {/* Vercel Analytics */}
      <Analytics />
    </div>
  );
};

export default Portfolio;