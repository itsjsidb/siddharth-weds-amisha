import React, { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Clock, MapPin } from 'lucide-react';

interface Event {
  time: string;
  nameKey: string;
  location?: string;
  icon?: string;
}

interface DayEvents {
  dateKey: string;
  dayKey: string;
  events: Event[];
}

const eventsData: DayEvents[] = [
  {
    dayKey: 'day1',
    dateKey: 'day1Date',
    events: [
      { time: '7:00 AM', nameKey: 'ganeshSthapan', icon: '🪔' },
      { time: '8:15 AM', nameKey: 'mandapMuhurat', icon: '⛩️' },
      { time: '9:00 AM', nameKey: 'satyanarayanKatha', icon: '📿' },
      { time: 'Morning', nameKey: 'grahShanti', icon: '🌟' },
      { time: '9:00 PM', nameKey: 'raasGarba', location: 'venueAddress', icon: '💃' },
    ],
  },
  {
    dayKey: 'day2',
    dateKey: 'day2Date',
    events: [
      { time: '9:00 AM', nameKey: 'jaanPrasthan', icon: '🐴' },
      { time: '11:30 AM', nameKey: 'ringCeremony', icon: '💍' },
      { time: '1:00 PM', nameKey: 'hastMelap', location: 'venueAddress', icon: '🤝' },
      { time: '1:00 PM', nameKey: 'bhojanSamarambh', location: 'venueAddress', icon: '🍽️' },
    ],
  },
];

const EventsTimeline: React.FC = () => {
  const { t } = useLanguage();
  const [activeDay, setActiveDay] = useState(0);

  return (
    <section id="events" className="py-20 md:py-32 bg-maroon-dark section-pattern">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="divider-ornate text-gold text-3xl mb-6">☙</div>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-gold-light mb-4">
              {t('eventsTitle')}
            </h2>
            <p className="font-body text-gold-light/70">
              {t('venueName')}, {t('venueAddress')}
            </p>
          </div>

          {/* Day Tabs */}
          <div className="flex justify-center gap-4 mb-12">
            {eventsData.map((day, index) => (
              <button
                key={index}
                onClick={() => setActiveDay(index)}
                className={`
                  px-6 py-3 rounded-full font-body text-sm md:text-base transition-all duration-300
                  ${activeDay === index
                    ? 'bg-gold text-maroon-dark shadow-gold'
                    : 'bg-maroon-light/50 text-gold-light/70 hover:bg-maroon-light hover:text-gold-light'
                  }
                `}
              >
                <span className="block font-medium">{t(day.dayKey)}</span>
                <span className="text-xs opacity-80">{t(day.dateKey)}</span>
              </button>
            ))}
          </div>

          {/* Events List */}
          <div className="space-y-6">
            {eventsData[activeDay].events.map((event, index) => (
              <div
                key={index}
                className="timeline-connector animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex gap-6">
                  {/* Timeline Dot */}
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-gold flex items-center justify-center text-lg shadow-gold">
                      {event.icon}
                    </div>
                  </div>

                  {/* Event Card */}
                  <div className="flex-1 bg-maroon-light/30 backdrop-blur-sm rounded-lg p-5 border border-gold/20 hover:border-gold/40 transition-all duration-300 hover:shadow-gold group">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                      <div>
                        <h3 className="font-display text-xl md:text-2xl text-gold-light group-hover:text-gold transition-colors">
                          {t(event.nameKey)}
                        </h3>
                        {event.location && (
                          <p className="flex items-center gap-2 text-gold-light/60 text-sm mt-1">
                            <MapPin size={14} />
                            {t(event.location)}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-gold">
                        <Clock size={16} />
                        <span className="font-body font-medium">{event.time}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventsTimeline;
