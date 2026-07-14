import { motion } from 'motion/react';
import { Heart } from 'lucide-react';

export default function OutroSection() {
  return (
    <section className="relative py-24 bg-neutral-950 text-white text-center overflow-hidden">
      {/* Dark luxury background mesh overlay */}
      <div className="absolute inset-0 bg-radial-[circle_at_center,_var(--tw-gradient-stops)] from-neutral-900 via-neutral-950 to-black pointer-events-none" />
      
      {/* Decorative floral elements */}
      <div className="absolute inset-4 md:inset-8 border border-gold-300/10 rounded-2xl pointer-events-none" />

      <div className="max-w-2xl mx-auto px-6 relative z-10 flex flex-col items-center">
        
        {/* Heart logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-8 text-gold-500 flex justify-center"
        >
          <div className="h-14 w-14 rounded-full border border-gold-300/25 flex items-center justify-center bg-neutral-900/40 backdrop-blur-sm">
            <Heart className="h-6 w-6 fill-gold-500 text-gold-500 animate-[pulse_2s_infinite]" />
          </div>
        </motion.div>

        {/* Closing words */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-neutral-400 text-sm md:text-base leading-relaxed font-light mb-8 max-w-lg"
        >
          Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu di hari pertunangan kami.
        </motion.p>

        {/* Script names */}
        <motion.h2
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-script text-5xl md:text-6xl text-gold-300 mb-6 drop-shadow-md"
        >
          Rian &amp; Amel
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.7 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-xs uppercase tracking-[0.3em] text-neutral-400 font-medium flex items-center gap-2"
        >
          <span className="h-[1px] w-4 bg-neutral-600" />
          <span>Kami Yang Berbahagia</span>
          <span className="h-[1px] w-4 bg-neutral-600" />
        </motion.div>

        {/* Back link or simple footer credits */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.4 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-[10px] text-neutral-500 mt-16 tracking-widest font-light"
        >
          &copy; 2026 Rian &amp; Amel. All Rights Reserved. Created with Love.
        </motion.p>

      </div>
    </section>
  );
}
