import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import CountdownTimer from './CountdownTimer';
import heroPattern from '@/assets/hero-pattern.jpg';
import ganeshaImg from '@/assets/ganesha.png';

const HeroSection: React.FC = () => {
  const { t } = useLanguage();
  const [showContent, setShowContent] = useState(false);
  const [showGanesha, setShowGanesha] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowGanesha(false);
      setTimeout(() => setShowContent(true), 300);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroPattern})` }}
      >
        <div className="absolute inset-0 bg-gradient-hero" />
      </div>

      {/* Floating Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-32 h-32 opacity-20 animate-float">
          <svg viewBox="0 0 100 100" className="w-full h-full text-gold">
            <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="0.5" />
            <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="0.5" />
            <circle cx="50" cy="50" r="20" fill="none" stroke="currentColor" strokeWidth="0.5" />
          </svg>
        </div>
        <div className="absolute bottom-20 right-10 w-40 h-40 opacity-20 animate-float delay-500">
          <svg viewBox="0 0 100 100" className="w-full h-full text-gold animate-spin-slow">
            <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="5,5" />
          </svg>
        </div>
      </div>

      {/* Ganesha Invocation Animation */}
      {showGanesha && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-maroon-dark/95 animate-fade-in">
          <img
            src={ganeshaImg}
            alt="Lord Ganesha"
            className="w-40 h-40 md:w-56 md:h-56 object-contain animate-float mb-8"
          />
          <p className="font-sanskrit text-lg md:text-2xl text-gold-light text-center max-w-3xl px-6 leading-relaxed">
            {t('ganeshaShlok')}
          </p>
          <div className="mt-6 flex items-center gap-4">
            <span className="w-16 h-px bg-gradient-to-r from-transparent to-gold/50" />
            <span className="text-gold text-2xl">ૐ</span>
            <span className="w-16 h-px bg-gradient-to-l from-transparent to-gold/50" />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div
        className={`relative z-10 text-center px-6 max-w-4xl transition-all duration-1000 ${
          showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        {/* Om Symbol */}
        <div className="mb-6 animate-fade-in">
          <span className="text-4xl md:text-5xl text-gold animate-pulse-glow inline-block">ૐ</span>
        </div>

        {/* Couple Names */}
        <div className="mb-8">
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-gold-light leading-tight">
            <span className="block animate-fade-in">{t('groomName')}</span>
            <span className="text-2xl md:text-3xl lg:text-4xl text-gold/80 my-2 block font-body animate-fade-in delay-200">
              {t('weds')}
            </span>
            <span className="block animate-fade-in delay-300">{t('brideName')}</span>
          </h1>
        </div>

        {/* Date */}
        <div className="mb-10 animate-fade-in delay-400">
          <p className="font-body text-sm md:text-base text-gold-light/70 uppercase tracking-[0.2em] mb-2">
            {t('saveTheDate')}
          </p>
          <p className="font-display text-xl md:text-2xl text-gold-light">
            {t('weddingDate')}
          </p>
        </div>

        {/* Countdown Timer */}
        <div className="animate-fade-in delay-500">
          <CountdownTimer />
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-gold/50 flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-gold rounded-full animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
