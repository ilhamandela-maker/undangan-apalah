import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Users, Sparkles, CheckCircle2, Heart, MessageSquare, Info } from 'lucide-react';
import { Wish, RSVP } from '../types';

export default function RsvpAndGuestbook() {
  // Pre-seed some beautiful wedding wishes
  const initialWishes: Wish[] = [
    {
      id: "wish-1",
      name: "Budi Santoso & Keluarga",
      message: "Selamat ya Rian dan Amel! Ikut bahagia mendengar kabar pertunangan kalian. Semoga dilancarkan semua persiapannya menuju hari pernikahan sakral nanti. Bahagia selalu!",
      status: "hadir",
      timestamp: "10 menit yang lalu"
    },
    {
      id: "wish-2",
      name: "Siti Rahmawati",
      message: "Barakallah, selamat atas pertunangannya Amel & Rian! Semoga Allah SWT mudahkan segalanya dan selalu limpahkan berkah kasih sayang untuk kalian berdua.",
      status: "hadir",
      timestamp: "1 jam yang lalu"
    },
    {
      id: "wish-3",
      name: "Dian Wijaya",
      message: "Selamat atas lamarannya sahabat karibku! Maaf sekali belum bisa hadir langsung karena sedang ada dinas pekerjaan di luar kota, tapi doa terbaikku selalu menyertai langkah kalian berdua!",
      status: "tidak_hadir",
      timestamp: "3 jam yang lalu"
    },
    {
      id: "wish-4",
      name: "Andi & Riska",
      message: "Happy Engagement Rian & Amel! Pasangan yang serasi banget. Semoga selalu kompak menjaga komitmen bersama sampai pelaminan nanti. Kami pasti datang!",
      status: "hadir",
      timestamp: "1 hari yang lalu"
    },
    {
      id: "wish-5",
      name: "Clara Angelica",
      message: "Congrats Amel sayang & Rian! Masih ragu mau datang jam berapa karena ada ujian di kampus sabtu pagi, tapi diusahakan banget mampir. Doa terbaik untuk kelancaran acara!",
      status: "ragu",
      timestamp: "1 hari yang lalu"
    }
  ];

  const [wishes, setWishes] = useState<Wish[]>([]);
  
  // RSVP Form States
  const [rsvpName, setRsvpName] = useState("");
  const [rsvpStatus, setRsvpStatus] = useState<'hadir' | 'tidak_hadir' | 'ragu'>('hadir');
  const [guestsCount, setGuestsCount] = useState(1);
  const [rsvpMessage, setRsvpMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessAlert, setShowSuccessAlert] = useState(false);

  // Load from LocalStorage
  useEffect(() => {
    const savedWishes = localStorage.getItem('engagement_wishes');
    if (savedWishes) {
      try {
        setWishes(JSON.parse(savedWishes));
      } catch (e) {
        setWishes(initialWishes);
      }
    } else {
      setWishes(initialWishes);
      localStorage.setItem('engagement_wishes', JSON.stringify(initialWishes));
    }
  }, []);

  // Form Submission Handler
  const handleSubmitRsvp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rsvpName.trim()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      // 1. Create a new wish entry based on RSVP
      const newWish: Wish = {
        id: `wish-${Date.now()}`,
        name: rsvpName,
        message: rsvpMessage.trim() || "Selamat atas pertunangan kalian berdua! Bahagia selalu.",
        status: rsvpStatus,
        timestamp: "Baru saja"
      };

      // 2. Append new wish to the top
      const updatedWishes = [newWish, ...wishes];
      setWishes(updatedWishes);
      localStorage.setItem('engagement_wishes', JSON.stringify(updatedWishes));

      // 3. Store RSVP registry in LocalStorage as well
      const savedRsvps = localStorage.getItem('engagement_rsvps') || '[]';
      try {
        const rsvpsList = JSON.parse(savedRsvps);
        const newRsvp: RSVP = {
          name: rsvpName,
          status: rsvpStatus,
          guestsCount: rsvpStatus === 'hadir' ? guestsCount : 0,
          message: rsvpMessage
        };
        rsvpsList.push(newRsvp);
        localStorage.setItem('engagement_rsvps', JSON.stringify(rsvpsList));
      } catch (err) {
        console.error("Failed to update RSVPs list", err);
      }

      // 4. Success triggers
      setIsSubmitting(false);
      setShowSuccessAlert(true);

      // Reset form (except name for display purposes)
      setRsvpMessage("");
      
      // Auto-hide success alert
      setTimeout(() => {
        setShowSuccessAlert(false);
      }, 5000);

    }, 800);
  };

  return (
    <section id="rsvp" className="relative py-24 bg-stone-50 overflow-hidden">
      {/* Dynamic top design element */}
      <div className="absolute top-0 inset-x-0 h-4 bg-gradient-to-b from-white to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <span className="text-xs uppercase tracking-[0.2em] text-gold-600 font-semibold mb-2 block">Konfirmasi Kehadiran</span>
          <h2 className="font-serif text-3xl md:text-4xl text-neutral-800 tracking-wide font-medium">RSVP &amp; Ucapan Selamat</h2>
          <div className="w-16 h-[2px] bg-gold-400 mx-auto mt-4" />
        </motion.div>

        {/* Responsive layout: Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-5xl mx-auto">
          
          {/* RSVP FORM COLUMN */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 bg-white p-8 md:p-10 rounded-3xl border border-gold-200/50 shadow-xl relative"
          >
            {/* Top gold bar */}
            <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-gold-500 to-gold-400 rounded-t-3xl" />
            
            <div className="flex items-center gap-2.5 mb-6 text-gold-600">
              <CheckCircle2 className="h-5.5 w-5.5" />
              <h3 className="font-serif text-xl font-medium text-neutral-800">Isi Form RSVP</h3>
            </div>

            <form onSubmit={handleSubmitRsvp} className="space-y-6">
              
              {/* Nama Input */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="name" className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Nama Lengkap</label>
                <input
                  id="name"
                  type="text"
                  required
                  value={rsvpName}
                  onChange={(e) => setRsvpName(e.target.value)}
                  placeholder="Masukkan nama Anda..."
                  className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-gold-300 focus:border-gold-400 transition-all text-sm font-sans placeholder-neutral-400 bg-stone-50/50"
                />
              </div>

              {/* Status Kehadiran Radio Buttons */}
              <div className="flex flex-col gap-2.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Konfirmasi Kehadiran</label>
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { value: 'hadir', label: 'Hadir', activeColor: 'border-emerald-500 text-emerald-700 bg-emerald-50' },
                    { value: 'tidak_hadir', label: 'Absen', activeColor: 'border-rose-400 text-rose-700 bg-rose-50' },
                    { value: 'ragu', label: 'Ragu-ragu', activeColor: 'border-amber-400 text-amber-700 bg-amber-50' }
                  ].map((statusOption) => (
                    <button
                      key={statusOption.value}
                      type="button"
                      onClick={() => setRsvpStatus(statusOption.value as any)}
                      className={`px-3 py-3.5 text-center text-xs font-semibold rounded-xl border transition-all duration-300 cursor-pointer ${
                        rsvpStatus === statusOption.value
                          ? statusOption.activeColor
                          : 'border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50 text-neutral-500'
                      }`}
                    >
                      {statusOption.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Jumlah Tamu Select Options (Only show if attending or maybe) */}
              {rsvpStatus !== 'tidak_hadir' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="flex flex-col gap-1.5 overflow-hidden"
                >
                  <label htmlFor="guests" className="text-xs font-semibold uppercase tracking-wider text-neutral-500 flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-gold-500" />
                    <span>Jumlah Tamu (Maks 5 Orang)</span>
                  </label>
                  <div className="relative">
                    <select
                      id="guests"
                      value={guestsCount}
                      onChange={(e) => setGuestsCount(Number(e.target.value))}
                      className="w-full appearance-none px-4 py-3 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-gold-300 focus:border-gold-400 transition-all text-sm font-sans bg-stone-50/50 pr-10"
                    >
                      {[1, 2, 3, 4, 5].map((num) => (
                        <option key={num} value={num}>{num} Orang</option>
                      ))}
                    </select>
                    <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-neutral-400">
                      ▼
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Doa / Ucapan Selamat Input */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Pesan &amp; Ucapan Doa</label>
                <textarea
                  id="message"
                  rows={4}
                  required
                  value={rsvpMessage}
                  onChange={(e) => setRsvpMessage(e.target.value)}
                  placeholder="Kirimkan pesan cinta dan doa restu terbaik untuk kami..."
                  className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-gold-300 focus:border-gold-400 transition-all text-sm font-sans placeholder-neutral-400 bg-stone-50/50 resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full group relative flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-gold-500 to-gold-400 hover:from-gold-400 hover:to-gold-300 px-6 py-4 font-semibold text-neutral-950 text-xs uppercase tracking-widest shadow-lg transition-all duration-300 active:scale-98 cursor-pointer ${
                  isSubmitting ? 'opacity-80 cursor-not-allowed' : ''
                }`}
              >
                {isSubmitting ? (
                  <div className="h-5 w-5 animate-spin rounded-full border-2 border-neutral-950 border-t-transparent" />
                ) : (
                  <>
                    <Send className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1 duration-300" />
                    <span>Kirim RSVP &amp; Ucapan</span>
                  </>
                )}
                <div className="absolute inset-0 w-1/2 h-full bg-white/10 transform -skew-x-12 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
              </button>

            </form>

            {/* Success Alert Banner inside Card */}
            <AnimatePresence>
              {showSuccessAlert && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="mt-6 flex items-start gap-2.5 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs leading-relaxed shadow-sm"
                >
                  <Sparkles className="h-4.5 w-4.5 text-emerald-600 shrink-0 mt-0.5 animate-bounce" />
                  <div>
                    <span className="font-bold">RSVP Berhasil Dikirim!</span>
                    <p className="mt-0.5 text-emerald-700/90 font-light">
                      Terima kasih banyak, konfirmasi kehadiran Anda beserta ucapan doanya telah kami simpan dengan aman. Sampai bertemu di hari bahagia kami!
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </motion.div>

          {/* GUESTBOOK WISHES SCROLLING COLUMN */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 flex flex-col h-[650px] bg-white p-8 md:p-10 rounded-3xl border border-gold-200/50 shadow-xl relative"
          >
            {/* Top gold bar */}
            <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-gold-500 to-gold-400 rounded-t-3xl" />

            <div className="flex items-center justify-between mb-6 pb-4 border-b border-gold-200/20">
              <div className="flex items-center gap-2.5 text-gold-600">
                <MessageSquare className="h-5.5 w-5.5" />
                <h3 className="font-serif text-xl font-medium text-neutral-800">Buku Tamu ({wishes.length})</h3>
              </div>
              <span className="flex items-center gap-1 bg-gold-50 border border-gold-200 px-3 py-1 rounded-full text-[10px] font-semibold text-gold-700 uppercase tracking-widest animate-pulse">
                <Heart className="h-3 w-3 fill-gold-600 text-gold-600" /> Live Wishes
              </span>
            </div>

            {/* Wishes Scrollbox */}
            <div className="flex-1 overflow-y-auto pr-2 space-y-4 max-h-full scroll-smooth">
              {wishes.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-neutral-400 py-12">
                  <Heart className="h-10 w-10 text-neutral-200 mb-2 animate-pulse" />
                  <p className="text-sm font-medium">Belum ada ucapan...</p>
                  <p className="text-xs text-neutral-300 mt-0.5 font-light">Jadilah yang pertama mengucapkan selamat!</p>
                </div>
              ) : (
                wishes.map((wish) => {
                  // Setup presence markers
                  let statusMarker = "bg-neutral-200 text-neutral-600";
                  let statusLabel = "Tidak Hadir";
                  
                  if (wish.status === 'hadir') {
                    statusMarker = "bg-emerald-50 text-emerald-700 border-emerald-100";
                    statusLabel = "Hadir";
                  } else if (wish.status === 'ragu') {
                    statusMarker = "bg-amber-50 text-amber-700 border-amber-100";
                    statusLabel = "Ragu-ragu";
                  } else {
                    statusMarker = "bg-rose-50 text-rose-700 border-rose-100";
                    statusLabel = "Absen";
                  }

                  return (
                    <motion.div
                      key={wish.id}
                      layoutId={wish.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 rounded-2xl bg-stone-50 border border-neutral-100 shadow-inner flex flex-col gap-2 hover:border-gold-200/50 transition-colors duration-300 relative group"
                    >
                      {/* Name & Timestamp Header */}
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-2">
                          <span className="font-serif text-sm font-semibold text-neutral-800 tracking-wide">
                            {wish.name}
                          </span>
                          
                          {/* Attendance Label Badge */}
                          <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 text-[9px] font-bold rounded-full border ${statusMarker}`}>
                            <span className={`h-1.5 w-1.5 rounded-full ${
                              wish.status === 'hadir' ? 'bg-emerald-500' : wish.status === 'ragu' ? 'bg-amber-500' : 'bg-rose-400'
                            }`} />
                            {statusLabel}
                          </span>
                        </div>
                        
                        <span className="text-[10px] text-neutral-400 font-light whitespace-nowrap">
                          {wish.timestamp}
                        </span>
                      </div>

                      {/* Message Content */}
                      <p className="text-neutral-600 text-xs leading-relaxed font-light break-words">
                        {wish.message}
                      </p>

                    </motion.div>
                  );
                })
              )}
            </div>

            {/* Small advisory footer info */}
            <div className="flex items-center gap-1.5 text-[10px] text-neutral-400 font-light mt-4 pt-4 border-t border-gold-200/20">
              <Info className="h-3.5 w-3.5 text-gold-500/80 shrink-0" />
              <span>Daftar ucapan di atas diperbarui secara langsung ketika Anda atau tamu lain mengisi form RSVP.</span>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}
