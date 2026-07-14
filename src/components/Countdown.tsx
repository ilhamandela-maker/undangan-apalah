import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { CalendarRange } from 'lucide-react';

interface CountdownProps {
  targetDate: string; // ISO or date string
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function Countdown({ targetDate }: CountdownProps) {
  const calculateTimeLeft = (): TimeLeft => {
    const difference = +new Date(targetDate) - +new Date();
    let timeLeft: TimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      const remaining = calculateTimeLeft();
      setTimeLeft(remaining);

      const totalDiff = +new Date(targetDate) - +new Date();
      if (totalDiff <= 0) {
        clearInterval(timer);
        setIsFinished(true);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const items = [
    { label: 'Hari', value: timeLeft.days },
    { label: 'Jam', value: timeLeft.hours },
    { label: 'Menit', value: timeLeft.minutes },
    { label: 'Detik', value: timeLeft.seconds },
  ];

  return (
    <div className="w-full flex flex-col items-center">
      {isFinished ? (
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center p-6 bg-gold-50 border border-gold-200 rounded-2xl shadow-sm"
        >
          <CalendarRange className="h-8 w-8 text-gold-600 mx-auto mb-2 animate-bounce" />
          <h4 className="font-serif text-lg font-medium text-gold-800">Acara Sedang / Telah Berlangsung</h4>
          <p className="text-xs text-neutral-500 mt-1">Hari bahagia pertunangan kami hari ini!</p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-4 gap-3 md:gap-6 w-full max-w-lg">
          {items.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="relative flex flex-col items-center justify-center p-3 md:p-5 rounded-2xl bg-white border border-gold-200/50 shadow-md hover:shadow-lg hover:border-gold-300/60 transition-all duration-300 group"
            >
              {/* Card glowing effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-tr from-gold-100/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              
              <span className="font-serif text-2xl md:text-4xl font-bold text-gold-600 tabular-nums">
                {String(item.value).padStart(2, '0')}
              </span>
              <span className="text-[10px] md:text-xs font-semibold text-neutral-400 uppercase tracking-widest mt-1.5 font-sans">
                {item.label}
              </span>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
