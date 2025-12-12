import { useState, useEffect } from "react";
import { weddingData } from "@/data/weddingData";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = weddingData.weddingDate.getTime() - new Date().getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, []);

  const timeUnits = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <div className="flex flex-wrap justify-center gap-4 md:gap-6">
      {timeUnits.map(({ label, value }) => (
        <div
          key={label}
          className="flex flex-col items-center bg-background/20 backdrop-blur-sm rounded-lg p-4 md:p-6 min-w-[80px] md:min-w-[100px] border border-secondary/40"
        >
          <span className="text-3xl md:text-5xl font-display font-bold text-secondary">
            {String(value).padStart(2, "0")}
          </span>
          <span className="text-sm md:text-base font-body text-primary-foreground/80 mt-1">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
};

export default CountdownTimer;
