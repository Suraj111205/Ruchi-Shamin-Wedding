import { useEffect, useRef, useState } from 'react';
import { MOMENT_PHOTOS } from '../data/weddingData';
import { getWrappedIndex } from '../utils/weddingLogic';
import { TiltCard3D } from './TiltCard3D';

export function MomentsCarousel() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [fading, setFading] = useState(false);
  const fadeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (fadeTimerRef.current !== null) {
        window.clearTimeout(fadeTimerRef.current);
      }
    };
  }, []);

  const selectMoment = (targetIdx: number) => {
    const nextIdx = getWrappedIndex(targetIdx, 0, MOMENT_PHOTOS.length);
    if (nextIdx === currentIdx) return;

    setFading(true);
    if (fadeTimerRef.current !== null) {
      window.clearTimeout(fadeTimerRef.current);
    }
    fadeTimerRef.current = window.setTimeout(() => {
      setCurrentIdx(nextIdx);
      setFading(false);
    }, 140);
  };

  const handleStep = (delta: number) => {
    selectMoment(getWrappedIndex(currentIdx, delta, MOMENT_PHOTOS.length));
  };

  const activePhoto = MOMENT_PHOTOS[currentIdx];

  return (
    <section
      id="moments"
      className="invitation-screen min-h-[100svh] px-page-margin py-10 flex flex-col justify-center text-center embossed-pattern"
    >
      <div className="flex flex-col items-center gap-gutter-md">
        <div>
          <p className="font-label text-label-sm font-medium text-light-on-surface-variant mb-1">
            प्रेमाने जपलेले क्षण
          </p>
          <h2 className="font-display text-display-md-mobile text-light-on-surface">
            आमचे गोड क्षण
          </h2>
        </div>

        {/* Ornate Olive-Gold Scalloped Photo Frame matching reference video 0:33-0:35 */}
        <div className="relative w-full max-w-[320px] mx-auto my-2">
          <TiltCard3D maxTilt={4.5}>
            <div className="relative rounded-[28px] border-[4px] border-olive-gold bg-gradient-to-b from-[#EDE6C5] via-light-surface-container-lowest to-[#EDE6C5] p-2.5 shadow-md">
              {/* Decorative golden corner medallions */}
              <span
                className="absolute -top-2 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-olive-gold border-2 border-light-surface-container-lowest flex items-center justify-center"
                aria-hidden="true"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-light-surface-container-lowest" />
              </span>
              <span
                className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-olive-gold border-2 border-light-surface-container-lowest flex items-center justify-center"
                aria-hidden="true"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-light-surface-container-lowest" />
              </span>

              <div
                data-testid="couple-photo-slot"
                className={`relative w-full h-80 rounded-[20px] overflow-hidden bg-light-surface-container-low border border-rose-gold/30 flex flex-col items-center justify-center p-6 transition-opacity duration-300 ${
                  fading ? 'opacity-35' : 'opacity-100'
                }`}
              >
                {/* Clean Blank Couple Photo Slot (kept blank for user to add couple photos later) */}
                <div className="w-full h-full rounded-[14px] border border-dashed border-rose-gold/50 bg-light-surface-container-lowest/75 flex flex-col items-center justify-center gap-3 px-4">
                  <span
                    className="material-symbols-outlined text-display-md-mobile text-rose-gold/65"
                    aria-hidden="true"
                  >
                    add_photo_alternate
                  </span>
                  <p className="font-display text-title-lg text-light-secondary">
                    {activePhoto.slotLabel}
                  </p>
                  <p className="font-body text-body-md italic text-light-on-surface-variant/85">
                    येथे फोटो जोडा
                  </p>
                </div>
              </div>
            </div>
          </TiltCard3D>

          {/* Left / Right Carousel Arrows */}
          <button
            type="button"
            onClick={() => handleStep(-1)}
            aria-label="मागील फोटो पहा"
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 z-20 w-11 h-11 rounded-full bg-light-surface-container-lowest border border-olive-gold/60 text-light-on-surface shadow-md flex items-center justify-center hover:bg-light-surface-container transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              chevron_left
            </span>
          </button>
          <button
            type="button"
            onClick={() => handleStep(1)}
            aria-label="पुढील फोटो पहा"
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 z-20 w-11 h-11 rounded-full bg-light-surface-container-lowest border border-olive-gold/60 text-light-on-surface shadow-md flex items-center justify-center hover:bg-light-surface-container transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              chevron_right
            </span>
          </button>
        </div>

        <p
          id="moment-caption"
          data-testid="moment-caption"
          className="font-body text-body-lg italic text-light-on-surface-variant"
        >
          {activePhoto.caption}
        </p>

        {/* Pagination Dots */}
        <div className="flex items-center justify-center gap-2" role="tablist" aria-label="क्षण स्लाइड्स">
          {MOMENT_PHOTOS.map((photo, idx) => {
            const isActive = idx === currentIdx;
            return (
              <button
                key={photo.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`${photo.slotLabel}: ${photo.caption}`}
                onClick={() => selectMoment(idx)}
                className={`h-2 rounded-full transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                  isActive ? 'w-6 bg-olive-gold' : 'w-2 bg-light-outline-variant hover:bg-rose-gold/60'
                }`}
              />
            );
          })}
        </div>

        {/* Arched Blank Thumbnails matching reference video 0:36 */}
        <div className="w-full mt-2">
          <p className="font-body text-body-md italic text-light-on-surface-variant mb-3">
            आमचे सुंदर विश्व
          </p>
          <div className="grid grid-cols-4 gap-gutter-sm">
            {MOMENT_PHOTOS.map((photo, idx) => {
              const isActive = idx === currentIdx;
              return (
                <button
                  key={`${photo.id}-thumb`}
                  type="button"
                  onClick={() => selectMoment(idx)}
                  aria-label={`${photo.slotLabel} निवडा`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`rounded-t-full rounded-b-sm p-1 overflow-hidden bg-light-surface-container-lowest transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                    isActive
                      ? 'border-2 border-olive-gold opacity-100 shadow-xs'
                      : 'border border-rose-gold/50 opacity-80 hover:opacity-100'
                  }`}
                >
                  <div className="w-full h-16 rounded-t-full bg-light-surface-container-low border border-dashed border-rose-gold/40 flex flex-col items-center justify-center gap-0.5">
                    <span className="material-symbols-outlined text-body-md text-rose-gold/70" aria-hidden="true">
                      photo_camera
                    </span>
                    <span className="font-label text-[10px] text-light-on-surface-variant">
                      {photo.slotLabel}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
