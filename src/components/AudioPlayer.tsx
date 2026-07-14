import { useEffect, useRef } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';

interface AudioPlayerProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export default function AudioPlayer({ isPlaying, onToggle }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio('https://assets.mixkit.co/music/preview/mixkit-beautiful-dream-reverie-1144.mp3');
      audioRef.current.loop = true;
    }

    if (isPlaying) {
      audioRef.current.play().catch((err) => {
        console.warn('Audio play was prevented:', err);
      });
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying]);

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <button
        onClick={onToggle}
        id="audio-toggle-button"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-white/95 text-gold-600 shadow-lg border border-gold-200 hover:bg-gold-50 transition-all duration-300 group focus:outline-none focus:ring-2 focus:ring-gold-400"
        title={isPlaying ? "Matikan Musik" : "Putar Musik"}
      >
        <span className="absolute -inset-1 rounded-full bg-gold-300/20 opacity-0 group-hover:opacity-100 transition duration-500 animate-ping" />
        {isPlaying ? (
          <div className="relative flex items-center justify-center">
            <Volume2 className="h-5 w-5 animate-pulse" />
            <span className="absolute -top-1 -right-1 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-gold-500"></span>
            </span>
          </div>
        ) : (
          <VolumeX className="h-5 w-5 text-neutral-400" />
        )}
      </button>
      
      {/* Visual audio waves indicator in bottom corner */}
      {isPlaying && (
        <div className="absolute right-14 bottom-3 flex items-end gap-1 bg-white/95 px-2.5 py-1.5 rounded-md border border-gold-100 shadow-md text-xs font-medium text-gold-700 animate-fade-in pointer-events-none">
          <Music className="h-3.5 w-3.5 animate-bounce mr-1" />
          <div className="flex gap-[2px] h-3 items-end">
            <span className="w-[2px] bg-gold-500 rounded-full animate-[pulse_1s_infinite_alternate]" style={{ height: '60%' }}></span>
            <span className="w-[2px] bg-gold-500 rounded-full animate-[pulse_0.8s_infinite_alternate]" style={{ height: '100%', animationDelay: '0.2s' }}></span>
            <span className="w-[2px] bg-gold-500 rounded-full animate-[pulse_1.2s_infinite_alternate]" style={{ height: '40%', animationDelay: '0.4s' }}></span>
            <span className="w-[2px] bg-gold-500 rounded-full animate-[pulse_0.9s_infinite_alternate]" style={{ height: '80%', animationDelay: '0.1s' }}></span>
          </div>
        </div>
      )}
    </div>
  );
}
