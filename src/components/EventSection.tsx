import { motion } from 'motion/react';
import { Calendar, MapPin, Clock, Navigation, CalendarPlus } from 'lucide-react';
import Countdown from './Countdown';

export default function EventSection() {
  const eventDate = "2026-10-24T09:00:00"; // Target date in ISO format

  const handleAddToCalendar = () => {
    const title = encodeURIComponent("Acara Pertunangan Rian & Amel");
    const details = encodeURIComponent("Menghadiri acara pertunangan resmi Rian & Amel. Kehadiran Anda sangat berharga bagi kami.");
    const location = encodeURIComponent("The Glass House Restaurant, Jakarta");
    const startDate = "20261024T020000Z"; // 2026-10-24 09:00 WIB is 02:00 UTC
    const endDate = "20261024T060000Z";   // 2026-10-24 13:00 WIB is 06:00 UTC
    
    const calendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startDate}/${endDate}&details=${details}&location=${location}`;
    window.open(calendarUrl, '_blank');
  };

  const handleOpenMaps = () => {
    // Elegant location coordinates for The Glass House Restaurant, Jakarta area
    const mapsUrl = `https://maps.google.com/?q=The+Glass+House+Restaurant+Jakarta`;
    window.open(mapsUrl, '_blank');
  };

  return (
    <section id="event" className="relative py-24 bg-white overflow-hidden">
      {/* Visual top border styling */}
      <div className="absolute top-0 inset-x-0 h-4 bg-gradient-to-b from-stone-100 to-transparent pointer-events-none" />

      {/* Decorative floating rings or symbols in background */}
      <div className="absolute inset-0 opacity-5 pointer-events-none flex items-center justify-center">
        <svg className="w-[500px] h-[500px] text-gold-500" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
        </svg>
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        
        {/* Section title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <span className="text-xs uppercase tracking-[0.2em] text-gold-600 font-semibold mb-2 block">Detail Acara</span>
          <h2 className="font-serif text-3xl md:text-4xl text-neutral-800 tracking-wide font-medium">Informasi &amp; Lokasi</h2>
          <div className="w-16 h-[2px] bg-gold-400 mx-auto mt-4" />
        </motion.div>

        {/* Big countdown widget */}
        <div className="mb-16 flex justify-center">
          <Countdown targetDate={eventDate} />
        </div>

        {/* Detailed Event Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto bg-stone-50 border border-gold-200 rounded-3xl p-8 md:p-12 shadow-xl relative overflow-hidden"
        >
          {/* Visual card corner highlights */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-gold-100 to-transparent pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-gold-100 to-transparent pointer-events-none" />

          <div className="flex flex-col items-center">
            {/* Elegant Header */}
            <span className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-full bg-gold-100 text-gold-600 shadow-sm">
              <Calendar className="h-5 w-5" />
            </span>
            
            <h3 className="font-serif text-2xl md:text-3xl text-neutral-800 font-medium mb-1 tracking-wide">Hari Pertunangan</h3>
            <p className="text-xs text-gold-600 uppercase tracking-widest font-semibold mb-8">Engagement Day Ceremony</p>
            
            {/* Event items list */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full py-6 my-2 border-y border-gold-200/40 text-neutral-600">
              
              {/* Date */}
              <div className="flex flex-col items-center px-4">
                <Calendar className="h-5 w-5 text-gold-500 mb-2" />
                <span className="text-xs font-semibold uppercase tracking-widest text-neutral-400 mb-1">Hari &amp; Tanggal</span>
                <span className="font-serif text-base font-semibold text-neutral-800">Sabtu, 24 Okt 2026</span>
              </div>

              {/* Time */}
              <div className="flex flex-col items-center px-4 border-y md:border-y-0 md:border-x border-gold-200/40 py-4 md:py-0">
                <Clock className="h-5 w-5 text-gold-500 mb-2" />
                <span className="text-xs font-semibold uppercase tracking-widest text-neutral-400 mb-1">Waktu Acara</span>
                <span className="font-serif text-base font-semibold text-neutral-800">09:00 WIB - Selesai</span>
              </div>

              {/* Location Name */}
              <div className="flex flex-col items-center px-4">
                <MapPin className="h-5 w-5 text-gold-500 mb-2" />
                <span className="text-xs font-semibold uppercase tracking-widest text-neutral-400 mb-1">Tempat</span>
                <span className="font-serif text-base font-semibold text-neutral-800">The Glass House</span>
                <span className="text-xs text-neutral-500 leading-none">Restaurant, Jakarta</span>
              </div>

            </div>

            {/* Event Detail Address Description */}
            <div className="mt-8 text-neutral-500 text-sm max-w-md leading-relaxed mb-10 font-light">
              <p className="font-medium text-neutral-800 mb-1">Alamat Lengkap Venue:</p>
              <p>Jl. Jenderal Sudirman No.Kav 21, Kuningan, Karet, Kec. Setiabudi, Jakarta Selatan, Daerah Khusus Ibukota Jakarta 12920</p>
            </div>

            {/* Interactive maps embed or placeholder */}
            <div className="w-full h-48 rounded-2xl overflow-hidden border border-gold-200/80 mb-10 shadow-sm relative group bg-neutral-100">
              <iframe
                title="The Glass House Jakarta Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.2735703901967!2d106.82285117585093!3d-6.227618993760492!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1m3!1d1000!2d106.8228511!3d-6.2276189!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid"
                className="w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-700 filter"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-[10px] font-semibold uppercase text-gold-700 border border-gold-200/50 shadow-sm tracking-widest">
                Interactive Map
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
              
              <button
                onClick={handleOpenMaps}
                className="flex items-center justify-center gap-2 rounded-full bg-white hover:bg-gold-50 text-gold-700 border border-gold-300 hover:border-gold-400 px-6 py-3 text-xs font-semibold tracking-wider uppercase transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer active:scale-95"
              >
                <Navigation className="h-4 w-4 animate-pulse" />
                <span>Buka Petunjuk Arah</span>
              </button>

              <button
                onClick={handleAddToCalendar}
                className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold-500 to-gold-400 hover:from-gold-400 hover:to-gold-300 text-neutral-950 px-6 py-3 text-xs font-semibold tracking-wider uppercase transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer active:scale-95"
              >
                <CalendarPlus className="h-4 w-4" />
                <span>Simpan ke Kalender</span>
              </button>

            </div>

          </div>

        </motion.div>
      </div>
    </section>
  );
}
