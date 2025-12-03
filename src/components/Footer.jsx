import React from 'react';

const Footer = ({ translations, lang }) => {
  const t = translations[lang];

  return (
    <footer className="mt-20 pt-8 border-t border-neutral-900 flex flex-col md:flex-row justify-between items-center text-sm text-neutral-600">
      <p>© {new Date().getFullYear()} Jakraphong. {t.footerRights}</p>
      <div className="flex gap-6 mt-4 md:mt-0">
        <span>{t.footerDesign}</span>
      </div>
    </footer>
  );
};

export default Footer;
