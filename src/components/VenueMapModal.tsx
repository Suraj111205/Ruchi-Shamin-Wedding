import { useEffect } from 'react';
import type { CelebrationEvent } from '../data/weddingData';

interface VenueMapModalProps {
  event: CelebrationEvent | null;
  onClose: () => void;
  onCopyAddress: (text: string) => void;
}

export function VenueMapModal({ event, onClose, onCopyAddress }: VenueMapModalProps) {
  useEffect(() => {
    if (!event) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [event, onClose]);

  if (!event) return null;

  return (
    <div
      id="map-modal"
      className="fixed inset-0 z-50 bg-light-scrim/40 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="map-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[390px] rounded-lg bg-light-surface-container-lowest border border-rose-gold/50 p-gutter-lg text-center shadow-xl flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between">
          <span className="font-label text-label-sm font-medium text-light-secondary">
            स्थळाचा मार्ग व पत्ता
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="नकाशा खिडकी बंद करा"
            className="w-10 h-10 rounded-full bg-light-surface-container flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-high transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div>
          <h3 id="map-modal-title" className="font-headline text-headline-md text-light-on-surface font-semibold">
            {event.mapTitle}
          </h3>
          <p id="map-modal-address" className="font-body text-body-lg text-light-on-surface-variant mt-1.5 leading-relaxed">
            {event.mapAddress}
          </p>
        </div>

        <div className="rounded bg-light-surface-container-low border border-rose-gold/30 p-gutter-md flex flex-col items-center gap-3">
          <span className="material-symbols-outlined text-display-md-mobile text-light-primary" aria-hidden="true">
            location_on
          </span>

          <a
            href={event.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 min-h-[44px] rounded-full bg-light-primary text-light-on-primary font-label text-label-lg font-medium shadow-xs hover:bg-light-primary-container transition-colors whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              directions
            </span>
            <span>Google Maps वर उघडा</span>
          </a>

          <button
            type="button"
            onClick={() => onCopyAddress(`${event.mapAddress} — ${event.mapUrl}`)}
            className="px-4 py-1.5 min-h-[38px] rounded-full border border-rose-gold/40 bg-light-surface-container-lowest text-light-secondary font-label text-label-sm font-medium hover:bg-light-surface-container transition-colors cursor-pointer"
          >
            पत्ता व लिंक कॉपी करा
          </button>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-2.5 min-h-[44px] rounded-full bg-light-surface-container border border-rose-gold/40 text-light-on-surface font-label text-label-lg font-medium hover:bg-light-surface-container-high transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          बंद करा
        </button>
      </div>
    </div>
  );
}
