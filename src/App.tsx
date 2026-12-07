/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BlessingFooter } from './components/BlessingFooter';
import { CelebrationsSection } from './components/CelebrationsSection';
import { CountdownSection } from './components/CountdownSection';
import { DesktopChapterNav } from './components/DesktopChapterNav';
import { GaneshaCard } from './components/GaneshaCard';
import { HeroEntrance } from './components/HeroEntrance';
import { MomentsCarousel } from './components/MomentsCarousel';
import { MusicToggle, type MusicControllerHandle } from './components/MusicToggle';
import { RsvpSection } from './components/RsvpSection';
import { ScratchHeart } from './components/ScratchHeart';
import { VenueMapModal } from './components/VenueMapModal';
import type { CelebrationEvent } from './data/weddingData';

export default function App() {
  const autostart = useMemo(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('autostart') === '1';
    } catch {
      return false;
    }
  }, []);

  const [isUnlocked, setIsUnlocked] = useState(autostart);
  const [activeMapEvent, setActiveMapEvent] = useState<CelebrationEvent | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const musicControllerRef = useRef<MusicControllerHandle | null>(null);

  useEffect(() => {
    const html = document.documentElement;
    if (isUnlocked) {
      html.classList.remove('invitation-locked');
      html.classList.add('invitation-unlocked');
    } else {
      html.classList.remove('invitation-unlocked');
      html.classList.add('invitation-locked');
      window.scrollTo(0, 0);
    }

    return () => {
      html.classList.remove('invitation-locked', 'invitation-unlocked');
    };
  }, [isUnlocked]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleStartMusic = useCallback(() => {
    musicControllerRef.current?.startMusic();
  }, []);

  const handleUnlockScroll = useCallback(() => {
    setIsUnlocked(true);
  }, []);

  const handleLockScroll = useCallback(() => {
    setIsUnlocked(false);
  }, []);

  const handleCopyAddress = useCallback(
    async (text: string) => {
      try {
        await navigator.clipboard.writeText(text);
        showToast('स्थळाचा पत्ता व लिंक कॉपी झाली');
      } catch {
        showToast('पत्ता कॉपी करण्यासाठी कृपया लिंक उघडा');
      }
    },
    [showToast]
  );

  return (
    <div
      className={`w-full stationery-backdrop ${
        isUnlocked ? 'min-h-screen' : 'h-[100svh] overflow-hidden'
      }`}
    >
      {isUnlocked && <DesktopChapterNav />}

      {/* Centered Royal Invitation Folio (fills mobile screens edge-to-edge and scales gracefully on tablet/desktop) */}
      <main
        id="app-shell"
        data-unlocked={isUnlocked ? 'true' : 'false'}
        className={`relative w-full max-w-[460px] md:max-w-[500px] mx-auto bg-light-surface overflow-x-clip shadow-[0_24px_80px_-20px_rgba(36,25,28,0.18)] xl:ring-1 xl:ring-rose-gold/25 ${
          isUnlocked ? 'min-h-screen' : 'h-[100svh] overflow-y-hidden'
        }`}
      >
        <HeroEntrance
          autostart={autostart}
          onStartMusic={handleStartMusic}
          onUnlockScroll={handleUnlockScroll}
          onLockScroll={handleLockScroll}
        />
        {isUnlocked && (
          <>
            <GaneshaCard />
            <ScratchHeart />
            <CelebrationsSection onOpenMap={setActiveMapEvent} />
            <CountdownSection />
            <MomentsCarousel />
            <RsvpSection onNotify={showToast} />
            <BlessingFooter onNotify={showToast} />
          </>
        )}
      </main>

      {/* Floating Reference-Video Wedding Music Toggle */}
      <MusicToggle ref={musicControllerRef} onNotify={showToast} />

      {/* Venue Map Modal */}
      <VenueMapModal
        event={activeMapEvent}
        onClose={() => setActiveMapEvent(null)}
        onCopyAddress={handleCopyAddress}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div
          id="toast"
          role="status"
          aria-live="polite"
          className="fixed top-5 left-1/2 -translate-x-1/2 z-50 max-w-[90vw] px-gutter-lg py-2.5 rounded-full bg-light-inverse-surface text-light-inverse-on-surface font-body text-body-md shadow-lg text-center"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
