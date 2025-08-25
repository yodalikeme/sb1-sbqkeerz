import React, { useState, useEffect } from 'react';

interface CountdownTimerProps {
  targetDate: string;
}

export const CountdownTimer: React.FC<CountdownTimerProps> = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = new Date(targetDate).getTime() - new Date().getTime();
      
      if (difference <= 0) {
        return {
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0
        };
      }

      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60)
      };
    };

    // Initial calculation
    setTimeLeft(calculateTimeLeft());

    // Update every second
    const timer = setInterval(() => {
      const newTimeLeft = calculateTimeLeft();
      setTimeLeft(newTimeLeft);

      // Clear interval if we reach zero
      if (Object.values(newTimeLeft).every(v => v === 0)) {
        clearInterval(timer);
      }
    }, 1000);

    // Cleanup on unmount
    return () => clearInterval(timer);
  }, [targetDate]);

  // Pad numbers with leading zero
  const padNumber = (num: number): string => {
    return num.toString().padStart(2, '0');
  };

  return (
    <div className="flex justify-center space-x-2 sm:space-x-4 text-sm sm:text-base">
      <div className="flex flex-col items-center">
        <span className="text-lg sm:text-xl font-bold text-teal-600">{padNumber(timeLeft.days)}</span>
        <span className="text-xs sm:text-sm text-teal-600/70">Days</span>
      </div>
      <div className="flex flex-col items-center">
        <span className="text-lg sm:text-xl font-bold text-teal-600">{padNumber(timeLeft.hours)}</span>
        <span className="text-xs sm:text-sm text-teal-600/70">Hours</span>
      </div>
      <div className="flex flex-col items-center">
        <span className="text-lg sm:text-xl font-bold text-teal-600">{padNumber(timeLeft.minutes)}</span>
        <span className="text-xs sm:text-sm text-teal-600/70">Mins</span>
      </div>
      <div className="flex flex-col items-center">
        <span className="text-lg sm:text-xl font-bold text-teal-600">{padNumber(timeLeft.seconds)}</span>
        <span className="text-xs sm:text-sm text-teal-600/70">Secs</span>
      </div>
    </div>
  );
};