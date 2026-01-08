import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import coupleImage from '@/assets/couple.jpg';

const CoupleSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="py-20 md:py-32 bg-cream section-pattern">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="divider-ornate text-gold text-3xl mb-6">❦</div>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-4">
              {t('groomName')} <span className="text-gold">&</span> {t('brideName')}
            </h2>
            <p className="font-display text-xl md:text-2xl text-primary/70">
              {t('weddingDate')}
            </p>
          </div>

          {/* Couple Photo & Story */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="relative animate-fade-in">
              <div className="relative rounded-lg overflow-hidden border-ornate p-1">
                <img
                  src={coupleImage}
                  alt="Siddharth and Amisha"
                  className="w-full aspect-[3/4] object-cover rounded-lg"
                />
                {/* Decorative overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-maroon-dark/30 to-transparent" />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 border-2 border-gold/30 rounded-lg -z-10" />
              <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-gold/10 rounded-lg -z-10" />
            </div>

            {/* Content */}
            <div className="space-y-8 animate-fade-in delay-200">
              {/* Our Story */}
              <div>
                <h3 className="font-display text-2xl md:text-3xl text-primary mb-4 flex items-center gap-3">
                  <span className="text-gold">❦</span>
                  {t('ourStoryTitle')}
                </h3>
                <p className="font-body text-foreground/80 leading-relaxed">
                  {t('ourStoryText')}
                </p>
              </div>

              {/* Invitation Text */}
              <div className="bg-card rounded-lg p-6 md:p-8 border border-gold/20 shadow-card">
                <p className="font-body text-foreground/90 leading-relaxed text-sm md:text-base">
                  {t('invitationText')}
                </p>
              </div>

              {/* Invocation Shlok */}
              <div className="text-center py-6">
                <p className="font-sanskrit text-lg md:text-xl text-primary/80 italic leading-relaxed">
                  {t('invocationShlok')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoupleSection;
