import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Calendar, Image, MessageSquare, BookOpen } from 'lucide-react';
import Cover from './components/Cover';
import AudioPlayer from './components/AudioPlayer';
import CoupleSection from './components/CoupleSection';
import EventSection from './components/EventSection';
import LoveStory from './components/LoveStory';
import GallerySection from './components/GallerySection';
import RsvpAndGuestbook from './components/RsvpAndGuestbook';
import OutroSection from './components/OutroSection';

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [guestName, setGuestName] = useState("Sahabat & Kerabat Tercinta");
  const [activeSection, setActiveSection] = useState("hero");

  // Parse guest name from URL Query String (?to=...)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const toParam = params.get('to');
    if (toParam) {
      // Decode and clean up whitespace
      setGuestName(decodeURIComponent(toParam).trim());
    }
  }, []);

  // Monitor scroll to update active floating navigation item
  useEffect(() => {
    if (!isOpened) return;

    const handleScroll = () => {
      const sections = ['couple', 'event', 'story', 'gallery', 'rsvp'];
      const scrollPosition = window.scrollY + 300;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isOpened]);

  const handleOpenInvitation = () => {
    setIsOpened(true);
    setIsMusicPlaying(true);
    // Smooth scroll to top when opening just in case
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  const navItems = [
    { id: 'couple', label: 'Mempelai', icon: Heart },
    { id: 'event', label: 'Acara', icon: Calendar },
    { id: 'story', label: 'Kisah', icon: BookOpen },
    { id: 'gallery', label: 'Galeri', icon: Image },
    { id: 'rsvp', label: 'RSVP', icon: MessageSquare },
  ];

  return (
    <div className="relative min-h-screen bg-stone-50 select-none antialiased">
      
      {/* Cover / Welcome Screen */}
      <Cover onOpen={handleOpenInvitation} guestName={guestName} />

      {/* Main Content (revealed with beautiful animations after Cover is dismissed) */}
      {isOpened && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="w-full pb-24 md:pb-0"
        >
          {/* Main Hero Header Section */}
          <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
            {/* Soft blurred romantic backdrop */}
            <div className="absolute inset-0 bg-cover bg-center opacity-15" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=1200")' }} />
            
            {/* Elegant warm gradient background */}
            <div className="absolute inset-0 bg-gradient-to-b from-gold-50/40 via-white/80 to-stone-50" />

            {/* Floral pattern decorations */}
            <div className="absolute top-8 left-8 w-24 h-24 md:w-36 md:h-36 opacity-10 pointer-events-none bg-no-repeat" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&q=80&w=200")' }} />
            <div className="absolute top-8 right-8 w-24 h-24 md:w-36 md:h-36 opacity-10 pointer-events-none bg-no-repeat" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&q=80&w=200")' }} />

            <div className="relative z-10 max-w-xl mx-auto flex flex-col items-center">
              {/* Floral top accent */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                className="mb-4 text-gold-500"
              >
                <Heart className="h-6 w-6 fill-gold-500 animate-[pulse_3s_infinite]" />
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-xs uppercase tracking-[0.3em] text-gold-700 font-semibold mb-3"
              >
                The Engagement Invitation
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.4 }}
                className="font-script text-7xl md:text-8xl text-gold-600 mb-6 drop-shadow-sm select-none"
              >
                Rian &amp; Amel
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="w-16 h-[1.5px] bg-gold-400 mb-6"
              />

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 0.8, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="text-sm md:text-base text-neutral-600 font-light tracking-wide leading-relaxed max-w-md"
              >
                Kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri dan mendoakan kelancaran acara pertunangan kami.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1 }}
                className="mt-12 bg-white/70 backdrop-blur-sm px-6 py-3 rounded-full border border-gold-200/40 shadow-sm text-xs font-semibold uppercase text-gold-700 tracking-widest cursor-pointer hover:bg-white transition-all duration-300"
                onClick={() => handleScrollTo('couple')}
              >
                Scroll Ke Bawah
              </motion.div>
            </div>
          </section>

          {/* Core Sections */}
          <CoupleSection />
          <EventSection />
          <LoveStory />
          <GallerySection />
          <RsvpAndGuestbook />
          <OutroSection />

          {/* Floating Music Toggle Button */}
          <AudioPlayer isPlaying={isMusicPlaying} onToggle={() => setIsMusicPlaying(!isMusicPlaying)} />

          {/* Floating Bottom Menu Bar (Native Application feel for Mobile/Desktop) */}
          <div className="fixed bottom-0 md:bottom-6 inset-x-0 z-40 flex justify-center px-0 md:px-6 pointer-events-none">
            <motion.nav
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.8, type: 'spring', stiffness: 100 }}
              className="w-full md:w-auto max-w-lg bg-white/95 backdrop-blur-md border-t md:border border-gold-200/40 px-6 py-3 flex items-center justify-around md:justify-center md:gap-8 shadow-2xl rounded-none md:rounded-full pointer-events-auto"
            >
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                
                return (
                  <button
                    key={item.id}
                    onClick={() => handleScrollTo(item.id)}
                    className="flex flex-col items-center gap-1 text-neutral-400 hover:text-gold-600 transition-colors duration-300 relative py-1 focus:outline-none cursor-pointer group"
                  >
                    <div className={`p-1 rounded-full transition-all duration-300 ${
                      isActive ? 'text-gold-600 scale-110' : 'group-hover:scale-105'
                    }`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className={`text-[9px] font-medium tracking-wide transition-all ${
                      isActive ? 'text-gold-600 font-semibold' : 'text-neutral-500'
                    }`}>
                      {item.label}
                    </span>
                    {/* Tiny active bottom indicator */}
                    {isActive && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="absolute -bottom-1 h-1 w-4 bg-gold-500 rounded-full"
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </motion.nav>
          </div>

        </motion.div>
      )}

    </div>
  );
}
