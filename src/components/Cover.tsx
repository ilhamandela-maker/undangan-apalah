import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MailOpen, Heart, Calendar } from 'lucide-react';

interface CoverProps {
  onOpen: () => void;
  guestName: string;
}

export default function Cover({ onOpen, guestName }: CoverProps) {
  const [isDismissed, setIsDismissed] = useState(false);

  const handleOpenClick = () => {
    setIsDismissed(true);
    // Delay calling onOpen to allow fade out animation
    setTimeout(() => {
      onOpen();
    }, 800);
  };

  return (
    <AnimatePresence>
      {!isDismissed && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: '-100vh' }}
          transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-neutral-950 text-white"
        >
          {/* Ambient romantic background */}
          <div className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-overlay" style={{ backgroundImage: 'url("https://picsum.photos/seed/wedding_ambient/1920/1080?blur=5")' }} />
          
          {/* Elegant gold mesh and radial gradient background */}
          <div className="absolute inset-0 bg-radial-[circle_at_center,_var(--tw-gradient-stops)] from-neutral-900 via-neutral-950 to-black" />

          {/* Floating animated particles (CSS-only for performance) */}
          <div className="absolute inset-0 pointer-events-none opacity-20">
            <div className="absolute top-10 left-10 w-2 h-2 bg-gold-200 rounded-full animate-ping" style={{ animationDuration: '4s' }} />
            <div className="absolute top-1/4 right-20 w-3.5 h-3.5 bg-gold-300 rounded-full animate-pulse" style={{ animationDuration: '6s' }} />
            <div className="absolute bottom-1/3 left-1/4 w-2 h-2 bg-gold-100 rounded-full animate-pulse" style={{ animationDuration: '5s' }} />
            <div className="absolute bottom-20 right-1/3 w-3 h-3 bg-gold-200 rounded-full animate-ping" style={{ animationDuration: '7s' }} />
          </div>

          {/* Inner luxury gold border frame */}
          <div className="absolute inset-4 md:inset-8 border border-gold-300/20 rounded-2xl pointer-events-none flex items-center justify-center">
            <div className="absolute inset-2 border border-gold-300/10 rounded-xl" />
            
            {/* Elegant Corner Ornaments (Custom SVGs) */}
            <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-gold-300/40 rounded-tl-lg" />
            <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-gold-300/40 rounded-tr-lg" />
            <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-gold-300/40 rounded-bl-lg" />
            <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-gold-300/40 rounded-br-lg" />
          </div>

          {/* Main Content Card */}
          <div className="relative z-10 max-w-lg px-6 text-center flex flex-col items-center">
            
            {/* Top decorative element */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="flex items-center gap-2 mb-6"
            >
              <span className="h-[1px] w-8 bg-gold-400" />
              <p className="text-xs uppercase tracking-[0.3em] text-gold-300 font-medium">The Engagement of</p>
              <span className="h-[1px] w-8 bg-gold-400" />
            </motion.div>

            {/* Couple Initials or Badge */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.4, duration: 1, type: 'spring' }}
              className="mb-8 flex h-20 w-20 items-center justify-center rounded-full border border-gold-300/30 bg-neutral-900/50 backdrop-blur-sm"
            >
              <Heart className="absolute h-10 w-10 text-gold-500/10 animate-ping" />
              <span className="font-serif text-3xl font-light text-gold-300 tracking-wider">R & A</span>
            </motion.div>

            {/* Couple names in script */}
            <motion.h1
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, duration: 1 }}
              className="font-script text-6xl md:text-7xl text-gold-300 mb-4 drop-shadow-md select-none"
            >
              Rian & Amel
            </motion.h1>

            {/* Event Sub-details */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="flex items-center gap-2 text-neutral-300 text-sm tracking-wide mb-12 font-light"
            >
              <Calendar className="h-4 w-4 text-gold-400" />
              <span>Sabtu, 24 Oktober 2026</span>
            </motion.div>

            {/* Guest invitation details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="w-full max-w-sm rounded-xl border border-white/10 bg-white/5 backdrop-blur-md p-6 mb-8 text-center shadow-2xl relative overflow-hidden"
            >
              {/* Card accent gradient */}
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-gold-400 to-transparent" />
              
              <p className="text-xs text-neutral-400 uppercase tracking-widest mb-2 font-medium">Kepada Yth. Bapak/Ibu/Saudara/i :</p>
              <h3 className="text-xl md:text-2xl font-serif text-gold-200 font-medium mb-3 tracking-wide truncate max-w-full">
                {guestName}
              </h3>
              <p className="text-xs text-neutral-300 leading-relaxed max-w-[280px] mx-auto font-light">
                Tanpa mengurangi rasa hormat, kami mengundang Anda untuk menyaksikan momen bahagia pertunangan kami.
              </p>
            </motion.div>

            {/* Call to Action Button */}
            <motion.button
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              onClick={handleOpenClick}
              className="group relative flex items-center justify-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-gold-500 to-gold-400 px-8 py-3.5 font-medium text-neutral-950 shadow-lg shadow-gold-500/20 hover:shadow-gold-500/40 hover:from-gold-400 hover:to-gold-300 transition-all duration-300 cursor-pointer active:scale-95"
            >
              <MailOpen className="h-4 w-4 transition-transform group-hover:scale-110 duration-300" />
              <span className="tracking-widest text-xs uppercase font-semibold">Buka Undangan</span>
              {/* Highlight effect */}
              <div className="absolute inset-0 w-1/2 h-full bg-white/20 transform -skew-x-12 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
            </motion.button>
            
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
