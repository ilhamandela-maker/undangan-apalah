import { motion } from 'motion/react';
import { Sparkles, MessageCircleHeart, HeartHandshake } from 'lucide-react';

export default function LoveStory() {
  const milestones = [
    {
      title: "Pertama Bertemu (First Meet)",
      date: "Maret 2024",
      description: "Takdir mempertemukan kami di sebuah kedai kopi kecil di Jakarta Selatan. Percakapan singkat yang tak disengaja berubah menjadi obrolan hangat berjam-jam, menyalakan percikan pertama yang istimewa.",
      icon: Sparkles,
      color: "bg-amber-100 text-amber-600 border-amber-200",
    },
    {
      title: "Memulai Komitmen (First Date)",
      date: "Mei 2024",
      description: "Langkah awal memulai perjalanan bersama. Di kencan pertama kami, kami menyadari kecocokan, visi hidup yang selaras, dan kenyamanan mendalam yang meyakinkan kami untuk berjalan beriringan.",
      icon: MessageCircleHeart,
      color: "bg-rose-100 text-rose-600 border-rose-200",
    },
    {
      title: "Melangkah Bersama (The Proposal)",
      date: "Desember 2025",
      description: "Rian memantapkan hati melamar Amel secara personal dalam suasana syahdu. Jawaban 'Yes!' dari Amel menjadi awal langkah sakral kami menuju ikatan pertunangan resmi hari ini.",
      icon: HeartHandshake,
      color: "bg-gold-100 text-gold-600 border-gold-200",
    }
  ];

  return (
    <section id="story" className="relative py-24 bg-stone-50 overflow-hidden">
      {/* Background radial soft light elements */}
      <div className="absolute top-1/3 left-0 w-80 h-80 rounded-full bg-gold-100/30 blur-3xl" />
      <div className="absolute bottom-1/3 right-0 w-80 h-80 rounded-full bg-rose-50/40 blur-3xl" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <span className="text-xs uppercase tracking-[0.2em] text-gold-600 font-semibold mb-2 block">Kisah Kami</span>
          <h2 className="font-serif text-3xl md:text-4xl text-neutral-800 tracking-wide font-medium">Perjalanan Cinta</h2>
          <div className="w-16 h-[2px] bg-gold-400 mx-auto mt-4" />
        </motion.div>

        {/* Vertical Timeline */}
        <div className="relative border-l border-gold-300/40 max-w-2xl mx-auto pl-6 md:pl-10 space-y-12">
          
          {milestones.map((milestone, index) => {
            const Icon = milestone.icon;
            return (
              <motion.div
                key={milestone.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                className="relative group"
              >
                {/* Timeline dot / Badge */}
                <div className={`absolute -left-[39px] md:-left-[55px] top-0 flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full border-2 bg-white shadow-md transition-all duration-500 group-hover:scale-115 ${milestone.color} z-10`}>
                  <Icon className="h-5 w-5" />
                </div>

                {/* Timeline details container */}
                <div className="bg-white p-6 md:p-8 rounded-2xl border border-gold-200/40 shadow-sm group-hover:shadow-lg group-hover:border-gold-300/60 transition-all duration-300 relative overflow-hidden">
                  
                  {/* Subtle hover background decoration */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-gold-50/30 to-transparent pointer-events-none rounded-tr-2xl" />

                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-4">
                    <h3 className="font-serif text-lg md:text-xl font-medium text-neutral-800 tracking-wide">
                      {milestone.title}
                    </h3>
                    <span className="inline-flex max-w-fit items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-gold-50 text-gold-700 border border-gold-200/50">
                      {milestone.date}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-neutral-500 text-sm md:text-base leading-relaxed font-light">
                    {milestone.description}
                  </p>

                </div>
              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
