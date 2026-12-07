import { useEffect, useRef, useState } from 'react';
import { COUPLE_DETAILS, WEDDING_IMAGES } from '../data/weddingData';
import { CurtainTieback } from './CurtainTieback';
import { DoorMedallion } from './DoorMedallion';
import { SafeImage } from './SafeImage';

interface HeroEntranceProps {
  autostart: boolean;
  onStartMusic?: () => void;
  onUnlockScroll?: () => void;
  onLockScroll?: () => void;
}

export function HeroEntrance({
  autostart,
  onStartMusic,
  onUnlockScroll,
  onLockScroll,
}: HeroEntranceProps) {
  const [doorsOpen, setDoorsOpen] = useState(autostart);
  const [doorsHidden, setDoorsHidden] = useState(autostart);
  const [curtainsParted, setCurtainsParted] = useState(autostart);
  const [heroRevealed, setHeroRevealed] = useState(autostart);
  const [showReplay, setShowReplay] = useState(autostart);
  const timersRef = useRef<number[]>([]);
  const startedRef = useRef(autostart);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const openDoors = () => {
    if (startedRef.current) return;
    startedRef.current = true;
    clearTimers();
    onStartMusic?.();
    setDoorsOpen(true);

    timersRef.current.push(
      window.setTimeout(() => {
        setCurtainsParted(true);
      }, 980),
      window.setTimeout(() => {
        setDoorsHidden(true);
        onUnlockScroll?.();
      }, 1140),
      window.setTimeout(() => {
        setHeroRevealed(true);
      }, 2250),
      window.setTimeout(() => {
        setShowReplay(true);
      }, 3550)
    );
  };

  const replayIntro = () => {
    startedRef.current = false;
    clearTimers();
    onLockScroll?.();
    setShowReplay(false);
    setHeroRevealed(false);
    setCurtainsParted(false);
    setDoorsHidden(false);
    window.scrollTo(0, 0);
    window.requestAnimationFrame(() => {
      setDoorsOpen(false);
    });
  };

  return (
    <section
      id="hero"
      data-testid="hero-section"
      data-stage={heroRevealed ? 'revealed' : doorsOpen ? 'opening' : 'doors'}
      className="invitation-screen relative h-[100svh] min-h-[580px] w-full bg-gradient-to-b from-[#FCEEF2] via-[#FFF4F6] to-[#FFF8F8] overflow-hidden flex flex-col justify-between"
    >
      {/* STAGE 1: 3D EMBOSSED SAGE & ROSE-GOLD DOORS */}
      {!doorsHidden && (
        <div
          id="intro-doors"
          className={`door-stage-3d absolute inset-0 z-40 flex pointer-events-auto ${doorsOpen ? 'doors-open' : ''}`}
          role="region"
          aria-label="शुभविवाह निमंत्रण प्रवेशद्वार"
        >
          {/* Left 3D Hinged Door + Attached Left Half of Ornate Medallion */}
          <button
            type="button"
            onClick={openDoors}
            aria-label="Tap to open wedding invitation"
            className="door-panel-left door-half-left relative w-1/2 h-full overflow-hidden cursor-pointer border-0 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-light-primary"
          >
            <DoorMedallion side="left" />
          </button>

          {/* Right 3D Hinged Door + Attached Right Half of Ornate Medallion */}
          <button
            type="button"
            onClick={openDoors}
            aria-label="Open invitation doors"
            className="door-panel-right door-half-right relative w-1/2 h-full overflow-hidden cursor-pointer border-0 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-light-primary"
          >
            <DoorMedallion side="right" />
          </button>
        </div>
      )}


      {/* Photorealistic Pearl-Trimmed Blush Satin Swag Valance at Top */}
      <div className="relative z-30 w-full pointer-events-none valance-shadow">
        <svg className="w-full h-[112px] sm:h-[124px] block" viewBox="0 0 430 124" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <clipPath id="real-valance-swags">
              <path d="M0 0 H430 V24 Q392 122 336 122 Q294 122 278 70 Q248 122 215 122 Q182 122 152 70 Q136 122 94 122 Q38 122 0 24 Z" />
            </clipPath>
          </defs>
          <image
            href="/src/assets/images/real_curtain_valance.jpg"
            width="430"
            height="124"
            preserveAspectRatio="none"
            clipPath="url(#real-valance-swags)"
          />
        </svg>
      </div>

      {/* STAGE 2: Photorealistic Parting Blush Silk Curtains + Braided Pearl Tiebacks */}
      <div
        id="curtains-layer"
        className={`absolute inset-0 z-20 flex pointer-events-none ${curtainsParted ? 'curtains-parted' : ''}`}
      >
        <div className="silk-curtain-left relative w-1/2 h-full" />
        <div className="silk-curtain-right relative w-1/2 h-full overflow-hidden">
          <div className="silk-curtain-right-fabric w-full h-full" />
        </div>

        {/* Realistic Braided Satin Tieback Knots & Silk Tassels cinching the parted curtains */}
        <CurtainTieback side="left" />
        <CurtainTieback side="right" />
      </div>

      {/* Replay Intro Button */}
      {showReplay && (
        <button
          id="replay-intro-btn"
          type="button"
          onClick={replayIntro}
          aria-label="प्रवेश अ‍ॅनिमेशन पुन्हा पहा"
          className="absolute top-[116px] right-4 z-30 w-10 h-10 rounded-full bg-light-surface-container-lowest/90 border border-rose-gold/40 text-light-secondary shadow-sm flex items-center justify-center hover:bg-light-surface-container transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            replay
          </span>
        </button>
      )}

      {/* STAGE 3: Screen-Balanced Marathi Hero Reveal (vertically centered in open sky above fountain) */}
      <div
        id="hero-content"
        className={`relative z-10 flex-1 flex flex-col items-center justify-center text-center px-8 py-4 ${
          heroRevealed ? 'hero-revealed' : ''
        }`}
      >
        {/* Subtle floating golden star sparkles */}
        <svg
          className="animate-sparkle absolute top-4 left-12 w-4 h-4 text-rose-gold/65 pointer-events-none"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2L14 10L22 12L14 14L12 22L10 14L2 12L10 10L12 2Z" />
        </svg>
        <svg
          className="animate-sparkle absolute bottom-8 right-12 w-3.5 h-3.5 text-olive-gold/70 pointer-events-none"
          style={{ animationDelay: '1.1s' }}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2L14 10L22 12L14 14L12 22L10 14L2 12L10 10L12 2Z" />
        </svg>

        <p className="hero-stagger hero-stagger-1 font-body text-[clamp(1rem,4vw,1.18rem)] italic text-light-secondary mb-3">
          कुटुंबीयांच्या स्नेहपूर्ण सहवासात
        </p>

        <div className="hero-stagger hero-stagger-2 flex flex-col items-center w-full">
          <h1 className="font-display font-bold text-[clamp(1.85rem,7.8vw,2.5rem)] text-light-on-surface leading-[1.35] whitespace-nowrap">
            {COUPLE_DETAILS.bride.heroName}
          </h1>
          <span className="font-body text-[clamp(1.15rem,4.5vw,1.4rem)] italic text-light-secondary my-1" aria-hidden="true">
            आणि
          </span>
          <p
            className="font-display font-bold text-[clamp(1.85rem,7.8vw,2.5rem)] text-light-on-surface leading-[1.35] whitespace-nowrap"
            role="heading"
            aria-level={1}
          >
            {COUPLE_DETAILS.groom.heroName}
          </p>
        </div>

        {/* Ornate Rose-Gold Divider */}
        <svg className="hero-stagger hero-stagger-3 w-44 h-5 my-4 text-rose-gold" viewBox="0 0 180 20" fill="none" aria-hidden="true">
          <line x1="10" y1="10" x2="72" y2="10" stroke="currentColor" strokeWidth="1" />
          <path d="M80 10 Q90 2 100 10 Q90 18 80 10 Z" fill="currentColor" />
          <circle cx="90" cy="10" r="2.5" fill="#FFF8F8" />
          <line x1="108" y1="10" x2="170" y2="10" stroke="currentColor" strokeWidth="1" />
        </svg>

        <p className="hero-stagger hero-stagger-4 font-headline text-[clamp(1rem,4.2vw,1.2rem)] font-semibold text-light-on-surface">
          शुभमंगल विवाह सोहळा
        </p>
      </div>

      {/* Palace Garden Fountain Illustration filling lower portion gracefully */}
      <div className="relative z-10 w-full shrink-0">
        <div className="relative w-full h-[35svh] min-h-[210px] max-h-[360px] overflow-hidden">
          <SafeImage
            src={WEDDING_IMAGES.palaceGarden}
            alt="गुलाबी राजेशाही उद्यान आणि संगमरवरी कारंजे"
            className="w-full h-full object-cover object-bottom"
            fallbackLabel="शुभमंगल उद्यान"
          />
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#FFF6F7] via-[#FFF6F7]/70 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-light-surface to-transparent" />

          {/* Ambient Floating Rose Petals */}
          <span
            className="material-symbols-outlined absolute top-6 left-1/4 text-rose-gold/60 text-body-md animate-petal pointer-events-none"
            style={{ animationDelay: '0s' }}
            aria-hidden="true"
          >
            local_florist
          </span>
          <span
            className="material-symbols-outlined absolute top-10 right-1/4 text-rose-gold/50 text-body-md animate-petal pointer-events-none"
            style={{ animationDelay: '2.2s' }}
            aria-hidden="true"
          >
            local_florist
          </span>
          <span
            className="material-symbols-outlined absolute top-4 left-1/2 text-rose-gold/55 text-body-md animate-petal pointer-events-none"
            style={{ animationDelay: '4.1s' }}
            aria-hidden="true"
          >
            local_florist
          </span>
        </div>

        {/* Scroll Indicator — hidden until curtains finish parting so it never overlaps Skip Intro */}
        <a
          href="#ganesha-card"
          aria-label="श्री गणेशाय नमः निमंत्रण पत्रिकेसाठी खाली स्क्रोल करा"
          aria-hidden={!heroRevealed}
          tabIndex={heroRevealed ? 0 : -1}
          className={`absolute bottom-6 left-1/2 -translate-x-1/2 z-30 inline-flex flex-col items-center px-gutter-lg py-2 min-h-[44px] justify-center rounded-full bg-light-surface-container-lowest/92 border border-rose-gold/45 text-light-on-surface shadow-sm hover:bg-light-surface-container transition-all duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap ${
            heroRevealed ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
        >
          <span className="font-label text-label-sm font-medium">खाली पहा</span>
          <span className="material-symbols-outlined text-body-md leading-none" aria-hidden="true">
            keyboard_arrow_down
          </span>
        </a>
      </div>
    </section>
  );
}
