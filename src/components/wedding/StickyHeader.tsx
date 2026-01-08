import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';
import CountdownTimer from './CountdownTimer';
import { Menu, X } from 'lucide-react';

const StickyHeader: React.FC = () => {
  const { t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { key: 'navHome', href: '#home' },
    { key: 'navEvents', href: '#events' },
    { key: 'navVenue', href: '#venue' },
    { key: 'navFamily', href: '#family' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-maroon-dark/95 backdrop-blur-md shadow-elegant py-2'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo/Names */}
          <a href="#home" className="flex items-center gap-2">
            <span className="text-gold text-xl">ૐ</span>
            <span className="font-display text-lg md:text-xl text-gold-light">
              S <span className="text-gold/70">&</span> A
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.key}
                href={link.href}
                className="text-sm text-gold-light/80 hover:text-gold transition-colors font-body"
              >
                {t(link.key)}
              </a>
            ))}
          </nav>

          {/* Right Side: Countdown (scrolled) + Language Switcher */}
          <div className="flex items-center gap-4">
            {isScrolled && (
              <div className="hidden lg:block animate-fade-in">
                <CountdownTimer compact />
              </div>
            )}
            <div className="hidden md:block">
              <LanguageSwitcher />
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-gold-light"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 py-4 border-t border-gold/20 animate-fade-in">
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.key}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-gold-light/80 hover:text-gold transition-colors font-body"
                >
                  {t(link.key)}
                </a>
              ))}
            </nav>
            <div className="mt-4 pt-4 border-t border-gold/20">
              <LanguageSwitcher />
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default StickyHeader;
