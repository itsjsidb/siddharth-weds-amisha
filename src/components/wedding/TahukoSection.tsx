import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Heart } from 'lucide-react';

const TahukoSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="py-20 md:py-32 bg-cream section-pattern overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <div className="divider-ornate text-gold text-3xl mb-6">❧</div>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-4">
              {t('tahukoTitle')}
            </h2>
          </div>

          {/* Tahuko Card */}
          <div className="relative animate-fade-in">
            {/* Decorative background */}
            <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-primary/5 rounded-3xl transform rotate-1" />
            <div className="absolute inset-0 bg-gradient-to-tl from-gold/5 to-primary/5 rounded-3xl transform -rotate-1" />

            <div className="relative bg-card rounded-3xl p-8 md:p-12 border-2 border-gold/30 shadow-elegant">
              {/* Quote marks */}
              <div className="absolute top-4 left-6 text-6xl text-gold/20 font-display">"</div>
              <div className="absolute bottom-4 right-6 text-6xl text-gold/20 font-display rotate-180">"</div>

              {/* Main text */}
              <div className="relative z-10">
                <p className="font-body text-lg md:text-xl text-foreground/90 leading-relaxed text-center italic">
                  {t('tahukoText')}
                </p>

                {/* Decorative divider */}
                <div className="flex items-center justify-center my-8">
                  <span className="w-16 h-px bg-gradient-to-r from-transparent to-gold/50" />
                  <Heart className="mx-4 text-gold animate-pulse" size={24} fill="currentColor" />
                  <span className="w-16 h-px bg-gradient-to-l from-transparent to-gold/50" />
                </div>

                {/* From */}
                <p className="text-center">
                  <span className="text-muted-foreground text-sm">With love from,</span>
                  <br />
                  <span className="font-display text-xl md:text-2xl text-primary">
                    {t('tahukoFrom')}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TahukoSection;
