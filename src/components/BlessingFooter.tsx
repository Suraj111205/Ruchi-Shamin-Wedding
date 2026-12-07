import { useEffect, useRef, useState } from 'react';
import { BLESSING_QUOTES, COUPLE_DETAILS, WEDDING_IMAGES } from '../data/weddingData';
import { getWrappedIndex } from '../utils/weddingLogic';
import { SafeImage } from './SafeImage';

interface BlessingFooterProps {
  onNotify: (message: string) => void;
}

interface FlyingButterfly {
  id: number;
  leftPercent: number;
}

export function BlessingFooter({ onNotify }: BlessingFooterProps) {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [butterflies, setButterflies] = useState<FlyingButterfly[]>([]);
  const nextIdRef = useRef(1);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handleSendBlessing = () => {
    const offsets = [28, 42, 58, 70];
    offsets.forEach((baseLeft, i) => {
      const spawnTimer = window.setTimeout(() => {
        const id = nextIdRef.current++;
        const jitter = ((id * 17) % 10) - 5;
        setButterflies((prev) => [...prev, { id, leftPercent: baseLeft + jitter }]);

        const removeTimer = window.setTimeout(() => {
          setButterflies((prev) => prev.filter((item) => item.id !== id));
        }, 2900);
        timersRef.current.push(removeTimer);
      }, i * 180);
      timersRef.current.push(spawnTimer);
    });

    setQuoteIdx((prev) => getWrappedIndex(prev, 1, BLESSING_QUOTES.length));
    onNotify('आपले आशीर्वाद व शुभेच्छा पोहोचल्या आहेत');
  };

  return (
    <footer
      id="footer"
      className="invitation-screen relative min-h-[100svh] pt-10 pb-10 flex flex-col justify-between text-center bg-light-surface-container-low overflow-hidden"
    >
      <div className="px-page-margin flex flex-col items-center gap-gutter-md relative z-10">
        <div>
          <p className="font-label text-label-sm font-medium text-light-on-surface-variant mb-1">
            प्रेम आणि कृतज्ञतेसह
          </p>
          <h2 className="font-display text-display-lg-mobile text-light-on-surface">
            मनःपूर्वक धन्यवाद
          </h2>
        </div>

        <p className="font-body text-body-lg text-light-on-surface-variant max-w-xs leading-relaxed">
          आपल्या प्रेम आणि आशीर्वादांबद्दल मनःपूर्वक आभार.<br />
          आपल्याशिवाय आमचा हा आनंदोत्सव<br />
          अपूर्ण राहील.
        </p>

        <div className="mt-2 flex flex-col items-center gap-1">
          <p className="font-body text-body-md italic text-light-on-surface-variant">स्नेहपूर्वक,</p>
          <p className="font-display font-bold text-headline-md text-light-on-surface mt-0.5">
            {COUPLE_DETAILS.bride.heroName} आणि {COUPLE_DETAILS.groom.heroName}
          </p>
          <p className="font-headline text-title-md font-semibold text-light-secondary mt-1">
            {COUPLE_DETAILS.hostsDisplay}
          </p>
        </div>
      </div>

      {/* Palace Garden Pathway + Butterfly Blessing CTA matching reference video 0:41-0:44 */}
      <div className="relative w-full mt-gutter-lg">
        <div className="relative w-full h-80 overflow-hidden">
          <SafeImage
            src={WEDDING_IMAGES.palaceGarden}
            alt="गुलाबी राजेशाही उद्यानातील मार्ग आणि संगमरवरी कारंजे"
            className="w-full h-full object-cover object-center"
            fallbackLabel="शुभमंगल उद्यान"
          />
          <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-light-surface-container-low to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-light-surface-container-low via-light-surface-container-low/80 to-transparent" />

          {/* Animated Rising Butterflies Container */}
          <div id="butterfly-sky" className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
            {butterflies.map((b) => (
              <span
                key={b.id}
                className="material-symbols-outlined text-rose-gold text-headline-md absolute bottom-4 blessing-butterfly"
                style={{ left: `${b.leftPercent}%` }}
              >
                flutter_dash
              </span>
            ))}
          </div>
        </div>

        <div className="relative z-20 -mt-20 px-page-margin flex flex-col items-center gap-gutter-sm">
          <p className="font-label text-label-sm font-medium text-light-on-surface-variant">
            शुभेच्छा व आशीर्वाद
          </p>

          <button
            type="button"
            onClick={handleSendBlessing}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3 min-h-[48px] rounded-full bg-light-surface-container-lowest border border-rose-gold/50 text-light-on-surface font-label text-label-lg font-medium shadow-md hover:bg-light-surface-container transition-all duration-150 active:scale-95 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined text-title-md text-light-secondary" aria-hidden="true">
              flutter_dash
            </span>
            <span>आशीर्वाद पाठवा</span>
          </button>

          <p className="font-body text-body-md italic text-light-on-surface-variant mt-1">
            फुलपाखरू आपले आशीर्वाद आमच्यापर्यंत पोहोचवेल
          </p>

          <p
            id="blessing-quote"
            data-testid="blessing-quote"
            className="font-body text-body-lg italic text-light-on-surface max-w-xs mt-3 leading-relaxed transition-opacity duration-500"
          >
            {BLESSING_QUOTES[quoteIdx]}
          </p>

          <p className="font-body text-body-md text-light-on-surface-variant mt-4">
            {COUPLE_DETAILS.weddingDateDisplay}
          </p>
        </div>
      </div>
    </footer>
  );
}
