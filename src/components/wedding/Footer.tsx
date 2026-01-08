import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Heart, MapPin, Calendar } from 'lucide-react';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-maroon-dark py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Couple Names */}
          <div className="mb-8">
            <span className="text-gold text-3xl mb-4 block">ૐ</span>
            <h3 className="font-display text-3xl md:text-4xl text-gold-light">
              {t('groomName')} <span className="text-gold">&</span> {t('brideName')}
            </h3>
            <p className="font-body text-gold-light/60 mt-2">{t('weddingDate')}</p>
          </div>

          {/* Quick Info */}
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            <div className="flex items-center gap-2 text-gold-light/70">
              <Calendar size={16} className="text-gold" />
              <span className="font-body text-sm">January 29, 2026</span>
            </div>
            <div className="flex items-center gap-2 text-gold-light/70">
              <MapPin size={16} className="text-gold" />
              <span className="font-body text-sm">Dhammakwadi, Dholka</span>
            </div>
          </div>

          {/* Divider */}
          <div className="flex items-center justify-center mb-8">
            <span className="w-24 h-px bg-gradient-to-r from-transparent to-gold/30" />
            <Heart className="mx-4 text-gold" size={16} fill="currentColor" />
            <span className="w-24 h-px bg-gradient-to-l from-transparent to-gold/30" />
          </div>

          {/* Greeting */}
          <p className="font-sanskrit text-lg text-gold-light/80 italic mb-4">
            {t('greeting')}
          </p>

          <p className="font-body text-sm text-gold-light/50">
            Made with <Heart className="inline-block text-gold w-3 h-3" fill="currentColor" /> for Siddharth & Amisha
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
