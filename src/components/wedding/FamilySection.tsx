import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Heart, Users } from 'lucide-react';

const FamilySection: React.FC = () => {
  const { t } = useLanguage();

  const families = [
    {
      titleKey: 'groomSide',
      parentsKey: 'groomParents',
      icon: '🤵',
      members: [
        'Vishva Jaiswal',
        'Krunal Jaiswal',
        'Tanvi Jaiswal',
        'Vedansh Jaiswal',
        'Sumitra Jaiswal',
      ],
    },
    {
      titleKey: 'brideSide',
      parentsKey: 'brideParents',
      icon: '👰',
      members: [],
    },
  ];

  return (
    <section id="family" className="py-20 md:py-32 bg-maroon-dark section-pattern">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="divider-ornate text-gold text-3xl mb-6">❦</div>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-gold-light mb-4">
              {t('familyTitle')}
            </h2>
          </div>

          {/* Family Cards */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {families.map((family, index) => (
              <div
                key={index}
                className="bg-maroon-light/30 backdrop-blur-sm rounded-2xl p-8 border border-gold/20 animate-fade-in"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="text-center mb-6">
                  <span className="text-4xl mb-4 block">{family.icon}</span>
                  <h3 className="font-display text-2xl md:text-3xl text-gold mb-2">
                    {t(family.titleKey)}
                  </h3>
                </div>

                <div className="text-center">
                  <div className="bg-maroon-dark/50 rounded-lg p-4 mb-6">
                    <p className="font-body text-gold-light/90 leading-relaxed">
                      {t(family.parentsKey)}
                    </p>
                  </div>

                  {family.members.length > 0 && (
                    <div className="flex flex-wrap justify-center gap-2">
                      {family.members.map((member, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-gold/10 rounded-full text-sm text-gold-light/80 border border-gold/20"
                        >
                          {member}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Blessings Banner */}
          <div className="bg-gradient-to-r from-gold/10 via-gold/20 to-gold/10 rounded-2xl p-8 text-center border border-gold/30 animate-fade-in">
            <Users className="mx-auto text-gold mb-4" size={40} />
            <h3 className="font-display text-2xl md:text-3xl text-gold-light mb-4">
              Snehadhin & Darshanabhilashi
            </h3>
            <p className="font-body text-gold-light/70 max-w-2xl mx-auto">
              With heartfelt love and blessings from all family members, we invite you to witness 
              and celebrate this beautiful union of two souls.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FamilySection;
