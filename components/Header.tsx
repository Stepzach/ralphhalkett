
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslations, LanguageContext } from '../context/localization';
import type { LanguageContextType } from '../context/localization';


const LanguageSwitcher: React.FC = () => {
    const { language, setLanguage } = React.useContext(LanguageContext) as LanguageContextType;

    const handleLanguageChange = (lang: 'en' | 'es') => {
        setLanguage(lang);
    };

    return (
        <div className="flex items-center space-x-1">
            <button onClick={() => handleLanguageChange('en')} className={`px-2 py-1 text-sm font-medium rounded-md ${language === 'en' ? 'bg-brand-primary text-brand-dark' : 'text-white/70 hover:text-white'}`}>EN</button>
            <span className="text-white/50">|</span>
            <button onClick={() => handleLanguageChange('es')} className={`px-2 py-1 text-sm font-medium rounded-md ${language === 'es' ? 'bg-brand-primary text-brand-dark' : 'text-white/70 hover:text-white'}`}>ES</button>
        </div>
    );
};


const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const t = useTranslations();

  const navLinks = [
    { path: '/', label: t.navHome },
    { path: '/gallery', label: t.navGallery },
    { path: '/music', label: t.navMusic },
    { path: '/contact', label: t.navContact },
    { path: '/press-kit', label: t.navPressKit },
  ];
  
  const linkClass = "px-4 py-2 text-md font-medium text-gray-300 hover:text-brand-primary transition-colors duration-300";
  const activeLinkClass = "text-brand-primary";

  return (
    <header className="bg-black/80 backdrop-blur-sm sticky top-0 z-50 shadow-lg shadow-brand-primary/10">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <NavLink to="/" className="text-2xl font-heading font-black tracking-wider text-white uppercase">
            Ralph <span className="text-brand-primary">Halkett</span>
          </NavLink>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-2">
            {navLinks.map(link => (
              <NavLink key={link.path} to={link.path} className={({ isActive }) => `${linkClass} ${isActive ? activeLinkClass : ''}`}>
                {link.label}
              </NavLink>
            ))}
            <LanguageSwitcher />
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
             <LanguageSwitcher />
             <button onClick={() => setIsOpen(!isOpen)} className="ml-4 text-white focus:outline-none">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    {isOpen ? (
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    ) : (
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                    )}
                </svg>
             </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-4 flex flex-col items-center bg-brand-dark/90 rounded-lg p-4">
            {navLinks.map(link => (
              <NavLink 
                key={link.path} 
                to={link.path} 
                onClick={() => setIsOpen(false)}
                className={({ isActive }) => `block w-full text-center ${linkClass} ${isActive ? activeLinkClass : ''}`}
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
