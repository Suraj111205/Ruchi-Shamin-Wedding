import { useEffect, useState } from 'react';
import { WEDDING_TARGET_ISO } from '../data/weddingData';
import { computeCountdown, toDevanagariDigits } from '../utils/weddingLogic';
import { TiltCard3D } from './TiltCard3D';

const TARGET_MS = Date.parse(WEDDING_TARGET_ISO);

export function CountdownSection() {
  const [countdown, setCountdown] = useState(() => computeCountdown(TARGET_MS, Date.now()));

  useEffect(() => {
    const syncNow = () => {
      setCountdown(computeCountdown(TARGET_MS, Date.now()));
    };

    // Recalculate immediately on mount, every second, and whenever the user returns to the tab
    syncNow();
    const interval = window.setInterval(syncNow, 1000);
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        syncNow();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('focus', syncNow);

    return () => {
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('focus', syncNow);
    };
  }, []);

  const units = [
    { id: 'cd-days', label: 'दिवस', value: toDevanagariDigits(countdown.days) },
    { id: 'cd-hours', label: 'तास', value: toDevanagariDigits(countdown.hours) },
    { id: 'cd-minutes', label: 'मिनिटे', value: toDevanagariDigits(countdown.minutes) },
    { id: 'cd-seconds', label: 'सेकंद', value: toDevanagariDigits(countdown.seconds) },
  ];

  return (
    <section
      id="countdown"
      className="invitation-screen min-h-[100svh] px-page-margin py-10 flex flex-col justify-center text-center embossed-pattern"
    >
      <div className="flex flex-col items-center gap-gutter-md">
        <div>
          <p className="font-label text-label-sm font-medium text-light-on-surface-variant mb-1">
            शुभमुहूर्ताची प्रतीक्षा
          </p>
          <h2 className="font-display text-display-md-mobile text-light-on-surface">
            आमच्या नवजीवनाची सुरुवात
          </h2>
        </div>

        {/* Floral Rose & Sage Top Crown matching reference video 0:31 */}
        <svg className="w-36 h-10 -mb-3 z-10" viewBox="0 0 144 40" fill="none" aria-hidden="true">
          <path d="M22 30 Q44 16 64 26" stroke="#809773" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M122 30 Q100 16 80 26" stroke="#809773" strokeWidth="1.8" strokeLinecap="round" />
          <ellipse cx="44" cy="24" rx="8" ry="4" transform="rotate(-18 44 24)" fill="#A8BD9B" />
          <ellipse cx="100" cy="24" rx="8" ry="4" transform="rotate(18 100 24)" fill="#A8BD9B" />
          <circle cx="56" cy="22" r="7" fill="#F4B6C4" stroke="#C88A7B" strokeWidth="1" />
          <circle cx="88" cy="22" r="7" fill="#F4B6C4" stroke="#C88A7B" strokeWidth="1" />
          <circle cx="72" cy="18" r="9.5" fill="#F8C8D4" stroke="#C88A7B" strokeWidth="1.2" />
          <circle cx="72" cy="18" r="4.5" fill="#E395A7" />
        </svg>

        {/* 4-Arch Live Dynamic Countdown Frame */}
        <TiltCard3D maxTilt={3.5} className="w-full">
          <div
            className="w-full rounded-lg border-2 border-rose-gold/60 bg-light-surface-container-low p-gutter-md shadow-sm"
            aria-live="off"
          >
            <div className="grid grid-cols-4 gap-gutter-sm">
              {units.map((unit) => (
                <div
                  key={unit.id}
                  className="rounded-t-full rounded-b-sm border border-rose-gold/50 bg-light-surface-container-lowest py-3.5 px-1 flex flex-col items-center"
                >
                  <span
                    id={unit.id}
                    className="font-headline text-[clamp(1.1rem,4.6vw,1.35rem)] text-light-on-surface tabular-nums font-semibold"
                  >
                    {unit.value}
                  </span>
                  <span className="font-label text-label-sm font-medium text-light-on-surface-variant mt-0.5">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </TiltCard3D>

        <p className="font-body text-body-lg italic text-light-on-surface-variant">
          {countdown.isComplete
            ? 'आज शुभमंगल विवाह सोहळा संपन्न होत आहे!'
            : countdown.totalDays > 0
              ? `शुभविवाहास ${toDevanagariDigits(countdown.totalDays)} दिवस बाकी — २१ फेब्रुवारी २०२७`
              : 'शुभमुहूर्त अवघ्या काही तासांवर — २१ फेब्रुवारी २०२७'}
        </p>
      </div>
    </section>
  );
}
