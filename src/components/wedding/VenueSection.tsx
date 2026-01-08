import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { MapPin, Navigation, Calendar, Clock } from 'lucide-react';

const VenueSection: React.FC = () => {
  const { t } = useLanguage();

  const handleAddToCalendar = () => {
    const event = {
      title: 'Siddharth Weds Amisha - Wedding Ceremony',
      location: 'Dhammakwadi, Panchsheel Char Rasta, Dholka, Gujarat, India',
      description: 'Wedding ceremony of Siddharth and Amisha. Hast Melap at 1:00 PM followed by Bhojan Samarambh.',
      startDate: '2026-01-29T09:00:00',
      endDate: '2026-01-29T18:00:00',
    };

    const startDate = new Date(event.startDate).toISOString().replace(/-|:|\.\d+/g, '');
    const endDate = new Date(event.endDate).toISOString().replace(/-|:|\.\d+/g, '');

    const googleCalendarUrl = `https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(event.title)}&dates=${startDate}/${endDate}&details=${encodeURIComponent(event.description)}&location=${encodeURIComponent(event.location)}&sf=true&output=xml`;

    window.open(googleCalendarUrl, '_blank');
  };

  const handleGetDirections = () => {
    const address = 'Dhammakwadi, Panchsheel Char Rasta, Dholka, Gujarat, India';
    const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
    window.open(googleMapsUrl, '_blank');
  };

  return (
    <section id="venue" className="py-20 md:py-32 bg-cream section-pattern">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="divider-ornate text-gold text-3xl mb-6">❧</div>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-4">
              {t('venueTitle')}
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Venue Info */}
            <div className="space-y-8 animate-fade-in">
              <div className="bg-card rounded-2xl p-8 border border-gold/20 shadow-card">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-primary-foreground" size={24} />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl md:text-3xl text-primary mb-2">
                      {t('venueName')}
                    </h3>
                    <p className="font-body text-foreground/70">
                      {t('venueAddress')}
                    </p>
                  </div>
                </div>

                {/* Event Times */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-muted rounded-lg p-4 text-center">
                    <Calendar className="mx-auto text-gold mb-2" size={24} />
                    <p className="text-sm text-muted-foreground">Day 1</p>
                    <p className="font-display text-lg text-primary">Jan 28, 2026</p>
                  </div>
                  <div className="bg-muted rounded-lg p-4 text-center">
                    <Calendar className="mx-auto text-gold mb-2" size={24} />
                    <p className="text-sm text-muted-foreground">Day 2</p>
                    <p className="font-display text-lg text-primary">Jan 29, 2026</p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={handleGetDirections}
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-body font-medium hover:bg-primary/90 transition-all duration-300 shadow-elegant hover:shadow-gold"
                  >
                    <Navigation size={18} />
                    {t('getDirections')}
                  </button>
                  <button
                    onClick={handleAddToCalendar}
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gold text-maroon-dark rounded-full font-body font-medium hover:bg-gold-light transition-all duration-300 shadow-gold"
                  >
                    <Calendar size={18} />
                    {t('addToCalendar')}
                  </button>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="animate-fade-in delay-200">
              <div className="rounded-2xl overflow-hidden border border-gold/20 shadow-card h-[400px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3673.0!2d72.4!3d22.7!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sDholka%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Wedding Venue Location"
                />
              </div>
              <p className="text-center text-sm text-muted-foreground mt-4">
                <Clock className="inline-block mr-1" size={14} />
                Main ceremony (Hast Melap) at 1:00 PM on January 29, 2026
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VenueSection;
