import React from 'react';
import { useLanguage, Language } from '@/contexts/LanguageContext';

const languages: { code: Language; label: string; script: string }[] = [
  { code: 'gu', label: 'ગુજરાતી', script: 'Gujarati' },
  { code: 'hi', label: 'हिंदी', script: 'Hindi' },
  { code: 'en', label: 'English', script: 'English' },
];

const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-1 rounded-full bg-card/80 backdrop-blur-sm p-1 border border-gold/30 shadow-card">
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => setLanguage(lang.code)}
          className={`
            px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-300
            ${language === lang.code 
              ? 'bg-primary text-primary-foreground shadow-gold' 
              : 'text-foreground/70 hover:text-foreground hover:bg-muted'
            }
          `}
        >
          {lang.label}
        </button>
      ))}
    </div>
  );
};

export default LanguageSwitcher;
