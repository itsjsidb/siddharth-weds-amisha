import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface CountdownTimerProps {
  compact?: boolean;
}

const CountdownTimer: React.FC<CountdownTimerProps> = ({ compact = false }) => {
  const { t } = useLanguage();
  const targetDate = new Date('2026-01-29T09:00:00').getTime();

  const calculateTimeLeft = (): TimeLeft => {
    const now = new Date().getTime();
    const difference = targetDate - now;

    if (difference > 0) {
      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((difference % (1000 * 60)) / 1000),
      };
    }

    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const timeUnits = [
    { value: timeLeft.days, label: t('days') },
    { value: timeLeft.hours, label: t('hours') },
    { value: timeLeft.minutes, label: t('minutes') },
    { value: timeLeft.seconds, label: t('seconds') },
  ];

  if (compact) {
    return (
      <div className="flex items-center gap-2 text-sm font-medium">
        <span className="text-gold">{timeLeft.days}d</span>
        <span className="text-gold-light/50">:</span>
        <span className="text-gold">{timeLeft.hours}h</span>
        <span className="text-gold-light/50">:</span>
        <span className="text-gold">{timeLeft.minutes}m</span>
        <span className="text-gold-light/50">:</span>
        <span className="text-gold animate-pulse">{timeLeft.seconds}s</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center">
      <p className="text-gold-light/80 text-sm md:text-base mb-4 font-body tracking-wider uppercase">
        {t('countdownTitle')}
      </p>
      <div className="flex flex-wrap justify-center gap-3 md:gap-6">
        {timeUnits.map((unit, index) => (
          <div
            key={index}
            className="flex flex-col items-center animate-fade-in"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="relative">
              <div className="w-16 h-16 md:w-24 md:h-24 rounded-lg bg-maroon-dark/60 backdrop-blur-sm border border-gold/30 flex items-center justify-center shadow-gold animate-pulse-glow">
                <span className="text-2xl md:text-4xl font-display font-bold text-gold-light">
                  {String(unit.value).padStart(2, '0')}
                </span>
              </div>
              {/* Decorative corners */}
              <div className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-gold/50 rounded-tl" />
              <div className="absolute -top-1 -right-1 w-3 h-3 border-t-2 border-r-2 border-gold/50 rounded-tr" />
              <div className="absolute -bottom-1 -left-1 w-3 h-3 border-b-2 border-l-2 border-gold/50 rounded-bl" />
              <div className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-gold/50 rounded-br" />
            </div>
            <span className="mt-2 text-xs md:text-sm text-gold-light/70 font-body uppercase tracking-widest">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CountdownTimer;
