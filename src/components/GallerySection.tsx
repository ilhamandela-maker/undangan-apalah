import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Eye, Heart } from 'lucide-react';

interface GalleryImage {
  id: number;
  url: string;
  caption: string;
  size: 'tall' | 'wide' | 'regular';
}

export default function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  const images: GalleryImage[] = [
    {
      id: 1,
      url: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=800",
      caption: "Momen Bahagia & Tertawa Bersama",
      size: "tall"
    },
    {
      id: 2,
      url: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&q=80&w=800",
      caption: "Melangkah Beriringan Menatap Masa Depan",
      size: "wide"
    },
    {
      id: 3,
      url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800",
      caption: "Cincin Pengikat Komitmen Suci",
      size: "regular"
    },
    {
      id: 4,
      url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800",
      caption: "Genggaman Erat Takkan Pernah Lepas",
      size: "tall"
    },
    {
      id: 5,
      url: "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&q=80&w=800",
      caption: "Detail Persiapan Hari Bahagia",
      size: "regular"
    },
    {
      id: 6,
      url: "https://images.unsplash.com/photo-1519225495810-7517c696565a?auto=format&fit=crop&q=80&w=800",
      caption: "Kehangatan Cinta & Cahaya Syahdu",
      size: "wide"
    }
  ];

  return (
    <section id="gallery" className="relative py-24 bg-white overflow-hidden">
      {/* Soft overlay effects */}
      <div className="absolute top-0 inset-x-0 h-4 bg-gradient-to-b from-stone-50 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 inset-x-0 h-4 bg-gradient-to-t from-stone-100 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <span className="text-xs uppercase tracking-[0.2em] text-gold-600 font-semibold mb-2 block">Galeri Foto</span>
          <h2 className="font-serif text-3xl md:text-4xl text-neutral-800 tracking-wide font-medium">Koleksi Momen Hangat</h2>
          <div className="w-16 h-[2px] bg-gold-400 mx-auto mt-4" />
        </motion.div>

        {/* Masonry-like Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
          {images.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.1, duration: 0.7 }}
              onClick={() => setSelectedImage(image)}
              className={`group relative overflow-hidden rounded-3xl border border-gold-200/40 bg-stone-50 shadow-md cursor-pointer hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 ${
                image.size === 'tall' ? 'row-span-2 h-[480px]' : image.size === 'wide' ? 'h-[230px] sm:col-span-2 sm:h-[230px] md:col-span-1 md:h-[230px]' : 'h-[230px]'
              }`}
            >
              {/* Image element */}
              <img
                src={image.url}
                alt={image.caption}
                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-108"
                referrerPolicy="no-referrer"
              />
              
              {/* Glassmorphic hover overlay */}
              <div className="absolute inset-0 bg-neutral-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col justify-end p-6 backdrop-blur-[2px]">
                <div className="absolute top-4 right-4 bg-white/90 p-2.5 rounded-full text-gold-600 shadow-lg transform translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                  <Eye className="h-4 w-4" />
                </div>
                
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 text-white flex flex-col gap-1">
                  <div className="flex items-center gap-1.5 text-gold-300">
                    <Heart className="h-3.5 w-3.5 fill-gold-300" />
                    <span className="text-[10px] uppercase tracking-widest font-semibold font-sans">Rian &amp; Amel</span>
                  </div>
                  <h4 className="font-serif text-base tracking-wide font-medium">{image.caption}</h4>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Fullscreen Image Preview Lightbox */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
              className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 bg-black/95 backdrop-blur-md cursor-zoom-out"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white shadow-xl border border-white/10 transition-colors duration-300 cursor-pointer"
              >
                <X className="h-6 w-6" />
              </button>

              {/* Centered Image Card */}
              <motion.div
                initial={{ scale: 0.92, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.92, opacity: 0 }}
                transition={{ type: 'spring', damping: 25 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-4xl max-h-[80vh] w-full bg-neutral-900 rounded-3xl overflow-hidden border border-white/10 shadow-2xl flex flex-col cursor-default"
              >
                <img
                  src={selectedImage.url}
                  alt={selectedImage.caption}
                  className="w-full h-full object-contain max-h-[72vh] mx-auto bg-black"
                  referrerPolicy="no-referrer"
                />
                
                {/* Image Caption Footer */}
                <div className="bg-neutral-900 p-5 border-t border-white/5 text-center flex flex-col items-center gap-1">
                  <div className="flex items-center gap-1 text-gold-400">
                    <Heart className="h-4.5 w-4.5 fill-gold-400 animate-pulse" />
                    <span className="text-xs uppercase tracking-widest font-semibold text-gold-400 font-sans">Rian &amp; Amel</span>
                  </div>
                  <p className="font-serif text-lg text-neutral-200 tracking-wide font-medium">
                    {selectedImage.caption}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
