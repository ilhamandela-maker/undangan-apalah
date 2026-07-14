import { motion } from 'motion/react';
import { Instagram, Heart } from 'lucide-react';

export default function CoupleSection() {
  return (
    <section id="couple" className="relative py-24 bg-gradient-to-b from-stone-50 via-gold-50/20 to-stone-50 overflow-hidden">
      {/* Decorative background floral ornaments */}
      <div className="absolute top-0 left-0 w-32 h-32 md:w-48 md:h-48 opacity-10 bg-no-repeat pointer-events-none" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&q=80&w=200")' }} />
      <div className="absolute bottom-0 right-0 w-32 h-32 md:w-48 md:h-48 opacity-10 bg-no-repeat pointer-events-none" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&q=80&w=200")' }} />

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        {/* Quran/Bible/Beautiful Quote verse */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="mb-16 bg-white/70 backdrop-blur-sm p-8 rounded-2xl border border-gold-200/50 shadow-sm max-w-2xl mx-auto"
        >
          <span className="text-gold-500 font-serif text-3xl">“</span>
          <p className="italic text-neutral-600 text-sm md:text-base leading-relaxed font-light mb-4">
            “Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.”
          </p>
          <p className="text-xs font-semibold text-gold-600 tracking-wider uppercase">— Ar-Rum: 21</p>
        </motion.div>

        {/* Section title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <span className="text-xs uppercase tracking-[0.2em] text-gold-600 font-semibold mb-2 block">Calon Mempelai</span>
          <h2 className="font-serif text-3xl md:text-4xl text-neutral-800 tracking-wide font-medium">Mengenal Kedua Mempelai</h2>
          <div className="w-16 h-[2px] bg-gold-400 mx-auto mt-4" />
        </motion.div>

        {/* The Couple Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-8 items-center relative">
          
          {/* Heart icon separator in the middle (Desktop only) */}
          <div className="hidden md:flex absolute inset-0 items-center justify-center pointer-events-none">
            <div className="h-10 w-10 rounded-full bg-white border border-gold-200 shadow-md flex items-center justify-center text-gold-500 z-10">
              <Heart className="h-5 w-5 fill-gold-500 animate-[pulse_2s_infinite]" />
            </div>
            <div className="w-[1px] h-32 bg-gold-200/50" />
          </div>

          {/* Groom (Pria) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: 'spring' }}
            className="flex flex-col items-center p-6 bg-white/40 rounded-3xl border border-transparent hover:border-gold-200/40 hover:bg-white/80 transition-all duration-500 hover:shadow-xl group"
          >
            {/* Elegant Circular Photo */}
            <div className="relative mb-6 h-48 w-48 p-2 rounded-full border border-gold-200 bg-white/50 shadow-inner group-hover:scale-105 transition-transform duration-500">
              <div className="h-full w-full rounded-full overflow-hidden relative">
                <img
                  src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=400&h=400"
                  alt="Rian Saputra"
                  className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute inset-0 rounded-full border-2 border-gold-400/20 pointer-events-none group-hover:border-gold-400/40 transition-colors duration-500" />
            </div>

            <h3 className="font-serif text-2xl text-neutral-800 font-medium tracking-wide mb-1">Rian Saputra, S.Kom.</h3>
            <p className="text-xs text-gold-600 uppercase tracking-widest font-semibold mb-4">Calon Mempelai Pria</p>
            
            <div className="text-neutral-500 text-sm leading-relaxed mb-6">
              <p className="font-light">Putra sulung dari pasangan:</p>
              <p className="font-medium text-neutral-700 mt-1">Bapak Bambang Saputra</p>
              <p className="font-medium text-neutral-700">&amp; Ibu Retno Wahyuni</p>
            </div>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-neutral-200 hover:border-gold-300 hover:text-gold-600 bg-white px-4 py-2 text-xs text-neutral-500 shadow-sm transition-all duration-300 hover:shadow-md"
            >
              <Instagram className="h-3.5 w-3.5" />
              <span>@riansaputra_</span>
            </a>
          </motion.div>

          {/* Bride (Wanita) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: 'spring' }}
            className="flex flex-col items-center p-6 bg-white/40 rounded-3xl border border-transparent hover:border-gold-200/40 hover:bg-white/80 transition-all duration-500 hover:shadow-xl group"
          >
            {/* Elegant Circular Photo */}
            <div className="relative mb-6 h-48 w-48 p-2 rounded-full border border-gold-200 bg-white/50 shadow-inner group-hover:scale-105 transition-transform duration-500">
              <div className="h-full w-full rounded-full overflow-hidden relative">
                <img
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400&h=400"
                  alt="Amelia Putri"
                  className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute inset-0 rounded-full border-2 border-gold-400/20 pointer-events-none group-hover:border-gold-400/40 transition-colors duration-500" />
            </div>

            <h3 className="font-serif text-2xl text-neutral-800 font-medium tracking-wide mb-1">Amelia Putri, S.E.</h3>
            <p className="text-xs text-gold-600 uppercase tracking-widest font-semibold mb-4">Calon Mempelai Wanita</p>
            
            <div className="text-neutral-500 text-sm leading-relaxed mb-6">
              <p className="font-light">Putri bungsu dari pasangan:</p>
              <p className="font-medium text-neutral-700 mt-1">Bapak Ir. Hermawan Wijaya</p>
              <p className="font-medium text-neutral-700">&amp; Ibu Lestari Handayani</p>
            </div>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-neutral-200 hover:border-gold-300 hover:text-gold-600 bg-white px-4 py-2 text-xs text-neutral-500 shadow-sm transition-all duration-300 hover:shadow-md"
            >
              <Instagram className="h-3.5 w-3.5" />
              <span>@ameliaputri_</span>
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
