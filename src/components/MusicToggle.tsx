import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { WEDDING_AUDIO_SRC } from '../data/weddingData';

export interface MusicControllerHandle {
  startMusic: () => void;
}

interface MusicToggleProps {
  onNotify: (message: string) => void;
}

export const MusicToggle = forwardRef<MusicControllerHandle, MusicToggleProps>(
  function MusicToggle({ onNotify }, ref) {
    const [playing, setPlaying] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    useEffect(() => {
      const audio = new Audio(WEDDING_AUDIO_SRC);
      audio.loop = true;
      audio.preload = 'auto';
      audio.volume = 0.75;

      const handlePlay = () => setPlaying(true);
      const handlePause = () => setPlaying(false);

      audio.addEventListener('play', handlePlay);
      audio.addEventListener('pause', handlePause);
      audioRef.current = audio;

      return () => {
        audio.removeEventListener('play', handlePlay);
        audio.removeEventListener('pause', handlePause);
        audio.pause();
        audio.src = '';
        audioRef.current = null;
      };
    }, []);

    useImperativeHandle(
      ref,
      () => ({
        startMusic: () => {
          const audio = audioRef.current;
          if (!audio || !audio.paused) return;
          audio
            .play()
            .then(() => {
              setPlaying(true);
            })
            .catch(() => {
              // Browser autoplay policy blocked; user can tap floating music icon
            });
        },
      }),
      []
    );

    const toggleMusic = () => {
      const audio = audioRef.current;
      if (!audio) return;

      if (audio.paused) {
        audio
          .play()
          .then(() => {
            setPlaying(true);
            onNotify('विवाह संगीत सुरू झाले');
          })
          .catch(() => {
            onNotify('संगीत ऐकण्यासाठी पुन्हा टॅप करा');
          });
      } else {
        audio.pause();
        setPlaying(false);
        onNotify('संगीत थांबवले');
      }
    };

    return (
      <button
        id="music-toggle-btn"
        type="button"
        onClick={toggleMusic}
        aria-label={playing ? 'विवाह संगीत थांबवा' : 'विवाह संगीत सुरू करा'}
        aria-pressed={playing}
        className="fixed bottom-5 right-5 z-40 w-11 h-11 rounded-full bg-light-surface-container-lowest/95 border border-rose-gold/45 text-light-secondary shadow-md flex items-center justify-center hover:bg-light-surface-container transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
      >
        <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
          {playing ? 'volume_up' : 'music_note'}
        </span>
      </button>
    );
  }
);
